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
import { ArrowDown, Check, Sparkles, Zap } from 'lucide-react';
import { JOURNEY_CHAPTERS, SAMPLE_INVOICE, SAMPLE_TRIP } from '../data/journeyStory';
import {
  clamp01,
  formatHMS,
  inr,
  lerp,
  scrollToTarget,
  useHeaderHeight,
  useInViewport,
  useScrollAutoplay,
  useMediaQuery,
  useScramble,
  useTrackProgress,
} from './story/storyKit';
import StoryCtas from './story/StoryCtas';
import AutoplaySkip from './story/AutoplaySkip';

const MotionDiv = motion.div;
const MotionImg = motion.img;
const MotionSpan = motion.span;

/*
 * Customer Journey story — a pinned, scroll-scrubbed "film" in four chapters.
 *
 * One sticky stage stays on screen while the page scrolls through a tall track.
 * Scroll progress (0 → 1) drives everything: a slow camera move on each scene,
 * a white sedan that drives across between chapters and pulls the next scene in
 * behind it (wheels spin with scroll), live trip readouts, a timeline ruler and a
 * closing statement + CTA.
 */

const EASE = [0.22, 1, 0.36, 1];

// Per-scene extras on top of the shared chapter copy: ruler label, photo focus point, ambient effect
const SCENE_EXTRAS = [
  { ruler: 'Pickup', focus: { desktop: '50% 35%', mobile: '60% 50%' }, fx: 'sun-right' },
  { ruler: 'Highway', focus: { desktop: '50% 40%', mobile: '62% 50%' }, fx: 'passing-light' },
  { ruler: 'Agra & back', focus: { desktop: '50% 55%', mobile: '50% 60%' }, fx: 'none' },
  { ruler: 'Home', focus: { desktop: '50% 35%', mobile: '40% 50%' }, fx: 'sun-left' },
];

const CHAPTERS = JOURNEY_CHAPTERS.map((chapter, i) => ({ ...chapter, ...SCENE_EXTRAS[i] }));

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

// Autoplay tour: [timeline units, glide ms, hold ms] — each chapter stays readable for ~5 s
const AUTOPLAY_STOPS = [
  [0.98, 2600, 1800], [1.36, 1100, 0], [2.02, 2300, 0],
  [2.6, 2000, 1800], [2.86, 1000, 0], [3.52, 2300, 0],
  [4.1, 2000, 1800], [4.36, 1000, 0], [5.02, 2300, 0],
  [5.62, 2300, 2000], [5.86, 1000, 0], [6.45, 1800, 2800],
];
const AUTOPLAY_TARGETS = ['hero', 'booking-widget', 'booking-engine'];

// How far along the sample round trip we are: the meter starts once the bags are loaded (end of
// chapter 1) and the family is back at their door (490 km, 13 hrs) at the end of chapter 3
const TRIP_START_AT = TL.chapters[0][1];
const TRIP_DONE_AT = TL.chapters[2][1];
const tripAt = (v) => clamp01((v - TRIP_START_AT) / (TRIP_DONE_AT - TRIP_START_AT));
const TRIP_SECONDS = SAMPLE_TRIP.hours * 3600;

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

const KEYFRAMES = `
@keyframes gr-story-grain{0%,100%{transform:translate(0,0)}20%{transform:translate(-4%,-6%)}40%{transform:translate(3%,-10%)}60%{transform:translate(8%,5%)}80%{transform:translate(-2%,7%)}}
@keyframes gr-story-sweep{0%{transform:translateX(-80%) skewX(-16deg)}100%{transform:translateX(320%) skewX(-16deg)}}
@keyframes gr-story-flare{0%,100%{opacity:.55;transform:scale(1)}50%{opacity:.95;transform:scale(1.08)}}
@keyframes gr-story-scroll{0%{transform:translateY(0);opacity:1}75%{transform:translateY(9px);opacity:0}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.gr-story-anim{animation:none!important}}
`;

const GRAIN =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";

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
  const currentSrc = load ? chapter.image : undefined;

  return (
    <MotionDiv className="absolute inset-0 overflow-hidden will-change-transform" style={{ x: wrapX, opacity, zIndex: k }}>
      <MotionDiv className="absolute inset-0 will-change-transform" style={{ x: innerX }}>
        <MotionImg
          src={currentSrc}
          width={isDesktop ? 1920 : 800}
          height={isDesktop ? 1080 : 1200}
          fetchPriority={k === 0 ? 'high' : undefined}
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
      <img src={load ? CAR.body : undefined} width="799" height="288" alt="" decoding="async" draggable={false} className="absolute inset-0 h-full w-full select-none" />
      {CAR.rims.map((rim) => (
        <MotionImg
          key={rim.src}
          src={load ? rim.src : undefined}
          width="100"
          height="100"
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
  const trip = useTransform(p, (v) => tripAt(v) * TRIP_SECONDS);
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
          <span className="hidden sm:inline">{done ? 'Trip complete' : 'Journey Preview'} · {SAMPLE_TRIP.id}</span>
          <span className="sm:hidden">
            {current ? `${current.step}/0${CHAPTERS.length} · ${current.label}` : done ? 'Trip complete' : 'Journey Preview'}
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

        <div className="flex flex-col items-end gap-1.5 shrink-0">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-white/60">
            <span className="hidden lg:inline">Trip time </span>
            <MotionSpan className="tabular-nums text-white">{tripText}</MotionSpan>
          </span>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('open-quick-lead', { detail: { tripType: 'outstation_roundtrip', pickupCity: 'Delhi NCR' } }))}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-white/20 bg-[#0B132B]/85 hover:bg-[#1D61F2] text-white text-[10px] font-semibold tracking-wider uppercase transition shadow-md cursor-pointer backdrop-blur-md hover:scale-105 active:scale-95"
            aria-label="Quick Lead Quote"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <Sparkles size={11} className="text-amber-400" />
            <span>Quick Quote</span>
          </button>
        </div>
      </div>
    </div>
  );
}

function Ruler({ p }) {
  const x = useTransform(p, (v) => `${v * 100}%`);
  const km = useTransform(p, (v) => tripAt(v) * SAMPLE_TRIP.km);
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
  // counts down to the pickup time: the car is at the gate before 6:00 AM
  const toGo = useTransform(lp, (v) => Math.round((1 - clamp01(v / 0.6)) * 10));
  return (
    <>
      <div className="hidden md:block">
        <PanelShell label="Pickup · 6:00 AM" status="At your gate">
          <div className="flex items-end gap-2">
            <MotionSpan className="text-6xl font-extrabold leading-none tabular-nums">{toGo}</MotionSpan>
            <span className="pb-1.5 text-sm font-semibold text-white/70">min to pickup</span>
          </div>
          <div className="mt-5 space-y-2.5">
            <CheckRow lp={lp} start={0.12}>Driver name, mobile &amp; car number sent</CheckRow>
            <CheckRow lp={lp} start={0.38}>Verified driver, in uniform</CheckRow>
            <CheckRow lp={lp} start={0.64}>Bags loaded by the driver</CheckRow>
          </div>
        </PanelShell>
      </div>
      <div className="md:hidden">
        <Compact>
          <span>
            <MotionSpan className="text-lg font-extrabold tabular-nums">{toGo}</MotionSpan> min to pickup
          </span>
          <span className="text-white/60">· Driver verified</span>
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
              <p className="mt-1.5 text-xs text-white/60">Cabin · AC on</p>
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

function RoundTripPanel({ p }) {
  // in step with the distance ruler: out to the destination, then back home
  const covered = useTransform(p, (v) => SAMPLE_TRIP.km * tripAt(v));
  const coveredText = useTransform(covered, (v) => Math.round(v));
  const back = useTransform(covered, (v) => v > SAMPLE_TRIP.km / 2);
  const legText = useTransform(back, (b) => (b ? `Heading home to ${SAMPLE_TRIP.from}` : `On the way to ${SAMPLE_TRIP.to}`));
  const bar = useTransform(p, (v) => tripAt(v));
  return (
    <>
      <div className="hidden md:block">
        <PanelShell label={`Round trip · ${SAMPLE_TRIP.route}`} status="On route">
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-3.5 py-2.5">
            <div>
              <p className="text-[13px] font-bold text-white">{SAMPLE_TRIP.vehicle}</p>
              <MotionSpan className="block text-[11px] text-white/55">{legText}</MotionSpan>
            </div>
            <span className="rounded-full bg-[#10B981]/15 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#34D399]">Same driver</span>
          </div>
          <div className="mt-4 flex items-end gap-1.5">
            <MotionSpan className="text-5xl font-extrabold leading-none tabular-nums">{coveredText}</MotionSpan>
            <span className="pb-1 text-xs font-bold text-white/70">of {SAMPLE_TRIP.km} km</span>
          </div>
          <div className="relative mt-4 h-1.5 overflow-hidden rounded-full bg-white/10">
            <MotionDiv className="h-full origin-left rounded-full bg-gradient-to-r from-[#4C8DFF] to-[#10B981]" style={{ scaleX: bar }} />
            <span className="absolute left-1/2 top-0 h-full w-px bg-white/40" />
          </div>
          <div className="mt-2 flex justify-between font-mono text-[10px] font-semibold uppercase tracking-[0.15em] text-white/55">
            <span>{SAMPLE_TRIP.from}</span>
            <span>{SAMPLE_TRIP.to}</span>
            <span>{SAMPLE_TRIP.from}</span>
          </div>
        </PanelShell>
      </div>
      <div className="md:hidden">
        <Compact>
          <span>
            <MotionSpan className="text-lg font-extrabold tabular-nums">{coveredText}</MotionSpan> of {SAMPLE_TRIP.km} km
          </span>
          <span className="text-white/60">· {SAMPLE_TRIP.route}</span>
        </Compact>
      </div>
    </>
  );
}

const ROW_FADE = 0.08;
const rowStart = (i) => 0.05 + i * ROW_FADE;
// share of each row already on screen (0..1), in step with its fade-in
const rowShown = (v, i) => clamp01((v - rowStart(i)) / ROW_FADE);

function InvoiceRow({ lp, start, row }) {
  const opacity = useTransform(lp, [start, start + ROW_FADE], [0, 1]);
  const x = useTransform(lp, [start, start + ROW_FADE], [12, 0]);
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
  // the total always adds up the rows shown so far, so it can never disagree with them
  const total = useTransform(lp, (v) => SAMPLE_INVOICE.reduce((sum, row, i) => sum + row.value * rowShown(v, i), 0));
  const totalText = useTransform(total, inr);
  return (
    <>
      <div className="hidden md:block">
        <PanelShell label={`Your invoice · #${SAMPLE_TRIP.id}`} status="Paid">
          <div className="space-y-2">
            {SAMPLE_INVOICE.map((row, i) => (
              <InvoiceRow key={row.label} lp={lp} start={rowStart(i)} row={row} />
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
          <span className="text-[#34D399]">· every line itemised</span>
        </Compact>
      </div>
    </>
  );
}

const PANELS = [ArrivalPanel, JourneyPanel, RoundTripPanel, FarewellPanel];

function ChapterPanel({ index, p }) {
  const [a, b] = TL.chapters[index];
  const lp = useTransform(p, [a, a + (b - a) * 0.85], [0, 1]);
  const Panel = PANELS[index];
  return <Panel lp={lp} p={p} />;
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
        There And Back, <span className="whitespace-nowrap text-[#6FA0FF]">Worry-Free.</span>
      </h2>
      <p className="mt-4 max-w-xl text-sm text-white/75 md:text-base">
        One family's day trip from Delhi to Agra and back, with a GoRido cab and driver. Scroll and ride along.
      </p>
      <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
        {/* The story opens the homepage, so booking stays one tap away */}
        <a
          href="#hero"
          onClick={(e) => scrollToTarget(e, ['hero', 'booking-widget', 'booking-engine'])}
          className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-[#1D61F2] px-5 py-3 text-sm font-bold text-white shadow-[0_12px_30px_-8px_rgba(29,97,242,0.7)] transition hover:-translate-y-0.5 hover:bg-[#2C6EFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <Zap className="h-4 w-4" />
          Book a cab
          <ArrowDown className="h-4 w-4" />
        </a>
        <button
          type="button"
          onClick={onBegin}
          className="inline-flex cursor-pointer items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-white/70 hover:text-white"
        >
          <span className="flex h-8 w-5 justify-center rounded-full border border-white/40 pt-1.5">
            <span className="gr-story-anim h-1.5 w-1 rounded-full bg-white animate-[gr-story-scroll_1.6s_ease-in-out_infinite]" />
          </span>
          Scroll to start the ride
        </button>
      </div>
    </MotionDiv>
  );
}

const PROMISE = ['THERE AND BACK,', 'CLEAR EVERY RUPEE.'];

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
          <h3 className="text-xl font-extrabold tracking-tight text-white md:text-3xl">Convinced? Your Driver Is Waiting</h3>
          <StoryCtas bookingTargetId="hero" className="mt-6" />
          <p className="mt-5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">
            Verified drivers · Per-km fares · Round trips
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

  // The first scroll plays the story by itself, then glides on to the booking form
  const autoplay = useScrollAutoplay({
    trackRef,
    stageRef,
    stickyTop: headerH,
    stops: AUTOPLAY_STOPS,
    totalUnits: TL.units,
    targetIds: AUTOPLAY_TARGETS,
    enabled: !reduce,
  });

  // Start loading every scene and the car well before the story reaches the screen: the layers
  // are clipped or parked off-screen until their moment, so native lazy-loading would start too late
  const near = useInViewport(trackRef, { rootMargin: '1500px 0px', once: true });
  const [scrolledOrIdle, setScrolledOrIdle] = useState(false);
  useEffect(() => {
    const handleScrollOrIdle = () => setScrolledOrIdle(true);
    window.addEventListener('scroll', handleScrollOrIdle, { passive: true, once: true });
    window.addEventListener('touchstart', handleScrollOrIdle, { passive: true, once: true });
    const timer = setTimeout(handleScrollOrIdle, 4000);
    return () => {
      window.removeEventListener('scroll', handleScrollOrIdle);
      window.removeEventListener('touchstart', handleScrollOrIdle);
      clearTimeout(timer);
    };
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
      className="relative bg-[#0B132B] font-['Plus_Jakarta_Sans',sans-serif]"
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
                  load={k === 0 ? true : (near && scrolledOrIdle)}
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

            <AutoplaySkip visible={autoplay.playing} onSkip={autoplay.skip} className="bottom-[72px] left-4 md:left-8 lg:left-12" />
          </MotionDiv>
        </div>
      </div>
    </section>
  );
}
