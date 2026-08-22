import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

const BrandLogos = [
  {
    name: 'Land Rover',
    svg: (
      <svg className="h-7 w-auto" viewBox="0 0 120 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="60" cy="20" rx="56" ry="17" stroke="currentColor" strokeWidth="2.5" fill="none" />
        <text x="60" y="24" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="900" letterSpacing="1" fontFamily="sans-serif">LAND ROVER</text>
      </svg>
    )
  },
  {
    name: 'Audi',
    svg: (
      <svg className="h-6 w-auto" viewBox="0 0 120 30" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="25" cy="15" r="12" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="48" cy="15" r="12" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="71" cy="15" r="12" stroke="currentColor" strokeWidth="2.5" />
        <circle cx="94" cy="15" r="12" stroke="currentColor" strokeWidth="2.5" />
      </svg>
    )
  },
  {
    name: 'Mercedes-Benz',
    svg: (
      <svg className="h-8 w-auto" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="20" cy="20" r="17" stroke="currentColor" strokeWidth="2" />
        <path d="M20 3 L20 20 M20 20 L6 29 M20 20 L34 29" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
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
    name: 'Range Rover',
    svg: (
      <div className="flex flex-col items-center justify-center font-black tracking-widest text-xs uppercase leading-tight font-sans">
        <span>RANGE</span>
        <span>ROVER</span>
      </div>
    )
  },
  {
    name: 'Rolls Royce',
    svg: (
      <svg className="h-8 w-auto" viewBox="0 0 35 45" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="31" height="41" rx="2" stroke="currentColor" strokeWidth="2" />
        <text x="17.5" y="20" textAnchor="middle" fill="currentColor" fontSize="16" fontWeight="900" fontFamily="serif">R</text>
        <text x="17.5" y="36" textAnchor="middle" fill="currentColor" fontSize="16" fontWeight="900" fontFamily="serif">R</text>
      </svg>
    )
  },
  {
    name: 'BMW',
    svg: (
      <svg className="h-8 w-auto" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="20" cy="20" r="18" stroke="currentColor" strokeWidth="2" />
        <circle cx="20" cy="20" r="13" stroke="currentColor" strokeWidth="1.5" />
        <path d="M20 7 A13 13 0 0 1 33 20 L20 20 Z" fill="#2563EB" opacity="0.8" />
        <path d="M7 20 A13 13 0 0 1 20 7 L20 20 Z" fill="white" />
        <path d="M20 33 A13 13 0 0 1 7 20 L20 20 Z" fill="#2563EB" opacity="0.8" />
        <path d="M33 20 A13 13 0 0 1 20 33 L20 20 Z" fill="white" />
        <text x="20" y="5.5" textAnchor="middle" fill="currentColor" fontSize="4.5" fontWeight="900" fontFamily="sans-serif">BMW</text>
      </svg>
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
    name: 'Jaguar',
    svg: (
      <div className="font-extrabold tracking-widest text-xs uppercase font-sans">
        JAGUAR
      </div>
    )
  },
  {
    name: 'Volvo',
    svg: (
      <svg className="h-7 w-auto" viewBox="0 0 45 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="20" cy="22" r="15" stroke="currentColor" strokeWidth="2" />
        <path d="M30 11 L39 2 M32 2 L39 2 L39 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <text x="20" y="25" textAnchor="middle" fill="currentColor" fontSize="6" fontWeight="900" letterSpacing="0.5">VOLVO</text>
      </svg>
    )
  }
];

const HomeTrustFeatures = () => {
  return (
    <div className="w-full bg-white border-b border-borderColor/60 overflow-hidden">
      {/* 1. TOP MOVING BRANDS MARQUEE (Moves automatically with time gap / continuous loop) */}
      <div className="border-b border-borderColor/60 py-4 bg-white">
        <div className="px-6 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-6">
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
      <div className="px-6 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto py-12 md:py-16">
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
                <span className="font-semibold">Safe Rides for Women & Seniors</span>
              </li>
              <li className="flex items-center gap-2 justify-center md:justify-start">
                <span className="w-4 h-4 rounded-full bg-primary/10 text-primary flex items-center justify-center text-[10px] font-bold">✓</span>
                <span className="font-semibold">Pet & Patient-Friendly</span>
              </li>
              <li className="flex items-center gap-2 justify-center md:justify-start">
                <span className="w-4 h-4 rounded-full bg-primary/10 text-primary flex items-center justify-center text-[10px] font-bold">✓</span>
                <span className="font-semibold">Zero Cancellations, No Surprises</span>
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
        <div className="px-6 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 text-center tracking-tight mb-12">
            How it Works?
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {/* Step 1: Select Vehicle */}
            <div className="bg-white rounded-3xl p-6 border border-borderColor/80 shadow-xs flex flex-col justify-between relative group hover:border-primary transition">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-2xl mx-auto mb-4 group-hover:scale-110 transition-transform">
                  🚗
                </div>
                <h4 className="font-bold text-gray-900 text-base text-center">Select Vehicle</h4>
                <p className="text-xs text-gray-500 text-center mt-2 leading-relaxed">
                  Choose from a wide range of fleets that will suit your travel needs from Sedan, SUV, Premium Car, Luxury Car, VAN, Commuter or Bus.
                </p>
              </div>
              <div className="mt-6 flex justify-center">
                <div className="w-8 h-8 rounded-full border border-borderColor group-hover:border-primary group-hover:bg-primary group-hover:text-white text-gray-400 flex items-center justify-center text-xs font-bold transition">
                  →
                </div>
              </div>
            </div>

            {/* Step 2: Choose Trip Type */}
            <div className="bg-white rounded-3xl p-6 border border-borderColor/80 shadow-xs flex flex-col justify-between relative group hover:border-primary transition">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-2xl mx-auto mb-4 group-hover:scale-110 transition-transform">
                  📍
                </div>
                <h4 className="font-bold text-gray-900 text-base text-center">Choose Trip Type</h4>
                <p className="text-xs text-gray-500 text-center mt-2 leading-relaxed">
                  Local Travel (Hourly), Inter City Travel, Airport Transfer (Pickup or Drop) or for Wedding as your trip type.
                </p>
              </div>
              <div className="mt-6 flex justify-center">
                <div className="w-8 h-8 rounded-full border border-borderColor group-hover:border-primary group-hover:bg-primary group-hover:text-white text-gray-400 flex items-center justify-center text-xs font-bold transition">
                  →
                </div>
              </div>
            </div>

            {/* Step 3: Pay & Book */}
            <div className="bg-white rounded-3xl p-6 border border-borderColor/80 shadow-xs flex flex-col justify-between relative group hover:border-primary transition">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-2xl mx-auto mb-4 group-hover:scale-110 transition-transform">
                  💳
                </div>
                <h4 className="font-bold text-gray-900 text-base text-center">Pay & Book</h4>
                <p className="text-xs text-gray-500 text-center mt-2 leading-relaxed">
                  Confirm your booking by securely paying with flexible payment options to choose from UPI, NEFT, Domestic and International Card.
                </p>
              </div>
              <div className="mt-6 flex justify-center">
                <div className="w-8 h-8 rounded-full border border-borderColor group-hover:border-primary group-hover:bg-primary group-hover:text-white text-gray-400 flex items-center justify-center text-xs font-bold transition">
                  →
                </div>
              </div>
            </div>

            {/* Step 4: Enjoy Your Ride */}
            <div className="bg-white rounded-3xl p-6 border border-borderColor/80 shadow-xs flex flex-col justify-between relative group hover:border-primary transition">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center text-2xl mx-auto mb-4 group-hover:scale-110 transition-transform">
                  🌟
                </div>
                <h4 className="font-bold text-gray-900 text-base text-center">Enjoy Your Ride</h4>
                <p className="text-xs text-gray-500 text-center mt-2 leading-relaxed">
                  Don't forget to share feedback to win cashbacks & free upgrade.
                </p>
              </div>
              <div className="mt-6 text-center">
                <Link
                  to="/booking"
                  className="text-xs font-bold text-primary hover:underline inline-flex items-center gap-1"
                >
                  Click Here ↗
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 4. WHY GORIDO (8-PILLAR VALUES GRID) */}
      <div className="py-16 md:py-20 px-6 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 text-center tracking-tight mb-14">
          Why GoRido
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10 text-center">
          {/* 1. Safety First */}
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xl mb-3">
              🔒
            </div>
            <h4 className="font-bold text-gray-900 text-sm">Safety First</h4>
            <p className="text-xs text-gray-500 mt-2 leading-relaxed max-w-xs">
              Travel confidently knowing your safety is our #1 priority. Rigorous cleaning standards for best-in-class service.
            </p>
          </div>

          {/* 2. Complete Care */}
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xl mb-3">
              ☂️
            </div>
            <h4 className="font-bold text-gray-900 text-sm">Complete Care</h4>
            <p className="text-xs text-gray-500 mt-2 leading-relaxed max-w-xs">
              Care about our guests, our crew of chauffeurs and each other. Care about making our service exceptional for all.
            </p>
          </div>

          {/* 3. Well Maintained */}
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xl mb-3">
              ✨
            </div>
            <h4 className="font-bold text-gray-900 text-sm">Well Maintained</h4>
            <p className="text-xs text-gray-500 mt-2 leading-relaxed max-w-xs">
              Look for ways to improve. Encourage curiosity. Wide variety of cars and bus, clean vehicle and trained drivers.
            </p>
          </div>

          {/* 4. Go the extra mile */}
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xl mb-3">
              ⚡
            </div>
            <h4 className="font-bold text-gray-900 text-sm">Go the extra mile</h4>
            <p className="text-xs text-gray-500 mt-2 leading-relaxed max-w-xs">
              Look beyond what is required. Be proactive to go beyond expectations. We continuously improve.
            </p>
          </div>

          {/* 5. 24x7x365 Reliability */}
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xl mb-3">
              ⏱️
            </div>
            <h4 className="font-bold text-gray-900 text-sm">24x7x365 Reliability</h4>
            <p className="text-xs text-gray-500 mt-2 leading-relaxed max-w-xs">
              Provide a service that customers can rely on. Reliable chauffeurs that we trust. We earn trust and keep it.
            </p>
          </div>

          {/* 6. Act with integrity */}
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xl mb-3">
              ⚖️
            </div>
            <h4 className="font-bold text-gray-900 text-sm">Act with integrity</h4>
            <p className="text-xs text-gray-500 mt-2 leading-relaxed max-w-xs">
              Act in a fair and honest manner. Strive to always do the right thing for our guests, chauffeurs, and each other.
            </p>
          </div>

          {/* 7. Private travel solutions */}
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xl mb-3">
              🔑
            </div>
            <h4 className="font-bold text-gray-900 text-sm">Private travel solutions</h4>
            <p className="text-xs text-gray-500 mt-2 leading-relaxed max-w-xs">
              Discover your one-stop travel shop: long-distance rides, city travel, by the hour, airport transfers, and more.
            </p>
          </div>

          {/* 8. Break new ground */}
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xl mb-3">
              🎖️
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
