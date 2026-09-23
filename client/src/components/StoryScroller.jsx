import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldCheck, Users, Plane, CheckCircle2, ChevronRight, ChevronLeft, Star, ArrowDown, Check } from 'lucide-react';

const STORY_STEPS = [
  {
    id: 1,
    stepNum: '01',
    tabTitle: '01 Pickup',
    title: 'Doorstep Pickup',
    headline: 'Your Verified Driver Arrives 15 Mins Early',
    description: 'A spotless commercial cab arrives ahead of time with a mature driver in a proper decent dress. Polite greeting, zero cancellation anxiety, and hands-on luggage loading assistance.',
    image: '/story-journey/step1-arrival.jpg',
    badge: 'Clean Car • Mature Driver in Decent Dress',
    badgeIcon: ShieldCheck,
    badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    usps: [
      { label: 'Mature Driver in Proper Decent Dress', icon: '👔' },
      { label: 'Doorstep Luggage Loading Assist', icon: '🧳' },
      { label: '15-Min Early Arrival Guaranteed', icon: '⏱️' },
      { label: 'Zero Driver Cancellation', icon: '🚫' },
      { label: 'Clean Sanitized Commercial Cab', icon: '✨' },
    ],
  },
  {
    id: 2,
    stepNum: '02',
    tabTitle: '02 Highway Comfort',
    title: 'Highway Comfort',
    headline: 'Smooth Highway Cruising & Family Comfort',
    description: 'Pristine sanitized cabin, safe controlled highway speeds, and polite driving with zero rash maneuvers. Relaxed travel designed for the people who matter most.',
    image: '/story-journey/step2-comfort.jpg',
    badge: 'Safe Highway Cruise • Family Comfort',
    badgeIcon: Users,
    badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
    usps: [
      { label: 'Safe Controlled Speeds (No Rash Driving)', icon: '🛡️' },
      { label: 'Happy Family Travel & Spacious Seating', icon: '👨‍👩‍👧' },
      { label: 'Dedicated Luggage & Boot Space', icon: '🧳' },
      { label: 'Spotless Clean Interior & Basic Reliable Fittings', icon: '✨' },
      { label: 'Zero Frills • Zero Headache Experience', icon: '👌' },
    ],
  },
  {
    id: 3,
    stepNum: '03',
    tabTitle: '03 Airport Drop',
    title: 'Airport Drop',
    headline: 'Punctual Terminal Curb Drop • Never Miss a Flight',
    description: 'Show up at departure relaxed and on schedule. Flight telemetry sync coordinates arrival, with complimentary airport wait time and direct luggage assistance at the terminal curb.',
    image: '/story-journey/step3-destination.jpg',
    badge: 'Guaranteed On-Time • Complimentary Wait Time',
    badgeIcon: Plane,
    badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    usps: [
      { label: 'Complimentary 45-Min Airport Wait Time', icon: '⏳' },
      { label: 'Automated Flight Telemetry Sync', icon: '✈️' },
      { label: 'Dedicated Terminal Departure Curb Drop', icon: '📍' },
      { label: 'Guaranteed On-Time • Zero Sprint Panic', icon: '🎯' },
      { label: 'Luggage Unloading Assistance', icon: '🧳' },
    ],
  },
  {
    id: 4,
    stepNum: '04',
    tabTitle: '04 Transparent Bill',
    title: 'Transparent Bill',
    headline: 'Transparent Per-KM Fare & 100% Value for Money',
    description: 'A happy drop with end-to-end awesome experience and true value for money. Full itemized breakup of per-km rates, toll, state permit & driver DA with instant GST invoice.',
    image: '/story-journey/step4-farewell.jpg',
    badge: 'Itemized Breakdown • Instant GST Invoice',
    badgeIcon: CheckCircle2,
    badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    usps: [
      { label: 'Instant GST Tax Invoice', icon: '🧾' },
      { label: 'Transparent Per-KM Rate Breakup', icon: '💰' },
      { label: 'Itemized Toll, State Taxes & Driver DA', icon: '📊' },
      { label: '100% Value for Money • ₹0 Hidden Extras', icon: '🤝' },
      { label: 'UPI, Debit/Credit Card & Netbanking', icon: '💳' },
    ],
  },
];

export default function StoryScroller({ onBookNowClick }) {
  const cardRef = useRef(null);
  const [activeStep, setActiveStep] = useState(0);
  const isCooldownRef = useRef(false);

  // Wheel intercept & touch scroll ONLY inside the story card:
  // When cursor is inside cardRef: scrolling down slowly fades to next image.
  // When cursor is outside card: normal page scrolling is never affected.
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const handleWheel = (e) => {
      // Scrolling DOWN inside card
      if (e.deltaY > 15) {
        if (activeStep < STORY_STEPS.length - 1) {
          e.preventDefault();
          if (!isCooldownRef.current) {
            isCooldownRef.current = true;
            setActiveStep((prev) => Math.min(prev + 1, STORY_STEPS.length - 1));
            // 1100ms cooldown to give the slow cinematic crossfade full time to breathe
            setTimeout(() => {
              isCooldownRef.current = false;
            }, 1100);
          }
        }
        // At last step (step 3), allow normal page scroll down to next section
      } else if (e.deltaY < -15) {
        // Scrolling UP inside card
        if (activeStep > 0) {
          e.preventDefault();
          if (!isCooldownRef.current) {
            isCooldownRef.current = true;
            setActiveStep((prev) => Math.max(prev - 1, 0));
            setTimeout(() => {
              isCooldownRef.current = false;
            }, 1100);
          }
        }
        // At first step (step 0), allow normal page scroll up to Hero
      }
    };

    let touchStartY = 0;
    const handleTouchStart = (e) => {
      touchStartY = e.touches[0].clientY;
    };

    const handleTouchMove = (e) => {
      const touchY = e.touches[0].clientY;
      const deltaY = touchStartY - touchY;

      if (deltaY > 30) {
        // Swipe UP (scroll down)
        if (activeStep < STORY_STEPS.length - 1) {
          if (e.cancelable) e.preventDefault();
          if (!isCooldownRef.current) {
            isCooldownRef.current = true;
            touchStartY = touchY;
            setActiveStep((prev) => Math.min(prev + 1, STORY_STEPS.length - 1));
            setTimeout(() => {
              isCooldownRef.current = false;
            }, 1100);
          }
        }
      } else if (deltaY < -30) {
        // Swipe DOWN (scroll up)
        if (activeStep > 0) {
          if (e.cancelable) e.preventDefault();
          if (!isCooldownRef.current) {
            isCooldownRef.current = true;
            touchStartY = touchY;
            setActiveStep((prev) => Math.max(prev - 1, 0));
            setTimeout(() => {
              isCooldownRef.current = false;
            }, 1100);
          }
        }
      }
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    el.addEventListener('touchstart', handleTouchStart, { passive: true });
    el.addEventListener('touchmove', handleTouchMove, { passive: false });

    return () => {
      el.removeEventListener('wheel', handleWheel);
      el.removeEventListener('touchstart', handleTouchStart);
      el.removeEventListener('touchmove', handleTouchMove);
    };
  }, [activeStep]);

  const step = STORY_STEPS[activeStep] || STORY_STEPS[0];
  const BadgeIcon = step.badgeIcon;

  return (
    <section
      id="customer-story-section"
      className="relative w-full h-[100dvh] max-h-[100dvh] py-2.5 sm:py-3 lg:py-4 bg-[#F8FAFC] border-y border-slate-200/80 flex flex-col justify-between overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full h-full flex flex-col justify-between gap-2 sm:gap-2.5">
        
        {/* ================= TOP: COMPACT HEADER & STEPPER TABS ================= */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 shrink-0">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200/80 text-[#1D61F2] text-[11px] font-bold shadow-2xs mb-0.5">
              <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
              <span>The GoRido Customer Journey • 4 Chapters</span>
            </div>
            <h2 className="text-lg sm:text-xl lg:text-2xl font-black text-slate-900 tracking-tight">
              Real Journeys. <span className="text-[#1D61F2]">Clean Cars.</span> Real Comfort.
            </h2>
          </div>

          {/* 4 Clickable Step Tabs */}
          <div className="flex items-center gap-1 sm:gap-1.5 p-1 rounded-xl bg-white border border-slate-200 shadow-sm overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden shrink-0">
            {STORY_STEPS.map((s, idx) => {
              const isActive = idx === activeStep;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`flex items-center gap-1 px-2.5 sm:px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-[#1D61F2] text-white shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  <span className={`text-[10px] ${isActive ? 'text-white font-extrabold' : 'text-slate-400'}`}>
                    {s.stepNum}
                  </span>
                  <span>
                    {s.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ================= CENTER: STORY CARD (FLEXES TO FILL EXACT REMAINING SCREEN) ================= */}
        <div
          ref={cardRef}
          className="relative flex-1 min-h-0 rounded-2xl lg:rounded-3xl overflow-hidden shadow-lg border border-slate-200 bg-white group cursor-default"
          title="Scroll mouse wheel inside card to slowly transition chapters"
        >
          {/* Animated Story Progress Bar along top edge of frame */}
          <div className="absolute top-0 inset-x-0 h-1 bg-slate-200/50 z-20 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-[#1D61F2] via-blue-500 to-indigo-600 shadow-sm"
              initial={{ width: '25%' }}
              animate={{ width: `${((activeStep + 1) / STORY_STEPS.length) * 100}%` }}
              transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
            />
          </div>

          {/* Very Slow, Graceful Cinematic Crossfade Transitions */}
          {STORY_STEPS.map((s, idx) => (
            <motion.div
              key={s.id}
              initial={false}
              animate={{
                opacity: idx === activeStep ? 1 : 0,
                scale: idx === activeStep ? 1 : 1.05,
              }}
              transition={{
                opacity: { duration: 1.25, ease: [0.25, 1, 0.5, 1] },
                scale: { duration: 1.6, ease: [0.25, 1, 0.5, 1] },
              }}
              className="absolute inset-0 w-full h-full pointer-events-none"
            >
              <img
                src={s.image}
                alt={s.headline}
                className="w-full h-full object-cover object-center"
              />
            </motion.div>
          ))}

          {/* Subtle Bottom Scrim only behind text for 100% Photo Visibility */}
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-slate-950/70 via-slate-950/15 to-transparent pointer-events-none" />

          {/* Prev / Next Navigation Arrows */}
          <button
            type="button"
            onClick={() => setActiveStep((prev) => Math.max(prev - 1, 0))}
            disabled={activeStep === 0}
            className={`absolute left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-slate-800 shadow-lg border border-slate-200 flex items-center justify-center transition cursor-pointer active:scale-90 ${
              activeStep === 0 ? 'opacity-40 cursor-not-allowed' : 'opacity-90 hover:opacity-100'
            }`}
            title="Previous Story Chapter"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => setActiveStep((prev) => Math.min(prev + 1, STORY_STEPS.length - 1))}
            disabled={activeStep === STORY_STEPS.length - 1}
            className={`absolute right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-slate-800 shadow-lg border border-slate-200 flex items-center justify-center transition cursor-pointer active:scale-90 ${
              activeStep === STORY_STEPS.length - 1 ? 'opacity-40 cursor-not-allowed' : 'opacity-90 hover:opacity-100'
            }`}
            title="Next Story Chapter"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Floating Animated Mouse Wheel Scroll Indicator Badge on Top Right */}
          <div className="absolute top-4 right-4 z-20 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-slate-200 shadow-md text-slate-800 text-xs font-bold flex items-center gap-2.5">
            {activeStep < STORY_STEPS.length - 1 ? (
              <>
                {/* Animated Mouse Icon with Scrolling Wheel Dot */}
                <div className="w-3.5 h-5 rounded-full border-2 border-[#1D61F2] flex justify-center pt-0.5 shrink-0">
                  <motion.div
                    animate={{ y: [0, 5, 0], opacity: [1, 0.3, 1] }}
                    transition={{ repeat: Infinity, duration: 1.4, ease: "easeInOut" }}
                    className="w-1 h-1.5 bg-[#1D61F2] rounded-full"
                  />
                </div>
                <span>
                  Scroll card for <span className="text-[#1D61F2] font-black">Chapter {activeStep + 2}</span>
                </span>
                <ArrowDown className="w-3 h-3 text-[#1D61F2] animate-bounce shrink-0" />
              </>
            ) : (
              <>
                <div className="w-4 h-4 rounded-full bg-emerald-500 text-white flex items-center justify-center shrink-0">
                  <Check className="w-2.5 h-2.5 stroke-[3]" />
                </div>
                <span className="text-emerald-700 font-bold">Story complete • Scroll down for cabs</span>
              </>
            )}
          </div>

          {/* Stepper Progress Dots & Live Step Counter inside bottom of photo */}
          <div className="absolute bottom-4 left-6 z-10 flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              {STORY_STEPS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveStep(idx)}
                  className={`transition-all rounded-full cursor-pointer ${
                    idx === activeStep
                      ? 'w-7 h-2 bg-[#1D61F2]'
                      : 'w-2 h-2 bg-white/80 hover:bg-white'
                  }`}
                  title={`Jump to step ${idx + 1}`}
                />
              ))}
            </div>
            <div className="flex items-center gap-1.5 text-[11px] font-bold text-white drop-shadow-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#1D61F2]"></span>
              </span>
              <span>Chapter {activeStep + 1} of 4</span>
            </div>
          </div>
        </div>

        {/* ================= BOTTOM: NARRATIVE CARD (COMPACT TO FIT VIEWPORT) ================= */}
        <div className="relative z-10 shrink-0">
          <div className="p-3 sm:p-4 rounded-xl lg:rounded-2xl bg-white border border-slate-200 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-3">
            <AnimatePresence mode="wait">
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="space-y-1 flex-1"
              >
                <div className="flex items-center gap-2">
                  <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold border ${step.badgeColor}`}>
                    <BadgeIcon className="w-3 h-3" />
                    <span>{step.badge}</span>
                  </span>
                  <span className="text-[11px] font-semibold text-slate-400">
                    Chapter {step.stepNum} of 04
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight leading-snug">
                  {step.headline}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed max-w-3xl">
                  {step.description}
                </p>

                {/* Practical Audio Transcript USPs */}
                {step.usps && (
                  <div className="pt-1 flex flex-wrap items-center gap-1.5">
                    {step.usps.map((usp, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-slate-50 border border-slate-200/90 text-slate-700 text-[11px] font-semibold shadow-2xs hover:bg-white hover:border-[#1D61F2] hover:text-[#1D61F2] transition"
                      >
                        <span className="text-xs">{usp.icon}</span>
                        <span>{usp.label}</span>
                      </span>
                    ))}
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Action CTA Button */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  if (onBookNowClick) {
                    onBookNowClick();
                  } else {
                    const el = document.getElementById('booking-engine') || document.getElementById('hero');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="w-full sm:w-auto px-5 py-2.5 bg-[#1D61F2] hover:bg-blue-700 active:scale-95 text-white rounded-xl font-bold shadow-md shadow-blue-600/25 transition flex items-center justify-center gap-1.5 cursor-pointer text-xs sm:text-sm"
              >
                <span>Book Cab Now</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
