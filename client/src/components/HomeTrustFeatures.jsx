import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import AnimatedCounter from './AnimatedCounter';
import {
  ShieldCheck,
  Lock,
  Car,
  Check,
  TrendingUp,
  Users,
  Handshake,
  MapPin,
  ClipboardList,
  Zap,
  Heart,
  Sparkles,
  Clock,
  Scale,
  Compass,
  Award,
  ArrowRight,
  Star,
  CheckCircle2,
  Navigation,
} from 'lucide-react';

const BrandLogos = [
  {
    name: 'Maruti Suzuki',
    svg: (
      <div className="flex items-center gap-1.5 font-bold tracking-tight text-xs font-sans">
        <span className="text-red-600 font-black text-sm">S</span>
        <span>MARUTI SUZUKI</span>
      </div>
    )
  },
  {
    name: 'Hyundai',
    svg: (
      <svg className="h-6 w-auto" viewBox="0 0 50 30" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="25" cy="15" rx="22" ry="12" stroke="currentColor" strokeWidth="2" />
        <path d="M16 8 L22 22 M28 8 L34 22 M18 15 L32 15" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    )
  },
  {
    name: 'Tata Motors',
    svg: (
      <div className="flex items-center gap-1.5 font-extrabold tracking-widest text-xs uppercase font-sans text-blue-800">
        <span>TATA</span>
      </div>
    )
  },
  {
    name: 'Toyota',
    svg: (
      <svg className="h-7 w-auto text-red-600" viewBox="0 0 50 35" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="25" cy="17.5" rx="23" ry="15" stroke="currentColor" strokeWidth="2.5" />
        <ellipse cx="25" cy="12" rx="14" ry="7" stroke="currentColor" strokeWidth="2.2" />
        <path d="M25 5 C20 12 20 25 25 32 C30 25 30 12 25 5 Z" stroke="currentColor" strokeWidth="2" />
      </svg>
    )
  },
  {
    name: 'Honda',
    svg: (
      <div className="flex items-center justify-center font-black text-base uppercase font-sans border-2 border-current px-2 py-0.5 rounded">
        H
      </div>
    )
  },
  {
    name: 'Kia',
    svg: (
      <div className="font-extrabold tracking-widest text-sm uppercase font-sans text-red-600">
        KIA
      </div>
    )
  },
  {
    name: 'Mahindra',
    svg: (
      <div className="font-extrabold tracking-wide text-xs uppercase font-sans text-red-700">
        MAHINDRA
      </div>
    )
  },
  {
    name: 'MG Motor',
    svg: (
      <div className="flex items-center justify-center w-8 h-8 rounded-full border-2 border-current font-black text-xs">
        MG
      </div>
    )
  }
];

const HomeTrustFeatures = () => {
  return (
    <div className="w-full bg-white border-b border-borderColor/60 overflow-hidden">
      {/* 1. TOP MOVING BRANDS MARQUEE (Moves automatically with time gap / continuous loop) */}
      <div className="border-b border-borderColor/60 py-4 bg-white">
        <div className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-6">
          <div className="shrink-0 text-xs font-bold text-gray-800 uppercase tracking-wider md:border-r border-borderColor/80 md:pr-6">
            Fleet Powered By
          </div>

          {/* Infinite Moving Carousel */}
          <div className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
            <motion.div
              className="flex items-center gap-12 sm:gap-16 whitespace-nowrap will-change-transform text-gray-700"
              animate={{
                x: ['0%', '-50%'],
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: 'loop',
                  duration: 22,
                  ease: 'linear',
                },
              }}
              whileHover={{ animationPlayState: 'paused' }}
            >
              {[...BrandLogos, ...BrandLogos].map((brand, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center h-10 min-w-24 opacity-85 hover:opacity-100 hover:text-primary transition-all duration-300 transform hover:scale-110 cursor-pointer"
                  title={brand.name}
                >
                  {brand.svg}
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* 2. STATS COUNTER & TRUST CARDS */}
      <div id="trust-safety" className="scroll-mt-24 py-10 sm:py-14 bg-slate-50/60 border-b border-borderColor/60 overflow-hidden">
        <div className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto">
          {/* 4 Trust Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-center">
            <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs hover:shadow-md transition-all">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#1D61F2] tracking-tight">
                <AnimatedCounter end={99.4} decimals={1} suffix="%" duration={1800} />
              </div>
              <p className="text-xs sm:text-sm font-semibold text-slate-600 mt-2">
                On-time pickup rate
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs hover:shadow-md transition-all">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#1D61F2] tracking-tight">
                <AnimatedCounter end={4.9} decimals={1} suffix="/5" duration={1800} />
              </div>
              <p className="text-xs sm:text-sm font-semibold text-slate-600 mt-2">
                Customer satisfaction
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs hover:shadow-md transition-all">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#1D61F2] tracking-tight">
                <AnimatedCounter end={50000} suffix="+" duration={2000} />
              </div>
              <p className="text-xs sm:text-sm font-semibold text-slate-600 mt-2">
                Successful trips
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs hover:shadow-md transition-all">
              <div className="text-3xl sm:text-4xl font-extrabold text-[#1D61F2] tracking-tight">
                <AnimatedCounter end={120} suffix="+" duration={1800} />
              </div>
              <p className="text-xs sm:text-sm font-semibold text-slate-600 mt-2">
                Cities covered
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 4. WHY GORIDO (8-PILLAR VALUES GRID) - CLEAN LIGHT EDITION WITH HIGHWAY & JOURNEY PATTERNS */}
      <div id="why-gorido" className="relative scroll-mt-24 py-20 sm:py-28 bg-gradient-to-b from-[#F8FAFC] via-white to-[#F0F6FF]/40 text-slate-900 overflow-hidden border-t border-slate-200/70">
        {/* Subtle Background Pattern Texture */}
        <div className="absolute inset-0 bg-dot-matrix-subtle opacity-30 pointer-events-none" />

        {/* Ambient Radial Color Glows */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[350px] bg-blue-500/[0.04] blur-[90px] rounded-full pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[550px] h-[350px] bg-indigo-500/[0.04] blur-[90px] rounded-full pointer-events-none" />

        {/* Framing Background Motifs */}
        <div className="hidden sm:block absolute inset-x-0 top-0 max-w-7xl mx-auto px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 h-full pointer-events-none z-0">
          {/* Left Side: Scenic Highway Ribbon & Cruising Cab Pattern */}
          <div className="absolute -left-6 sm:left-2 lg:left-4 top-4 sm:top-8 pointer-events-none select-none opacity-30 sm:opacity-90 transition-opacity">
            <div className="absolute -left-16 -top-16 w-72 h-72 rounded-full border border-blue-200/40 pointer-events-none" />
            <div className="absolute -left-6 -top-6 w-52 h-52 rounded-full border border-blue-200/25 pointer-events-none" />

            <svg
              className="w-48 sm:w-68 h-26 sm:h-36 text-blue-200/60"
              viewBox="0 0 260 130"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M 10 115 C 60 115, 100 75, 180 50 C 210 40, 240 42, 255 45"
                stroke="currentColor"
                strokeWidth="18"
                strokeLinecap="round"
                className="opacity-30 text-blue-300"
              />
              <path
                d="M 15 115 C 60 115, 100 75, 180 50 C 210 40, 240 42, 250 45"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeDasharray="5 7"
                strokeLinecap="round"
                className="opacity-80"
              />
            </svg>

            <div className="absolute left-[150px] sm:left-[185px] top-[26px] sm:top-[34px] transform -rotate-[12deg] opacity-50 hover:opacity-80 transition-opacity animate-pulse">
              <Car size={24} className="text-blue-500 fill-blue-400/20" />
            </div>
          </div>

          {/* Right Side: Route Interchange & Destination Star */}
          <div className="absolute -right-8 sm:right-2 lg:right-4 top-0 pointer-events-none select-none opacity-30 sm:opacity-90 transition-opacity">
            <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full border border-indigo-200/35 pointer-events-none" />
            <div className="absolute -right-8 -top-8 w-56 h-56 rounded-full border border-indigo-200/25 pointer-events-none" />

            <div className="absolute right-28 sm:right-48 top-6 sm:top-10 animate-bounce" style={{ animationDuration: '3.5s' }}>
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-blue-50 border border-blue-200/80 flex items-center justify-center shadow-xs">
                <Compass size={17} className="text-blue-500" />
              </div>
            </div>

            <svg
              className="w-52 sm:w-80 md:w-96 h-28 sm:h-40 text-blue-200/35"
              viewBox="0 0 360 140"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M 10 120 L 350 120" stroke="currentColor" strokeWidth="4" />
              <path d="M 40 120 L 40 30 L 50 30 L 50 120" fill="currentColor" opacity="0.6" />
              <path d="M 180 120 L 180 15 L 190 15 L 190 120" fill="currentColor" opacity="0.6" />
              <path d="M 310 120 L 310 30 L 320 30 L 320 120" fill="currentColor" opacity="0.6" />
              <path d="M 10 70 Q 45 40, 185 20 Q 315 40, 350 70" stroke="currentColor" strokeWidth="2.5" />
              <path d="M 185 20 L 185 120" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
              <path d="M 115 50 L 115 120" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
              <path d="M 255 50 L 255 120" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
            </svg>
          </div>
        </div>

        <div className="relative px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto z-10">
          <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
            <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-blue-50/90 border border-blue-200/60 text-blue-600 text-xs font-bold uppercase tracking-wider mb-3">
              Why GoRido
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
              Why People Choose <span className="text-[#1D61F2]">GoRido</span>
            </h2>
            <p className="text-slate-500 text-sm sm:text-base mt-2.5 leading-relaxed">
              Built for comfortable rides, polite drivers, and complete peace of mind on every journey.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { 
                title: "Verified, Polite Drivers", 
                desc: "Every driver has a verified commercial taxi license, clean background, and plenty of highway driving experience.", 
                tag: "Verified Drivers",
                metric: "Licensed Drivers",
                icon: ShieldCheck, 
                badge: "bg-blue-50 text-[#1D61F2] border border-blue-100",
              },
              { 
                title: "Fixed Fares, No Extra Costs", 
                desc: "Know your exact price before booking. Clear per-km rates with tolls and taxes included, and zero surprise surge fees.", 
                tag: "Clear Prices",
                metric: "No Hidden Surge",
                icon: Scale, 
                badge: "bg-emerald-50 text-emerald-600 border border-emerald-100",
              },
              { 
                title: "Clean & Safe Cabs", 
                desc: "Every car is cleaned and sanitized before your trip, with working AC, seatbelts, and plenty of luggage space.", 
                tag: "Clean Cabs",
                metric: "Sanitized & Checked",
                icon: CheckCircle2, 
                badge: "bg-amber-50 text-amber-600 border border-amber-100",
              },
              { 
                title: "Always On-Time Pickup", 
                desc: "Your cab arrives on time so you never miss a flight or meeting. We guarantee zero last-minute driver cancellations.", 
                tag: "On-Time Guarantee",
                metric: "Never Cancelled",
                icon: Clock, 
                badge: "bg-purple-50 text-purple-600 border border-purple-100",
              },
              { 
                title: "24/7 Phone & WhatsApp Help", 
                desc: "Need help during your ride? Our friendly team is always available to assist you over phone call or WhatsApp message.", 
                tag: "24/7 Support",
                metric: "Call & WhatsApp",
                icon: Navigation, 
                badge: "bg-sky-50 text-sky-600 border border-sky-100",
              },
              { 
                title: "Easy & Comfortable Rides", 
                desc: "Relax in comfortable seats with cold AC, smooth driving, and helpful drivers who gladly assist with heavy luggage.", 
                tag: "Comfort First",
                metric: "Smooth Journeys",
                icon: Car, 
                badge: "bg-indigo-50 text-indigo-600 border border-indigo-100",
              }
            ].map((pillar, idx) => {
              const PillarIcon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl sm:rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group text-left relative overflow-hidden"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      {/* Icon Badge */}
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center group-hover:scale-108 transition-transform shadow-2xs ${pillar.badge}`}>
                        <PillarIcon size={22} strokeWidth={2.2} />
                      </div>
                      <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider bg-slate-50 px-2.5 py-1 rounded-full border border-slate-200/60">
                        {pillar.tag}
                      </span>
                    </div>
                    <h4 className="font-bold text-slate-900 text-base sm:text-lg group-hover:text-primary transition-colors duration-200">
                      {pillar.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 mt-2 leading-relaxed font-normal">
                      {pillar.desc}
                    </p>
                  </div>

                  {/* Clean Bottom Operational Guarantee Bar */}
                  <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                      Our Promise
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-200/60">
                      <CheckCircle2 size={12} className="text-emerald-500 shrink-0" />
                      {pillar.metric}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeTrustFeatures;
