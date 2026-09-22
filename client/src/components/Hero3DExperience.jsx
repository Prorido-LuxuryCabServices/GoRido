import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Plane,
  Compass,
  Clock,
  ShieldCheck,
  Star,
  MapPin,
  Calendar,
  Sparkles,
  ChevronRight,
  CheckCircle2,
} from 'lucide-react';
import HeroScene3D from './3d/HeroScene3D';

const Hero3DExperience = () => {
  const containerRef = useRef(null);
  const navigate = useNavigate();
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeHotspot, setActiveHotspot] = useState(null);

  // Concierge Form State
  const [activeTab, setActiveTab] = useState('airport');
  const [pickupLocation, setPickupLocation] = useState('Delhi IGI Airport (DEL)');
  const [dropLocation, setDropLocation] = useState('Connaught Place, New Delhi');
  const [pickupDate, setPickupDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  });
  const [returnDate, setReturnDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 2);
    return d.toISOString().split('T')[0];
  });

  const SERVICE_TYPE_MAP = { airport: 'airport_transfer', outstation: 'outstation_roundtrip', hourly: 'local_hourly' };

  // Track scroll position inside container
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalHeight = containerRef.current.offsetHeight - window.innerHeight;
      if (totalHeight <= 0) return;

      const currentScroll = -rect.top;
      const progress = Math.max(0, Math.min(1, currentScroll / totalHeight));
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleConciergeSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams({
      serviceType: SERVICE_TYPE_MAP[activeTab] || 'airport_transfer',
      pickupLocation,
      dropLocation,
      pickupDate,
    });
    if (activeTab === 'outstation') {
      params.set('returnDate', returnDate);
    }
    navigate(`/booking?${params.toString()}`);
  };

  // Stage determination based on scrollProgress
  const currentStage =
    scrollProgress < 0.28
      ? 0 // Hero Studio
      : scrollProgress < 0.58
      ? 1 // Vehicle Craft
      : scrollProgress < 0.82
      ? 2 // Concierge
      : 3; // Airport Transition

  return (
    <section ref={containerRef} className="relative bg-[#030712] text-white min-h-[380vh]">
      {/* Sticky 3D Automotive Viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden z-10 flex flex-col justify-between">
        {/* WebGL Canvas Background */}
        <div className="absolute inset-0 z-0">
          <HeroScene3D
            scrollProgress={scrollProgress}
            activeHotspot={activeHotspot}
            onSelectHotspot={setActiveHotspot}
          />
        </div>

        {/* Ambient Top & Bottom Vignettes */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#030712]/90 via-[#030712]/40 to-transparent pointer-events-none z-1" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#030712] via-[#030712]/60 to-transparent pointer-events-none z-1" />

        {/* Stage Progress Timeline Bar (Top Right / Desktop) */}
        <div className="absolute top-24 right-6 sm:right-12 z-20 hidden md:flex items-center gap-3 bg-slate-950/60 backdrop-blur-xl border border-white/10 px-4 py-2 rounded-full">
          {[
            { id: 0, label: '01 Studio' },
            { id: 1, label: '02 Craft' },
            { id: 2, label: '03 Concierge' },
            { id: 3, label: '04 Airport Transit' },
          ].map((item) => (
            <div key={item.id} className="flex items-center gap-2">
              <span
                className={`text-xs font-bold transition-all duration-300 ${
                  currentStage === item.id
                    ? 'text-blue-400 font-extrabold'
                    : 'text-slate-500'
                }`}
              >
                {item.label}
              </span>
              {item.id < 3 && <span className="text-slate-700 text-xs">/</span>}
            </div>
          ))}
        </div>

        {/* Dynamic Content Layers Synchronized with Scroll Progression */}
        <div className="relative z-20 w-full h-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 flex flex-col justify-center pointer-events-none">
          <AnimatePresence mode="wait">
            {/* ACT I: HERO STUDIO REVEAL (0% - 28%) */}
            {currentStage === 0 && (
              <motion.div
                key="stage-0"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20, filter: 'blur(8px)' }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-2xl pt-16 pointer-events-auto"
              >
                {/* Brand Category Badge */}
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-300 text-xs font-extrabold tracking-widest uppercase mb-5 backdrop-blur-md">
                  <Sparkles size={13} className="text-blue-400 animate-spin" style={{ animationDuration: '8s' }} />
                  <span>Driver-Driven Mobility, Done Right</span>
                </div>

                {/* Main Headline */}
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white leading-[1.02] tracking-tight uppercase">
                  GO <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-white">
                    BEYOND
                  </span> <br />
                  THE RIDE.
                </h1>

                {/* Subheading */}
                <p className="text-base sm:text-lg text-slate-300 mt-5 leading-relaxed font-normal max-w-xl">
                  Reliable outstation cabs, airport transfers, and hourly rentals with verified drivers.
                  Transparent per-km fares and zero surge across 100+ cities in India.
                </p>

                {/* Action CTAs */}
                <div className="flex flex-wrap items-center gap-4 mt-8">
                  <Link
                    to="/booking"
                    className="px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm sm:text-base tracking-wide shadow-[0_10px_30px_-5px_rgba(37,99,235,0.6)] hover:shadow-[0_15px_40px_rgba(37,99,235,0.8)] transition-all duration-300 hover:-translate-y-0.5 inline-flex items-center gap-2 group"
                  >
                    <span>BOOK YOUR RIDE</span>
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </Link>

                  <a
                    href="#services-section"
                    className="px-7 py-4 rounded-full bg-white/[0.07] hover:bg-white/[0.12] text-slate-200 border border-white/15 font-bold text-sm sm:text-base tracking-wide backdrop-blur-md transition-all duration-300 inline-flex items-center gap-2"
                  >
                    <span>EXPLORE GORIDO</span>
                    <ChevronRight size={16} className="text-slate-400" />
                  </a>
                </div>

                {/* Trust Signals */}
                <div className="flex flex-wrap items-center gap-6 mt-10 pt-6 border-t border-white/10 text-xs text-slate-400 font-medium">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={15} className="text-blue-400 shrink-0" />
                    <span>100+ City Hubs</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={15} className="text-blue-400 shrink-0" />
                    <span>Verified Drivers</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={15} className="text-blue-400 shrink-0" />
                    <span>Clear Per-KM Billing</span>
                  </div>
                </div>
              </motion.div>
            )}

            {/* ACT II: VEHICLE CRAFTSMANSHIP & TELEMETRY (28% - 58%) */}
            {currentStage === 1 && (
              <motion.div
                key="stage-1"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20, filter: 'blur(8px)' }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-xl pointer-events-auto ml-auto md:mr-0 text-right md:text-left"
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/30 text-emerald-300 text-xs font-bold uppercase tracking-wider mb-4 backdrop-blur-md">
                  <ShieldCheck size={14} className="text-emerald-400" />
                  <span>Showroom Precision</span>
                </div>

                <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight tracking-tight uppercase">
                  ENGINEERED <br />
                  <span className="text-blue-400">FOR COMFORT.</span>
                </h2>

                <p className="text-sm sm:text-base text-slate-300 mt-4 leading-relaxed font-normal">
                  Every GoRido vehicle undergoes comprehensive multi-point quality audits.
                  Immaculate interiors, high-speed device charging, and sanitized climate control for restful journeys.
                </p>

                {/* Interactive Hotspot Trigger Badges */}
                <div className="flex flex-wrap gap-2.5 mt-6 justify-end md:justify-start">
                  {['interior', 'safety', 'lighting', 'luggage'].map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setActiveHotspot(id)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all ${
                        activeHotspot === id
                          ? 'bg-blue-600 text-white border-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.6)]'
                          : 'bg-slate-900/70 text-slate-300 border-white/10 hover:border-blue-400/50'
                      }`}
                    >
                      {id === 'interior'
                        ? '🛋️ Comfortable Cabin'
                        : id === 'safety'
                        ? '🛡️ Driver Vetting'
                        : id === 'lighting'
                        ? '💡 Crystal Matrix LED'
                        : '🧳 Luggage Capacity'}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* ACT III: SMART CONCIERGE BOOKING WIDGET (58% - 82%) */}
            {currentStage === 2 && (
              <motion.div
                key="stage-2"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20, filter: 'blur(8px)' }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-2xl mx-auto w-full pointer-events-auto"
              >
                <div className="bg-slate-950/80 backdrop-blur-2xl border border-blue-500/30 rounded-[32px] p-6 sm:p-8 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)]">
                  {/* Widget Header */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                    <div>
                      <span className="text-[11px] font-extrabold text-blue-400 uppercase tracking-widest">
                        Instant Concierge
                      </span>
                      <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                        Reserve Your Driver
                      </h3>
                    </div>

                    {/* Service Tabs */}
                    <div className="flex bg-slate-900/90 p-1 rounded-2xl border border-white/10">
                      {[
                        { id: 'airport', label: 'Airport', icon: Plane },
                        { id: 'outstation', label: 'Outstation', icon: Compass },
                        { id: 'hourly', label: 'Hourly', icon: Clock },
                      ].map((tab) => {
                        const TabIcon = tab.icon;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                              activeTab === tab.id
                                ? 'bg-blue-600 text-white shadow-md'
                                : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            <TabIcon size={13} />
                            <span>{tab.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Form Inputs */}
                  <form onSubmit={handleConciergeSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {/* Pickup Input */}
                      <div className="relative">
                        <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                          Pickup Location / Hub
                        </label>
                        <div className="flex items-center bg-slate-900/80 border border-white/15 focus-within:border-blue-500 rounded-2xl px-3.5 py-3 transition">
                          <MapPin size={16} className="text-blue-400 mr-2.5 shrink-0" />
                          <input
                            type="text"
                            value={pickupLocation}
                            onChange={(e) => setPickupLocation(e.target.value)}
                            placeholder="Enter pickup address or airport"
                            className="bg-transparent text-white text-xs sm:text-sm font-medium focus:outline-none w-full placeholder:text-slate-500"
                          />
                        </div>
                      </div>

                      {/* Drop Location */}
                      <div className="relative">
                        <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                          Destination / City
                        </label>
                        <div className="flex items-center bg-slate-900/80 border border-white/15 focus-within:border-blue-500 rounded-2xl px-3.5 py-3 transition">
                          <MapPin size={16} className="text-indigo-400 mr-2.5 shrink-0" />
                          <input
                            type="text"
                            value={dropLocation}
                            onChange={(e) => setDropLocation(e.target.value)}
                            placeholder="Enter drop location"
                            className="bg-transparent text-white text-xs sm:text-sm font-medium focus:outline-none w-full placeholder:text-slate-500"
                          />
                        </div>
                      </div>
                    </div>

                    <div className={`grid grid-cols-1 ${activeTab === 'outstation' ? 'sm:grid-cols-3' : 'sm:grid-cols-2'} gap-3.5`}>
                      {/* Pickup Date */}
                      <div>
                        <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                          Pickup Date
                        </label>
                        <div className="flex items-center bg-slate-900/80 border border-white/15 focus-within:border-blue-500 rounded-2xl px-3.5 py-3 transition">
                          <Calendar size={16} className="text-emerald-400 mr-2.5 shrink-0" />
                          <input
                            type="date"
                            value={pickupDate}
                            onChange={(e) => setPickupDate(e.target.value)}
                            className="bg-transparent text-white text-xs sm:text-sm font-medium focus:outline-none w-full cursor-pointer [color-scheme:dark]"
                          />
                        </div>
                      </div>

                      {/* Return Date (outstation is always round-trip) */}
                      {activeTab === 'outstation' && (
                        <div>
                          <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                            Return Date
                          </label>
                          <div className="flex items-center bg-slate-900/80 border border-white/15 focus-within:border-blue-500 rounded-2xl px-3.5 py-3 transition">
                            <Calendar size={16} className="text-emerald-400 mr-2.5 shrink-0" />
                            <input
                              type="date"
                              min={pickupDate}
                              value={returnDate}
                              onChange={(e) => setReturnDate(e.target.value)}
                              className="bg-transparent text-white text-xs sm:text-sm font-medium focus:outline-none w-full cursor-pointer [color-scheme:dark]"
                            />
                          </div>
                        </div>
                      )}

                      {/* Submit CTA */}
                      <div className="flex items-end">
                        <button
                          type="submit"
                          className="w-full py-3.5 px-6 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm tracking-wide shadow-[0_10px_25px_-5px_rgba(37,99,235,0.6)] transition-all flex items-center justify-center gap-2 group cursor-pointer"
                        >
                          <span>FIND MY RIDE</span>
                          <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                        </button>
                      </div>
                    </div>
                  </form>
                </div>
              </motion.div>
            )}

            {/* ACT IV: TRANSITION TO AIRPORT & HIGHWAY MOBILITY (82% - 100%) */}
            {currentStage === 3 && (
              <motion.div
                key="stage-3"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20, filter: 'blur(8px)' }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="max-w-2xl pointer-events-auto"
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-400/30 text-amber-300 text-xs font-bold uppercase tracking-widest mb-4 backdrop-blur-md">
                  <Plane size={14} className="text-amber-400" />
                  <span>Seamless Airport Connectivity</span>
                </div>

                <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight uppercase">
                  YOUR JOURNEY <br />
                  <span className="text-amber-400">STARTS BEFORE</span> <br />
                  THE AIRPORT.
                </h2>

                <p className="text-sm sm:text-base text-slate-300 mt-4 leading-relaxed font-normal max-w-xl">
                  Flight monitoring with zero wait charges for delayed flights.
                  Your driver greets you right at arrivals with luggage assistance and direct curb transit.
                </p>

                <div className="flex flex-wrap items-center gap-4 mt-8">
                  <Link
                    to="/airports"
                    className="px-8 py-4 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm sm:text-base tracking-wide shadow-[0_10px_30px_-5px_rgba(245,158,11,0.6)] transition-all inline-flex items-center gap-2 group"
                  >
                    <span>EXPLORE AIRPORT TRANSFERS</span>
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Scroll Indicator */}
        <div className="relative z-20 pb-8 flex justify-center pointer-events-none">
          <div className="flex flex-col items-center gap-1.5 opacity-70">
            <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
              Scroll to explore
            </span>
            <div className="w-5 h-8 rounded-full border border-white/20 flex justify-center p-1">
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                className="w-1 h-2 bg-blue-400 rounded-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero3DExperience;
