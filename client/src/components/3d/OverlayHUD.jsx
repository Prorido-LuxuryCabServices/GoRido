import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Plane,
  Compass,
  Clock,
  ShieldCheck,
  Sparkles,
  ChevronRight,
  MapPin,
  Calendar,
  Users,
  Car,
  CheckCircle2,
} from 'lucide-react';

const OverlayHUD = ({
  scrollProgress = 0,
  activeCategory = 'sedan',
  onChangeCategory = () => {},
}) => {
  const navigate = useNavigate();

  // Booking Concierge state
  const [activeTab, setActiveTab] = useState('airport');
  const [pickupLocation, setPickupLocation] = useState('Delhi Airport (DEL)');
  const [dropLocation, setDropLocation] = useState('Connaught Place, New Delhi');
  const [pickupDate, setPickupDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  });

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    navigate('/booking', {
      state: {
        serviceType: activeTab,
        pickup: pickupLocation,
        drop: dropLocation,
        date: pickupDate,
        category: activeCategory,
      },
    });
  };

  const p = Math.max(0, Math.min(1, scrollProgress));

  // Determine active stage
  const currentStage =
    p < 0.25 ? 0 : p < 0.5 ? 1 : p < 0.75 ? 2 : p < 0.9 ? 3 : 4;

  const fleetData = {
    sedan: {
      name: 'Executive Sedan',
      models: 'Maruti Dzire / Toyota Etios / Hyundai Aura',
      seats: '4+1 Passengers',
      luggage: '2 Large + 2 Small Bags',
      rate: '₹18 / km',
      desc: 'Ideal for airport runs, executive business commuting, and daily city travel.',
    },
    suv: {
      name: 'Comfort SUV',
      models: 'Maruti Ertiga / Kia Carens',
      seats: '6+1 Passengers',
      luggage: '4 Large Bags',
      rate: '₹24 / km',
      desc: 'Generous legroom, high seating stance, and ideal family luggage space.',
    },
    luxury: {
      name: 'Luxury S-Class',
      models: 'Mercedes-Benz E/S-Class / BMW 7-Series',
      seats: '4+1 Passengers',
      luggage: '3 Large Bags',
      rate: '₹35 / km',
      desc: 'First-class luxury, acoustic whisper tranquility, and VIP chauffeur etiquette.',
    },
    van: {
      name: 'VIP Urbania / Tempo',
      models: 'Force Urbania Luxury / Tempo Traveller',
      seats: '9 to 16 Passengers',
      luggage: '10+ Bags',
      rate: '₹38 / km',
      desc: 'Reclining captain seats, panoramic glass, and large corporate group comfort.',
    },
  };

  const currentFleet = fleetData[activeCategory] || fleetData.sedan;

  return (
    <div className="pointer-events-none fixed inset-0 z-10 w-screen h-screen flex flex-col justify-between p-4 sm:p-8 lg:p-12">
      {/* Top HUD Status Bar */}
      <div className="pt-16 sm:pt-20 flex items-center justify-between gap-4 max-w-7xl mx-auto w-full">
        {/* Active Stage Indicator */}
        <div className="hidden sm:flex items-center gap-2 bg-slate-950/70 backdrop-blur-xl border border-white/10 px-4 py-1.5 rounded-full text-[11px] font-bold tracking-wider uppercase text-slate-300">
          <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
          <span>
            {currentStage === 0 && '01 // Studio Showcase'}
            {currentStage === 1 && '02 // Airport Runway Transit'}
            {currentStage === 2 && '03 // Intercity Highway'}
            {currentStage === 3 && '04 // 3D Digital Showroom'}
            {currentStage === 4 && '05 // Concierge Reservation'}
          </span>
        </div>

        {/* Global Quick Hub */}
        <div className="pointer-events-auto ml-auto flex items-center gap-3">
          <Link
            to="/booking"
            className="px-5 py-2 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-black text-xs tracking-wider uppercase shadow-[0_0_20px_rgba(37,99,235,0.7)] transition-all"
          >
            BOOK NOW
          </Link>
        </div>
      </div>

      {/* Main Spatial Story Content (Fades & Transitions per stage) */}
      <div className="my-auto max-w-7xl mx-auto w-full">
        <AnimatePresence mode="wait">
          {/* STAGE 0: STUDIO HERO */}
          {currentStage === 0 && (
            <motion.div
              key="stage-0"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20, filter: 'blur(8px)' }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl pointer-events-auto"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/15 border border-blue-400/30 text-blue-300 text-xs font-black tracking-widest uppercase mb-4 backdrop-blur-md">
                <Sparkles size={13} className="text-blue-400 animate-spin" style={{ animationDuration: '8s' }} />
                <span>Next-Gen Chauffeur Mobility</span>
              </div>

              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-black text-white leading-[0.98] tracking-tight uppercase">
                GO <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-white">
                  BEYOND
                </span> <br />
                THE RIDE.
              </h1>

              <p className="text-sm sm:text-base text-slate-300 mt-5 leading-relaxed font-normal max-w-lg">
                Experience verified luxury sedans, SUVs, and executive coaches.
                Transparent per-km fares, zero surge, and dedicated professional drivers across 100+ cities in India.
              </p>

              <div className="flex flex-wrap items-center gap-4 mt-8">
                <Link
                  to="/booking"
                  className="px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-sm sm:text-base tracking-wide shadow-[0_10px_30px_-5px_rgba(37,99,235,0.7)] transition-all hover:-translate-y-0.5 inline-flex items-center gap-2 group"
                >
                  <span>BOOK YOUR RIDE</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>

                <div className="text-xs text-slate-400 font-semibold flex items-center gap-2 px-4 py-3 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
                  <span>🖱️ Drag to rotate 3D vehicle</span>
                </div>
              </div>
            </motion.div>
          )}

          {/* STAGE 1: AIRPORT RUNWAY */}
          {currentStage === 1 && (
            <motion.div
              key="stage-1"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20, filter: 'blur(8px)' }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl pointer-events-auto"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-black tracking-widest uppercase mb-4 backdrop-blur-md">
                <Plane size={14} className="text-amber-400" />
                <span>Airport Mobility Network</span>
              </div>

              <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white leading-tight tracking-tight uppercase">
                YOUR JOURNEY <br />
                <span className="text-amber-400">STARTS BEFORE</span> <br />
                THE AIRPORT.
              </h2>

              <div className="grid grid-cols-2 gap-3 mt-6 max-w-lg">
                {[
                  'Live Flight Telemetry',
                  'Meet & Assist at Gate',
                  'Zero Wait Fee on Delays',
                  'Transparent Fixed Fares',
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-950/80 border border-white/10 text-xs font-semibold text-slate-200 backdrop-blur-md"
                  >
                    <CheckCircle2 size={14} className="text-amber-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  to="/airports"
                  className="px-8 py-4 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-sm tracking-wide shadow-[0_10px_30px_-5px_rgba(245,158,11,0.6)] transition-all inline-flex items-center gap-2 group"
                >
                  <span>EXPLORE AIRPORT TRANSFERS</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          )}

          {/* STAGE 2: INTERCITY HIGHWAY */}
          {currentStage === 2 && (
            <motion.div
              key="stage-2"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20, filter: 'blur(8px)' }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl pointer-events-auto"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/15 border border-blue-400/30 text-blue-300 text-xs font-black tracking-widest uppercase mb-4 backdrop-blur-md">
                <Compass size={14} className="text-blue-400" />
                <span>Intercity &amp; Outstation</span>
              </div>

              <h2 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white leading-tight tracking-tight uppercase">
                THE ROAD <br />
                <span className="text-blue-400">IS YOURS.</span>
              </h2>

              <p className="text-sm sm:text-base text-slate-300 mt-4 leading-relaxed font-normal max-w-md">
                Verified drivers for long-distance highways. Transparent per-km rates with zero hidden surge charges.
              </p>

              <div className="mt-8">
                <Link
                  to="/services/intercity-outstation-cabs"
                  className="px-8 py-4 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-black text-sm tracking-wide shadow-[0_10px_30px_-5px_rgba(37,99,235,0.7)] transition-all inline-flex items-center gap-2 group"
                >
                  <span>EXPLORE INTERCITY ROUTES</span>
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </motion.div>
          )}

          {/* STAGE 3: 3D DIGITAL FLEET SHOWROOM */}
          {currentStage === 3 && (
            <motion.div
              key="stage-3"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20, filter: 'blur(8px)' }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-3xl pointer-events-auto"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-500/15 border border-purple-400/30 text-purple-300 text-xs font-black tracking-widest uppercase mb-4 backdrop-blur-md">
                <Car size={14} className="text-purple-400" />
                <span>3D Virtual Showroom</span>
              </div>

              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight uppercase">
                CHOOSE <br />
                <span className="text-purple-400">YOUR RIDE.</span>
              </h2>

              {/* Category Selector Buttons */}
              <div className="flex flex-wrap gap-2.5 mt-6">
                {[
                  { id: 'sedan', label: 'Sedan' },
                  { id: 'suv', label: 'SUV' },
                  { id: 'luxury', label: 'Luxury Class' },
                  { id: 'van', label: 'Executive Van' },
                ].map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onChangeCategory(cat.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                      activeCategory === cat.id
                        ? 'bg-purple-600 text-white shadow-[0_0_20px_rgba(168,85,247,0.7)] scale-105'
                        : 'bg-slate-950/80 text-slate-300 border border-white/10 hover:border-purple-400/50'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              {/* Live Vehicle Specifications HUD */}
              <div className="mt-6 p-5 rounded-2xl bg-slate-950/90 backdrop-blur-2xl border border-purple-500/30 max-w-md shadow-2xl">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-black text-white">{currentFleet.name}</h3>
                  <span className="text-sm font-extrabold text-purple-400">{currentFleet.rate}</span>
                </div>
                <p className="text-xs text-slate-400 mb-3">{currentFleet.models}</p>
                <div className="grid grid-cols-2 gap-2 text-xs text-slate-300 mb-4">
                  <div className="flex items-center gap-1.5">
                    <Users size={13} className="text-purple-400" />
                    <span>{currentFleet.seats}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck size={13} className="text-purple-400" />
                    <span>{currentFleet.luggage}</span>
                  </div>
                </div>
                <Link
                  to="/booking"
                  className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs text-center block transition shadow-md"
                >
                  RESERVE THIS FLEET
                </Link>
              </div>
            </motion.div>
          )}

          {/* STAGE 4: FINAL CONCIERGE BOOKING CONSOLE */}
          {currentStage === 4 && (
            <motion.div
              key="stage-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20, filter: 'blur(8px)' }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl mx-auto w-full pointer-events-auto"
            >
              <div className="bg-slate-950/90 backdrop-blur-2xl border border-blue-500/30 rounded-[32px] p-6 sm:p-8 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.9)]">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                  <div>
                    <span className="text-[11px] font-extrabold text-blue-400 uppercase tracking-widest">
                      Ready For A Better Journey?
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                      Instant Chauffeur Concierge
                    </h3>
                  </div>

                  <div className="flex bg-slate-900 p-1 rounded-xl border border-white/10">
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
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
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

                <form onSubmit={handleBookingSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                        Pickup Location
                      </label>
                      <div className="flex items-center bg-slate-900/90 border border-white/15 focus-within:border-blue-500 rounded-2xl px-3.5 py-3 transition">
                        <MapPin size={16} className="text-blue-400 mr-2.5 shrink-0" />
                        <input
                          type="text"
                          value={pickupLocation}
                          onChange={(e) => setPickupLocation(e.target.value)}
                          className="bg-transparent text-white text-xs sm:text-sm font-medium focus:outline-none w-full"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                        Destination
                      </label>
                      <div className="flex items-center bg-slate-900/90 border border-white/15 focus-within:border-blue-500 rounded-2xl px-3.5 py-3 transition">
                        <MapPin size={16} className="text-indigo-400 mr-2.5 shrink-0" />
                        <input
                          type="text"
                          value={dropLocation}
                          onChange={(e) => setDropLocation(e.target.value)}
                          className="bg-transparent text-white text-xs sm:text-sm font-medium focus:outline-none w-full"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                        Date
                      </label>
                      <div className="flex items-center bg-slate-900/90 border border-white/15 focus-within:border-blue-500 rounded-2xl px-3.5 py-3 transition">
                        <Calendar size={16} className="text-emerald-400 mr-2.5 shrink-0" />
                        <input
                          type="date"
                          value={pickupDate}
                          onChange={(e) => setPickupDate(e.target.value)}
                          className="bg-transparent text-white text-xs sm:text-sm font-medium focus:outline-none w-full [color-scheme:dark]"
                        />
                      </div>
                    </div>

                    <div className="flex items-end">
                      <button
                        type="submit"
                        className="w-full py-3.5 px-6 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm tracking-wide shadow-[0_10px_25px_-5px_rgba(37,99,235,0.7)] transition-all flex items-center justify-center gap-2 group cursor-pointer"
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
        </AnimatePresence>
      </div>

      {/* Bottom Scroll Progress Bar */}
      <div className="pb-6 max-w-7xl mx-auto w-full flex items-center justify-between text-xs text-slate-500">
        <span className="uppercase font-bold tracking-widest text-[10px] text-slate-400">
          Scroll to navigate 3D world
        </span>
        <div className="w-36 h-1 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-500 via-sky-400 to-amber-400 transition-all duration-150"
            style={{ width: `${Math.round(p * 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default OverlayHUD;
