import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import AnimatedCounter from './AnimatedCounter';
import { ScrollBlurReveal, BlurRevealItem } from './animations/ScrollBlurReveal';
import { CountUpNumber, LineMaskReveal, ShimmerText } from './animations/TextAnimations';
import { StatsCounterPattern } from './ContextualBgPatterns';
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
      <img src="/brand-logos/suzuki-logo.png" alt="Maruti Suzuki" loading="lazy" decoding="async" className="h-8 w-auto object-contain" />
    )
  },
  {
    name: 'Hyundai',
    svg: (
      <img src="/brand-logos/hyundai-logo.png" alt="Hyundai" loading="lazy" decoding="async" className="h-8 w-auto object-contain" />
    )
  },
  {
    name: 'Tata Motors',
    svg: (
      <img src="/brand-logos/tata-logo.png" alt="Tata Motors" loading="lazy" decoding="async" className="h-8 w-auto object-contain" />
    )
  },
  {
    name: 'Toyota',
    svg: (
      <img src="/brand-logos/toyota-logo.png" alt="Toyota" loading="lazy" decoding="async" className="h-8 w-auto object-contain" />
    )
  },
  {
    name: 'Honda',
    svg: (
      <img src="/brand-logos/honda-logo.png" alt="Honda" loading="lazy" decoding="async" className="h-8 w-auto object-contain" />
    )
  },
  {
    name: 'Kia',
    svg: (
      <img src="/brand-logos/kia-logo.png" alt="Kia" loading="lazy" decoding="async" className="h-8 w-auto object-contain" />
    )
  },
  {
    name: 'Mahindra',
    svg: (
      <img src="/brand-logos/mahindra-logo.png" alt="Mahindra" loading="lazy" decoding="async" className="h-8 w-auto object-contain" />
    )
  },
  {
    name: 'MG Motor',
    svg: (
      <img src="/brand-logos/mg-logo.png" alt="MG Motor" loading="lazy" decoding="async" className="h-8 w-auto object-contain" />
    )
  }
];

const HomeTrustFeatures = () => {
 return (
 <div className="w-full">
 {/* 1. BRAND LOGO MARQUEE */}
 <div className="py-6 sm:py-8 bg-white border-b border-borderColor/50 overflow-hidden transition-colors">
 <div className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto">
 <ScrollBlurReveal blur="8px" yOffset={14} className="text-center mb-5">
 <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-slate-400 ">
 Verified Commercial Vehicles From Leading Automakers
 </span>
 </ScrollBlurReveal>

 {/* Continuous Marquee Carousel */}
 <div className="relative overflow-hidden w-full select-none">
 {/* Soft Edge Fade Gradients */}
 <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-r from-white via-white/80 to-transparent z-10 pointer-events-none" />
 <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-28 bg-gradient-to-l from-white via-white/80 to-transparent z-10 pointer-events-none" />

 <motion.div
 className="flex items-center gap-12 sm:gap-16 w-max text-slate-500 "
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
 <div id="trust-safety" className="relative scroll-mt-24 py-10 sm:py-14 bg-slate-50/60 border-b border-borderColor/60 overflow-hidden transition-colors">
 <StatsCounterPattern />
 <div className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto">
 {/* 4 Trust Metrics */}
 <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 text-center">
 {[
 { end: 99.4, decimals: 1, suffix: "%", label: "On-time pickup rate" },
 { end: 4.9, decimals: 1, suffix: "/5", label: "Customer satisfaction" },
 { end: 50000, suffix: "+", label: "Successful trips", duration: 2000 },
 { end: 100, suffix: "+", label: "Cities covered" }
 ].map((stat, i) => (
 <BlurRevealItem
 key={i}
 index={i}
 stagger={0.08}
 className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs hover:shadow-md transition-all"
 >
 <div className="text-3xl sm:text-4xl font-extrabold text-[#1D61F2] tracking-tight">
 <AnimatedCounter end={stat.end} decimals={stat.decimals || 0} suffix={stat.suffix} duration={stat.duration || 1800} />
 </div>
 <p className="text-xs sm:text-sm font-semibold text-slate-600 mt-2">
 {stat.label}
 </p>
 </BlurRevealItem>
 ))}
 </div>
 </div>
 </div>

 {/* 3. WHY GORIDO (6-PILLAR VALUES GRID) */}
 <div id="why-gorido" className="relative scroll-mt-24 py-14 sm:py-20 bg-gradient-to-b from-slate-50/90 via-blue-50/40 to-slate-50/90 text-slate-900 overflow-hidden border-t border-slate-200/80 transition-colors">
 
 {/* Rich Background Pattern 1: Geometric Precision Grid with Node Accents */}
 <svg className="absolute inset-0 w-full h-full opacity-40 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
 <defs>
 <pattern id="why-gorido-grid" width="40" height="40" patternUnits="userSpaceOnUse">
 <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#94A3B8" strokeWidth="0.75" strokeDasharray="3 3" />
 <circle cx="40" cy="40" r="1.5" fill="#2563EB" opacity="0.6" />
 </pattern>
 </defs>
 <rect width="100%" height="100%" fill="url(#why-gorido-grid)" />
 </svg>

 {/* Rich Background Pattern 2: Concentric Luxury Orbit Rings */}
 <div className="absolute -left-28 top-1/4 w-[480px] h-[480px] rounded-full border border-blue-200/60 pointer-events-none" />
 <div className="absolute -left-16 top-1/4 w-[380px] h-[380px] rounded-full border border-dashed border-blue-300/50 pointer-events-none" />
 <div className="absolute -right-32 bottom-1/4 w-[520px] h-[520px] rounded-full border border-indigo-200/50 pointer-events-none" />
 <div className="absolute -right-16 bottom-1/4 w-[400px] h-[400px] rounded-full border border-dashed border-blue-300/40 pointer-events-none" />

 {/* Ambient Radial Color Glows */}
 <div className="absolute top-1/3 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-blue-500/[0.08] blur-[110px] rounded-full pointer-events-none" />
 <div className="absolute bottom-1/3 right-1/3 translate-x-1/2 translate-y-1/2 w-[600px] h-[350px] bg-indigo-500/[0.07] blur-[110px] rounded-full pointer-events-none" />

 <div className="relative px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto z-10">
 {/* Header with Tightened Vertical Gap */}
 <ScrollBlurReveal className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
 {/* Prominent Large Why GoRido Badge Box */}
 <div className="inline-flex items-center gap-2.5 px-6 py-2 rounded-full bg-blue-50 border border-blue-200 text-primary text-xs sm:text-sm font-extrabold uppercase tracking-widest mb-3 shadow-2xs hover:shadow-xs transition-all">
 <Sparkles size={16} className="text-primary animate-pulse" />
 <span>Why GoRido</span>
 </div>

 <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
 Why People Choose{' '}
 <span className="bg-gradient-to-r from-[#1D61F2] via-blue-600 to-indigo-600 bg-clip-text text-transparent">
 GoRido
 </span>
 </h2>

 <p className="text-slate-600 text-sm sm:text-base mt-2.5 max-w-2xl mx-auto leading-relaxed">
 Built for comfortable rides, polite drivers, and complete peace of mind on every journey.
 </p>
 </ScrollBlurReveal>

 {/* Large Spacious 6-Pillar Value Cards */}
 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
 {[
 { 
 title: "Verified, Polite Drivers", 
 desc: "Every driver has a verified commercial taxi license, clean background, and plenty of highway driving experience.", 
 tag: "Verified Drivers",
 metric: "Licensed Drivers",
 icon: ShieldCheck, 
 badge: "bg-blue-50 text-[#1D61F2] border border-blue-100 ",
 },
 { 
 title: "Fixed Fares, No Extra Costs", 
 desc: "Know your exact price before booking. Clear per-km rates with tolls and taxes included, and zero surprise surge fees.", 
 tag: "Clear Prices",
 metric: "No Hidden Surge",
 icon: Scale,
 badge: "bg-blue-50 text-[#1D61F2] border border-blue-100 ",
 },
 { 
 title: "Clean & Safe Cabs", 
 desc: "Every car is cleaned and sanitized before your trip, with working AC, seatbelts, and plenty of luggage space.", 
 tag: "Clean Cabs",
 metric: "Sanitized & Checked",
 icon: CheckCircle2,
 badge: "bg-blue-50 text-[#1D61F2] border border-blue-100 ",
 },
 { 
 title: "Always On-Time Pickup", 
 desc: "Your cab arrives on time so you never miss a flight or meeting. We guarantee zero last-minute driver cancellations.", 
 tag: "On-Time Guarantee",
 metric: "Never Cancelled",
 icon: Clock,
 badge: "bg-amber-50 text-amber-600 border border-amber-100 ",
 },
 { 
 title: "24/7 Phone & WhatsApp Help", 
 desc: "Need help during your ride? Our friendly team is always available to assist you over phone call or WhatsApp message.", 
 tag: "24/7 Support",
 metric: "Call & WhatsApp",
 icon: Navigation,
 badge: "bg-blue-50 text-[#1D61F2] border border-blue-100 ",
 },
 { 
 title: "Easy & Comfortable Rides", 
 desc: "Relax in comfortable seats with cold AC, smooth driving, and helpful drivers who gladly assist with heavy luggage.", 
 tag: "Comfort First",
 metric: "Smooth Journeys",
 icon: Car,
 badge: "bg-blue-50 text-[#1D61F2] border border-blue-100 ",
 }
 ].map((pillar, idx) => {
 const PillarIcon = pillar.icon;
 return (
 <BlurRevealItem
 key={idx}
 index={idx}
 stagger={0.08}
 className="bg-white rounded-3xl p-7 sm:p-9 border border-slate-200/90 shadow-sm hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 flex flex-col justify-between group text-left relative overflow-hidden min-h-[300px]"
 >
 <div>
 <div className="flex items-center justify-between mb-5">
 {/* Large Icon Box */}
 <div className={`w-14 h-14 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-xs ${pillar.badge}`}>
 <PillarIcon size={26} strokeWidth={2.2} />
 </div>
 <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider bg-slate-50 px-3 py-1.5 rounded-full border border-slate-200/70 ">
 {pillar.tag}
 </span>
 </div>
 <h4 className="font-extrabold text-slate-900 text-lg sm:text-xl group-hover:text-primary transition-colors duration-200">
 {pillar.title}
 </h4>
 <p className="text-sm sm:text-[15px] text-slate-600 mt-3 leading-relaxed font-normal">
 {pillar.desc}
 </p>
 </div>

 {/* Enhanced Bottom Operational Guarantee Bar */}
 <div className="mt-7 pt-4 border-t border-slate-100 flex items-center justify-between">
 <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
 Our Promise
 </span>
 <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-extrabold text-slate-800 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200/80 ">
 <CheckCircle2 size={15} className="text-emerald-500 shrink-0" />
 {pillar.metric}
 </span>
 </div>
 </BlurRevealItem>
 );
 })}
 </div>
 </div>
 </div>
 </div>
 );
};

export default HomeTrustFeatures;
