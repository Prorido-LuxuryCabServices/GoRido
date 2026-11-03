// Shared helpers for the pinned, scroll-scrubbed stories (StoryScroller, RouteMapStory)
import { useCallback, useEffect, useRef, useState } from 'react';
import { useMotionValue } from 'motion/react';

export const clamp01 = (v) => Math.min(1, Math.max(0, v));
export const lerp = (a, b, t) => a + (b - a) * t;

export const formatHMS = (s) => {
  const t = Math.max(0, Math.round(s));
  const hh = String(Math.floor(t / 3600)).padStart(2, '0');
  const mm = String(Math.floor((t % 3600) / 60)).padStart(2, '0');
  const ss = String(t % 60).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
};

export const inr = (v) => `₹${Math.round(v).toLocaleString('en-IN')}`;

// Smooth-scroll to the first element that exists out of `ids` (e.g. the page's booking form)
export function scrollToTarget(event, ids) {
  const id = ids.find((candidate) => candidate && document.getElementById(candidate));
  if (!id) return;
  if (event?.preventDefault) event.preventDefault();
  const el = document.getElementById(id);
  const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || 80;
  const targetTop = el.getBoundingClientRect().top + window.scrollY - margin;
  window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
}

export function useHeaderHeight(fallback = 72) {
  const [height, setHeight] = useState(fallback);
  useEffect(() => {
    const header = document.querySelector('header.fixed') || document.querySelector('header');
    if (!header) return undefined;
    const update = () => setHeight(Math.round(header.getBoundingClientRect().height) || fallback);
    update();
    const ro = new ResizeObserver(update);
    ro.observe(header);
    return () => ro.disconnect();
  }, [fallback]);
  return height;
}

export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(query).matches : false
  );
  useEffect(() => {
    const mql = window.matchMedia(query);
    const update = () => setMatches(mql.matches);
    update();
    mql.addEventListener('change', update);
    return () => mql.removeEventListener('change', update);
  }, [query]);
  return matches;
}

// Progress through the pinned track (0..1) and of the stage sliding into view (0..1)
export function useTrackProgress(trackRef, stageRef, stickyTop) {
  const progress = useMotionValue(0);
  const entrance = useMotionValue(0);
  useEffect(() => {
    let raf = 0;
    let trackTop = 0;
    let scrollable = 1;
    let vh = typeof window !== 'undefined' ? window.innerHeight : 800;

    const measure = () => {
      const track = trackRef.current;
      const stage = stageRef.current;
      if (!track || !stage) return;
      const rect = track.getBoundingClientRect();
      const scrollY = window.scrollY || window.pageYOffset || 0;
      trackTop = rect.top + scrollY;
      scrollable = Math.max(1, track.offsetHeight - stage.offsetHeight);
      vh = window.innerHeight;
    };

    const update = () => {
      raf = 0;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const rectTop = trackTop - scrollY;
      progress.set(clamp01((stickyTop - rectTop) / scrollable));
      entrance.set(clamp01((vh - rectTop) / Math.max(1, vh - stickyTop)));
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    measure();
    update();

    const onResize = () => {
      measure();
      schedule();
    };

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', onResize);

    const track = trackRef.current;
    const stage = stageRef.current;
    let ro;
    if (typeof ResizeObserver !== 'undefined' && track && stage) {
      ro = new ResizeObserver(() => {
        measure();
        schedule();
      });
      ro.observe(track);
      ro.observe(stage);
    }

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', onResize);
      if (ro) ro.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, [trackRef, stageRef, stickyTop, progress, entrance]);
  return { progress, entrance };
}

// Whether `ref` is within `rootMargin` of the viewport. With `once`, it stays true after the first hit
// (used to start loading images well before a story reaches the screen).
export function useInViewport(ref, { rootMargin = '0px', once = false } = {}) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.some((e) => e.isIntersecting);
        if (once) {
          if (hit) {
            setInView(true);
            io.disconnect();
          }
        } else {
          setInView(hit);
        }
      },
      { rootMargin }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin, once]);
  return inView;
}

const easeInOutCubic = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const isTypingTarget = (el) => !!el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName));
const DOWN_KEYS = ['ArrowDown', 'PageDown', ' ', 'Spacebar', 'End'];
const UP_KEYS = ['ArrowUp', 'PageUp', 'Home'];

/**
 * Plays a pinned story by itself: the visitor's first scroll-down at the start of the story starts a
 * timed tour of `stops` ([timelineUnits, glideMs, holdMs]) by driving the page scroll, so every
 * scroll-linked animation runs as before. When the tour ends it glides on to the first element of
 * `targetIds` (the booking form). While it plays: scrolling down jumps to the next stop, scrolling up
 * or clicking inside the story hands control back, Escape / skip() goes straight to the target.
 * Plays at most once per mount.
 */
export function useScrollAutoplay({ trackRef, stageRef, stickyTop, stops, totalUnits, targetIds, enabled }) {
  const [playing, setPlaying] = useState(false);
  const skipRef = useRef(() => {});

  useEffect(() => {
    if (!enabled) return undefined;
    let state = 'idle'; // idle | playing | done
    let raf = 0;
    let steps = [];
    let index = 0;
    let phase = null;
    let lastWheel = 0;
    let lastAdvance = 0;
    let touchY = null;
    let touchHandled = false;

    const yAt = (units) => {
      const track = trackRef.current;
      const stage = stageRef.current;
      const top = track.getBoundingClientRect().top + window.scrollY - stickyTop;
      return top + (units / totalUnits) * (track.offsetHeight - stage.offsetHeight);
    };
    const targetY = () => {
      const el = targetIds.map((id) => document.getElementById(id)).find(Boolean);
      if (!el) return yAt(totalUnits) + 1;
      const margin = parseFloat(getComputedStyle(el).scrollMarginTop) || stickyTop + 16;
      return el.getBoundingClientRect().top + window.scrollY - margin;
    };
    const eligible = () => {
      if (state !== 'idle' || !trackRef.current || !stageRef.current) return false;
      const y = window.scrollY;
      return y >= yAt(0) - 200 && y < yAt(stops[0][0]) - 4;
    };

    const finish = () => {
      cancelAnimationFrame(raf);
      raf = 0;
      phase = null;
      state = 'done';
      setPlaying(false);
    };
    const beginStep = (i, now, glide) => {
      if (i >= steps.length) {
        finish();
        return;
      }
      index = i;
      const step = steps[i];
      phase = { from: window.scrollY, to: step.y(), dur: glide ?? step.glide, start: now, hold: step.hold, heldSince: null };
    };
    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      if (!phase) return;
      const t = Math.min(1, (now - phase.start) / Math.max(1, phase.dur));
      window.scrollTo(0, phase.from + (phase.to - phase.from) * easeInOutCubic(t));
      if (t < 1) return;
      if (phase.heldSince === null) phase.heldSince = now;
      if (now - phase.heldSince >= phase.hold) beginStep(index + 1, now);
    };
    const run = (plan) => {
      cancelAnimationFrame(raf);
      steps = plan;
      beginStep(0, performance.now());
      raf = requestAnimationFrame(tick);
    };
    const start = () => {
      state = 'playing';
      setPlaying(true);
      run([
        ...stops.map(([units, glide, hold]) => ({ y: () => yAt(units), glide, hold })),
        { y: targetY, glide: 1500, hold: 0 },
      ]);
    };
    const advance = () => {
      const now = performance.now();
      if (now - lastAdvance < 500) return;
      lastAdvance = now;
      beginStep(index + 1, now, 700);
    };
    const skip = () => {
      state = 'done';
      setPlaying(false);
      run([{ y: targetY, glide: 1100, hold: 0 }]);
    };
    skipRef.current = skip;

    const onWheel = (e) => {
      const now = performance.now();
      const newGesture = now - lastWheel > 300; // trackpad inertia arrives as one continuous burst
      lastWheel = now;
      if (state === 'playing') {
        e.preventDefault();
        if (!newGesture) return;
        if (e.deltaY > 0) advance();
        else if (e.deltaY < 0) finish();
        return;
      }
      if (e.deltaY > 0 && eligible()) {
        e.preventDefault();
        start();
      }
    };
    const onTouchStart = (e) => {
      touchY = e.touches[0]?.clientY ?? null;
      touchHandled = false;
    };
    const onTouchMove = (e) => {
      if (touchY === null) return;
      const dy = touchY - (e.touches[0]?.clientY ?? touchY); // > 0: swiping up = scrolling down
      if (state === 'playing') {
        e.preventDefault();
        if (touchHandled) return;
        if (dy > 30) {
          touchHandled = true;
          advance();
        } else if (dy < -30) {
          touchHandled = true;
          finish();
        }
        return;
      }
      if (!touchHandled && dy > 8 && eligible()) {
        e.preventDefault();
        touchHandled = true;
        start();
      }
    };
    const onKey = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey || isTypingTarget(e.target)) return;
      if (e.key === ' ' && e.target?.closest?.('button, a')) return;
      if (state === 'playing') {
        if (e.key === 'Escape') {
          e.preventDefault();
          skip();
        } else if (DOWN_KEYS.includes(e.key)) {
          e.preventDefault();
          advance();
        } else if (UP_KEYS.includes(e.key)) {
          finish();
        }
        return;
      }
      if (DOWN_KEYS.includes(e.key) && eligible()) {
        e.preventDefault();
        start();
      }
    };
    // any click inside the story (tabs, CTAs) hands control back to the visitor
    const onClick = (e) => {
      if (state === 'playing' && !e.target.closest?.('[data-autoplay-skip]')) finish();
    };

    const track = trackRef.current;
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('keydown', onKey);
    track?.addEventListener('click', onClick, true);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('keydown', onKey);
      track?.removeEventListener('click', onClick, true);
      setPlaying(false);
    };
    // stops/targetIds are module constants in the callers
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [enabled, stickyTop, totalUnits]);

  const skip = useCallback(() => skipRef.current(), []);
  return { playing, skip };
}

const GLYPHS = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789₹#/';

// Text that "decodes" from random glyphs into `text` whenever `play` turns true
export function useScramble(text, play, delay = 0) {
  const [out, setOut] = useState(text);
  useEffect(() => {
    if (!play) {
      setOut(text);
      return undefined;
    }
    let raf = 0;
    let start = 0;
    const duration = 950;
    const tick = (now) => {
      if (!start) start = now + delay;
      const t = clamp01((now - start) / duration);
      const settled = Math.floor(t * text.length);
      setOut(
        text
          .split('')
          .map((ch, i) => (ch === ' ' || i < settled ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)]))
          .join('')
      );
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, play, delay]);
  return out;
}
