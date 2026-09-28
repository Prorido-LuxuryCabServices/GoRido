import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useScroll, useSpring, useMotionValueEvent, useReducedMotion } from 'motion/react';
import { ArrowRight, Zap } from 'lucide-react';

const MotionDiv = motion.div;
const MotionImg = motion.img;

const WHATSAPP_URL =
  'https://wa.me/919873041678?text=' +
  encodeURIComponent('Hello GoRido! I would like to book a cab. Please share availability and fare.');

const BEATS = [
  {
    step: '01',
    label: 'Arrival',
    title: 'The On-Time Arrival & Chauffeur',
    badgeIcon: '🟢',
    badge: 'Verified Chauffeur • Zero Delay Guarantee',
    heading: 'Your Ride Arrives 15 Mins Early, Stress Arrives Never',
    description:
      'Meet your verified, commercially-licensed driver in a spotless, sanitized cab. Polite greeting, assistance with heavy luggage, and zero cancellation anxiety.',
    image: '/story-journey/step1-arrival.jpg',
    alt: 'Uniformed GoRido chauffeur loading a family’s luggage into the boot of a white sedan outside their home',
  },
  {
    step: '02',
    label: 'Journey',
    title: 'The Peaceful Family Journey',
    badgeIcon: '❄️',
    badge: 'Chilled Rapid AC • Safe Highway Driving',
    heading: 'Comfort Designed For The People Who Matter Most',
    description:
      'Smooth, controlled cruising at safe highway speeds. No harsh braking, no unsolicited phone calls, clean cabin air, and family-first comfort all the way.',
    image: '/story-journey/step2-comfort.jpg',
    alt: 'Happy Indian family relaxing in the back seat of an air-conditioned cab, child smiling out of the window',
  },
  {
    step: '03',
    label: 'Destination',
    title: 'Reaching The Destination & Return',
    badgeIcon: '✈️',
    badge: 'Automated Radar Flight Sync • Zero Surge',
    heading: 'Right On Schedule, Every Single Mile',
    description:
      'Whether catching an early 5:00 AM flight at Terminal 3 or reaching your outstation getaway, we track flight schedules and traffic telemetry to ensure you never miss a moment.',
    image: '/story-journey/step3-destination.jpg',
    alt: 'Family arriving on time at the airport terminal, relieved and smiling',
  },
  {
    step: '04',
    label: 'Farewell',
    title: 'The Happy Farewell & Total Peace of Mind',
    badgeIcon: '🛡️',
    badge: '100% Transparent Tariff • Instant GST Invoice',
    heading: 'Honest Billing, Fond Goodbyes',
    description:
      'What you see is exactly what you pay. Tolls, state tax, and driver allowance crystal clear with instant digital receipt. Step out with a smile.',
    image: '/story-journey/step4-farewell.jpg',
    alt: 'Passenger shaking hands with the chauffeur while holding a phone showing an instant digital receipt',
  },
];

const CARD =
  'rounded-3xl border border-[#E2E8F0] bg-white/90 backdrop-blur-md shadow-[0_20px_40px_-15px_rgba(29,97,242,0.08)]';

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

function WhatsAppIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 6.99c0 5.45-4.44 9.88-9.9 9.88zm8.41-18.3A11.81 11.81 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.49-8.41z" />
    </svg>
  );
}

function Badge({ beat }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#047857]">
      <span aria-hidden="true">{beat.badgeIcon}</span>
      {beat.badge}
    </span>
  );
}

/* Step indicators 01–04 with a progress rail. `progress` is 0..1 across the whole story. */
function Stepper({ active, progress, onSelect }) {
  return (
    <div>
      <div className="relative h-1 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
        <MotionDiv
          className="absolute inset-y-0 left-0 rounded-full bg-[#1D61F2]"
          style={{ width: progress }}
        />
      </div>
      <ol className="mt-3 grid grid-cols-4 gap-2" aria-label="Customer journey steps">
        {BEATS.map((beat, i) => {
          const isActive = i === active;
          const isDone = i < active;
          return (
            <li key={beat.step}>
              <button
                type="button"
                onClick={() => onSelect(i)}
                aria-current={isActive ? 'step' : undefined}
                className="group flex w-full cursor-pointer flex-col items-start text-left"
              >
                <span
                  className={`text-sm font-extrabold tabular-nums transition-colors ${
                    isActive ? 'text-[#1D61F2]' : isDone ? 'text-[#0F172A]' : 'text-slate-400 group-hover:text-slate-600'
                  }`}
                >
                  {beat.step}
                </span>
                <span
                  className={`text-[11px] font-semibold uppercase tracking-wider transition-colors ${
                    isActive ? 'text-[#0F172A]' : 'text-slate-400 group-hover:text-slate-600'
                  }`}
                >
                  {beat.label}
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Desktop: tall track + sticky stage, active beat driven by scroll  */
/* ---------------------------------------------------------------- */
function DesktopStory() {
  const trackRef = useRef(null);
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: trackRef, offset: ['start start', 'end end'] });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });
  const [progressWidth, setProgressWidth] = useState('0%');

  useMotionValueEvent(smoothProgress, 'change', (v) => {
    setProgressWidth(`${Math.min(100, Math.max(0, v * 100))}%`);
  });

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const next = Math.min(BEATS.length - 1, Math.floor(v * BEATS.length));
    setActive((prev) => {
      if (prev !== next) setDirection(next > prev ? 1 : -1);
      return next;
    });
  });

  const goTo = useCallback((i) => {
    const track = trackRef.current;
    if (!track) return;
    const scrollable = track.offsetHeight - window.innerHeight;
    const top = track.getBoundingClientRect().top + window.scrollY;
    // Land in the middle of the beat's scroll segment
    const y = top + scrollable * ((i + 0.5) / BEATS.length);
    window.scrollTo({ top: y, behavior: reduceMotion ? 'auto' : 'smooth' });
  }, [reduceMotion]);

  // Preload every beat image so the crossfade never flashes an empty frame
  useEffect(() => {
    BEATS.forEach((b) => {
      const img = new Image();
      img.src = b.image;
    });
  }, []);

  const beat = BEATS[active];
  const slide = reduceMotion ? 0 : 40;

  return (
    // 4 beats × ~90vh of scroll distance, plus the sticky stage's own height
    <div ref={trackRef} className="relative" style={{ height: `calc(${BEATS.length * 90}vh + 100vh - 5rem)` }}>
      <div className="sticky top-20 flex h-[calc(100vh-5rem)] items-center">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-12 items-center gap-10 px-8 xl:gap-14 xl:px-12">
          {/* Copy card */}
          <div className="col-span-5">
            <div className={`${CARD} p-8 xl:p-10`}>
              <Stepper active={active} progress={progressWidth} onSelect={goTo} />

              <div className="relative mt-8 min-h-[300px] xl:min-h-[290px]" aria-live="polite">
                <AnimatePresence mode="wait" initial={false} custom={direction}>
                  <MotionDiv
                    key={beat.step}
                    custom={direction}
                    initial={{ opacity: 0, y: direction * slide }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: direction * -slide }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#1D61F2]">
                      Step {beat.step} — {beat.title}
                    </p>
                    <h3 className="mt-3 text-3xl xl:text-[34px] font-extrabold leading-[1.15] tracking-tight text-[#0B132B]">
                      {beat.heading}
                    </h3>
                    <div className="mt-4">
                      <Badge beat={beat} />
                    </div>
                    <p className="mt-5 text-[15px] leading-relaxed text-slate-600">{beat.description}</p>
                  </MotionDiv>
                </AnimatePresence>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="col-span-7">
            <div className="relative aspect-[16/10] max-h-[calc(100vh-10rem)] w-full overflow-hidden rounded-3xl border border-[#E2E8F0] bg-slate-100 shadow-[0_20px_40px_-15px_rgba(29,97,242,0.18)]">
              <AnimatePresence initial={false} custom={direction}>
                <MotionImg
                  key={beat.image}
                  src={beat.image}
                  alt={beat.alt}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * (reduceMotion ? 0 : 60), scale: reduceMotion ? 1 : 1.04 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: direction * -(reduceMotion ? 0 : 60) }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 h-full w-full object-cover"
                  draggable={false}
                />
              </AnimatePresence>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B132B]/55 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <span className="rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-bold text-[#0F172A] backdrop-blur-md">
                  {beat.title}
                </span>
                <span className="text-5xl font-black tabular-nums leading-none text-white/90">{beat.step}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Mobile / tablet: swipeable snap strip synced to the stepper       */
/* ---------------------------------------------------------------- */
function MobileStory() {
  const stripRef = useRef(null);
  const [active, setActive] = useState(0);

  const onScroll = useCallback(() => {
    const strip = stripRef.current;
    if (!strip) return;
    const cards = Array.from(strip.children);
    const center = strip.scrollLeft + strip.clientWidth / 2;
    let closest = 0;
    let best = Infinity;
    cards.forEach((card, i) => {
      const d = Math.abs(card.offsetLeft + card.offsetWidth / 2 - center);
      if (d < best) {
        best = d;
        closest = i;
      }
    });
    setActive(closest);
  }, []);

  const goTo = useCallback((i) => {
    const strip = stripRef.current;
    const card = strip?.children[i];
    if (!card) return;
    strip.scrollTo({ left: card.offsetLeft - (strip.clientWidth - card.offsetWidth) / 2, behavior: 'smooth' });
  }, []);

  const progress = `${((active + 1) / BEATS.length) * 100}%`;

  return (
    <div>
      <div className="px-4 sm:px-8">
        <Stepper active={active} progress={progress} onSelect={goTo} />
      </div>
      <div
        ref={stripRef}
        onScroll={onScroll}
        className="no-scrollbar mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-6 sm:px-8"
        role="region"
        aria-roledescription="carousel"
        aria-label="GoRido customer journey"
      >
        {BEATS.map((beat, i) => (
          <article
            key={beat.step}
            aria-label={`Step ${beat.step} of ${BEATS.length}`}
            className={`${CARD} w-[86%] max-w-[440px] shrink-0 snap-center overflow-hidden transition-[opacity,transform] duration-500 ${
              i === active ? 'opacity-100' : 'scale-[0.97] opacity-70'
            }`}
          >
            <div className="relative aspect-[16/10] bg-slate-100">
              <img
                src={beat.image}
                alt={beat.alt}
                loading={i === 0 ? 'eager' : 'lazy'}
                className="h-full w-full object-cover"
                draggable={false}
              />
              <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-xs font-extrabold tabular-nums text-[#1D61F2] backdrop-blur-md">
                {beat.step}
              </span>
            </div>
            <div className="p-5">
              <Badge beat={beat} />
              <h3 className="mt-3 text-xl font-extrabold leading-snug tracking-tight text-[#0B132B]">{beat.heading}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{beat.description}</p>
            </div>
          </article>
        ))}
      </div>
      <p className="px-4 text-center text-xs font-medium text-slate-400 sm:px-8">Swipe to follow the journey →</p>
    </div>
  );
}

function useIsDesktop() {
  const query = '(min-width: 1024px)';
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(query).matches : false
  );
  useEffect(() => {
    const mql = window.matchMedia(query);
    const update = () => setIsDesktop(mql.matches);
    mql.addEventListener('change', update);
    return () => mql.removeEventListener('change', update);
  }, []);
  return isDesktop;
}

/* ---------------------------------------------------------------- */
/* CTA bridge                                                        */
/* ---------------------------------------------------------------- */
function CtaBridge() {
  return (
    <div className="mx-auto mt-10 max-w-5xl px-4 sm:px-8 lg:-mt-10">
      <div className="relative overflow-hidden rounded-3xl bg-[#0B132B] px-6 py-10 text-center shadow-[0_30px_60px_-20px_rgba(29,97,242,0.35)] sm:px-12 sm:py-12">
        <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#1D61F2]/40 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-[#10B981]/20 blur-3xl" />
        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
            Chauffeurs available now
          </span>
          <h3 className="mt-4 text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
            Convinced? Your Chauffeur Is Waiting
          </h3>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-300 sm:text-base">
            Instant confirmation, verified drivers and a fully itemised fare before you pay.
          </p>
          <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <a
              href="#booking-widget"
              onClick={scrollToBooking}
              className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#1D61F2] px-5 sm:px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#1D61F2]/30 transition hover:-translate-y-0.5 hover:bg-[#1552d4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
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
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#25D366]/25 transition hover:-translate-y-0.5 hover:bg-[#1ebe5b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Chat On WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function StoryScroller() {
  const isDesktop = useIsDesktop();

  return (
    <section
      id="customer-story"
      aria-labelledby="customer-story-title"
      className="relative bg-[#F8FAFC] py-16 lg:py-24 font-['Plus_Jakarta_Sans',sans-serif]"
    >
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-8">
        <span className="inline-flex items-center gap-2 rounded-full border border-blue-200/70 bg-blue-50 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1D61F2]">
          The GoRido Journey
        </span>
        <h2
          id="customer-story-title"
          className="mt-4 text-3xl font-black leading-tight tracking-tight text-[#0F172A] sm:text-4xl lg:text-[44px]"
        >
          From Doorstep To Destination, <span className="text-[#1D61F2]">Worry-Free</span>
        </h2>
        <p className="mt-3 text-sm text-slate-500 sm:text-base">
          Four moments every GoRido family remembers — {isDesktop ? 'scroll' : 'swipe'} to ride along.
        </p>
      </div>

      <div className="mt-10 lg:mt-4">{isDesktop ? <DesktopStory /> : <MobileStory />}</div>

      <CtaBridge />
    </section>
  );
}
