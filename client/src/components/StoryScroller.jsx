import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react';
import { ArrowRight, Check, Zap } from 'lucide-react';

const MotionDiv = motion.div;
const MotionImg = motion.img;
const MotionSpan = motion.span;

/*
 * Customer Journey story — a pinned, scroll-scrubbed "film" in four chapters.
 *
 * One sticky stage stays on screen while the page scrolls through a tall track.
 * Scroll progress (0 → 1) drives everything: a slow camera move on each scene,
 * a white Dzire that drives across between chapters and pulls the next scene in
 * behind it (wheels spin with scroll), live trip readouts, a timeline ruler and a
 * closing statement + CTA.
 */

const EASE = [0.22, 1, 0.36, 1];

const WHATSAPP_URL =
  'https://wa.me/919873041678?text=' +
  encodeURIComponent('Hello GoRido! I would like to book a cab. Please share availability and fare.');

const CHAPTERS = [
  {
    step: '01',
    label: 'Arrival',
    ruler: 'Pickup',
    title: 'The On-Time Arrival & Chauffeur',
    badgeIcon: '🟢',
    badge: 'Verified Chauffeur • Zero Delay Guarantee',
    heading: 'Your Ride Arrives 15 Mins Early, Stress Arrives Never',
    description:
      'Meet your verified, commercially-licensed driver in a spotless, sanitized cab. Polite greeting, assistance with heavy luggage, and zero cancellation anxiety.',
    image: '/story-journey/step1-arrival.webp',
    focus: { desktop: '50% 35%', mobile: '60% 50%' },
    alt: 'Uniformed GoRido chauffeur loading a family’s luggage into the boot of a white sedan outside their home',
    fx: 'sun-right',
  },
  {
    step: '02',
    label: 'Journey',
    ruler: 'Highway',
    title: 'The Peaceful Family Journey',
    badgeIcon: '❄️',
    badge: 'Chilled Rapid AC • Safe Highway Driving',
    heading: 'Comfort Designed For The People Who Matter Most',
    description:
      'Smooth, controlled cruising at safe highway speeds. No harsh braking, no unsolicited phone calls, clean cabin air, and family-first comfort all the way.',
    image: '/story-journey/step2-comfort.webp',
    focus: { desktop: '50% 40%', mobile: '62% 50%' },
    alt: 'Happy Indian family relaxing in the back seat of an air-conditioned cab while the chauffeur drives',
    fx: 'passing-light',
  },
  {
    step: '03',
    label: 'Destination',
    ruler: 'Terminal',
    title: 'Reaching The Destination & Return',
    badgeIcon: '✈️',
    badge: 'Automated Radar Flight Sync • Zero Surge',
    heading: 'Right On Schedule, Every Single Mile',
    description:
      'Whether catching an early 5:00 AM flight at Terminal 3 or reaching your outstation getaway, we track flight schedules and traffic telemetry to ensure you never miss a moment.',
    image: '/story-journey/step3-destination.webp',
    focus: { desktop: '50% 35%', mobile: '48% 50%' },
    alt: 'Family arriving on time at the airport departures terminal while the chauffeur unloads their luggage',
    fx: 'none',
  },
  {
    step: '04',
    label: 'Farewell',
    ruler: 'Farewell',
    title: 'The Happy Farewell & Total Peace of Mind',
    badgeIcon: '🛡️',
    badge: '100% Transparent Tariff • Instant GST Invoice',
    heading: 'Honest Billing, Fond Goodbyes',
    description:
      'What you see is exactly what you pay. Tolls, state tax, and driver allowance crystal clear with instant digital receipt. Step out with a smile.',
    image: '/story-journey/step4-farewell.webp',
    focus: { desktop: '50% 35%', mobile: '40% 50%' },
    alt: 'Passenger shaking hands with the chauffeur while holding a phone that shows a successful payment receipt',
    fx: 'sun-left',
  },
];

/* ------------------------------------------------------------------ */
/* Timeline: every beat is a slice of the 0..1 scroll progress         */
/* ------------------------------------------------------------------ */

const UNITS = { intro: 0.5, chapter: 0.9, drive: 0.6, outro: 0.95 };

const TL = (() => {
  let t = 0;
  const span = (len) => [t, (t += len)];
  const intro = span(UNITS.intro);
  const chapters = [];
  const drives = [];
  CHAPTERS.forEach((_, i) => {
    chapters.push(span(UNITS.chapter));
    if (i < CHAPTERS.length - 1) drives.push(span(UNITS.drive));
  });
  const outro = span(UNITS.outro);
  const norm = ([a, b]) => [a / t, b / t];
  return {
    units: t,
    intro: norm(intro),
    chapters: chapters.map(norm),
    drives: drives.map(norm),
    outro: norm(outro),
  };
})();

const mid = ([a, b]) => (a + b) / 2;

const at = ([a, b], f) => a + (b - a) * f;

// Chapter slices for the nav and progress bars: they hand over halfway through each drive
const SEGMENTS = CHAPTERS.map((_, i) => [
  i === 0 ? TL.intro[1] : mid(TL.drives[i - 1]),
  i === CHAPTERS.length - 1 ? TL.outro[0] : mid(TL.drives[i]),
]);

const OUTRO_AT = at(TL.outro, 0.12);

// Chapter copy (left) leaves as soon as a drive starts and returns once the car has pulled the
// next scene across; the readout panel (right) waits until the car has fully left the frame
const copyWindows = (enterAt) =>
  CHAPTERS.map((_, i) => [
    i === 0 ? TL.intro[1] : at(TL.drives[i - 1], enterAt),
    i === CHAPTERS.length - 1 ? OUTRO_AT : TL.drives[i][0],
  ]);
const COPY_WINDOWS = copyWindows(0.78);
const PANEL_WINDOWS = copyWindows(0.97);

const DRIVING = null;

function beatAt(p, windows = COPY_WINDOWS) {
  if (p < TL.intro[1]) return -1;
  if (p >= OUTRO_AT) return CHAPTERS.length;
  const i = windows.findIndex(([a, b]) => p >= a && p < b);
  return i === -1 ? DRIVING : i;
}

function chapterAt(p) {
  const i = SEGMENTS.findIndex(([, end]) => p < end);
  return i === -1 ? CHAPTERS.length - 1 : i;
}

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const lerp = (a, b, t) => a + (b - a) * t;

/* The car cut-out (public/story-journey, built by scripts/build-story-assets.py) */
const CAR = {
  body: '/story-journey/dzire-body.webp',
  aspect: 799 / 288,
  rimRadius: 44 / 288, // of car height
  rimSize: '12.015%', // of car width
  rims: [
    { src: '/story-journey/dzire-rim-rear.webp', left: '12.45%', top: '61.86%' },
    { src: '/story-journey/dzire-rim-front.webp', left: '75.47%', top: '61.43%' },
  ],
};

// Car's left edge at drive progress t: 0 = just off-screen left, 1 = just off-screen right
const driveX = (t, W, CW) => lerp(-CW - W * 0.06, W * 1.06, t);

function carXAt(p, W, CW) {
  for (const [a, b] of TL.drives) {
    if (p > a && p < b) return driveX((p - a) / (b - a), W, CW);
  }
  return -CW - W; // parked off-screen between drives
}

// Right edge of scene k's reveal: it follows just behind the car's rear bumper
function revealEdgeAt(p, W, CW, k) {
  const [a, b] = TL.drives[k - 1];
  const t = (p - a) / (b - a);
  if (t <= 0) return 0;
  if (t >= 1) return W;
  return Math.min(W, Math.max(0, driveX(t, W, CW) + CW * 0.12));
}

const formatHMS = (s) => {
  const t = Math.max(0, Math.round(s));
  const hh = String(Math.floor(t / 3600)).padStart(2, '0');
  const mm = String(Math.floor((t % 3600) / 60)).padStart(2, '0');
  const ss = String(t % 60).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
};

const inr = (v) => `₹${Math.round(v).toLocaleString('en-IN')}`;

const scrollToBooking = (e) => {
  const target =
    document.getElementById('booking-widget') ||
    document.getElementById('booking-engine') ||
    document.getElementById('hero');
  if (!target) return;
  e.preventDefault();
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  if (window.location.hash !== '#booking-widget') {
    window.history.replaceState(null, '', '#booking-widget');
  }
};

const KEYFRAMES = `
@keyframes gr-story-grain{0%,100%{transform:translate(0,0)}20%{transform:translate(-4%,-6%)}40%{transform:translate(3%,-10%)}60%{transform:translate(8%,5%)}80%{transform:translate(-2%,7%)}}
@keyframes gr-story-sweep{0%{transform:translateX(-80%) skewX(-16deg)}100%{transform:translateX(320%) skewX(-16deg)}}
@keyframes gr-story-flare{0%,100%{opacity:.55;transform:scale(1)}50%{opacity:.95;transform:scale(1.08)}}
@keyframes gr-story-radar{to{transform:rotate(360deg)}}
@keyframes gr-story-scroll{0%{transform:translateY(0);opacity:1}75%{transform:translateY(9px);opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.gr-story-anim{animation:none!important}}
`;

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

/* ------------------------------------------------------------------ */
/* Hooks                                                               */
/* ------------------------------------------------------------------ */

function useHeaderHeight(fallback = 72) {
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

function useMediaQuery(query) {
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
function useTrackProgress(trackRef, stageRef, stickyTop) {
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

function useScramble(text, play, delay = 0) {
  const [out, setOut] = useState(text);
  useEffect(() => {
    if (!play) {
      setOut(text);
      return undefined;
    }
    const glyphs = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789₹#/';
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
          .map((ch, i) => (ch === ' ' || i < settled ? ch : glyphs[Math.floor(Math.random() * glyphs.length)]))
          .join('')
      );
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [text, play, delay]);
  return out;
}

/* ------------------------------------------------------------------ */
/* Stage layers                                                        */
/* ------------------------------------------------------------------ */

function SceneFx({ kind }) {
  if (kind === 'passing-light') {
    // Soft light bands sliding across the cabin: the cab is moving
    return (
      <div className="pointer-events-none absolute inset-0 overflow-hidden mix-blend-soft-light">
        <div className="gr-story-anim absolute inset-y-0 left-0 w-[35%] bg-gradient-to-r from-transparent via-white/70 to-transparent animate-[gr-story-sweep_4.2s_linear_infinite]" />
        <div className="gr-story-anim absolute inset-y-0 left-0 w-[18%] bg-gradient-to-r from-transparent via-white/50 to-transparent animate-[gr-story-sweep_2.9s_linear_1.3s_infinite]" />
      </div>
    );
  }
  if (kind === 'sun-right' || kind === 'sun-left') {
    const side = kind === 'sun-right' ? 'right-[4%] top-[2%]' : 'left-[0%] top-[18%]';
    return (
      <div
        className={`gr-story-anim pointer-events-none absolute ${side} h-[45%] w-[32%] rounded-full bg-[radial-gradient(closest-side,rgba(255,190,110,0.45),rgba(255,160,80,0.12),transparent)] mix-blend-screen animate-[gr-story-flare_6s_ease-in-out_infinite]`}
      />
    );
  }
  return null;
}

function Scene({ chapter, k, p, stageW, carW, reduce, isDesktop, load }) {
  const last = CHAPTERS.length - 1;
  const start = k === 0 ? 0 : TL.drives[k - 1][0];
  const end = k === last ? 1 : TL.drives[k][1];
  const scale = useTransform(p, [start, end], reduce ? [1.02, 1.02] : [k === 0 ? 1.2 : 1.14, 1]);
  const pan = useTransform(p, [start, end], reduce ? ['0%', '0%'] : ['1.5%', '-1.5%']);

  const wipe = k > 0 && !reduce;
  const edge = useTransform([p, stageW, carW], ([v, W, CW]) => (wipe ? revealEdgeAt(v, W, CW, k) : W));
  const wrapX = useTransform([edge, stageW], ([e, W]) => (wipe ? e - W : 0));
  const innerX = useTransform([edge, stageW], ([e, W]) => (wipe ? W - e : 0));

  const [a, b] = k === 0 ? [0, 1] : TL.drives[k - 1];
  // Reduced motion: plain cross-fade instead of the drive-through wipe
  const opacity = useTransform(p, [a, b], k > 0 && reduce ? [0, 1] : [1, 1]);
  const seam = useTransform(p, [a, a + 0.004, b - 0.004, b], wipe ? [0, 1, 1, 0] : [0, 0, 0, 0]);

  const focus = isDesktop ? chapter.focus.desktop : chapter.focus.mobile;

  return (
    <MotionDiv className="absolute inset-0 overflow-hidden will-change-transform" style={{ x: wrapX, opacity, zIndex: k }}>
      <MotionDiv className="absolute inset-0 will-change-transform" style={{ x: innerX }}>
        <MotionImg
          src={load ? chapter.image : undefined}
          alt=""
          decoding="async"
          draggable={false}
          className="absolute inset-0 h-full w-full select-none object-cover"
          style={{ scale, x: pan, objectPosition: focus, transformOrigin: focus }}
        />
        {!reduce && <SceneFx kind={chapter.fx} />}
      </MotionDiv>
      {wipe && (
        <MotionDiv className="pointer-events-none absolute inset-y-0 right-0 w-48" style={{ opacity: seam }}>
          <div className="absolute inset-0 bg-gradient-to-l from-[#0B132B]/70 via-[#0B132B]/20 to-transparent" />
          <div className="absolute inset-y-0 right-0 w-px bg-white/60 shadow-[0_0_28px_8px_rgba(76,141,255,0.5)]" />
        </MotionDiv>
      )}
    </MotionDiv>
  );
}

const STREAKS = [
  { top: '8%', width: '70%' },
  { top: '26%', width: '100%' },
  { top: '44%', width: '58%' },
  { top: '63%', width: '88%' },
  { top: '82%', width: '46%' },
];

function DriveCar({ p, stageW, carW, carRef, speed, load }) {
  const x = useTransform([p, stageW, carW], ([v, W, CW]) => carXAt(v, W, CW));
  // Rolling without slipping: angle = distance / radius
  const rotate = useTransform([x, carW], ([cx, CW]) => {
    const r = (CW / CAR.aspect) * CAR.rimRadius;
    return r > 0 ? (cx / r) * (180 / Math.PI) : 0;
  });

  return (
    <MotionDiv
      ref={carRef}
      aria-hidden="true"
      className="pointer-events-none absolute bottom-[132px] left-0 z-20 aspect-[799/288] h-[84px] will-change-transform sm:h-[110px] md:bottom-[30px] md:h-[clamp(110px,21vh,200px)]"
      style={{ x }}
    >
      {/* speed streaks trail behind the car, only while actually scrolling */}
      <MotionDiv className="absolute right-[90%] top-[16%] h-[58%] w-[80%]" style={{ opacity: speed }}>
        {STREAKS.map((s) => (
          <span
            key={s.top}
            className="absolute right-0 h-[2px] rounded-full bg-gradient-to-l from-white/80 via-[#4C8DFF]/50 to-transparent"
            style={{ top: s.top, width: s.width }}
          />
        ))}
      </MotionDiv>
      {/* headlight beam + lamp */}
      <div className="absolute left-[94%] top-[33%] h-[34%] w-[75%] bg-gradient-to-r from-[#FFF3D6]/55 via-[#FFF3D6]/15 to-transparent blur-[6px] [clip-path:polygon(0_40%,100%_0,100%_100%,0_60%)]" />
      <div className="absolute left-[91%] top-[40%] h-[14%] w-[7%] rounded-full bg-[#FFF6DE] opacity-80 blur-[6px]" />
      {/* tail light */}
      <div className="absolute left-0 top-[28%] h-[18%] w-[9%] rounded-full bg-[#FF3B3B]/60 blur-[10px]" />
      {/* ground shadow */}
      <div className="absolute -bottom-[4%] left-[3%] right-[3%] h-[16%] rounded-[50%] bg-black/70 blur-[8px]" />
      <img src={load ? CAR.body : undefined} alt="" decoding="async" draggable={false} className="absolute inset-0 h-full w-full select-none" />
      {CAR.rims.map((rim) => (
        <MotionImg
          key={rim.src}
          src={load ? rim.src : undefined}
          alt=""
          decoding="async"
          draggable={false}
          className="absolute aspect-square select-none"
          style={{ left: rim.left, top: rim.top, width: CAR.rimSize, rotate }}
        />
      ))}
    </MotionDiv>
  );
}

/* ------------------------------------------------------------------ */
/* HUD                                                                 */
/* ------------------------------------------------------------------ */

function LiveDot({ className = '' }) {
  return (
    <span className={`relative flex h-2 w-2 ${className}`}>
      <span className="gr-story-anim absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34D399] opacity-70" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
    </span>
  );
}

function SegmentBar({ p, i, className = '' }) {
  const [s, e] = SEGMENTS[i];
  const scaleX = useTransform(p, [s, e], [0, 1]);
  return (
    <span className={`relative block h-[3px] overflow-hidden rounded-full bg-white/20 ${className}`}>
      <MotionSpan className="absolute inset-0 origin-left rounded-full bg-white" style={{ scaleX }} />
    </span>
  );
}

function TopHud({ p, tab, onJump }) {
  const trip = useTransform(p, [TL.intro[1], TL.outro[0]], [0, 3 * 3600 + 42 * 60 + 18]);
  const tripText = useTransform(trip, formatHMS);
  const current = CHAPTERS[tab];
  const done = tab >= CHAPTERS.length;

  return (
    <div className="absolute inset-x-0 top-0 z-40 px-4 pt-3 md:px-8 md:pt-5 lg:px-12">
      {/* mobile: story-style segment bars */}
      <div className="flex gap-1.5 md:hidden" aria-hidden="true">
        {CHAPTERS.map((c, i) => (
          <SegmentBar key={c.step} p={p} i={i} className="flex-1" />
        ))}
      </div>

      <div className="mt-2.5 flex items-center justify-between gap-4 md:mt-0">
        <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/15 bg-[#0B132B]/50 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-white/85 md:backdrop-blur-md">
          <LiveDot />
          <span className="hidden sm:inline">{done ? 'Trip complete' : 'Live trip'} · GR-2481</span>
          <span className="sm:hidden">
            {current ? `${current.step}/0${CHAPTERS.length} · ${current.label}` : done ? 'Trip complete' : 'Live trip'}
          </span>
        </span>

        <nav aria-label="Story chapters" className="hidden flex-1 justify-center gap-5 md:flex lg:gap-8">
          {CHAPTERS.map((c, i) => (
            <button
              key={c.step}
              type="button"
              onClick={() => onJump(i)}
              aria-current={tab === i ? 'step' : undefined}
              aria-label={`Chapter ${c.step}: ${c.label}`}
              className="group flex w-[56px] cursor-pointer flex-col gap-2 text-left lg:w-[118px]"
            >
              <span
                className={`font-mono text-[10px] font-semibold uppercase tracking-[0.18em] transition-colors ${
                  tab === i ? 'text-white' : 'text-white/45 group-hover:text-white/80'
                }`}
              >
                {c.step}
                <span className="hidden lg:inline"> {c.label}</span>
              </span>
              <SegmentBar p={p} i={i} />
            </button>
          ))}
        </nav>

        <span className="shrink-0 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-white/60">
          <span className="hidden lg:inline">Trip time </span>
          <MotionSpan className="tabular-nums text-white">{tripText}</MotionSpan>
        </span>
      </div>
    </div>
  );
}

function Ruler({ p }) {
  const x = useTransform(p, (v) => `${v * 100}%`);
  const km = useTransform(p, [TL.intro[1], TL.outro[0]], [0, 124.6]);
  const kmText = useTransform(km, (v) => `${v.toFixed(1)} km`);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute bottom-[30px] left-8 right-[250px] z-10 hidden h-9 md:block lg:left-12">
      {CHAPTERS.map((c, i) => (
        <span
          key={c.step}
          className="absolute bottom-5 font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-white/50"
          style={{ left: `${TL.chapters[i][0] * 100}%` }}
        >
          <span className="text-[#9CC0FF]">{c.step}</span> {c.ruler}
        </span>
      ))}
      <div className="absolute inset-x-0 bottom-0 h-2 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.28)_0_1px,transparent_1px_9px)]" />
      <div className="absolute inset-x-0 bottom-0 h-3.5 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.5)_0_1px,transparent_1px_90px)]" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-white/25" />
      <MotionDiv className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[#4C8DFF]" style={{ scaleX: p }} />
      <MotionDiv className="absolute inset-x-0 bottom-0 h-full" style={{ x }}>
        <span className="absolute bottom-0 left-0 h-7 w-[2px] -translate-x-1/2 bg-[#4C8DFF] shadow-[0_0_14px_3px_rgba(76,141,255,0.8)]" />
        <MotionSpan className="absolute -top-3 left-2 whitespace-nowrap font-mono text-[10px] font-semibold tabular-nums text-[#9CC0FF]">
          {kmText}
        </MotionSpan>
      </MotionDiv>
    </div>
  );
}

/* ----------------------------- panels ----------------------------- */

function PanelShell({ label, status = 'Live', children }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-[#0B132B]/70 p-5 text-white shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] md:bg-[#0B132B]/55 md:backdrop-blur-md">
      <div className="mb-4 flex items-center justify-between font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-white/55">
        <span>{label}</span>
        <span className="flex items-center gap-1.5 text-[#34D399]">
          <LiveDot className="scale-75" />
          {status}
        </span>
      </div>
      {children}
    </div>
  );
}

function Compact({ children }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0B132B]/75 px-4 py-2.5 text-[13px] font-semibold text-white shadow-lg">
      <LiveDot />
      <div className="flex flex-wrap items-baseline gap-x-2">{children}</div>
    </div>
  );
}

function CheckRow({ lp, start, children }) {
  const opacity = useTransform(lp, [start, start + 0.1], [0.35, 1]);
  const scale = useTransform(lp, [start, start + 0.1], [0.3, 1]);
  const backgroundColor = useTransform(lp, [start, start + 0.1], ['rgba(255,255,255,0.1)', 'rgba(16,185,129,1)']);
  return (
    <MotionDiv className="flex items-center gap-2.5 text-[13px] font-medium text-white/90" style={{ opacity }}>
      <MotionSpan className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor }}>
        <MotionSpan className="flex" style={{ scale }}>
          <Check className="h-3 w-3" strokeWidth={3.5} />
        </MotionSpan>
      </MotionSpan>
      {children}
    </MotionDiv>
  );
}

function ArrivalPanel({ lp }) {
  const early = useTransform(lp, (v) => Math.round(clamp01(v / 0.6) * 15));
  return (
    <>
      <div className="hidden md:block">
        <PanelShell label="Pickup status">
          <div className="flex items-end gap-2">
            <MotionSpan className="text-6xl font-extrabold leading-none tabular-nums">{early}</MotionSpan>
            <span className="pb-1.5 text-sm font-semibold text-white/70">min early</span>
          </div>
          <div className="mt-5 space-y-2.5">
            <CheckRow lp={lp} start={0.12}>Chauffeur ID &amp; licence verified</CheckRow>
            <CheckRow lp={lp} start={0.38}>Cab sanitised, AC pre-cooled</CheckRow>
            <CheckRow lp={lp} start={0.64}>Luggage loaded by chauffeur</CheckRow>
          </div>
        </PanelShell>
      </div>
      <div className="md:hidden">
        <Compact>
          <span>
            <MotionSpan className="text-lg font-extrabold tabular-nums">{early}</MotionSpan> min early
          </span>
          <span className="text-white/60">· Chauffeur verified</span>
        </Compact>
      </div>
    </>
  );
}

function JourneyPanel({ lp }) {
  const temp = useTransform(lp, [0, 0.6], [34, 22]);
  const tempText = useTransform(temp, (v) => Math.round(v));
  const speed = useTransform(lp, [0.1, 0.65], [0, 80]);
  const speedText = useTransform(speed, (v) => Math.round(v));
  const gauge = useTransform(lp, [0.1, 0.65], [0, 80 / 120]);
  return (
    <>
      <div className="hidden md:block">
        <PanelShell label="Cabin & drive">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="flex items-start">
                <MotionSpan className="text-5xl font-extrabold leading-none tabular-nums">{tempText}</MotionSpan>
                <span className="ml-1 text-lg font-bold text-white/70">°C</span>
              </div>
              <p className="mt-1.5 text-xs text-white/60">Cabin · rapid AC</p>
            </div>
            <div>
              <div className="flex items-end gap-1">
                <MotionSpan className="text-5xl font-extrabold leading-none tabular-nums">{speedText}</MotionSpan>
                <span className="pb-1 text-xs font-bold text-white/70">km/h</span>
              </div>
              <p className="mt-1.5 text-xs text-white/60">Steady highway cruise</p>
            </div>
          </div>
          <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
            <MotionDiv className="h-full origin-left rounded-full bg-gradient-to-r from-[#10B981] to-[#4C8DFF]" style={{ scaleX: gauge }} />
          </div>
          <div className="mt-4 flex justify-between text-xs text-white/70">
            <span>
              Harsh braking <b className="text-[#34D399]">0</b>
            </span>
            <span>
              Phone calls <b className="text-[#34D399]">0</b>
            </span>
          </div>
        </PanelShell>
      </div>
      <div className="md:hidden">
        <Compact>
          <span>
            <MotionSpan className="text-lg font-extrabold tabular-nums">{tempText}</MotionSpan>°C cabin
          </span>
          <span className="text-white/60">
            · <MotionSpan className="tabular-nums">{speedText}</MotionSpan> km/h steady
          </span>
        </Compact>
      </div>
    </>
  );
}

function DestinationPanel({ lp }) {
  const dist = useTransform(lp, [0, 0.7], [18.4, 0]);
  const distText = useTransform(dist, (v) => v.toFixed(1));
  return (
    <>
      <div className="hidden md:block">
        <PanelShell label="Flight sync · radar" status="On time">
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-3.5 py-2.5">
            <div>
              <p className="font-mono text-[11px] font-bold tracking-widest text-white">AI 865</p>
              <p className="text-[11px] text-white/55">Terminal 3 · Departures</p>
            </div>
            <span className="rounded-full bg-[#10B981]/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#34D399]">On time</span>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <div>
              <div className="flex items-end gap-1.5">
                <MotionSpan className="text-5xl font-extrabold leading-none tabular-nums">{distText}</MotionSpan>
                <span className="pb-1 text-xs font-bold text-white/70">km</span>
              </div>
              <p className="mt-1.5 text-xs text-white/60">to your terminal curb</p>
            </div>
            <div className="relative h-16 w-16 overflow-hidden rounded-full border border-[#4C8DFF]/40 bg-[#4C8DFF]/5">
              <div className="absolute inset-3 rounded-full border border-[#4C8DFF]/25" />
              <div className="gr-story-anim absolute inset-0 animate-[gr-story-radar_2.4s_linear_infinite] bg-[conic-gradient(from_0deg,rgba(76,141,255,0.55),transparent_28%)]" />
              <span className="absolute left-[62%] top-[30%] h-1.5 w-1.5 rounded-full bg-[#34D399] shadow-[0_0_8px_2px_rgba(52,211,153,0.8)]" />
            </div>
          </div>
          <div className="mt-4 flex justify-between text-xs text-white/70">
            <span>
              Slow zones avoided <b className="text-white">2</b>
            </span>
            <span>
              Surge <b className="text-[#34D399]">₹0</b>
            </span>
          </div>
        </PanelShell>
      </div>
      <div className="md:hidden">
        <Compact>
          <span>
            <MotionSpan className="text-lg font-extrabold tabular-nums">{distText}</MotionSpan> km to T3
          </span>
          <span className="text-white/60">· AI 865 on time</span>
        </Compact>
      </div>
    </>
  );
}

const INVOICE = [
  { label: 'Base fare · 120 km × ₹18', value: 2160 },
  { label: 'Toll charges', value: 185 },
  { label: 'Driver allowance', value: 500 },
  { label: 'State tax', value: 0 },
  { label: 'GST @ 5%', value: 133 },
  { label: 'Hidden charges', value: 0, highlight: true },
];
const INVOICE_TOTAL = INVOICE.reduce((sum, row) => sum + row.value, 0);

function InvoiceRow({ lp, start, row }) {
  const opacity = useTransform(lp, [start, start + 0.08], [0, 1]);
  const x = useTransform(lp, [start, start + 0.08], [12, 0]);
  return (
    <MotionDiv
      className={`flex items-center justify-between text-[13px] ${row.highlight ? 'font-bold text-[#34D399]' : 'text-white/80'}`}
      style={{ opacity, x }}
    >
      <span>{row.label}</span>
      <span className="tabular-nums">{inr(row.value)}</span>
    </MotionDiv>
  );
}

function FarewellPanel({ lp }) {
  const total = useTransform(lp, [0.5, 0.75], [0, INVOICE_TOTAL]);
  const totalText = useTransform(total, inr);
  return (
    <>
      <div className="hidden md:block">
        <PanelShell label="GST invoice · #GR-2481" status="Sent">
          <div className="space-y-2">
            {INVOICE.map((row, i) => (
              <InvoiceRow key={row.label} lp={lp} start={0.05 + i * 0.08} row={row} />
            ))}
          </div>
          <div className="mt-3 flex items-end justify-between border-t border-dashed border-white/20 pt-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-white/60">Total paid</span>
            <MotionSpan className="text-3xl font-extrabold leading-none tabular-nums">{totalText}</MotionSpan>
          </div>
        </PanelShell>
      </div>
      <div className="md:hidden">
        <Compact>
          <span>
            Total <MotionSpan className="text-lg font-extrabold tabular-nums">{totalText}</MotionSpan>
          </span>
          <span className="text-[#34D399]">· ₹0 hidden charges</span>
        </Compact>
      </div>
    </>
  );
}

const PANELS = [ArrivalPanel, JourneyPanel, DestinationPanel, FarewellPanel];

function ChapterPanel({ index, p }) {
  const [a, b] = TL.chapters[index];
  const lp = useTransform(p, [a, a + (b - a) * 0.85], [0, 1]);
  const Panel = PANELS[index];
  return <Panel lp={lp} />;
}

/* ------------------------------------------------------------------ */
/* Copy                                                                */
/* ------------------------------------------------------------------ */

const copyContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.035, delayChildren: 0.2 } },
  exit: { transition: { staggerChildren: 0.008, staggerDirection: -1 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.2, ease: EASE } },
};
const wordUp = {
  hidden: { y: '110%' },
  show: { y: '0%', transition: { duration: 0.7, ease: EASE } },
  exit: { y: '-110%', transition: { duration: 0.22, ease: EASE } },
};

function ChapterCopy({ chapter }) {
  const words = chapter.heading.split(' ');
  return (
    <MotionDiv
      variants={copyContainer}
      initial="hidden"
      animate="show"
      exit="exit"
      className="absolute inset-x-0 bottom-0 px-4 md:max-w-[640px] md:px-8 lg:px-12"
    >
      <MotionDiv
        variants={fadeUp}
        className="font-black leading-none text-transparent [-webkit-text-stroke:1.5px_rgba(255,255,255,0.4)] text-[56px] md:text-[96px] lg:text-[112px]"
      >
        {chapter.step}
      </MotionDiv>
      <MotionDiv variants={fadeUp} className="mt-2 flex items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9CC0FF] md:text-[11px]">
        <span className="h-px w-8 bg-[#4C8DFF]" />
        {chapter.title}
      </MotionDiv>
      <h3 className="mt-3 text-[28px] font-extrabold leading-[1.08] tracking-tight text-white [text-shadow:0_2px_24px_rgba(11,19,43,0.55)] md:text-[40px] lg:text-[52px]">
        {words.map((word, i) => (
          <React.Fragment key={`${word}-${i}`}>
            <span className="-mb-[0.12em] inline-block overflow-hidden pb-[0.12em] align-top">
              <MotionSpan variants={wordUp} className="inline-block">
                {word}
              </MotionSpan>
            </span>{' '}
          </React.Fragment>
        ))}
      </h3>
      <MotionDiv variants={fadeUp} className="mt-4">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#34D399]/30 bg-[#10B981]/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#6EE7B7] backdrop-blur-sm sm:text-[11px]">
          <span aria-hidden="true">{chapter.badgeIcon}</span>
          {chapter.badge}
        </span>
      </MotionDiv>
      <MotionDiv variants={fadeUp} className="mt-4 max-w-[34rem] text-sm leading-relaxed text-white/80 md:text-[15px]">
        {chapter.description}
      </MotionDiv>
    </MotionDiv>
  );
}

function IntroCard({ p, onBegin }) {
  const opacity = useTransform(p, [TL.intro[1] * 0.45, TL.intro[1] * 0.95], [1, 0]);
  const y = useTransform(p, [0, TL.intro[1]], [0, -70]);
  const pointerEvents = useTransform(opacity, (o) => (o < 0.2 ? 'none' : 'auto'));
  return (
    <MotionDiv
      className="absolute inset-x-0 bottom-[136px] z-30 px-4 md:bottom-[120px] md:px-8 lg:px-12"
      style={{ opacity, y, pointerEvents }}
    >
      <p className="flex items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9CC0FF] md:text-[11px]">
        <span className="h-px w-8 bg-[#4C8DFF]" />
        The GoRido journey · 4 chapters
      </p>
      <h2
        id="customer-story-title"
        className="mt-4 max-w-4xl text-[40px] font-extrabold leading-[1.02] tracking-tight text-white [text-shadow:0_2px_30px_rgba(11,19,43,0.5)] md:text-[64px] lg:text-[80px]"
      >
        From Doorstep To Destination, <span className="whitespace-nowrap text-[#6FA0FF]">Worry-Free.</span>
      </h2>
      <p className="mt-4 max-w-xl text-sm text-white/75 md:text-base">
        Four moments every GoRido family remembers. Keep scrolling and ride along.
      </p>
      <button
        type="button"
        onClick={onBegin}
        className="mt-7 inline-flex cursor-pointer items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-white/70 hover:text-white"
      >
        <span className="flex h-8 w-5 justify-center rounded-full border border-white/40 pt-1.5">
          <span className="gr-story-anim h-1.5 w-1 rounded-full bg-white animate-[gr-story-scroll_1.6s_ease-in-out_infinite]" />
        </span>
        Scroll to start the ride
      </button>
    </MotionDiv>
  );
}

function WhatsAppIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 6.99c0 5.45-4.44 9.88-9.9 9.88zm8.41-18.3A11.81 11.81 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.49-8.41z" />
    </svg>
  );
}

const PROMISE = ['ON TIME, EVERY MILE.', 'HONEST, EVERY RUPEE.'];

function Outro({ active, reduce, onFocus }) {
  const line1 = useScramble(PROMISE[0], active && !reduce);
  const line2 = useScramble(PROMISE[1], active && !reduce, 220);
  const shown = `transition-all duration-700 ease-out ${active ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`;

  return (
    <div
      className={`absolute inset-x-0 bottom-[118px] top-16 z-30 flex items-center justify-center px-4 md:bottom-16 md:top-20 ${
        active ? '' : 'pointer-events-none'
      }`}
      onFocus={onFocus}
    >
      <div className="w-full max-w-5xl text-center">
        <p className={`${shown} flex items-center justify-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-[#9CC0FF] md:text-[11px]`}>
          <span className="h-px w-8 bg-[#4C8DFF]" />
          The GoRido promise
          <span className="h-px w-8 bg-[#4C8DFF]" />
        </p>
        <p className={`${shown} mt-4 font-black uppercase leading-[0.95] tracking-tight text-white text-[clamp(24px,6.6vw,84px)]`}>
          <span className="sr-only">{PROMISE.join(' ')}</span>
          <span aria-hidden="true" className="block whitespace-nowrap">
            {line1}
          </span>
          <span aria-hidden="true" className="block whitespace-nowrap text-[#6FA0FF]">
            {line2}
          </span>
        </p>

        <div className={`${shown} mt-8 md:mt-12`} style={{ transitionDelay: active ? '450ms' : '0ms' }}>
          <h3 className="text-xl font-extrabold tracking-tight text-white md:text-3xl">Convinced? Your Chauffeur Is Waiting</h3>
          <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <a
              href="#booking-widget"
              onClick={scrollToBooking}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#1D61F2] px-5 py-3.5 text-sm font-bold text-white shadow-[0_12px_30px_-8px_rgba(29,97,242,0.7)] transition hover:-translate-y-0.5 hover:bg-[#2C6EFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:px-7"
            >
              <Zap className="h-4 w-4" />
              Book Your Cab Now
              <span className="rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-semibold">Instant Confirm</span>
              <ArrowRight className="hidden h-4 w-4 sm:block" />
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-bold text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.55)] transition hover:-translate-y-0.5 hover:bg-[#1EBE5B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Chat On WhatsApp
            </a>
          </div>
          <p className="mt-5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
            Verified chauffeurs · Zero surge · Instant GST invoice
          </p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Main                                                                */
/* ------------------------------------------------------------------ */

export default function StoryScroller() {
  const reduce = useReducedMotion();
  const isDesktop = useMediaQuery('(min-width: 768px)');
  const headerH = useHeaderHeight();

  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const carRef = useRef(null);

  const { progress, entrance } = useTrackProgress(trackRef, stageRef, headerH);

  // Start loading every scene and the car well before the story reaches the screen: the layers
  // are clipped or parked off-screen until their moment, so native lazy-loading would start too late
  const [near, setNear] = useState(false);
  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof IntersectionObserver === 'undefined') {
      setNear(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: '1500px 0px' }
    );
    io.observe(track);
    return () => io.disconnect();
  }, []);
  const smooth = useSpring(progress, { stiffness: 140, damping: 30, mass: 0.6, restDelta: 0.00005 });
  const p = reduce ? progress : smooth;

  const [beat, setBeat] = useState(-1); // what the copy shows: -1 intro, chapter index, DRIVING, or outro
  const [panelBeat, setPanelBeat] = useState(-1);
  const [tab, setTab] = useState(-1); // which chapter the nav highlights
  useMotionValueEvent(p, 'change', (v) => {
    const nextBeat = beatAt(v);
    const nextPanel = beatAt(v, PANEL_WINDOWS);
    const nextTab = v < TL.intro[1] ? -1 : v >= OUTRO_AT ? CHAPTERS.length : chapterAt(v);
    setBeat((prev) => (prev === nextBeat ? prev : nextBeat));
    setPanelBeat((prev) => (prev === nextPanel ? prev : nextPanel));
    setTab((prev) => (prev === nextTab ? prev : nextTab));
  });

  // Stage + car size in px for the drive-through maths
  const stageW = useMotionValue(typeof window !== 'undefined' ? window.innerWidth : 1280);
  const carW = useMotionValue(isDesktop ? 480 : 240);
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    const measure = () => {
      stageW.set(stage.clientWidth);
      if (carRef.current) carW.set(carRef.current.offsetWidth);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    if (carRef.current) ro.observe(carRef.current);
    return () => ro.disconnect();
  }, [stageW, carW, reduce]);

  // Streaks behind the car only show while the page is actually moving
  const velocity = useVelocity(p);
  const speed = useTransform(velocity, (v) => clamp01(Math.abs(v) * 5));

  // Cinematic dim: darker for the title card and the closing statement
  const dim = useTransform(
    p,
    [0, TL.intro[1], TL.chapters[0][0] + 0.03, OUTRO_AT - 0.04, OUTRO_AT + 0.02],
    [0.6, 0.35, 0.08, 0.08, 0.8]
  );

  // The stage opens up from a rounded card as it slides in, and closes again at the very end
  const clipPath = useTransform([entrance, p], ([e, v]) => {
    const x = clamp01((v - 0.975) / 0.025);
    const top = 5 * (1 - e);
    const side = Math.max(3 * (1 - e), 2 * x);
    const bottom = 2.5 * x;
    const radius = Math.max(32 * (1 - e), 28 * x);
    return `inset(${top}% ${side}% ${bottom}% ${side}% round ${radius}px)`;
  });

  const scrollToProgress = useCallback(
    (target) => {
      const track = trackRef.current;
      const stage = stageRef.current;
      if (!track || !stage) return;
      const top = track.getBoundingClientRect().top + window.scrollY - headerH;
      window.scrollTo({
        top: top + target * (track.offsetHeight - stage.offsetHeight),
        behavior: reduce ? 'auto' : 'smooth',
      });
    },
    [headerH, reduce]
  );

  const jumpToChapter = useCallback(
    (i) => {
      const [a, b] = TL.chapters[i];
      scrollToProgress(a + (b - a) * 0.3);
    },
    [scrollToProgress]
  );

  // Keyboard users tabbing into the CTA get scrolled to it
  const revealOutro = useCallback(() => {
    if (beat !== CHAPTERS.length) scrollToProgress(mid(TL.outro));
  }, [beat, scrollToProgress]);

  const unitVh = isDesktop ? 65 : 55;
  const asChapter = (b) => (b !== DRIVING && b >= 0 && b < CHAPTERS.length ? b : null);
  const chapterIndex = asChapter(beat);
  const panelIndex = asChapter(panelBeat);

  return (
    <section
      id="customer-story"
      aria-labelledby="customer-story-title"
      className="relative bg-[#F8FAFC] font-['Plus_Jakarta_Sans',sans-serif]"
      style={{ '--story-top': `${headerH}px`, '--story-scroll': `${Math.round(TL.units * unitVh)}vh` }}
    >
      <style>{KEYFRAMES}</style>

      {/* Full story for screen readers and search engines */}
      <div className="sr-only">
        <p>The GoRido customer journey in four chapters.</p>
        <ol>
          {CHAPTERS.map((c) => (
            <li key={c.step}>
              <h3>
                {c.step}. {c.title}: {c.heading}
              </h3>
              <p>{c.badge}</p>
              <p>{c.description}</p>
            </li>
          ))}
        </ol>
      </div>

      <div
        ref={trackRef}
        className="relative h-[calc(var(--story-scroll)+100vh-var(--story-top))] supports-[height:100svh]:h-[calc(var(--story-scroll)+100svh-var(--story-top))]"
      >
        <div
          ref={stageRef}
          className="sticky top-[var(--story-top)] h-[calc(100vh-var(--story-top))] overflow-hidden supports-[height:100svh]:h-[calc(100svh-var(--story-top))]"
        >
          <MotionDiv className="absolute inset-0 overflow-hidden bg-[#0B132B]" style={{ clipPath }}>
            {/* Scenes */}
            <div aria-hidden="true" className="absolute inset-0">
              {CHAPTERS.map((chapter, k) => (
                <Scene
                  key={chapter.step}
                  chapter={chapter}
                  k={k}
                  p={p}
                  stageW={stageW}
                  carW={carW}
                  reduce={reduce}
                  isDesktop={isDesktop}
                  load={near}
                />
              ))}
            </div>

            {/* Grade: readability gradients, vignette, dim, grain */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
              <div className="absolute inset-x-0 top-0 h-[28%] bg-gradient-to-b from-[#0B132B]/75 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 h-[65%] bg-gradient-to-t from-[#0B132B] via-[#0B132B]/60 to-transparent" />
              <div className="absolute inset-y-0 left-0 hidden w-[60%] bg-gradient-to-r from-[#0B132B]/70 to-transparent md:block" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(7,13,31,0.55))]" />
              <MotionDiv className="absolute inset-0 bg-[#0B132B]" style={{ opacity: dim }} />
              <div
                className="gr-story-anim absolute -inset-1/2 opacity-[0.06] animate-[gr-story-grain_1.2s_steps(5)_infinite]"
                style={{ backgroundImage: GRAIN }}
              />
            </div>

            {!reduce && <DriveCar p={p} stageW={stageW} carW={carW} carRef={carRef} speed={speed} load={near} />}

            <Ruler p={p} />

            {/* Copy */}
            <IntroCard p={p} onBegin={() => jumpToChapter(0)} />

            {/* Old and new copy/panels cross-fade in place (no "wait" mode: it can stick on fast flings) */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-[136px] z-30 md:bottom-[112px]">
              <AnimatePresence>
                {chapterIndex !== null && <ChapterCopy key={CHAPTERS[chapterIndex].step} chapter={CHAPTERS[chapterIndex]} />}
              </AnimatePresence>
            </div>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 top-[70px] z-30 md:left-auto md:right-8 md:top-[92px] md:w-[320px] lg:bottom-[104px] lg:right-10 lg:top-auto"
            >
              <AnimatePresence>
                {panelIndex !== null && (
                  <MotionDiv
                    key={panelIndex}
                    className="absolute inset-x-0 top-0 lg:bottom-0 lg:top-auto"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE, delay: 0.2 } }}
                    exit={{ opacity: 0, y: -12, transition: { duration: 0.2 } }}
                  >
                    <ChapterPanel index={panelIndex} p={p} />
                  </MotionDiv>
                )}
              </AnimatePresence>
            </div>

            <Outro active={beat === CHAPTERS.length} reduce={reduce} onFocus={revealOutro} />

            <TopHud p={p} tab={tab} onJump={jumpToChapter} />
          </MotionDiv>
        </div>
      </div>
    </section>
  );
}
