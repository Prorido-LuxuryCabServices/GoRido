import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { JOURNEY_CHAPTERS, SAMPLE_INVOICE_TOTAL, SAMPLE_TRIP } from '../data/journeyStory';
import {
  clamp01,
  formatHMS,
  inr,
  lerp,
  useHeaderHeight,
  useInViewport,
  useMediaQuery,
  useScramble,
  useScrollAutoplay,
  useTrackProgress,
} from './story/storyKit';
import StoryCtas from './story/StoryCtas';
import AutoplaySkip from './story/AutoplaySkip';
import { MAP_H, WAYPOINTS, drawMapFrame, pointAt, renderBaseMap } from './story/routeMap';

/*
 * Service-page story: the four journey chapters told as one outstation round trip
 * (Delhi → Agra → Delhi) on a tilted night map. The section pins while the page scrolls through a tall track; scroll progress
 * drives the cab along the route, the camera, the chapter copy + photo callouts, the trip
 * readouts and the closing CTA. The map is a canvas redrawn per frame, and per-frame values
 * are written straight to the DOM, so React only re-renders when a chapter changes.
 */

const PLACES = ['Pickup · Home, Delhi', 'Yamuna Expressway', 'Agra · Driver waits', 'Back home · Delhi'];
const NOTES = [
  '✓ Driver name, mobile & car number sent 1 hour before pickup',
  '✓ AC cabin · steady highway driving · stops when you need',
  '✓ Same car, same driver for the drive back',
  `✓ ₹${SAMPLE_TRIP.perKm}/km × ${SAMPLE_TRIP.km} km + driver + GST · tolls at actuals`,
];
const PROMISE = ['THERE AND BACK,', 'CLEAR EVERY RUPEE.'];

/* ------------------------------------------------------------------ */
/* Timeline: every beat is a slice of the 0..1 scroll progress         */
/* ------------------------------------------------------------------ */

const TL = (() => {
  const segments = [['intro', 0.8], ['c0', 1], ['d0', 0.8], ['c1', 1], ['d1', 0.8], ['c2', 1], ['d2', 0.8], ['c3', 1], ['outro', 1.2]];
  let t = 0;
  const spans = {};
  segments.forEach(([name, len]) => {
    spans[name] = [t, (t += len)];
  });
  Object.keys(spans).forEach((name) => {
    spans[name] = spans[name].map((v) => v / t);
  });
  return { ...spans, units: t };
})();

const at = ([a, b], f) => a + (b - a) * f;
const local = (p, [a, b]) => clamp01((p - a) / (b - a));
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

const CHAPTER_SPANS = [TL.c0, TL.c1, TL.c2, TL.c3];
const DRIVES = [TL.d0, TL.d1, TL.d2];
const OUTRO_AT = at(TL.outro, 0.3);

// Autoplay tour: [timeline units, glide ms, hold ms] — each chapter stays readable for ~5 s
const AUTOPLAY_STOPS = [
  [1.4, 2800, 2200], [2.6, 2300, 0],
  [3.1, 1400, 2200], [4.4, 2300, 0],
  [4.9, 1400, 2200], [6.2, 2400, 0],
  [6.7, 1300, 2400], [8.0, 2400, 2800],
];

// A chapter's copy shows from just before the cab reaches its stop until the cab drives off again
const COPY_WINDOWS = CHAPTER_SPANS.map((span, k) => [
  k === 0 ? at(TL.c0, 0.1) : at(DRIVES[k - 1], 0.85),
  k < DRIVES.length ? at(DRIVES[k], 0.1) : TL.outro[0],
]);
const chapterAt = (p) => COPY_WINDOWS.findIndex(([a, b]) => p >= a && p < b);

// Route fraction (0 = home, 1 = Agra): quick (eased) during drives, a slow creep while a chapter
// is read. The last drive is the return leg, back along the same road to the door.
const ROUTE_KEYS = [
  [TL.c0[0], 0],
  [TL.c0[1], 0.02],
  [TL.d0[1], WAYPOINTS[1].r],
  [TL.c1[1], 0.47],
  [TL.d1[1], WAYPOINTS[2].r],
  [TL.c2[1], 1],
  [TL.d2[1], 0],
];
const RETURN_FROM = TL.c2[1];
// Share of the whole round trip done (0..1): out to Agra is the first half, the drive back the second
const tripShare = (p, r) => (p > RETURN_FROM ? 1 - r / 2 : r / 2);
function routeAt(p) {
  if (p <= ROUTE_KEYS[0][0]) return 0;
  for (let i = 1; i < ROUTE_KEYS.length; i++) {
    const [pa, ra] = ROUTE_KEYS[i - 1];
    const [pb, rb] = ROUTE_KEYS[i];
    if (p <= pb) {
      const t = (p - pa) / (pb - pa || 1);
      const isDrive = DRIVES.some(([a]) => Math.abs(a - pa) < 1e-9);
      return lerp(ra, rb, isDrive ? easeInOut(t) : t);
    }
  }
  // after the return leg the cab stays parked at home
  return ROUTE_KEYS[ROUTE_KEYS.length - 1][1];
}

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

// the live canvas is larger than the stage so the tilted plane still reaches the stage's edges
const MAP_OVERSCAN_X = 2.05;
const MAP_OVERSCAN_Y = 1.85;
const MAP_ORIGIN_Y = 0.68; // tilt pivot, as a fraction of the canvas height (lower = higher horizon)

function layoutFor(W, H, compact, phone) {
  // keep clear of the site's fixed bottom bar (phones) and the floating helpdesk button
  const reserve = phone ? 124 : 88;
  if (compact) {
    const photoTop = 58;
    const photoH = Math.round(Math.min(H * 0.18, W * 0.45));
    return { compact, W, H, reserve, photo: { left: 16, top: photoTop, width: W - 32, height: photoH }, anchor: [W / 2, photoTop + photoH - 2] };
  }
  const side = Math.round(W * 0.045);
  const tripBottom = Math.max(Math.round(H * 0.07), reserve);
  const tripH = 176;
  let photoW = Math.min(W * 0.3, 420);
  let photoH = photoW / 1.55;
  const photoTop = Math.round(H * 0.1);
  const room = H - photoTop - tripBottom - tripH - 18;
  if (photoH > room) {
    photoH = Math.max(120, room);
    photoW = photoH * 1.55;
  }
  return {
    compact,
    W,
    H,
    reserve,
    side,
    photo: { right: side, top: photoTop, width: photoW, height: photoH },
    anchor: [W - side - photoW + 14, photoTop + photoH - 2],
    copy: { left: side, bottom: Math.round(H * 0.12), width: Math.min(W * 0.38, 520) },
    trip: { right: side, bottom: tripBottom, width: Math.min(W * 0.3, 420) },
    focus: [W * 0.56, H * 0.62],
  };
}

const CSS = `
.rms-track{position:relative;height:calc(var(--rms-scroll) + 100vh - var(--rms-top))}
.rms-stage{position:sticky;top:var(--rms-top);height:calc(100vh - var(--rms-top));overflow:hidden}
@supports (height:100svh){.rms-track{height:calc(var(--rms-scroll) + 100svh - var(--rms-top))}.rms-stage{height:calc(100svh - var(--rms-top))}}
.rms-frame{position:absolute;inset:0;overflow:hidden;background:#060C1F;color:#fff}
.rms-map{position:absolute;left:0;top:0;will-change:transform}
.rms-fog{position:absolute;inset:0;pointer-events:none;background:linear-gradient(#060C1F 0%,rgba(6,12,31,.85) 12%,rgba(6,12,31,0) 38%),radial-gradient(120% 90% at 50% 60%,transparent 55%,rgba(4,8,22,.75) 100%)}
.rms-shade{position:absolute;inset:0 auto 0 0;width:58%;pointer-events:none;background:linear-gradient(90deg,rgba(6,12,31,.92) 0%,rgba(6,12,31,.7) 45%,transparent 100%)}
.rms-intro-shade{position:absolute;inset:0;pointer-events:none;background:linear-gradient(to top,rgba(6,12,31,.92) 0%,rgba(6,12,31,.6) 38%,transparent 72%)}
.rms-block{grid-area:1/1}
.rms-block>*{opacity:0;transform:translateY(24px);transition:opacity .5s cubic-bezier(.22,1,.36,1),transform .7s cubic-bezier(.22,1,.36,1);transition-delay:calc(var(--i)*70ms)}
.rms-block[data-state=on]>*{opacity:1;transform:none}
.rms-block[data-state=gone]>*{opacity:0;transform:translateY(-14px);transition-duration:.25s;transition-delay:0ms}
.rms-photo{position:absolute;margin:0;overflow:hidden;border-radius:22px;background:#0B132B;box-shadow:0 30px 70px -20px rgba(0,0,0,.8),0 0 0 1px rgba(255,255,255,.12);opacity:0;transform:translateY(18px) scale(.92);transform-origin:0 100%;transition:opacity .45s,transform .6s cubic-bezier(.22,1,.36,1);pointer-events:none}
.rms-photo.is-on{opacity:1;transform:none}
.rms-photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity .35s}
.rms-sheet{position:absolute;left:0;right:0;bottom:0;border-radius:26px 26px 0 0;background:rgba(9,16,38,.95);border-top:1px solid rgba(255,255,255,.1);box-shadow:0 -20px 50px -10px rgba(0,0,0,.6);transform:translateY(105%);transition:transform .6s cubic-bezier(.22,1,.36,1)}
.rms-sheet.is-on{transform:none}
.rms-sheet:before{content:'';position:absolute;left:50%;top:9px;width:38px;height:4px;margin-left:-19px;border-radius:4px;background:rgba(255,255,255,.22)}
.rms-dim{position:absolute;inset:0;pointer-events:none;background:radial-gradient(70% 60% at 50% 55%,rgba(6,12,31,.55),rgba(6,12,31,.92));opacity:0;transition:opacity .6s}
.rms-outro{opacity:0;pointer-events:none;transition:opacity .6s}
.rms-outro.is-on{opacity:1;pointer-events:auto}
.rms-dim.is-on{opacity:1}
.rms-late{opacity:0;transform:translateY(16px);transition:opacity .6s .35s,transform .7s .35s cubic-bezier(.22,1,.36,1)}
.rms-outro.is-on .rms-late{opacity:1;transform:none}
@media (prefers-reduced-motion:reduce){.rms-frame,.rms-frame *{transition-duration:1ms!important;transition-delay:0ms!important;animation:none!important}}
`;

function LiveDot() {
  return (
    <span className="relative flex h-2 w-2">
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#34D399] opacity-70" style={{ willChange: 'transform, opacity' }} />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
    </span>
  );
}

function TripStats({ etaRef, kmRef, compact }) {
  const box = `rounded-xl bg-white/5 ${compact ? 'px-2.5 py-2' : 'px-3 py-2.5'}`;
  const value = `block font-['Outfit',sans-serif] font-extrabold tracking-tight tabular-nums ${compact ? 'text-base' : 'text-[22px]'}`;
  const label = `font-mono uppercase tracking-[0.16em] text-white/50 ${compact ? 'text-[8px]' : 'text-[9.5px]'}`;
  return (
    <div className={`grid grid-cols-3 ${compact ? 'gap-1.5' : 'mt-3.5 gap-2.5'}`}>
      <div className={box}>
        <b ref={etaRef} className={value}>
          0
        </b>
        <span className={label}>hrs</span>
      </div>
      <div className={box}>
        <b ref={kmRef} className={value}>
          0
        </b>
        <span className={label}>of {SAMPLE_TRIP.km} km</span>
      </div>
      <div className={box}>
        <b className={value}>{inr(SAMPLE_INVOICE_TOTAL)}</b>
        <span className={label}>Incl. GST &amp; tolls</span>
      </div>
    </div>
  );
}

function ChapterBlock({ chapter, state, compact }) {
  return (
    <div className="rms-block" data-state={state}>
      <p style={{ '--i': 0 }} className="font-mono text-[11px] font-bold tracking-[0.1em] text-[#4C8DFF]">
        {chapter.step} / 04 — {chapter.label.toUpperCase()}
      </p>
      <h3
        style={{ '--i': 1 }}
        className={`mt-2.5 font-['Outfit',sans-serif] font-extrabold leading-[1.04] tracking-[-0.025em] text-white ${
          compact ? 'text-[22px]' : 'text-[clamp(28px,3.4vw,44px)]'
        }`}
      >
        {chapter.heading}
      </h3>
      <div style={{ '--i': 2 }} className="mt-3.5">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#34D399]/30 bg-[#10B981]/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#6EE7B7] sm:text-[11px]">
          <span aria-hidden="true">{chapter.badgeIcon}</span>
          {chapter.badge}
        </span>
      </div>
      <p
        style={{ '--i': 3 }}
        className={`mt-3 leading-relaxed text-white/75 ${compact ? 'line-clamp-3 text-[13px]' : 'text-[15px]'}`}
      >
        {chapter.description}
      </p>
    </div>
  );
}

function Outro({ active, reduce, bookingTargetId, onFocus }) {
  const line1 = useScramble(PROMISE[0], active && !reduce);
  const line2 = useScramble(PROMISE[1], active && !reduce, 220);
  return (
    <div
      className={`rms-outro absolute inset-x-0 bottom-[var(--rms-reserve)] top-14 z-30 flex items-center justify-center px-4 text-center ${
        active ? 'is-on' : ''
      }`}
      onFocus={onFocus}
    >
      <div className="w-full max-w-5xl">
        <p className="flex items-center justify-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[#9CC0FF] md:text-[11px]">
          <span className="hidden h-px w-8 bg-[#4C8DFF] sm:block" />
          Round trip complete · {SAMPLE_TRIP.km} km · 0 surprises
          <span className="hidden h-px w-8 bg-[#4C8DFF] sm:block" />
        </p>
        <p className="mt-4 font-['Outfit',sans-serif] text-[clamp(28px,5.4vw,80px)] font-black uppercase leading-[0.94] tracking-[-0.035em] text-white">
          <span className="sr-only">{PROMISE.join(' ')}</span>
          <span aria-hidden="true" className="block whitespace-nowrap">
            {line1}
          </span>
          <span aria-hidden="true" className="block whitespace-nowrap text-[#4C8DFF]">
            {line2}
          </span>
        </p>
        <div className="rms-late mt-8 md:mt-10">
          <h3 className="font-['Outfit',sans-serif] text-xl font-bold tracking-tight text-white md:text-3xl">
            Convinced? Your Driver Is Waiting
          </h3>
          <StoryCtas bookingTargetId={bookingTargetId} className="mt-6" />
          <p className="mt-5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-white/45">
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

export default function RouteMapStory({ bookingTargetId = 'booking-widget' }) {
  const reduce = useReducedMotion();
  const headerH = useHeaderHeight();
  const compact = useMediaQuery('(max-width: 899px)');
  const phone = useMediaQuery('(max-width: 767px)'); // the site's fixed bottom bar shows below md

  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const frameRef = useRef(null);
  const canvasRef = useRef(null);
  const introRef = useRef(null);
  const introShadeRef = useRef(null);
  const shadeRef = useRef(null);
  const wireRef = useRef(null);
  const wireLineRef = useRef(null);
  const wireDotRef = useRef(null);
  const tripRef = useRef(null);
  const etaRef = useRef(null);
  const kmRef = useRef(null);
  const clockRef = useRef(null);
  const sheetRef = useRef(null);
  const sheetHeight = useRef(0);
  const baseMap = useRef(null);

  const { progress, entrance } = useTrackProgress(trackRef, stageRef, headerH);

  // The first scroll plays the story by itself, then glides on to this page's booking form
  const autoplayTargets = useMemo(() => [bookingTargetId, 'booking-widget'], [bookingTargetId]);
  const autoplay = useScrollAutoplay({
    trackRef,
    stageRef,
    stickyTop: headerH,
    stops: AUTOPLAY_STOPS,
    totalUnits: TL.units,
    targetIds: autoplayTargets,
    enabled: !reduce,
  });
  // load photos + draw the base map well before the story arrives; animate only while it is on screen
  const near = useInViewport(trackRef, { rootMargin: '1500px 0px', once: true });
  const onScreen = useInViewport(trackRef, { rootMargin: '150px 0px' });

  const [size, setSize] = useState({ W: 0, H: 0 });
  const [copy, setCopy] = useState({ active: -1, prev: -1 });
  const [outro, setOutro] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    const measure = () =>
      setSize((s) => (s.W === stage.clientWidth && s.H === stage.clientHeight ? s : { W: stage.clientWidth, H: stage.clientHeight }));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(stage);
    return () => ro.disconnect();
  }, []);

  // the phone bottom sheet's height decides where the map's focus sits
  useEffect(() => {
    const sheet = sheetRef.current;
    if (!sheet) return undefined;
    const ro = new ResizeObserver(() => {
      sheetHeight.current = sheet.offsetHeight;
    });
    ro.observe(sheet);
    return () => ro.disconnect();
  }, [compact, size.W]);

  // the static city is drawn once, off the critical path
  useEffect(() => {
    if (!near || baseMap.current) return undefined;
    const build = () => {
      if (!baseMap.current) baseMap.current = renderBaseMap(window.innerWidth < 900 ? 0.6 : 0.85);
    };
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(build, { timeout: 800 });
      return () => window.cancelIdleCallback(id);
    }
    const id = window.setTimeout(build, 60);
    return () => window.clearTimeout(id);
  }, [near]);

  // render loop
  useEffect(() => {
    const { W, H } = size;
    const canvas = canvasRef.current;
    if (!onScreen || !near || !W || !canvas) return undefined;
    if (!baseMap.current) baseMap.current = renderBaseMap(compact ? 0.6 : 0.85);
    const base = baseMap.current;
    const L = layoutFor(W, H, compact, phone);
    const g = canvas.getContext('2d');

    const cw = Math.round(W * MAP_OVERSCAN_X);
    const ch = Math.round(H * MAP_OVERSCAN_Y);
    const dpr = Math.max(0.5, Math.min(window.devicePixelRatio || 1, compact ? 1.5 : 1.25, Math.sqrt(10e6 / (cw * ch))));
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);
    canvas.style.width = `${cw}px`;
    canvas.style.height = `${ch}px`;
    const originX = cw / 2;
    const originY = ch * MAP_ORIGIN_Y;
    canvas.style.transformOrigin = `${originX}px ${originY}px`;

    const perspective = compact ? 700 : 1000;
    const seen = { copy: -2, outro: null, started: null };

    const renderFrame = (p, time) => {
      const r = routeAt(p);
      const returning = p > RETURN_FROM;
      const onRoute = pointAt(r);
      // on the way back the cab faces home
      const car = returning ? { ...onRoute, angle: onRoute.angle + Math.PI } : onRoute;
      const share = tripShare(p, r);
      // 0 = city overview (intro/outro), 1 = following the cab; reduced motion keeps the static overview
      const inTrip = easeInOut(local(p, [at(TL.intro, 0.4), at(TL.c0, 0.2)])) * (1 - easeInOut(local(p, [TL.outro[0], at(TL.outro, 0.35)])));
      const follow = reduce ? 0 : inTrip;
      const driving = DRIVES.reduce((m, d) => Math.max(m, Math.sin(Math.PI * local(p, d))), 0);

      // camera: city overview <-> following the cab in a tilted navigation view
      let focus = L.focus;
      if (L.compact) {
        const photoBottom = L.photo.top + L.photo.height;
        const sheetTop = H - (sheetHeight.current || H * 0.52);
        focus = [W / 2, Math.max(photoBottom + 40, (photoBottom + sheetTop) / 2)];
      }
      const overviewZoom = L.compact ? (H / MAP_H) * 1.05 : Math.min(W / 3000, H / 1500) * 1.05;
      const zoom = lerp(overviewZoom, (L.compact ? 0.72 : 1.05) * (1 - 0.18 * driving), follow);
      const tilt = lerp(0, L.compact ? 48 : 54, follow);
      const focusX = lerp(W / 2, focus[0], follow);
      const focusY = lerp(H / 2, focus[1], follow);
      const camX = lerp(L.compact ? 1500 : 1650, car.x, follow);
      const camY = lerp(L.compact ? 1050 : 1000, car.y, follow);
      const tiltCss = `perspective(${perspective}px) rotateX(${tilt}deg)`;
      canvas.style.transform = `translate3d(${focusX - originX}px, ${focusY - originY}px, 0) ${tiltCss}`;

      drawMapFrame(g, {
        base,
        width: cw,
        height: ch,
        dpr,
        originX,
        originY,
        camX,
        camY,
        zoom,
        travelled: p >= TL.d1[1] ? 1 : r,
        backHome: p >= TL.d2[1],
        car,
        time,
        pulses: !reduce,
      });

      // the stage opens up from a rounded card as it slides in, and closes again at the very end
      const e = entrance.get();
      const x = clamp01((p - 0.975) / 0.025);
      const inset = Math.max(3 * (1 - e), 2 * x);
      frameRef.current.style.clipPath = `inset(${5 * (1 - e)}% ${inset}% ${2.5 * x}% ${inset}% round ${Math.max(32 * (1 - e), 28 * x)}px)`;

      const introOpacity = String(1 - local(p, [at(TL.intro, 0.35), at(TL.intro, 0.9)]));
      introRef.current.style.opacity = introOpacity;
      introShadeRef.current.style.opacity = introOpacity;
      introRef.current.style.transform = `translate3d(0, ${-40 * local(p, TL.intro)}px, 0)`;
      if (shadeRef.current) shadeRef.current.style.opacity = String(inTrip);
      if (tripRef.current) {
        tripRef.current.style.opacity = String(local(p, [at(TL.intro, 0.7), TL.c0[0]]) * (1 - local(p, [TL.outro[0], at(TL.outro, 0.2)])));
      }
      etaRef.current.textContent = String(Math.round(share * SAMPLE_TRIP.hours));
      kmRef.current.textContent = String(Math.round(share * SAMPLE_TRIP.km));
      // same trip clock as the homepage story: 13:00:00 when the family is back home
      clockRef.current.textContent = formatHMS(share * SAMPLE_TRIP.hours * 3600);

      // chapter state (React re-renders only when these change)
      const want = chapterAt(p);
      if (want !== seen.copy) {
        seen.copy = want;
        setCopy((c) => (c.active === want ? c : { active: want, prev: c.active }));
      }
      const showOutro = p >= OUTRO_AT;
      if (showOutro !== seen.outro) {
        seen.outro = showOutro;
        setOutro(showOutro);
      }
      const isStarted = p >= at(TL.intro, 0.85) && p < TL.outro[0];
      if (isStarted !== seen.started) {
        seen.started = isStarted;
        setStarted(isStarted);
      }

      // dashed connector from the photo callout to its stop on the tilted map
      if (want >= 0) {
        const stop = pointAt(WAYPOINTS[want].r);
        const v = new DOMMatrix(tiltCss).transformPoint(new DOMPoint((stop.x - camX) * zoom, (stop.y - camY) * zoom, 0, 1));
        const sx = v.x / v.w + focusX;
        const sy = v.y / v.w + focusY;
        const line = wireLineRef.current;
        line.setAttribute('x1', L.anchor[0]);
        line.setAttribute('y1', L.anchor[1]);
        line.setAttribute('x2', sx);
        line.setAttribute('y2', sy);
        wireDotRef.current.setAttribute('cx', sx);
        wireDotRef.current.setAttribute('cy', sy);
        wireRef.current.style.opacity = '1';
      } else {
        wireRef.current.style.opacity = '0';
      }
    };

    let raf = 0;
    let smooth = progress.get();
    let lastP = -1;
    let lastE = -1;
    let frameNo = 0;
    const tick = (now) => {
      raf = requestAnimationFrame(tick);
      const target = progress.get();
      smooth = reduce ? target : smooth + (target - smooth) * 0.14;
      if (Math.abs(target - smooth) < 1e-5) smooth = target;
      const e = entrance.get();
      frameNo += 1;
      const moved = Math.abs(smooth - lastP) > 1e-6 || e !== lastE;
      // while idle only the waypoint pulses animate: ~30fps is plenty (none with reduced motion)
      if (!moved && (reduce || frameNo % 2)) return;
      lastP = smooth;
      lastE = e;
      renderFrame(smooth, now / 1000);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onScreen, near, size, compact, phone, reduce, progress, entrance]);

  const scrollToProgress = useCallback(
    (target) => {
      const track = trackRef.current;
      const stage = stageRef.current;
      if (!track || !stage) return;
      const top = track.getBoundingClientRect().top + window.scrollY - headerH;
      window.scrollTo({ top: top + target * (track.offsetHeight - stage.offsetHeight), behavior: reduce ? 'auto' : 'smooth' });
    },
    [headerH, reduce]
  );

  // keyboard users tabbing into the CTA get scrolled to it
  const revealOutro = useCallback(() => {
    if (!outro) scrollToProgress(at(TL.outro, 0.6));
  }, [outro, scrollToProgress]);

  const L = size.W ? layoutFor(size.W, size.H, compact, phone) : null;
  const shownPhoto = copy.active >= 0 ? copy.active : Math.max(copy.prev, 0);
  const blockState = (k) => (k === copy.active ? 'on' : k === copy.prev ? 'gone' : 'off');
  const blocks = JOURNEY_CHAPTERS.map((chapter, k) => (
    <ChapterBlock key={chapter.step} chapter={chapter} state={blockState(k)} compact={compact} />
  ));

  return (
    <section
      id="journey-map"
      aria-labelledby="journey-map-title"
      className="relative z-10 font-['Plus_Jakarta_Sans',sans-serif]"
      style={{
        '--rms-top': `${headerH}px`,
        '--rms-scroll': `${Math.round(TL.units * (compact ? 55 : 62))}vh`,
        '--rms-reserve': `${L ? L.reserve : 88}px`,
      }}
    >
      <style>{CSS}</style>

      {/* Full story for screen readers and search engines */}
      <div className="sr-only">
        <p>A GoRido outstation round trip from Delhi to Agra and back, in four chapters.</p>
        <ol>
          {JOURNEY_CHAPTERS.map((c) => (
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

      <div ref={trackRef} className="rms-track">
        <div ref={stageRef} className="rms-stage">
          <div ref={frameRef} className="rms-frame">
            <canvas ref={canvasRef} className="rms-map" aria-hidden="true" />
            <div className="rms-fog" aria-hidden="true" />
            {!compact && <div ref={shadeRef} className="rms-shade" style={{ opacity: 0 }} aria-hidden="true" />}
            <div ref={introShadeRef} className="rms-intro-shade z-[15]" aria-hidden="true" />
            <svg ref={wireRef} className="pointer-events-none absolute inset-0 z-10 h-full w-full" style={{ opacity: 0 }} aria-hidden="true">
              <line ref={wireLineRef} stroke="rgba(156,192,255,0.9)" strokeWidth="1.6" strokeDasharray="5 4" />
              <circle ref={wireDotRef} r="3.5" fill="#9CC0FF" />
            </svg>

            {/* HUD */}
            <div className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-4 pt-3 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-white/70 md:px-8 md:pt-5">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0B132B]/60 px-3 py-1.5">
                <LiveDot />
                {outro ? 'Trip complete' : 'Journey Preview'} · {SAMPLE_TRIP.id}
              </span>
              <div className="flex flex-col items-end gap-1.5 shrink-0">
                <span>
                  Trip time{' '}
                  <b ref={clockRef} className="font-bold tabular-nums text-white">
                    00:00:00
                  </b>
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

            {/* Intro */}
            <div
              ref={introRef}
              className="absolute left-[clamp(18px,5vw,64px)] right-4 z-20 max-w-[760px]"
              style={{ bottom: compact ? (L ? L.reserve + 40 : 164) : '14%' }}
            >
              <p className="flex items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-[#9CC0FF] md:text-[11px]">
                <span className="h-px w-7 bg-[#4C8DFF]" />
                The GoRido journey · Delhi to Agra and back
              </p>
              <h2
                id="journey-map-title"
                className="mt-4 font-['Outfit',sans-serif] text-[clamp(40px,6.2vw,88px)] font-extrabold leading-[0.98] tracking-[-0.035em] text-white"
              >
                Every mile,
                <br />
                <span className="text-[#4C8DFF]">on the map.</span>
              </h2>
              <p className="mt-4 max-w-[520px] text-sm text-white/70 md:text-base">
                Follow one family's round trip from Delhi to Agra and back. Keep scrolling to start the trip.
              </p>
            </div>

            {L && (
              <figure
                className={`rms-photo z-20 ${copy.active >= 0 ? 'is-on' : ''}`}
                style={{ ...L.photo, borderRadius: compact ? 16 : 22 }}
                aria-hidden="true"
              >
                {JOURNEY_CHAPTERS.map((c, k) => (
                  <img
                    key={c.step}
                    src={near ? c.image : undefined}
                    alt=""
                    decoding="async"
                    draggable={false}
                    style={{ opacity: k === shownPhoto ? 1 : 0 }}
                  />
                ))}
                <figcaption className="absolute left-3 top-3 rounded-full border border-white/15 bg-[#060C1F]/75 px-2.5 py-1.5 font-mono text-[9.5px] font-bold uppercase tracking-[0.18em] text-white">
                  {JOURNEY_CHAPTERS[shownPhoto].step} · {PLACES[shownPhoto]}
                </figcaption>
              </figure>
            )}

            {L &&
              (compact ? (
                <div ref={sheetRef} className={`rms-sheet z-20 ${started ? 'is-on' : ''}`} style={{ paddingBottom: L.reserve }} aria-hidden="true">
                  <div className="grid px-[18px] pt-7">{blocks}</div>
                  <div className="mx-4 mt-4">
                    <TripStats etaRef={etaRef} kmRef={kmRef} compact />
                  </div>
                </div>
              ) : (
                <>
                  <div className="absolute z-20 grid" style={L.copy} aria-hidden="true">
                    {blocks}
                  </div>
                  <div
                    ref={tripRef}
                    className="absolute z-20 rounded-3xl border border-white/10 bg-[#0B132B]/75 p-4 backdrop-blur-md"
                    style={{ ...L.trip, opacity: 0 }}
                    aria-hidden="true"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div>
                        <div className="font-['Outfit',sans-serif] text-[15px] font-bold">{SAMPLE_TRIP.vehicle}</div>
                        <div className="mt-0.5 font-mono text-[11px] text-white/55">{SAMPLE_TRIP.route} · AC · 4 seats + boot</div>
                      </div>
                      <span className="whitespace-nowrap rounded-full bg-[#10B981]/15 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#6EE7B7]">
                        ✓ Verified
                      </span>
                    </div>
                    <TripStats etaRef={etaRef} kmRef={kmRef} />
                    <p className="mt-3 min-h-4 font-mono text-xs font-semibold text-[#6EE7B7]">
                      {copy.active >= 0 ? NOTES[copy.active] : ''}
                    </p>
                  </div>
                </>
              ))}

            <Outro active={outro} reduce={reduce} bookingTargetId={bookingTargetId} onFocus={revealOutro} />
            <AutoplaySkip
              visible={autoplay.playing}
              onSkip={autoplay.skip}
              className="left-4 md:left-[4.5%]"
              style={{ bottom: compact ? (L ? L.reserve - 50 : 74) : 24 }}
            />
            <div className={`rms-dim z-[25] ${outro ? 'is-on' : ''}`} aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
