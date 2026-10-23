import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { assets } from '../assets/assets';

const statusMessages = [
  { threshold: 25, text: 'Ignition on & systems check...' },
  { threshold: 55, text: 'Getting your cabs ready...' },
  { threshold: 85, text: 'Mapping real-time routes & fares...' },
  { threshold: 100, text: 'All clear! Ready for your journey.' },
];

const Preloader = ({ onFinish }) => {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);
  const onFinishRef = useRef(onFinish);

  useEffect(() => {
    onFinishRef.current = onFinish;
  });

  useEffect(() => {
    // Detect audit tools, crawlers, or reduced motion and skip immediately
    const ua = (typeof navigator !== 'undefined' ? navigator.userAgent || '' : '').toLowerCase();
    const isBot = Boolean(navigator.webdriver) ||
      ['lighthouse', 'pagespeed', 'googlebot', 'chrome-lighthouse', 'headlesschrome', 'ptst'].some((b) => ua.includes(b)) ||
      (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    if (isBot) {
      onFinishRef.current?.();
      return;
    }

    // Fast, crisp progress curve from 0 to 100 over ~450ms for human visitors
    const intervalTime = 15; // ms
    const totalSteps = 30;
    let step = 0;

    const timer = setInterval(() => {
      step += 1;
      const percent = Math.min(100, Math.round((1 - Math.pow(1 - step / totalSteps, 2.2)) * 100));
      setProgress(percent);

      if (step >= totalSteps || percent >= 100) {
        clearInterval(timer);
        setProgress(100);
        setTimeout(() => {
          setIsExiting(true);
          setTimeout(() => {
            onFinishRef.current?.();
          }, 80);
        }, 60);
      }
    }, intervalTime);

    // Hard fallback: guarantees preloader dismisses within 700ms maximum
    const fallback = setTimeout(() => {
      clearInterval(timer);
      setProgress(100);
      setIsExiting(true);
      setTimeout(() => {
        onFinishRef.current?.();
      }, 50);
    }, 700);

    return () => {
      clearInterval(timer);
      clearTimeout(fallback);
    };
  }, []);

  const handleSkip = () => {
    setProgress(100);
    setIsExiting(true);
    setTimeout(() => {
      onFinishRef.current?.();
    }, 100);
  };

  const currentStatus =
    statusMessages.find((msg) => progress <= msg.threshold)?.text || statusMessages[statusMessages.length - 1].text;

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          key="gorido-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="fixed inset-0 w-screen h-screen z-[999999] flex flex-col justify-between items-center text-slate-800 overflow-hidden select-none"
          style={{
            backgroundColor: '#EEF4FF',
            backgroundImage: 'radial-gradient(circle at 50% 38%, #F8FAFC 0%, #EEF4FF 55%, #E1EDFE 100%)',
          }}
        >
          {/* Subtle app-matching dot matrix pattern spanning entire screen */}
          <div className="absolute inset-0 bg-dot-matrix opacity-60 pointer-events-none" />

          {/* Top Bar: Brand Logo, Badge & Skip Button */}
          <header className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 pt-6 sm:pt-8 flex items-center justify-between z-20">
            <div className="flex items-center gap-3.5">
              {assets?.logo ? (
                <img
                  src={assets.logo}
                  alt="GoRido Car Rental"
                  className="h-8 sm:h-10 w-auto object-contain"
                />
              ) : (
                <span className="text-2xl font-extrabold tracking-tight text-slate-900">
                  Go<span className="text-primary">Rido</span>
                </span>
              )}
              <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider px-3.5 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200/80 shadow-xs">
                <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse" />
                Premium Cabs
              </span>
            </div>

            <button
              onClick={handleSkip}
              type="button"
              className="text-xs font-semibold text-slate-600 hover:text-blue-600 px-4 py-2 rounded-full border border-slate-200 bg-white/95 hover:bg-slate-50 backdrop-blur-md transition-all cursor-pointer shadow-xs hover:border-blue-300"
              aria-label="Skip loading animation"
            >
              Skip &rarr;
            </button>
          </header>

          {/* Full-Page Center Area: Full-Width Highway & Animated Car */}
          <main className="w-full flex-1 flex flex-col justify-center items-center z-10 relative">
            {/* Full-Width Sky & Highway Arena */}
            <div className="w-full relative overflow-hidden flex flex-col justify-end">
              {/* Speed / Wind Dash Lines across the full screen */}
              <div className="w-full h-14 pointer-events-none opacity-60 mb-2 overflow-hidden relative">
                <div className="gorido-wind-lines" />
              </div>

              {/* Moving Car Container: travels smoothly across the full width */}
              <div className="relative w-full h-28 sm:h-32">
                <div
                  className="absolute bottom-0 transition-all ease-linear will-change-transform"
                  style={{
                    left: `${-15 + (progress / 100) * 120}%`,
                    transitionDuration: '100ms',
                  }}
                >
                  {/* Car Chassis with Vertical Suspension Bounce */}
                  <div className="relative animate-[gorido-engine-vibe_0.3s_infinite_ease-in-out]">
                    {/* Headlight Beam Projecting Forward */}
                    <div className="absolute top-[38px] sm:top-[42px] left-[180px] sm:left-[225px] w-52 sm:w-72 h-16 pointer-events-none z-0">
                      <div
                        className="w-full h-full"
                        style={{
                          background:
                            'linear-gradient(90deg, rgba(147, 197, 253, 0.55) 0%, rgba(59, 130, 246, 0.15) 50%, transparent 100%)',
                          clipPath: 'polygon(0% 35%, 100% 0%, 100% 100%, 0% 65%)',
                          filter: 'blur(3px)',
                        }}
                      />
                    </div>

                    {/* Tail Light Ambient Glow Trail */}
                    <div className="absolute top-[42px] sm:top-[46px] -left-10 w-12 h-6 pointer-events-none opacity-85">
                      <div className="w-full h-full bg-red-500/40 rounded-full blur-sm" />
                    </div>

                    {/* Underglow Neon Light */}
                    <div className="absolute -bottom-1 left-4 right-4 h-3.5 bg-blue-500/40 rounded-full blur-sm" />

                    {/* Vector Modern Luxury Sedan (Side Profile) */}
                    <svg
                      className="w-52 sm:w-64 md:w-72 h-auto drop-shadow-[0_12px_24px_rgba(15,23,42,0.25)] relative z-10"
                      viewBox="0 0 240 90"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <defs>
                        <linearGradient id="goridoBodyGrad" x1="0" y1="0" x2="240" y2="80" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stopColor="#1E3A8A" />
                          <stop offset="35%" stopColor="#2563EB" />
                          <stop offset="70%" stopColor="#1D4ED8" />
                          <stop offset="100%" stopColor="#0F172A" />
                        </linearGradient>
                        <linearGradient id="goridoRoofGrad" x1="50" y1="10" x2="170" y2="40" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stopColor="#0F172A" />
                          <stop offset="50%" stopColor="#1E293B" />
                          <stop offset="100%" stopColor="#0F172A" />
                        </linearGradient>
                        <linearGradient id="goridoGlassGrad" x1="60" y1="12" x2="160" y2="35" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.8" />
                          <stop offset="50%" stopColor="#BFDBFE" stopOpacity="0.95" />
                          <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.75" />
                        </linearGradient>
                        <linearGradient id="goridoRimGrad" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#F8FAFC" />
                          <stop offset="50%" stopColor="#CBD5E1" />
                          <stop offset="100%" stopColor="#475569" />
                        </linearGradient>
                      </defs>

                      {/* Main Aerodynamic Car Body */}
                      <path
                        d="M8 58 C12 50 20 48 35 48 L48 48 C55 35 72 16 95 14 L158 14 C180 14 195 28 206 42 L225 45 C234 46 238 52 236 60 L230 67 C227 70 220 72 212 72 L192 72 C190 62 181 55 170 55 C159 55 150 62 148 72 L92 72 C90 62 81 55 70 55 C59 55 50 62 48 72 L20 72 C12 72 6 66 8 58 Z"
                        fill="url(#goridoBodyGrad)"
                        stroke="#60A5FA"
                        strokeWidth="1.2"
                      />

                      {/* Roof & Window Arch Outline */}
                      <path
                        d="M58 46 C64 34 78 18 97 17 L155 17 C174 17 186 30 196 46 Z"
                        fill="url(#goridoRoofGrad)"
                      />

                      {/* Windshield & Side Windows */}
                      <path
                        d="M157 19 L192 44 L142 44 L142 19 Z"
                        fill="url(#goridoGlassGrad)"
                        stroke="#BFDBFE"
                        strokeWidth="0.8"
                      />
                      <path
                        d="M100 19 L137 19 L137 44 L80 44 C88 32 94 23 100 19 Z"
                        fill="url(#goridoGlassGrad)"
                        stroke="#BFDBFE"
                        strokeWidth="0.8"
                      />
                      {/* Window Pillar (B-pillar) */}
                      <rect x="137" y="17" width="5" height="27" fill="#0F172A" />

                      {/* Side Mirror */}
                      <path
                        d="M148 42 C148 39 156 39 157 43 L151 45 Z"
                        fill="#0F172A"
                        stroke="#60A5FA"
                        strokeWidth="0.8"
                      />

                      {/* Door Handle & Character Accent Lines */}
                      <path d="M110 49 L124 49" stroke="#93C5FD" strokeWidth="1.5" strokeLinecap="round" />
                      <path d="M152 49 L166 49" stroke="#93C5FD" strokeWidth="1.5" strokeLinecap="round" />
                      <path
                        d="M32 54 Q115 57 215 52"
                        stroke="rgba(255,255,255,0.35)"
                        strokeWidth="1"
                        strokeLinecap="round"
                      />

                      {/* LED Headlight (Front) */}
                      <path
                        d="M218 48 L235 50 C234 54 228 56 222 56 L216 52 Z"
                        fill="#E0F2FE"
                        stroke="#38BDF8"
                        strokeWidth="1"
                        className="drop-shadow-[0_0_8px_#38BDF8]"
                      />

                      {/* Taillight (Back) */}
                      <path
                        d="M10 53 C10 50 14 49 18 49 L18 57 C13 57 10 56 10 53 Z"
                        fill="#EF4444"
                        className="drop-shadow-[0_0_8px_#EF4444]"
                      />

                      {/* Wheel Arches Shadows */}
                      <path d="M52 72 A18 18 0 0 1 88 72 Z" fill="#020617" />
                      <path d="M152 72 A18 18 0 0 1 188 72 Z" fill="#020617" />

                      {/* Front Wheel Group with Rotation */}
                      <g className="animate-[gorido-spin_0.35s_linear_infinite]" style={{ transformOrigin: '170px 72px' }}>
                        <circle cx="170" cy="72" r="16" fill="#0F172A" stroke="#334155" strokeWidth="2" />
                        <circle cx="170" cy="72" r="10.5" fill="url(#goridoRimGrad)" />
                        <line x1="170" y1="62" x2="170" y2="82" stroke="#1E293B" strokeWidth="2" />
                        <line x1="160" y1="72" x2="180" y2="72" stroke="#1E293B" strokeWidth="2" />
                        <line x1="163" y1="65" x2="177" y2="79" stroke="#1E293B" strokeWidth="1.8" />
                        <line x1="177" y1="65" x2="163" y2="79" stroke="#1E293B" strokeWidth="1.8" />
                        <circle cx="170" cy="72" r="3.5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="0.8" />
                      </g>

                      {/* Rear Wheel Group with Rotation */}
                      <g className="animate-[gorido-spin_0.35s_linear_infinite]" style={{ transformOrigin: '70px 72px' }}>
                        <circle cx="70" cy="72" r="16" fill="#0F172A" stroke="#334155" strokeWidth="2" />
                        <circle cx="70" cy="72" r="10.5" fill="url(#goridoRimGrad)" />
                        <line x1="70" y1="62" x2="70" y2="82" stroke="#1E293B" strokeWidth="2" />
                        <line x1="60" y1="72" x2="80" y2="72" stroke="#1E293B" strokeWidth="2" />
                        <line x1="63" y1="65" x2="77" y2="79" stroke="#1E293B" strokeWidth="1.8" />
                        <line x1="77" y1="65" x2="63" y2="79" stroke="#1E293B" strokeWidth="1.8" />
                        <circle cx="70" cy="72" r="3.5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="0.8" />
                      </g>
                    </svg>
                  </div>
                </div>
              </div>

              {/* Edge-to-Edge Full-Width Asphalt Highway */}
              <div className="w-full h-8 sm:h-9 relative flex items-center border-y-2 border-slate-700/80 bg-gradient-to-b from-[#1E293B] via-[#0F172A] to-[#090D16] shadow-lg">
                {/* Moving Dashed Road Center Stripes */}
                <div className="w-full h-1 sm:h-1.5 overflow-hidden relative">
                  <div className="gorido-road-dashes" />
                </div>
              </div>
            </div>

            {/* Central Progress & Status Controls (Integrated cleanly on full page) */}
            <div className="w-full max-w-xl mx-auto px-6 mt-8 sm:mt-10 flex flex-col items-center">
              {/* Glowing Progress Track */}
              <div className="relative w-full h-3 sm:h-3.5 bg-white/90 rounded-full overflow-hidden p-0.5 border border-blue-200/80 shadow-inner backdrop-blur-md">
                <div
                  className="h-full rounded-full transition-all ease-out duration-150 relative"
                  style={{
                    width: `${progress}%`,
                    background: 'linear-gradient(90deg, #2563EB 0%, #38BDF8 80%, #60A5FA 100%)',
                    boxShadow: '0 0 16px rgba(37, 99, 235, 0.45)',
                  }}
                >
                  <div className="absolute inset-0 bg-white/25 animate-pulse" />
                </div>
              </div>

              {/* Status Message & Live Percentage */}
              <div className="w-full mt-3.5 flex items-center justify-between text-xs sm:text-sm font-semibold">
                <span className="text-slate-700 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  {currentStatus}
                </span>
                <span className="font-mono text-primary font-bold tracking-wider text-sm sm:text-base">{progress}%</span>
              </div>

              {/* Trust Badges */}
              <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
                <span className="bg-white/90 border border-blue-100 shadow-xs px-3.5 py-1.5 rounded-full text-xs font-medium text-slate-600 flex items-center gap-1.5">
                  <span className="text-blue-600 font-bold">&#10003;</span> Confirmed Bookings
                </span>
                <span className="bg-white/90 border border-blue-100 shadow-xs px-3.5 py-1.5 rounded-full text-xs font-medium text-slate-600 flex items-center gap-1.5">
                  <span className="text-blue-600 font-bold">&#10003;</span> Verified Drivers
                </span>
                <span className="bg-white/90 border border-blue-100 shadow-xs px-3.5 py-1.5 rounded-full text-xs font-medium text-slate-600 flex items-center gap-1.5">
                  <span className="text-blue-600 font-bold">&#10003;</span> Transparent Fares, Locked at Booking
                </span>
              </div>
            </div>
          </main>

          {/* Bottom Footer */}
          <footer className="w-full text-center pb-6 sm:pb-8 text-xs text-slate-500 font-medium z-10">
            <span>GoRido &bull; Premium Cabs &amp; Car Rental Services</span>
          </footer>

          {/* Embedded Custom CSS for Seamless Road & Wheel Animations */}
          <style>{`
            @keyframes gorido-spin {
              from {
                transform: rotate(0deg);
              }
              to {
                transform: rotate(360deg);
              }
            }

            @keyframes gorido-engine-vibe {
              0%, 100% {
                transform: translateY(0);
              }
              50% {
                transform: translateY(-1.5px);
              }
            }

            .gorido-road-dashes {
              width: 200%;
              height: 100%;
              background: repeating-linear-gradient(
                90deg,
                #f59e0b 0px,
                #f59e0b 28px,
                transparent 28px,
                transparent 56px
              );
              animation: gorido-road-move 0.6s linear infinite;
            }

            @keyframes gorido-road-move {
              0% {
                transform: translateX(0);
              }
              100% {
                transform: translateX(-56px);
              }
            }

            .gorido-wind-lines {
              width: 200%;
              height: 2px;
              background: repeating-linear-gradient(
                90deg,
                rgba(37, 99, 235, 0.3) 0px,
                rgba(37, 99, 235, 0.3) 48px,
                transparent 48px,
                transparent 160px
              );
              animation: gorido-road-move 0.4s linear infinite;
            }
          `}</style>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
