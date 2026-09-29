// Shared helpers for the pinned, scroll-scrubbed stories (StoryScroller, RouteMapStory)
import { useEffect, useState } from 'react';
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
  event.preventDefault();
  document.getElementById(id).scrollIntoView({ behavior: 'smooth', block: 'start' });
  if (window.location.hash !== `#${id}`) window.history.replaceState(null, '', `#${id}`);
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
    const update = () => {
      raf = 0;
      const track = trackRef.current;
      const stage = stageRef.current;
      if (!track || !stage) return;
      const rect = track.getBoundingClientRect();
      const vh = window.innerHeight;
      const scrollable = Math.max(1, track.offsetHeight - stage.offsetHeight);
      progress.set(clamp01((stickyTop - rect.top) / scrollable));
      entrance.set(clamp01((vh - rect.top) / Math.max(1, vh - stickyTop)));
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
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
