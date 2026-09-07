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

const howItWorksSteps = [
  {
    number: '01',
    title: 'Choose Service',
    desc: 'Select your service: Airport Transfer, Outstation One-Way/Round-Trip, Hourly City Cabs, or Wedding.',
    icon: MapPin,
    badgeColor: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    borderHover: 'hover:border-emerald-300',
    numColor: 'text-emerald-500',
    waveFill: 'fill-emerald-100/80',
    glow: 'bg-emerald-200/40',
    tag: 'Fast Selection',
    tagColor: 'text-emerald-600',
    arrowBg: 'bg-emerald-500',
  },
  {
    number: '02',
    title: 'Fill Quick Details',
    desc: 'Enter pickup city, destination, airport terminal, preferred date, and pickup time.',
    icon: Navigation,
    badgeColor: 'bg-blue-50 text-blue-600 border-blue-100',
    borderHover: 'hover:border-blue-300',
    numColor: 'text-blue-500',
    waveFill: 'fill-blue-100/80',
    glow: 'bg-blue-200/40',
    tag: 'Instant Routing',
    tagColor: 'text-blue-600',
    arrowBg: 'bg-blue-500',
  },
  {
    number: '03',
    title: 'Pick Your Cab',
    desc: 'Compare Dzire, Etios, Ertiga, Innova Crysta, and luxury sedans with upfront all-inclusive pricing.',
    icon: Car,
    badgeColor: 'bg-amber-50 text-amber-600 border-amber-100',
    borderHover: 'hover:border-amber-300',
    numColor: 'text-amber-500',
    waveFill: 'fill-amber-100/80',
    glow: 'bg-amber-200/40',
    tag: 'Best Prices',
    tagColor: 'text-amber-600',
    arrowBg: 'bg-amber-500',
  },
  {
    number: '04',
    title: 'Enjoy the Ride',
    desc: 'Receive chauffeur details 2 hours before pickup. Sit back, relax, and travel seamlessly.',
    icon: CheckCircle2,
    badgeColor: 'bg-violet-50 text-violet-600 border-violet-100',
    borderHover: 'hover:border-violet-300',
    numColor: 'text-violet-500',
    waveFill: 'fill-violet-100/80',
    glow: 'bg-violet-200/40',
    tag: 'Book Now',
    tagColor: 'text-violet-600',
    arrowBg: 'bg-violet-500',
    isLink: true,
    link: '/booking',
  },
];

const HomeTrustFeatures = () => {
  return (
    <div className="w-full bg-white border-b border-borderColor/60 overflow-hidden">
      {/* 1. TOP MOVING BRANDS MARQUEE (Moves automatically with time gap / continuous loop) */}
      <div className="border-b border-borderColor/60 py-4 bg-white">
        <div className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-6">
          <div className="shrink-0 text-xs font-bold text-gray-800 uppercase tracking-wider md:border-r border-borderColor/80 md:pr-6">
            Brands we love to serve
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

      {/* 2. STATS COUNTER & TRUST CARDS (MATCHING USER SCREENSHOT) */}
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

      {/* 3. HOW IT WORKS? SECTION WITH AIRPLANE, SKYLINE, CONNECTOR & BACKGROUND PATTERNS */}
      <div id="how-it-works" className="relative scroll-mt-24 py-20 sm:py-28 bg-gradient-to-b from-[#F8FAFC] via-[#F0F6FF]/50 to-white border-y border-slate-200/70 overflow-hidden">
        {/* Subtle Background Pattern Texture */}
        <div className="absolute inset-0 bg-dot-matrix-subtle opacity-35 pointer-events-none" />

        {/* Sweeping Orbit Rings / Waves across the section */}
        <div className="absolute -left-36 -top-36 w-[550px] h-[550px] rounded-full border border-blue-200/40 pointer-events-none" />
        <div className="absolute -left-20 -top-20 w-[420px] h-[420px] rounded-full border border-blue-200/30 pointer-events-none" />
        <div className="absolute -right-36 -bottom-36 w-[600px] h-[600px] rounded-full border border-indigo-200/30 pointer-events-none" />
        <div className="absolute -right-20 -bottom-20 w-[440px] h-[440px] rounded-full border border-indigo-200/20 pointer-events-none" />

        {/* Ambient Colored Glows Behind Each Card Position */}
        <div className="hidden lg:grid grid-cols-4 max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 absolute inset-0 pointer-events-none z-0">
          <div className="relative flex items-center justify-center">
            <div className="w-56 h-56 rounded-full bg-emerald-500/[0.07] blur-3xl" />
          </div>
          <div className="relative flex items-center justify-center">
            <div className="w-56 h-56 rounded-full bg-blue-500/[0.07] blur-3xl" />
          </div>
          <div className="relative flex items-center justify-center">
            <div className="w-56 h-56 rounded-full bg-amber-500/[0.07] blur-3xl" />
          </div>
          <div className="relative flex items-center justify-center">
            <div className="w-56 h-56 rounded-full bg-purple-500/[0.07] blur-3xl" />
          </div>
        </div>
        
        {/* Framing Background Motifs (Bound to Max Content Width so they frame the header gracefully across all screens) */}
        <div className="hidden sm:block absolute inset-x-0 top-0 max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 h-full pointer-events-none z-0">
          {/* Left Side: Airplane & Curved Flight Trail */}
          <div className="absolute -left-6 sm:left-2 lg:left-4 top-4 sm:top-8 pointer-events-none select-none opacity-30 sm:opacity-90 transition-opacity">
            {/* Subtle concentric ripple circles on left */}
            <div className="absolute -left-16 -top-16 w-72 h-72 rounded-full border border-blue-200/50 pointer-events-none" />
            <div className="absolute -left-6 -top-6 w-52 h-52 rounded-full border border-blue-200/35 pointer-events-none" />
            <div className="absolute left-6 top-6 w-32 h-32 rounded-full bg-blue-100/30 blur-2xl pointer-events-none" />

            {/* Dotted Curved Flight Path */}
            <svg
              className="w-44 sm:w-64 h-24 sm:h-32 text-blue-300/70"
              viewBox="0 0 240 120"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M 10 110 C 50 100, 100 80, 190 28"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeDasharray="4 6"
                strokeLinecap="round"
              />
            </svg>

            {/* Airplane Silhouette with Gentle Floating Lift */}
            <div className="absolute left-[155px] sm:left-[192px] top-[14px] sm:top-[18px] transform -rotate-[22deg] hover:scale-110 transition-transform duration-500 animate-pulse">
              <svg
                className="w-8 h-8 sm:w-11 sm:h-11 text-blue-300 drop-shadow-xs"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
              </svg>
            </div>
          </div>

          {/* Right Side: City Skyline Silhouette & Floating Map Pin */}
          <div className="absolute -right-8 sm:right-2 lg:right-4 top-0 pointer-events-none select-none opacity-30 sm:opacity-90 transition-opacity">
            {/* Subtle concentric ripple circles on right */}
            <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full border border-blue-200/40 pointer-events-none" />
            <div className="absolute -right-8 -top-8 w-60 h-60 rounded-full border border-blue-200/30 pointer-events-none" />
            <div className="absolute right-6 top-6 w-36 h-36 rounded-full bg-indigo-100/25 blur-2xl pointer-events-none" />

            {/* Floating Location Pin */}
            <div className="absolute right-28 sm:right-44 top-6 sm:top-10 animate-bounce" style={{ animationDuration: '3s' }}>
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-blue-100/80 border border-blue-200 flex items-center justify-center shadow-xs">
                <MapPin size={18} className="text-blue-500 fill-blue-400/30" />
              </div>
            </div>

            {/* City Skyline Silhouette SVG */}
            <svg
              className="w-52 sm:w-80 md:w-96 h-32 sm:h-44 text-blue-200/40"
              viewBox="0 0 400 160"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Background skyline towers */}
              <rect x="20" y="70" width="22" height="90" rx="2" />
              <rect x="50" y="45" width="28" height="115" rx="2" />
              <rect x="85" y="80" width="20" height="80" rx="2" />
              <rect x="112" y="30" width="34" height="130" rx="2" />
              <line x1="129" y1="12" x2="129" y2="30" stroke="currentColor" strokeWidth="2" />
              <rect x="154" y="60" width="26" height="100" rx="2" />
              <rect x="188" y="38" width="30" height="122" rx="2" />
              <line x1="203" y1="20" x2="203" y2="38" stroke="currentColor" strokeWidth="2" />
              <rect x="226" y="75" width="24" height="85" rx="2" />
              <rect x="258" y="24" width="38" height="136" rx="2" />
              <line x1="277" y1="6" x2="277" y2="24" stroke="currentColor" strokeWidth="2" />
              <rect x="304" y="55" width="28" height="105" rx="2" />
              <rect x="340" y="40" width="32" height="120" rx="2" />
              <rect x="380" y="85" width="20" height="75" rx="2" />
            </svg>
          </div>
        </div>

        <div className="relative px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 max-w-7xl mx-auto z-10">
          {/* Header Section */}
          <div className="text-center max-w-2xl mx-auto mb-16 sm:mb-20">
            <span className="inline-flex items-center gap-1.5 px-4 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-blue-600 text-xs font-bold uppercase tracking-wider mb-3 shadow-2xs">
              Simple 4-Step Process
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
              How It Works<span className="text-blue-600">?</span>
            </h2>
            <div className="w-12 h-1 bg-blue-500 rounded-full mx-auto mt-3 mb-3.5" />
            <p className="text-slate-500 text-sm sm:text-base mt-2">
              Booking your dream chauffeur ride takes less than 30 seconds with zero upfront commitment.
            </p>
          </div>

          {/* Cards Grid with Horizontal Dashed Connector */}
          <div className="relative">
            {/* Curved Connecting Dashed Line between cards (hidden on mobile) */}
            <svg
              className="hidden lg:block absolute top-[44%] left-0 w-full h-14 pointer-events-none z-0"
              preserveAspectRatio="none"
              viewBox="0 0 1000 60"
              fill="none"
            >
              <path
                d="M 120 30 C 230 18, 270 42, 375 30 C 485 18, 520 42, 625 30 C 735 18, 770 42, 875 30"
                stroke="#CBD5E1"
                strokeWidth="2"
                strokeDasharray="4 6"
                strokeLinecap="round"
              />
            </svg>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7 relative z-10">
              {howItWorksSteps.map((step, idx) => {
                const StepIcon = step.icon;
                return (
                  <div
                    key={idx}
                    className={`bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/80 shadow-xs hover:shadow-xl ${step.borderHover} transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between relative overflow-hidden group text-left`}
                  >
                    {/* Top-Right Corner Ambient Glow */}
                    <div className={`absolute -right-6 -top-6 w-20 h-20 rounded-full blur-xl pointer-events-none transition-opacity duration-300 opacity-60 group-hover:opacity-100 ${step.glow}`} />

                    {/* Organic Corner Wave Shape */}
                    <svg
                      className="absolute -right-0.5 -top-0.5 w-24 sm:w-28 h-18 sm:h-20 pointer-events-none transition-transform duration-300 group-hover:scale-105 z-0"
                      viewBox="0 0 100 70"
                      fill="none"
                      preserveAspectRatio="none"
                    >
                      <path
                        d="M 12 0 C 26 15, 38 36, 56 28 C 74 20, 86 42, 100 56 L 100 0 Z"
                        className={step.waveFill}
                      />
                    </svg>

                    {/* Top-Right Corner Step Numeral */}
                    <span className={`absolute right-4 top-3 text-2xl sm:text-3xl font-black select-none pointer-events-none tracking-tight z-10 transition-transform duration-300 group-hover:scale-105 ${step.numColor}`}>
                      {step.number}
                    </span>

                    {/* Card Content */}
                    <div className="relative z-10">
                      <div className={`w-12 h-12 rounded-2xl ${step.badgeColor} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform shadow-xs`}>
                        <StepIcon size={22} strokeWidth={2} />
                      </div>
                      <h4 className="font-bold text-gray-900 text-base">{step.title}</h4>
                      <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>

                    {/* Bottom Action / Tag Row */}
                    <div className="mt-6 pt-3 flex items-center justify-between border-t border-slate-100 relative z-10">
                      {step.isLink ? (
                        <Link
                          to={step.link}
                          className="text-xs font-bold text-violet-600 hover:text-violet-700 inline-flex items-center gap-1"
                        >
                          <span>{step.tag}</span>
                        </Link>
                      ) : (
                        <span className={`text-[10px] font-bold ${step.tagColor} uppercase tracking-wider`}>
                          {step.tag}
                        </span>
                      )}
                      <div className={`w-7 h-7 rounded-full ${step.arrowBg} text-white flex items-center justify-center transition-transform group-hover:scale-110 shadow-xs`}>
                        <ArrowRight size={13} strokeWidth={2.5} />
                      </div>
                    </div>
                  </div>
                );
              })}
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

        {/* Framing Background Motifs (Bound to Max Content Width so they frame the header gracefully across all screens) */}
        <div className="hidden sm:block absolute inset-x-0 top-0 max-w-7xl mx-auto px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 h-full pointer-events-none z-0">
          {/* Left Side: Scenic Highway Ribbon & Cruising Cab Pattern (Distinct from top section) */}
          <div className="absolute -left-6 sm:left-2 lg:left-4 top-4 sm:top-8 pointer-events-none select-none opacity-30 sm:opacity-90 transition-opacity">
            {/* Subtle concentric journey arcs */}
            <div className="absolute -left-16 -top-16 w-72 h-72 rounded-full border border-blue-200/40 pointer-events-none" />
            <div className="absolute -left-6 -top-6 w-52 h-52 rounded-full border border-blue-200/25 pointer-events-none" />

            {/* Winding Highway Ribbon SVG with center dashed line */}
            <svg
              className="w-48 sm:w-68 h-26 sm:h-36 text-blue-200/60"
              viewBox="0 0 260 130"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Road borders */}
              <path
                d="M 10 115 C 60 115, 100 75, 180 50 C 210 40, 240 42, 255 45"
                stroke="currentColor"
                strokeWidth="18"
                strokeLinecap="round"
                className="opacity-30 text-blue-300"
              />
              {/* Center dashed lane divider */}
              <path
                d="M 15 115 C 60 115, 100 75, 180 50 C 210 40, 240 42, 250 45"
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeDasharray="5 7"
                strokeLinecap="round"
                className="opacity-80"
              />
            </svg>

            {/* Cruising Car Silhouette on the Highway with smooth pulse */}
            <div className="absolute left-[150px] sm:left-[185px] top-[26px] sm:top-[34px] transform -rotate-[12deg] opacity-50 hover:opacity-80 transition-opacity animate-pulse">
              <Car size={24} className="text-blue-500 fill-blue-400/20" />
            </div>
          </div>

          {/* Right Side: Route Interchange & Destination Star (Distinct from skyline) */}
          <div className="absolute -right-8 sm:right-2 lg:right-4 top-0 pointer-events-none select-none opacity-30 sm:opacity-90 transition-opacity">
            {/* Concentric radar rings */}
            <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full border border-indigo-200/35 pointer-events-none" />
            <div className="absolute -right-8 -top-8 w-56 h-56 rounded-full border border-indigo-200/25 pointer-events-none" />

            {/* Floating Compass / Destination Star Badge */}
            <div className="absolute right-28 sm:right-48 top-6 sm:top-10 animate-bounce" style={{ animationDuration: '3.5s' }}>
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-blue-50 border border-blue-200/80 flex items-center justify-center shadow-xs">
                <Compass size={17} className="text-blue-500" />
              </div>
            </div>

            {/* Suspension Bridge / Highway Interchange Vector Silhouette */}
            <svg
              className="w-52 sm:w-80 md:w-96 h-28 sm:h-40 text-blue-200/35"
              viewBox="0 0 360 140"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Bridge suspension cables and deck */}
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
              The GoRido Standard
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
              Why Choose <span className="text-[#1D61F2]">GoRido</span>
            </h2>
            <p className="text-slate-500 text-sm sm:text-base mt-2.5 leading-relaxed">
              Engineered for comfort, punctuality, and complete peace of mind across every single mile.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {[
              { 
                title: "Safety First", 
                desc: "Travel confidently with verified drivers, vehicle GPS tracking, and round-the-clock emergency support.", 
                icon: ShieldCheck, 
                badge: "bg-emerald-100/70 text-emerald-600",
                numColor: "text-emerald-400",
                waveFill: "fill-emerald-100/80",
                glow: "bg-emerald-200/40"
              },
              { 
                title: "Complete Care", 
                desc: "Dedicated trip coordinators and courteous chauffeurs trained to make every journey effortlessly smooth.", 
                icon: Heart, 
                badge: "bg-rose-100/70 text-rose-500",
                numColor: "text-rose-400",
                waveFill: "fill-rose-100/80",
                glow: "bg-rose-200/40"
              },
              { 
                title: "Well Maintained", 
                desc: "All cars undergo a 40-point safety and cleanliness inspection before every long-distance assignment.", 
                icon: Sparkles, 
                badge: "bg-amber-100/70 text-amber-500",
                numColor: "text-amber-400",
                waveFill: "fill-amber-100/80",
                glow: "bg-amber-200/40"
              },
              { 
                title: "Go the Extra Mile", 
                desc: "Complimentary bottled mineral water, smartphone chargers, and baggage assistance on all outstation routes.", 
                icon: Zap, 
                badge: "bg-blue-100/70 text-blue-500",
                numColor: "text-blue-400",
                waveFill: "fill-blue-100/80",
                glow: "bg-blue-200/40"
              },
              { 
                title: "24x7x365 Reliability", 
                desc: "Guaranteed on-time cab arrival with zero cancellations once assigned. Your flight or meeting is protected.", 
                icon: Clock, 
                badge: "bg-purple-100/70 text-purple-500",
                numColor: "text-purple-400",
                waveFill: "fill-purple-100/80",
                glow: "bg-purple-200/40"
              },
              { 
                title: "Act with Integrity", 
                desc: "Transparent upfront pricing with zero surge pricing, no hidden parking or toll surcharges without notice.", 
                icon: Scale, 
                badge: "bg-pink-100/70 text-pink-500",
                numColor: "text-pink-400",
                waveFill: "fill-pink-100/80",
                glow: "bg-pink-200/40"
              },
              { 
                title: "Private Solutions", 
                desc: "Custom outstation trips, airport transfers, city hourly rentals, and large tempo travellers for family groups.", 
                icon: Compass, 
                badge: "bg-teal-100/70 text-teal-500",
                numColor: "text-teal-400",
                waveFill: "fill-teal-100/80",
                glow: "bg-teal-200/40"
              },
              { 
                title: "Break New Ground", 
                desc: "Industry-leading digital guest experience with live trip tracking and friendly instant phone support.", 
                icon: Award, 
                badge: "bg-sky-100/70 text-sky-500",
                numColor: "text-sky-400",
                waveFill: "fill-sky-100/80",
                glow: "bg-sky-200/40"
              }
            ].map((pillar, idx) => {
              const PillarIcon = pillar.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-100 shadow-[0_4px_24px_-6px_rgba(15,23,42,0.06)] hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group text-left relative overflow-hidden"
                >
                  {/* Bottom-Right Corner Ambient Glow */}
                  <div className={`absolute -right-6 -bottom-6 w-20 h-20 rounded-full blur-xl pointer-events-none transition-opacity duration-300 opacity-60 group-hover:opacity-100 ${pillar.glow}`} />

                  {/* Organic Corner Wave Shape */}
                  <svg
                    className="absolute -right-0.5 -bottom-0.5 w-24 sm:w-28 h-18 sm:h-20 pointer-events-none transition-transform duration-300 group-hover:scale-105 z-0"
                    viewBox="0 0 100 70"
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M 12 70 C 26 55, 38 34, 56 42 C 74 50, 86 28, 100 14 L 100 70 Z"
                      className={pillar.waveFill}
                    />
                  </svg>

                  {/* Corner Step Numeral Positioned on top of the Wave */}
                  <span className={`absolute right-4 bottom-3 text-2xl sm:text-3xl font-black select-none pointer-events-none tracking-tight z-10 transition-transform duration-300 group-hover:scale-105 ${pillar.numColor}`}>
                    {String(idx + 1).padStart(2, '0')}
                  </span>

                  <div className="relative z-10">
                    {/* Circular Icon Badge */}
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-5 group-hover:scale-110 transition-transform ${pillar.badge}`}>
                      <PillarIcon size={22} strokeWidth={2.2} />
                    </div>
                    <h4 className="font-bold text-slate-900 text-base sm:text-lg">{pillar.title}</h4>
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                      {pillar.desc}
                    </p>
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
