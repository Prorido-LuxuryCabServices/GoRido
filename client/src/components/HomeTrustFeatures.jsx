import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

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

      {/* 2. 4-COLUMN TRUST, FLEET, SERVICE EXCELLENCE & LOYALTY SECTION */}
      <div className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          {/* Column 1: Trust & Security */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-gray-900 mb-6">
              Trust & Security
            </h3>
            <div className="flex items-center gap-4 justify-center md:justify-start">
              {/* SSL Ride Assurance Emblem */}
              <div className="flex flex-col items-center justify-center w-20 h-20 rounded-full border-2 border-primary/40 bg-gradient-to-b from-primary/10 to-primary/5 shadow-sm p-1">
                <div className="w-full h-full rounded-full border border-primary/30 flex flex-col items-center justify-center text-center p-1">
                  <span className="text-[8px] font-bold text-primary tracking-tighter uppercase">100% Ride</span>
                  <span className="text-[10px] font-black text-primary leading-none my-0.5">SSL</span>
                  <span className="text-[7px] font-bold text-gray-600 uppercase tracking-tighter">Assurance</span>
                </div>
              </div>

              {/* Payment Security Shield Emblem */}
              <div className="flex flex-col items-center justify-center w-20 h-20 bg-light rounded-xl border border-borderColor/80 shadow-sm p-2 text-center">
                <span className="text-xl">🔒</span>
                <span className="text-[8px] font-extrabold text-gray-900 uppercase tracking-tighter mt-1">Payment</span>
                <span className="text-[7px] font-bold text-primary uppercase tracking-tighter">Security</span>
              </div>
            </div>
            <div className="flex items-center gap-4 mt-3 text-[10px] font-bold text-gray-600 justify-center md:justify-start">
              <span>100% RIDE ASSURANCE</span>
              <span>•</span>
              <span>SECURE PAYMENTS</span>
            </div>
          </div>

          {/* Column 2: Wide Range of Vehicles */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-gray-900 mb-6">
              Wide Range of Vehicles
            </h3>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-bold uppercase tracking-wider mb-4">
              <span>🚗</span> FLEET FOR EVERY NEED
            </div>
            <div className="w-16 h-0.5 bg-primary/30 mb-3" />
            <p className="text-xs text-gray-600 leading-relaxed max-w-xs">
              Explore our fleet of Sedans, SUVs, Vans & Luxury Cars — crafted for comfort, class, & choice.
            </p>
          </div>

          {/* Column 3: Service Excellence */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-gray-900 mb-6">
              Service Excellence
            </h3>
            <ul className="space-y-3 text-xs text-gray-700">
              <li className="flex items-center gap-2 justify-center md:justify-start">
                <span className="w-4 h-4 rounded-full bg-primary/10 text-primary flex items-center justify-center text-[10px] font-bold">✓</span>
                <span className="font-semibold">Wider Fleet & Coverage</span>
              </li>
              <li className="flex items-center gap-2 justify-center md:justify-start">
                <span className="w-4 h-4 rounded-full bg-primary/10 text-primary flex items-center justify-center text-[10px] font-bold">✓</span>
                <span className="font-semibold">Dedicated Account Manager</span>
              </li>
              <li className="flex items-center gap-2 justify-center md:justify-start">
                <span className="w-4 h-4 rounded-full bg-primary/10 text-primary flex items-center justify-center text-[10px] font-bold">✓</span>
                <span className="font-semibold">24/7 Operations & On-Time Arrival</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Client Loyalty */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-gray-900 mb-6">
              Client Loyalty
            </h3>
            <ul className="space-y-3 text-xs text-gray-700">
              <li className="flex items-center gap-2 justify-center md:justify-start">
                <span className="text-base">📊</span>
                <span className="font-semibold">60% Repeat Booking & Referrals</span>
              </li>
              <li className="flex items-center gap-2 justify-center md:justify-start">
                <span className="text-base">👥</span>
                <span className="font-semibold">15,000+ Satisfied Clients</span>
              </li>
              <li className="flex items-center gap-2 justify-center md:justify-start">
                <span className="text-base">🤝</span>
                <span className="font-semibold">Zero Surge Pricing – 100% Transparent</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* 3. HOW IT WORKS? SECTION */}
      <div className="bg-light/40 py-16 border-y border-borderColor/60">
        <div className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 text-center tracking-tight mb-12">
            How it Works?
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {/* Step 1: Choose Service */}
            <div className="bg-white rounded-3xl p-6 border border-borderColor/80 shadow-xs flex flex-col justify-between relative group hover:border-primary transition">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-2xl mx-auto mb-4 group-hover:scale-110 transition-transform">
                  📍
                </div>
                <h4 className="font-bold text-gray-900 text-base text-center">1. Choose Service</h4>
                <p className="text-xs text-gray-500 text-center mt-2 leading-relaxed">
                  Select your service: Airport Transfer, Outstation One-Way/Round-Trip, Hourly City Cabs, or Wedding.
                </p>
              </div>
              <div className="mt-6 flex justify-center">
                <div className="w-8 h-8 rounded-full border border-borderColor group-hover:border-primary group-hover:bg-primary group-hover:text-white text-gray-400 flex items-center justify-center text-xs font-bold transition">
                  →
                </div>
              </div>
            </div>

            {/* Step 2: Fill Quick Details */}
            <div className="bg-white rounded-3xl p-6 border border-borderColor/80 shadow-xs flex flex-col justify-between relative group hover:border-primary transition">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-2xl mx-auto mb-4 group-hover:scale-110 transition-transform">
                  📝
                </div>
                <h4 className="font-bold text-gray-900 text-base text-center">2. Enter Details</h4>
                <p className="text-xs text-gray-500 text-center mt-2 leading-relaxed">
                  Put your pickup point, drop location, travel date, and pickup time. No account needed to get pricing.
                </p>
              </div>
              <div className="mt-6 flex justify-center">
                <div className="w-8 h-8 rounded-full border border-borderColor group-hover:border-primary group-hover:bg-primary group-hover:text-white text-gray-400 flex items-center justify-center text-xs font-bold transition">
                  →
                </div>
              </div>
            </div>

            {/* Step 3: Select Economy Fleet */}
            <div className="bg-white rounded-3xl p-6 border border-borderColor/80 shadow-xs flex flex-col justify-between relative group hover:border-primary transition">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-2xl mx-auto mb-4 group-hover:scale-110 transition-transform">
                  🚗
                </div>
                <h4 className="font-bold text-gray-900 text-base text-center">3. Pick Your Cab</h4>
                <p className="text-xs text-gray-500 text-center mt-2 leading-relaxed">
                  See live fixed prices for Dzire, Etios, Ertiga, Innova with full inclusions and transparent package limits.
                </p>
              </div>
              <div className="mt-6 flex justify-center">
                <div className="w-8 h-8 rounded-full border border-borderColor group-hover:border-primary group-hover:bg-primary group-hover:text-white text-gray-400 flex items-center justify-center text-xs font-bold transition">
                  →
                </div>
              </div>
            </div>

            {/* Step 4: Book in 30 Seconds */}
            <div className="bg-white rounded-3xl p-6 border border-borderColor/80 shadow-xs flex flex-col justify-between relative group hover:border-primary transition">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-2xl mx-auto mb-4 group-hover:scale-110 transition-transform">
                  ⚡
                </div>
                <h4 className="font-bold text-gray-900 text-base text-center">4. Instant Booking</h4>
                <p className="text-xs text-gray-500 text-center mt-2 leading-relaxed">
                  Enter your name & phone to confirm instantly as guest. Pay online or cash directly to the chauffeur.
                </p>
              </div>
              <div className="mt-6 text-center">
                <Link
                  to="/booking"
                  className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-1"
                >
                  Book Now ➔
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. WHY GORIDO (8-PILLAR VALUES GRID) */}
      <div className="py-16 md:py-20 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 text-center tracking-tight mb-14">
          Why GoRido
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 text-center">
          {/* 1. Safety First */}
          <div className="flex flex-col items-center">
            <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center mb-3 shadow-2xs">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h4 className="font-bold text-gray-900 text-sm">Safety First</h4>
            <p className="text-xs text-gray-500 mt-2 leading-relaxed max-w-xs">
              Travel confidently knowing your safety is our #1 priority. Rigorous cleaning standards for best-in-class service.
            </p>
          </div>

          {/* 2. Complete Care */}
          <div className="flex flex-col items-center">
            <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center mb-3 shadow-2xs">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </div>
            <h4 className="font-bold text-gray-900 text-sm">Complete Care</h4>
            <p className="text-xs text-gray-500 mt-2 leading-relaxed max-w-xs">
              Care about our guests, our crew of chauffeurs and each other. Care about making our service exceptional for all.
            </p>
          </div>

          {/* 3. Well Maintained */}
          <div className="flex flex-col items-center">
            <div className="w-11 h-11 rounded-2xl bg-amber-50 text-amber-600 border border-amber-100 flex items-center justify-center mb-3 shadow-2xs">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
            </div>
            <h4 className="font-bold text-gray-900 text-sm">Well Maintained</h4>
            <p className="text-xs text-gray-500 mt-2 leading-relaxed max-w-xs">
              Look for ways to improve. Wide variety of sanitized cabs and tempo travellers with trained polite drivers.
            </p>
          </div>

          {/* 4. Go the extra mile */}
          <div className="flex flex-col items-center">
            <div className="w-11 h-11 rounded-2xl bg-primary/10 text-primary border border-primary/20 flex items-center justify-center mb-3 shadow-2xs">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h4 className="font-bold text-gray-900 text-sm">Go the extra mile</h4>
            <p className="text-xs text-gray-500 mt-2 leading-relaxed max-w-xs">
              Look beyond what is required. Be proactive to go beyond expectations. We continuously improve.
            </p>
          </div>

          {/* 5. 24x7x365 Reliability */}
          <div className="flex flex-col items-center">
            <div className="w-11 h-11 rounded-2xl bg-indigo-50 text-indigo-600 border border-indigo-100 flex items-center justify-center mb-3 shadow-2xs">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h4 className="font-bold text-gray-900 text-sm">24x7x365 Reliability</h4>
            <p className="text-xs text-gray-500 mt-2 leading-relaxed max-w-xs">
              Provide a service that customers can rely on. Reliable chauffeurs that we trust. We earn trust and keep it.
            </p>
          </div>

          {/* 6. Act with integrity */}
          <div className="flex flex-col items-center">
            <div className="w-11 h-11 rounded-2xl bg-rose-50 text-rose-600 border border-rose-100 flex items-center justify-center mb-3 shadow-2xs">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
              </svg>
            </div>
            <h4 className="font-bold text-gray-900 text-sm">Act with integrity</h4>
            <p className="text-xs text-gray-500 mt-2 leading-relaxed max-w-xs">
              Act in a fair and honest manner. Strive to always do the right thing for our guests, chauffeurs, and each other.
            </p>
          </div>

          {/* 7. Private travel solutions */}
          <div className="flex flex-col items-center">
            <div className="w-11 h-11 rounded-2xl bg-teal-50 text-teal-600 border border-teal-100 flex items-center justify-center mb-3 shadow-2xs">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
              </svg>
            </div>
            <h4 className="font-bold text-gray-900 text-sm">Private travel solutions</h4>
            <p className="text-xs text-gray-500 mt-2 leading-relaxed max-w-xs">
              Discover your one-stop travel shop: long-distance rides, city travel, by the hour, airport transfers, and more.
            </p>
          </div>

          {/* 8. Break new ground */}
          <div className="flex flex-col items-center">
            <div className="w-11 h-11 rounded-2xl bg-purple-50 text-purple-600 border border-purple-100 flex items-center justify-center mb-3 shadow-2xs">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
            </div>
            <h4 className="font-bold text-gray-900 text-sm">Break new ground</h4>
            <p className="text-xs text-gray-500 mt-2 leading-relaxed max-w-xs">
              Strive daily for excellence, lead the industry, and surpass guest expectations with amazing service.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeTrustFeatures;
