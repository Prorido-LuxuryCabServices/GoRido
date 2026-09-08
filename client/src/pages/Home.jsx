import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight, BarChart3, MapPin, FileText, Lock, Star, Users } from 'lucide-react';
import Hero from '../components/Hero';
import HomeTrustFeatures from '../components/HomeTrustFeatures';
import ServiceCards from '../components/ServiceCards';
import FeaturedSection from '../components/FeaturedSection';
import Testimonial from '../components/Testimonial';
import HomeBlogSection from '../components/HomeBlogSection';
import HomeFaqSection from '../components/HomeFaqSection';
import SEO from '../components/SEO';
import { useAppContext } from '../context/AppContext';
import { assets } from '../assets/assets';

const Home = () => {
  const { currency, token, setShowLogin } = useAppContext();

  // Show login popup once per browser session on the homepage (if not logged in)
  useEffect(() => {
    if (token) return; // already logged in
    const alreadySeen = sessionStorage.getItem('gorido_popup_seen');
    if (alreadySeen) return; // already shown this session
    sessionStorage.setItem('gorido_popup_seen', 'true');
    const timer = setTimeout(() => setShowLogin(true), 1500); // slight delay for better UX
    return () => clearTimeout(timer);
  }, []);

  const tariffData = [
    {
      name: "Sedan",
      models: "(Dzire / Etios)",
      rate: 13,
      allowance: 300,
      image: assets.fleet_uniform_sedan,
    },
    {
      name: "SUV",
      models: "(Ertiga / Carens)",
      rate: 18,
      allowance: 400,
      image: assets.fleet_uniform_suv,
    },
    {
      name: "Premium SUV",
      models: "(Innova Hycross)",
      rate: 22,
      allowance: 450,
      image: assets.fleet_uniform_hycross,
    },
    {
      name: "Luxury",
      models: "(Mercedes / BMW)",
      rate: 35,
      allowance: 600,
      image: assets.fleet_uniform_luxury,
    },
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "AutoRental",
    "name": "GoRido Car Rental & Mobility",
    "image": "https://gorido.com/assets/logo.svg",
    "url": "https://gorido.com",
    "telephone": "+919873041678",
    "priceRange": "₹",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "A202 Maxvel Residency, Sahastradhara Road",
      "addressLocality": "Dehradun",
      "addressRegion": "Uttarakhand",
      "postalCode": "248001",
      "addressCountry": "IN"
    },
    "description": "GoRido offers outstation one-way cabs, local hourly rentals, and airport transfer services with transparent dynamic pricing."
  };

  return (
    <main className="overflow-x-hidden">
      <SEO
        title="GoRido | Car Rental, Outstation Cabs & Airport Transfers"
        description="Book verified outstation cabs, hourly city car rentals, and airport transfers with GoRido. Instant dynamic price calculation, zero hidden fees, and verified chauffeurs."
        schema={schema}
      />

      {/* Hero Section with Multi-Tab Search */}
      <Hero />

      {/* Trust & Security, Moving Brands Marquee, How It Works, and Why GoRido */}
      <HomeTrustFeatures />

      {/* Services Grid Showcase with Watermarks */}
      <ServiceCards />

      {/* Featured Fleet Catalog */}
      <FeaturedSection />

      {/* Transparent Pricing Engine Section */}
      <section id="pricing" className="relative scroll-mt-28 py-20 lg:py-28 overflow-hidden bg-gradient-to-b from-slate-50/70 via-blue-50/20 to-white border-y border-slate-100">
        <span id="pricing-engine" className="absolute -top-28 left-0 opacity-0 pointer-events-none" aria-hidden="true" />
        {/* ============================================================ */}
        {/* TOP-LEFT BACKGROUND PATTERN: Financial Clarity & Gauge Arcs  */}
        {/* ============================================================ */}
        <div className="hidden sm:block absolute top-0 left-0 w-80 sm:w-96 md:w-[480px] h-80 sm:h-96 md:h-[480px] pointer-events-none overflow-hidden select-none z-0">
          <svg viewBox="0 0 480 480" fill="none" className="w-full h-full text-[#1D61F2]">
            {/* Concentric Gauge Arcs */}
            <circle cx="20" cy="20" r="90" stroke="currentColor" strokeWidth="1" strokeOpacity="0.08" />
            <circle cx="20" cy="20" r="160" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" strokeOpacity="0.12" />
            <circle cx="20" cy="20" r="230" stroke="currentColor" strokeWidth="1" strokeOpacity="0.07" />
            <circle cx="20" cy="20" r="310" stroke="currentColor" strokeWidth="1.5" strokeDasharray="10 8" strokeOpacity="0.09" />
            <circle cx="20" cy="20" r="390" stroke="currentColor" strokeWidth="1" strokeOpacity="0.05" />

            {/* Financial / Dynamic Pricing Spline Curve */}
            <path
              d="M -20 180 Q 70 210, 120 140 T 260 100 T 380 50"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="5 5"
              strokeOpacity="0.18"
            />
            
            {/* Dynamic meter / bar motif representing pricing transparency */}
            <rect x="75" y="80" width="7" height="32" rx="3.5" fill="currentColor" fillOpacity="0.08" />
            <rect x="90" y="65" width="7" height="47" rx="3.5" fill="currentColor" fillOpacity="0.12" />
            <rect x="105" y="48" width="7" height="64" rx="3.5" fill="currentColor" fillOpacity="0.16" />
            <rect x="120" y="36" width="7" height="76" rx="3.5" fill="currentColor" fillOpacity="0.1" />

            {/* Currency / Tariff floating pill watermark */}
            <g transform="translate(150, 130)">
              <rect width="70" height="28" rx="14" fill="#1D61F2" fillOpacity="0.06" stroke="#1D61F2" strokeWidth="1" strokeOpacity="0.16" />
              <text x="35" y="18" textAnchor="middle" fill="#1D61F2" fillOpacity="0.4" fontSize="11" fontWeight="bold" fontFamily="sans-serif">₹ / KM</text>
            </g>

            {/* Coordinate Crosses & Accents */}
            <path d="M 210 55 L 222 55 M 216 49 L 216 61" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.2" />
            <path d="M 70 240 L 82 240 M 76 234 L 76 246" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.2" />
            <circle cx="280" cy="190" r="3.5" fill="currentColor" fillOpacity="0.18" />
            <circle cx="110" cy="160" r="2.5" fill="currentColor" fillOpacity="0.18" />
          </svg>
        </div>

        {/* ============================================================ */}
        {/* BOTTOM-RIGHT BACKGROUND PATTERN: Topographic Isobars & Glow */}
        {/* ============================================================ */}
        <div className="absolute bottom-0 right-0 w-96 sm:w-[540px] h-96 sm:h-[480px] pointer-events-none overflow-hidden select-none z-0">
          {/* Ambient Azure Glow */}
          <div className="absolute bottom-6 right-6 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

          <svg viewBox="0 0 540 480" fill="none" className="w-full h-full text-[#1D61F2]">
            {/* Topographic Contour Isobars */}
            <path
              d="M 120 480 C 220 400, 280 430, 360 340 C 430 260, 460 300, 540 240"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="8 6"
              strokeOpacity="0.15"
            />
            <path
              d="M 50 480 C 180 360, 250 400, 340 280 C 410 190, 450 230, 540 170"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeOpacity="0.11"
            />
            <path
              d="M 230 480 C 310 410, 370 420, 450 350 C 510 300, 525 320, 540 290"
              stroke="currentColor"
              strokeWidth="1"
              strokeOpacity="0.08"
            />

            {/* Distance Milestone Pill Tags */}
            <g transform="translate(370, 330)">
              <circle cx="0" cy="0" r="3" fill="currentColor" fillOpacity="0.35" />
              <text x="8" y="3.5" fill="#1D61F2" fillOpacity="0.32" fontSize="10" fontWeight="bold" fontFamily="sans-serif">250 KM MIN</text>
            </g>
            <g transform="translate(450, 200)">
              <circle cx="0" cy="0" r="3" fill="currentColor" fillOpacity="0.35" />
              <text x="8" y="3.5" fill="#1D61F2" fillOpacity="0.32" fontSize="10" fontWeight="bold" fontFamily="sans-serif">₹0 RETURN FARE</text>
            </g>

            {/* Subtle Matrix Dot Grid on Bottom Right */}
            {[0, 1, 2, 3].map((row) =>
              [0, 1, 2, 3, 4].map((col) => (
                <circle
                  key={`br-dot-${row}-${col}`}
                  cx={390 + col * 26}
                  cy={370 + row * 24}
                  r="1.5"
                  fill="currentColor"
                  fillOpacity={0.07 + (col + row) * 0.012}
                />
              ))
            )}

            {/* Precision Crosses */}
            <path d="M 300 420 L 312 420 M 306 414 L 306 426" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.16" />
            <path d="M 500 400 L 512 400 M 506 394 L 506 406" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.16" />
          </svg>
        </div>

        {/* ============================================================ */}
        {/* MAIN SECTION CONTENT                                         */}
        {/* ============================================================ */}
        <div className="relative px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 max-w-7xl mx-auto z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-14 items-center">
            
            {/* Left Column: Heading, Subtitle, 3 Benefit Cards, CTA & Badges */}
            <div className="lg:col-span-6 xl:col-span-6 flex flex-col justify-center">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50/90 border border-blue-200/70 text-[#1D61F2] text-xs font-bold tracking-wider uppercase mb-5 shadow-2xs w-fit">
                <BarChart3 size={14} className="text-[#1D61F2]" />
                <span>Transparent Pricing Engine</span>
              </div>

              {/* Heading */}
              <h2 className="text-3xl sm:text-4xl lg:text-[44px] xl:text-[50px] font-black text-slate-900 leading-[1.12] tracking-tight">
                No Hidden Surges. <br />
                <span className="text-[#1D61F2]">Pay Only For What You Travel.</span>
              </h2>

              {/* Subtitle */}
              <p className="text-slate-500 text-sm sm:text-[15px] mt-4 leading-relaxed font-normal max-w-xl">
                GoRido eliminates unclear pricing. Our proprietary dynamic pricing engine computes exact fares based on vehicle category, included kilometres, extra km tariffs, and transparent driver allowances.
              </p>

              {/* 3 Benefit Feature Cards */}
              <div className="space-y-3.5 mt-8">
                {/* Card 1: Zero Return Fare */}
                <div className="flex items-start gap-4 p-4 sm:p-4.5 rounded-2xl bg-white/95 backdrop-blur-xs border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] hover:shadow-md hover:border-emerald-200/50 transition-all">
                  <div className="w-11 h-11 rounded-2xl bg-emerald-100/80 flex items-center justify-center shrink-0 text-emerald-600">
                    <Check size={20} className="stroke-[3]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm sm:text-[15px] tracking-tight">Zero Return Fare for One-Way</h3>
                    <p className="text-xs sm:text-[13px] text-slate-500 mt-1 leading-relaxed">
                      Why pay round-trip fare when you are only travelling one-way? Save up to 50% on outstation travel.
                    </p>
                  </div>
                </div>

                {/* Card 2: Included Kilometres & Hours */}
                <div className="flex items-start gap-4 p-4 sm:p-4.5 rounded-2xl bg-white/95 backdrop-blur-xs border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] hover:shadow-md hover:border-blue-200/50 transition-all">
                  <div className="w-11 h-11 rounded-2xl bg-blue-100/80 flex items-center justify-center shrink-0 text-[#1D61F2]">
                    <MapPin size={20} className="fill-[#1D61F2] text-[#1D61F2]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm sm:text-[15px] tracking-tight">Included Kilometres & Hours</h3>
                    <p className="text-xs sm:text-[13px] text-slate-500 mt-1 leading-relaxed">
                      Every local package includes dedicated distance upfront. Clear extra-km rates apply only if you exceed.
                    </p>
                  </div>
                </div>

                {/* Card 3: Clear Tax & Toll Invoicing */}
                <div className="flex items-start gap-4 p-4 sm:p-4.5 rounded-2xl bg-white/95 backdrop-blur-xs border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] hover:shadow-md hover:border-amber-200/50 transition-all">
                  <div className="w-11 h-11 rounded-2xl bg-amber-100/80 flex items-center justify-center shrink-0 text-amber-600">
                    <FileText size={20} className="stroke-[2.2]" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm sm:text-[15px] tracking-tight">Clear Tax & Toll Invoicing</h3>
                    <p className="text-xs sm:text-[13px] text-slate-500 mt-1 leading-relaxed">
                      GST taxes and parking/toll guidelines are clearly outlined before booking confirmation.
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Button & Trust Badges (Same Line on desktop/tablets) */}
              <div className="mt-8 flex flex-wrap lg:flex-nowrap items-center gap-4 sm:gap-6">
                <Link
                  to="/booking"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#1D61F2] hover:bg-blue-700 text-white font-bold text-sm rounded-2xl shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/35 transition-all hover:-translate-y-0.5 active:translate-y-0 shrink-0 whitespace-nowrap"
                >
                  <span>Calculate Your Trip Fare</span>
                  <ArrowRight size={16} className="stroke-[2.5]" />
                </Link>

                <div className="flex items-center gap-3.5 sm:gap-5 text-xs font-semibold text-slate-600 shrink-0 whitespace-nowrap">
                  <span className="flex items-center gap-1.5 whitespace-nowrap">
                    <Lock size={14} className="text-[#1D61F2] stroke-[2.4] shrink-0" />
                    <span>100% Transparent</span>
                  </span>
                  <span className="flex items-center gap-1.5 whitespace-nowrap">
                    <Star size={14} className="text-amber-400 fill-amber-400 shrink-0" />
                    <span>Trusted by Travellers</span>
                  </span>
                  <span className="flex items-center gap-1.5 whitespace-nowrap">
                    <Users size={14} className="text-slate-500 stroke-[2.4] shrink-0" />
                    <span>All India Service</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Right Column: Tariff Card */}
            <div className="lg:col-span-6 xl:col-span-6 relative">
              {/* Vibrant Ambient Blue Shading shining through the glass */}
              <div className="hidden lg:block absolute -top-10 left-[calc(100%-40px)] w-80 h-80 bg-gradient-to-bl from-blue-400/35 via-blue-200/25 to-transparent rounded-full blur-3xl pointer-events-none z-0" />

              {/* Floating "Travel More Worry Less" Glassmorphic Glass Card */}
              <div className="hidden lg:flex flex-col justify-center px-6 py-6 bg-white/[0.25] backdrop-blur-2xl backdrop-saturate-150 rounded-[28px] border border-white/60 border-t-white/85 border-l-white/75 shadow-[inset_0_1px_2px_0_rgba(255,255,255,0.8),0_16px_36px_-6px_rgba(29,97,242,0.12)] absolute top-6 left-full ml-4 xl:ml-6 z-20 select-none whitespace-nowrap transition-all">
                <span className="text-sm sm:text-base font-extrabold text-slate-800 leading-tight tracking-tight">
                  Travel<br />More<br />Worry Less
                </span>
                {/* Royal Blue Pill Indicator */}
                <div className="w-10 h-1.5 bg-[#1D61F2] rounded-full mt-3.5 shadow-[0_3px_10px_rgba(29,97,242,0.5)]" />
              </div>

              {/* Tariff Card */}
              <div className="bg-white rounded-[32px] p-6 sm:p-8 border border-slate-100 shadow-[0_20px_50px_-15px_rgba(29,97,242,0.1)] relative z-10">
                {/* Card Header */}
                <div className="flex items-center justify-between gap-4 mb-6">
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-xl sm:text-2xl tracking-tight">
                      Sample Outstation Tariff Card
                    </h3>
                    <p className="text-xs sm:text-[13px] text-slate-400 mt-1 font-medium">
                      Fixed per-km rate & driver allowance
                    </p>
                  </div>
                  <span className="text-xs font-bold px-3.5 py-1.5 bg-emerald-50 text-emerald-600 border border-emerald-200/70 rounded-full shrink-0 shadow-2xs">
                    All India Rates
                  </span>
                </div>

                {/* Table Column Header */}
                <div className="grid grid-cols-12 px-4 py-3 rounded-2xl bg-slate-50/90 text-xs font-bold text-slate-500 tracking-wide mb-2">
                  <span className="col-span-6 sm:col-span-5">Vehicle Category</span>
                  <span className="col-span-3 sm:col-span-4 text-center">Per KM Rate</span>
                  <span className="col-span-3 text-right">Driver Allowance</span>
                </div>

                {/* Vehicle Rows */}
                <div className="divide-y divide-slate-100">
                  {tariffData.map((item, idx) => (
                    <div
                      key={idx}
                      className="grid grid-cols-12 items-center px-2 sm:px-4 py-3 sm:py-3.5 hover:bg-blue-50/30 rounded-2xl transition-all"
                    >
                      {/* Vehicle Category with Thumbnail */}
                      <div className="col-span-6 sm:col-span-5 flex items-center gap-3">
                        <div className="w-16 sm:w-20 h-11 flex items-center justify-center shrink-0">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-full h-full object-contain hover:scale-105 transition-transform"
                          />
                        </div>
                        <div>
                          <h4 className="font-bold text-slate-900 text-sm leading-snug">{item.name}</h4>
                          <p className="text-[11px] sm:text-xs text-slate-400 font-medium">{item.models}</p>
                        </div>
                      </div>

                      {/* Per KM Rate */}
                      <div className="col-span-3 sm:col-span-4 text-center">
                        <span className="text-[#1D61F2] font-black text-sm sm:text-base tracking-tight">
                          {currency}{item.rate} <span className="text-xs font-semibold text-slate-400">/ km</span>
                        </span>
                      </div>

                      {/* Driver Allowance */}
                      <div className="col-span-3 text-right">
                        <span className="text-slate-600 font-bold text-xs sm:text-sm">
                          {currency}{item.allowance} <span className="text-[11px] font-medium text-slate-400">/ day</span>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footnote */}
                <p className="text-[11px] sm:text-xs text-slate-400 mt-5 leading-relaxed font-normal">
                  * Minimum 250 km/day applies on round-trip bookings. Night charges apply 10 PM – 6 AM.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>


      {/* Customer Testimonials */}
      <div id="testimonials" className="scroll-mt-24">
        <Testimonial />
      </div>

      {/* Featured Travel Guides & Blog Section */}
      <div id="blog" className="scroll-mt-24">
        <HomeBlogSection />
      </div>

      {/* Frequently Asked Questions */}
      <div id="faq" className="scroll-mt-24">
        <HomeFaqSection />
      </div>
    </main>
  );
};

export default Home;
