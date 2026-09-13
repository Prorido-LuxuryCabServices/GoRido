import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { assets } from '../assets/assets';

const statusMessages = [
  { threshold: 25, text: 'Ignition on & systems check...' },
  { threshold: 55, text: 'Polishing fleet & sanitizing cabs...' },
  { threshold: 85, text: 'Mapping real-time routes & fares...' },
  { threshold: 100, text: 'All clear! Ready for your journey.' },
];

const Preloader = ({ onFinish }) => {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // Increment progress smoothly from 0 to 100 over ~2.2 seconds
    const intervalTime = 30; // ms
    const totalSteps = 70;
    let step = 0;

    const timer = setInterval(() => {
      step += 1;
      // Ease out progress curve
      const percent = Math.min(100, Math.round((1 - Math.pow(1 - step / totalSteps, 2.2)) * 100));
      setProgress(percent);

      if (step >= totalSteps || percent >= 100) {
        clearInterval(timer);
        setProgress(100);
        // Trigger exit after a brief victory pause
        setTimeout(() => {
          setIsExiting(true);
          setTimeout(() => {
            if (onFinish) onFinish();
          }, 600); // Wait for fade-out animation to complete
        }, 350);
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onFinish]);

  const handleSkip = () => {
    setProgress(100);
    setIsExiting(true);
    setTimeout(() => {
      if (onFinish) onFinish();
    }, 300);
  };

  const currentStatus =
    statusMessages.find((msg) => progress <= msg.threshold)?.text || statusMessages[statusMessages.length - 1].text;

  return (
    <AnimatePresence>
      {!isExiting && (
        <motion.div
          key="gorido-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02, filter: 'blur(8px)' }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-[999999] flex flex-col justify-between items-center bg-[#070b14] text-white overflow-hidden select-none"
          style={{
            backgroundImage: `radial-gradient(circle at 50% 45%, rgba(37, 99, 235, 0.18) 0%, rgba(7, 11, 20, 0.98) 75%)`,
          }}
        >
          {/* Top Bar: Brand Logo & Skip Button */}
          <header className="w-full max-w-6xl mx-auto px-6 pt-6 sm:pt-8 flex items-center justify-between z-20">
            <div className="flex items-center gap-3">
              {assets?.logo ? (
                <img
                  src={assets.logo}
                  alt="GoRido"
                  className="h-8 sm:h-9 w-auto brightness-0 invert object-contain drop-shadow-[0_0_12px_rgba(37,99,235,0.6)]"
                />
              ) : (
                <span className="text-xl font-bold tracking-tight text-white">
                  Go<span className="text-blue-500">Rido</span>
                </span>
              )}
              <span className="hidden sm:inline-block text-[11px] font-medium uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                Premium Mobility
              </span>
            </div>

            <button
              onClick={handleSkip}
              type="button"
              className="text-xs text-slate-400 hover:text-white px-3.5 py-1.5 rounded-full border border-slate-700/60 bg-slate-900/60 backdrop-blur-md transition-all hover:bg-slate-800 hover:border-blue-500/40 cursor-pointer shadow-sm"
              aria-label="Skip loading animation"
            >
              Skip &rarr;
            </button>
          </header>

          {/* Center Stage: Dynamic Moving Car and Roadway */}
          <main className="w-full max-w-4xl mx-auto px-4 flex flex-col items-center justify-center my-auto z-10">
            {/* Animated Car Arena */}
            <div className="relative w-full h-44 sm:h-52 overflow-hidden flex items-end">
              {/* Speed / Wind Dash Lines in Background */}
              <div className="absolute inset-x-0 top-6 h-12 pointer-events-none opacity-40">
                <div className="gorido-wind-lines"></div>
              </div>

              {/* Moving Car Container: Moves from Left to Right */}
              <div
                className="absolute bottom-4 sm:bottom-6 transition-all ease-linear will-change-transform"
                style={{
                  left: `${-20 + (progress / 100) * 115}%`,
                  transitionDuration: '100ms',
                }}
              >
                {/* Car Chassis with Vertical Suspension Bounce */}
                <div className="relative animate-[gorido-engine-vibe_0.3s_infinite_ease-in-out]">
                  {/* Headlight Beam Projecting Forward */}
                  <div className="absolute top-[38px] left-[175px] sm:left-[210px] w-48 sm:w-64 h-16 pointer-events-none z-0">
                    <div
                      className="w-full h-full"
                      style={{
                        background:
                          'linear-gradient(90deg, rgba(147, 197, 253, 0.45) 0%, rgba(59, 130, 246, 0.15) 50%, transparent 100%)',
                        clipPath: 'polygon(0% 35%, 100% 0%, 100% 100%, 0% 65%)',
                        filter: 'blur(2px)',
                      }}
                    />
                  </div>

                  {/* Tail Light Ambient Glow Trail */}
                  <div className="absolute top-[42px] -left-10 w-12 h-6 pointer-events-none opacity-75">
                    <div className="w-full h-full bg-red-500/40 rounded-full blur-md" />
                  </div>

                  {/* Underglow Neon Light */}
                  <div className="absolute -bottom-1 left-4 right-4 h-3 bg-blue-500/50 rounded-full blur-sm" />

                  {/* Vector Modern Luxury Sedan (Side Profile) */}
                  <svg
                    className="w-48 sm:w-56 h-auto drop-shadow-[0_12px_24px_rgba(0,0,0,0.8)] relative z-10"
                    viewBox="0 0 240 90"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <defs>
                      <linearGradient id="bodyGrad" x1="0" y1="0" x2="240" y2="80" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#1E293B" />
                        <stop offset="40%" stopColor="#2563EB" />
                        <stop offset="70%" stopColor="#1D4ED8" />
                        <stop offset="100%" stopColor="#0F172A" />
                      </linearGradient>
                      <linearGradient id="roofGrad" x1="50" y1="10" x2="170" y2="40" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#0F172A" />
                        <stop offset="50%" stopColor="#1E293B" />
                        <stop offset="100%" stopColor="#0B0F19" />
                      </linearGradient>
                      <linearGradient id="glassGrad" x1="60" y1="12" x2="160" y2="35" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.75" />
                        <stop offset="50%" stopColor="#93C5FD" stopOpacity="0.9" />
                        <stop offset="100%" stopColor="#1E3A8A" stopOpacity="0.7" />
                      </linearGradient>
                      <linearGradient id="rimGrad" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#E2E8F0" />
                        <stop offset="50%" stopColor="#94A3B8" />
                        <stop offset="100%" stopColor="#334155" />
                      </linearGradient>
                    </defs>

                    {/* Main Aerodynamic Car Body */}
                    <path
                      d="M8 58 C12 50 20 48 35 48 L48 48 C55 35 72 16 95 14 L158 14 C180 14 195 28 206 42 L225 45 C234 46 238 52 236 60 L230 67 C227 70 220 72 212 72 L192 72 C190 62 181 55 170 55 C159 55 150 62 148 72 L92 72 C90 62 81 55 70 55 C59 55 50 62 48 72 L20 72 C12 72 6 66 8 58 Z"
                      fill="url(#bodyGrad)"
                      stroke="#3B82F6"
                      strokeWidth="1.2"
                    />

                    {/* Roof & Window Arch Outline */}
                    <path
                      d="M58 46 C64 34 78 18 97 17 L155 17 C174 17 186 30 196 46 Z"
                      fill="url(#roofGrad)"
                    />

                    {/* Windshield & Side Windows */}
                    {/* Front Windshield */}
                    <path
                      d="M157 19 L192 44 L142 44 L142 19 Z"
                      fill="url(#glassGrad)"
                      stroke="#93C5FD"
                      strokeWidth="0.8"
                    />
                    {/* Rear Passenger Window */}
                    <path
                      d="M100 19 L137 19 L137 44 L80 44 C88 32 94 23 100 19 Z"
                      fill="url(#glassGrad)"
                      stroke="#93C5FD"
                      strokeWidth="0.8"
                    />
                    {/* Window Pillar (B-pillar) */}
                    <rect x="137" y="17" width="5" height="27" fill="#0F172A" />

                    {/* Side Mirror */}
                    <path
                      d="M148 42 C148 39 156 39 157 43 L151 45 Z"
                      fill="#0F172A"
                      stroke="#38BDF8"
                      strokeWidth="0.8"
                    />

                    {/* Door Handle & Character Accent Lines */}
                    <path d="M110 49 L124 49" stroke="#93C5FD" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M152 49 L166 49" stroke="#93C5FD" strokeWidth="1.5" strokeLinecap="round" />
                    <path
                      d="M32 54 Q115 57 215 52"
                      stroke="rgba(255,255,255,0.25)"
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
                      {/* Tire */}
                      <circle cx="170" cy="72" r="16" fill="#090D16" stroke="#334155" strokeWidth="2" />
                      {/* Alloy Rim */}
                      <circle cx="170" cy="72" r="10.5" fill="url(#rimGrad)" />
                      {/* Rim Spokes */}
                      <line x1="170" y1="62" x2="170" y2="82" stroke="#0F172A" strokeWidth="2" />
                      <line x1="160" y1="72" x2="180" y2="72" stroke="#0F172A" strokeWidth="2" />
                      <line x1="163" y1="65" x2="177" y2="79" stroke="#0F172A" strokeWidth="1.8" />
                      <line x1="177" y1="65" x2="163" y2="79" stroke="#0F172A" strokeWidth="1.8" />
                      {/* Center Hub */}
                      <circle cx="170" cy="72" r="3.5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="0.8" />
                    </g>

                    {/* Rear Wheel Group with Rotation */}
                    <g className="animate-[gorido-spin_0.35s_linear_infinite]" style={{ transformOrigin: '70px 72px' }}>
                      {/* Tire */}
                      <circle cx="70" cy="72" r="16" fill="#090D16" stroke="#334155" strokeWidth="2" />
                      {/* Alloy Rim */}
                      <circle cx="70" cy="72" r="10.5" fill="url(#rimGrad)" />
                      {/* Rim Spokes */}
                      <line x1="70" y1="62" x2="70" y2="82" stroke="#0F172A" strokeWidth="2" />
                      <line x1="60" y1="72" x2="80" y2="72" stroke="#0F172A" strokeWidth="2" />
                      <line x1="63" y1="65" x2="77" y2="79" stroke="#0F172A" strokeWidth="1.8" />
                      <line x1="77" y1="65" x2="63" y2="79" stroke="#0F172A" strokeWidth="1.8" />
                      {/* Center Hub */}
                      <circle cx="70" cy="72" r="3.5" fill="#2563EB" stroke="#FFFFFF" strokeWidth="0.8" />
                    </g>
                  </svg>
                </div>
              </div>

              {/* Asphalt Road & Moving Lane Markings */}
              <div className="w-full h-5 relative flex items-center border-t border-slate-700/80 bg-gradient-to-b from-[#0e1626] to-[#080d17]">
                {/* Moving Dashed Road Center Stripes */}
                <div className="w-full h-1 overflow-hidden relative">
                  <div className="gorido-road-dashes" />
                </div>
              </div>
            </div>

            {/* Progress Display & Brand Tagline */}
            <div className="w-full max-w-md mx-auto mt-7 text-center">
              {/* Animated Glowing Progress Bar */}
              <div className="relative w-full h-2.5 bg-slate-800/90 rounded-full overflow-hidden p-0.5 border border-slate-700/50 shadow-inner">
                <div
                  className="h-full rounded-full transition-all ease-out duration-150 relative"
                  style={{
                    width: `${progress}%`,
                    background: 'linear-gradient(90deg, #2563EB 0%, #38BDF8 80%, #60A5FA 100%)',
                    boxShadow: '0 0 16px rgba(56, 189, 248, 0.75)',
                  }}
                >
                  <div className="absolute inset-0 bg-white/20 animate-pulse" />
                </div>
              </div>

              {/* Stats & Status Message */}
              <div className="mt-4 flex items-center justify-between text-xs sm:text-sm font-medium text-slate-400">
                <span className="text-slate-300 transition-all duration-200">{currentStatus}</span>
                <span className="font-mono text-blue-400 font-semibold tracking-wider">{progress}%</span>
              </div>
            </div>
          </main>

          {/* Footer Subtext */}
          <footer className="w-full text-center pb-6 sm:pb-8 text-[11px] text-slate-400 z-10">
            <span>Guaranteed Cabs &bull; Verified Drivers &bull; Transparent Fares</span>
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
                #fbbf24 0px,
                #fbbf24 24px,
                transparent 24px,
                transparent 48px
              );
              animation: gorido-road-move 0.6s linear infinite;
            }

            @keyframes gorido-road-move {
              0% {
                transform: translateX(0);
              }
              100% {
                transform: translateX(-48px);
              }
            }

            .gorido-wind-lines {
              width: 200%;
              height: 2px;
              background: repeating-linear-gradient(
                90deg,
                rgba(147, 197, 253, 0.4) 0px,
                rgba(147, 197, 253, 0.4) 40px,
                transparent 40px,
                transparent 140px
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
