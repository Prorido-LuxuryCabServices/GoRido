import React, { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { Check, ArrowRight, BarChart3, MapPin, FileText, Lock, Star, Users } from 'lucide-react';
import Hero from '../components/Hero';
import StoryScroller from '../components/StoryScroller';
import LiveOfferStrip from '../components/LiveOfferStrip';
import SEO from '../components/SEO';
import { useAppContext } from '../context/AppContext';
import { assets } from '../assets/assets';
import { ScrollBlurReveal, BlurRevealItem } from '../components/animations/ScrollBlurReveal';

// Below-the-fold and heavy interactive sections lazy-loaded to optimize LCP and bundle size
const HomeTrustFeatures = lazy(() => import('../components/HomeTrustFeatures'));
const FeaturedSection = lazy(() => import('../components/FeaturedSection'));
const FleetSegmentsShowcase = lazy(() => import('../components/FleetSegmentsShowcase'));
const ServiceCards = lazy(() => import('../components/ServiceCards'));
const PopularRoutesAirports = lazy(() => import('../components/PopularRoutesAirports'));
const Testimonial = lazy(() => import('../components/Testimonial'));
const HomeFaqSection = lazy(() => import('../components/HomeFaqSection'));

const SectionSkeleton = ({ height = "min-h-[240px]" }) => (
  <div className={`w-full ${height} flex items-center justify-center opacity-0 pointer-events-none`} aria-hidden="true" />
);

const LazySection = ({ children, height = "min-h-[260px]", id = undefined, className = "" }) => {
  const [shouldRender, setShouldRender] = React.useState(false);
  const containerRef = React.useRef(null);

  React.useEffect(() => {
    if (!containerRef.current || shouldRender) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin: '800px 0px' }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [shouldRender]);

  return (
    <div id={id} ref={containerRef} className={`content-auto ${className}`}>
      {shouldRender ? (
        <Suspense fallback={<SectionSkeleton height={height} />}>
          {children}
        </Suspense>
      ) : (
        <SectionSkeleton height={height} />
      )}
    </div>
  );
};

const Home = () => {
 const { currency } = useAppContext();

  React.useEffect(() => {
    if (!window.location.hash || window.location.hash === '#hero' || window.location.hash === '#booking-widget') {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      if (window.lenis) {
        window.lenis.scrollTo(0, { immediate: true });
      }
    }
  }, []);

  const tariffData = [
    {
      name: "Sedan",
      models: "(Dzire / Etios / Aura)",
      rate: 18,
      dayAllowance: 500,
      nightAllowance: 500,
      image: assets.fleet_uniform_sedan,
    },
    {
      name: "SUV",
      models: "(Ertiga / Carens)",
      rate: 24,
      dayAllowance: 600,
      nightAllowance: 600,
      image: assets.fleet_uniform_suv,
    },
    {
      name: "Premium SUV",
      models: "(Innova Hycross)",
      rate: 30,
      dayAllowance: 750,
      nightAllowance: 750,
      image: assets.fleet_uniform_hycross,
    },
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "AutoRental",
    "name": "GoRido Premium Cabs",
    "image": "https://gorido.in/favicon.svg",
    "url": "https://gorido.in",
 "telephone": "+919873041678",
 "priceRange": "₹",
 "address": {
 "@type": "PostalAddress",
 "addressCountry": "IN"
 },
 "description": "Cabs with a verified driver for outstation round trips, airport transfers and hourly city use in 100+ Indian cities, with per-km fares shown before booking."
 };

 return (
 <main className="overflow-x-clip bg-white">
 <SEO
 title="GoRido Premium Cabs | Book Outstation Cabs, Airport Taxi & Car Rental with Driver"
 description="Book outstation cabs from ₹18/km, airport taxi and hourly car rental with a verified driver. Serving across India in 100+ cities with a transparent fare before you pay."
 schema={schema}
 />

 {/* Front banner: customer journey story (4 chapters + CTA; its "Book a cab" button jumps to the booking form below) */}
 <StoryScroller />

 {/* Hero Section with Multi-Tab Search & Google Places Autocomplete */}
 <Hero />

 {/* Real numbers only: bookings in the last 24 hours and a live offer countdown (hidden when there is nothing real to show) */}
 <LiveOfferStrip />

 {/* Featured Fleet Catalog - Moved UP for instant vehicle discovery */}
 <LazySection height="min-h-[260px]">
   <FeaturedSection />
 </LazySection>

 {/* Popular Ways to Ride with GoRido: the services, each linking to its own page */}
 <LazySection height="min-h-[260px]">
   <ServiceCards />
 </LazySection>

 {/* Trust & Security, Moving Brands Marquee, and Why GoRido */}
 <LazySection height="min-h-[260px]">
   <HomeTrustFeatures />
 </LazySection>

 {/* The 8 fleet segments, economy first and luxury last */}
 <LazySection height="min-h-[260px]">
   <FleetSegmentsShowcase />
 </LazySection>

 {/* Transparent Pricing Engine Section */}
 <section id="pricing" className="relative scroll-mt-28 py-12 lg:py-16 overflow-hidden bg-gradient-to-b from-slate-50/70 via-blue-50/20 to-white border-y border-slate-100 ">
 <span id="pricing-engine" className="absolute -top-28 left-0 opacity-0 pointer-events-none" aria-hidden="true" />
 {/* ============================================================ */}
 {/* TOP-LEFT BACKGROUND PATTERN: Financial Clarity & Gauge Arcs */}
 {/* ============================================================ */}
 <div className="hidden sm:block absolute top-0 left-0 w-80 sm:w-96 md:w-[480px] h-80 sm:h-96 md:h-[480px] pointer-events-none overflow-hidden select-none z-0">
 <svg viewBox="0 0 480 480" fill="none" className="w-full h-full text-[#1D61F2] ">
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

 <svg viewBox="0 0 540 480" fill="none" className="w-full h-full text-[#1D61F2] ">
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
 strokeDasharray="8 6"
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
 <text x="8" y="3.5" fill="#1D61F2" fillOpacity="0.32" fontSize="10" fontWeight="bold" fontFamily="sans-serif">300 KM/DAY MIN</text>
 </g>
 <g transform="translate(450, 200)">
 <circle cx="0" cy="0" r="3" fill="currentColor" fillOpacity="0.35" />
 <text x="8" y="3.5" fill="#1D61F2" fillOpacity="0.32" fontSize="10" fontWeight="bold" fontFamily="sans-serif">FULL BREAKUP SHOWN</text>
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
 {/* MAIN SECTION CONTENT */}
 {/* ============================================================ */}
 <div className="relative px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 max-w-7xl mx-auto z-10">
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-14 items-center">

 {/* Left Column: Heading, Subtitle, 3 Benefit Cards, CTA & Badges */}
 <ScrollBlurReveal className="lg:col-span-6 xl:col-span-6 flex flex-col justify-center">
 {/* Badge */}
 <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50/90 border border-blue-200/70 text-[#1D61F2] text-xs font-bold tracking-wider uppercase mb-5 shadow-2xs w-fit">
 <BarChart3 size={14} className="text-[#1D61F2] " />
 <span>Clear &amp; Honest Pricing</span>
 </div>

 {/* Heading */}
 <h2 className="text-3xl sm:text-4xl lg:text-[44px] xl:text-[50px] font-black text-slate-900 leading-[1.12] tracking-tight">
 Per-km fares. <br />
 <span className="text-[#1D61F2] ">Every line shown before you pay.</span>
 </h2>

 {/* Subtitle */}
 <p className="text-slate-500 text-sm sm:text-[15px] mt-4 leading-relaxed font-normal max-w-xl">
 Your fare is kilometres × the per-km rate, plus the driver allowance per day and 5% GST. Tolls, parking and permits are paid at actuals, with receipts.
 </p>

 {/* 3 Benefit Feature Cards */}
 <div className="space-y-3.5 mt-8">
 {/* Card 1: Per-km rates */}
 <BlurRevealItem index={0} className="flex items-start gap-4 p-4 sm:p-4.5 rounded-2xl bg-white/95 backdrop-blur-xs border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] hover:shadow-md hover:border-emerald-200/50 transition-all">
 <div className="w-11 h-11 rounded-2xl bg-emerald-100/80 flex items-center justify-center shrink-0 text-emerald-600 ">
 <Check size={20} className="stroke-[3]" />
 </div>
 <div>
 <h3 className="font-bold text-slate-900 text-sm sm:text-[15px] tracking-tight">Same Rate Every Day</h3>
 <p className="text-xs sm:text-[13px] text-slate-500 mt-1 leading-relaxed">
 The per-km rate does not change with rain, rush hour or festivals.
 </p>
 </div>
 </BlurRevealItem>

 {/* Card 2: Minimum billing explained */}
 <BlurRevealItem index={1} className="flex items-start gap-4 p-4 sm:p-4.5 rounded-2xl bg-white/95 backdrop-blur-xs border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] hover:shadow-md hover:border-blue-200/50 transition-all">
 <div className="w-11 h-11 rounded-2xl bg-blue-100/80 flex items-center justify-center shrink-0 text-[#1D61F2] ">
 <MapPin size={20} className="fill-[#1D61F2] text-[#1D61F2] " />
 </div>
 <div>
 <h3 className="font-bold text-slate-900 text-sm sm:text-[15px] tracking-tight">300 km/day Minimum, Stated Upfront</h3>
 <p className="text-xs sm:text-[13px] text-slate-500 mt-1 leading-relaxed">
 Outstation trips bill at least 300 km per day. Beyond that you pay the same per-km rate, nothing extra.
 </p>
 </div>
 </BlurRevealItem>

 {/* Card 3: Transparent billing */}
 <BlurRevealItem index={2} className="flex items-start gap-4 p-4 sm:p-4.5 rounded-2xl bg-white/95 backdrop-blur-xs border border-slate-100 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] hover:shadow-md hover:border-amber-200/50 transition-all">
 <div className="w-11 h-11 rounded-2xl bg-amber-100/80 flex items-center justify-center shrink-0 text-amber-600 ">
 <FileText size={20} className="stroke-[2.2]" />
 </div>
 <div>
 <h3 className="font-bold text-slate-900 text-sm sm:text-[15px] tracking-tight">Transparent billing</h3>
 <p className="text-xs sm:text-[13px] text-slate-500 mt-1 leading-relaxed">
 Every line of your bill is listed, so you always know what you are paying for.
 </p>
 </div>
 </BlurRevealItem>
 </div>

 {/* Action Buttons */}
 <div className="flex flex-wrap items-center gap-4 mt-9">
 <Link
 to="/booking"
 className="px-7 py-3.5 rounded-full bg-[#1D61F2] hover:bg-blue-700 text-white font-bold text-sm sm:text-base tracking-wide shadow-lg shadow-blue-600/25 hover:shadow-xl hover:shadow-blue-600/35 transition-all duration-300 hover:-translate-y-0.5 inline-flex items-center gap-2 group"
 >
 <span>Book Outstation Cab</span>
 <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
 </Link>
 </div>
 </ScrollBlurReveal>

 {/* Right Column: Tariff Card */}
 <ScrollBlurReveal delay={0.2} duration={0.7} className="lg:col-span-6 xl:col-span-6 relative">
 {/* Ambient Blue Shading */}
 <div className="hidden lg:block absolute -top-10 left-[calc(100%-40px)] w-80 h-80 bg-gradient-to-bl from-blue-400/35 via-blue-200/25 to-transparent rounded-full blur-3xl pointer-events-none z-0" />

 {/* Floating Glass Card */}
 <div className="hidden lg:flex flex-col justify-center px-6 py-6 bg-white/[0.25] backdrop-blur-2xl rounded-[28px] border border-white/60 shadow-[0_16px_36px_-6px_rgba(29,97,242,0.12)] absolute top-6 left-full ml-4 xl:ml-6 z-20 select-none whitespace-nowrap transition-all">
 <span className="text-sm sm:text-base font-extrabold text-slate-800 leading-tight tracking-tight">
 Travel<br />More<br />Worry Less
 </span>
 {/* Royal Blue Pill Indicator */}
 <div className="w-10 h-1.5 bg-[#1D61F2] rounded-full mt-3.5 shadow-[0_3px_10px_rgba(29,97,242,0.5)]" />
 </div>

 {/* Tariff Card */}
 <div className="bg-white rounded-[24px] sm:rounded-[32px] p-4 sm:p-8 border border-slate-100 shadow-[0_20px_50px_-15px_rgba(29,97,242,0.1)] relative z-10">
 {/* Card Header */}
 <div className="flex items-center justify-between gap-4 mb-6">
 <div>
 <h3 className="font-extrabold text-slate-900 text-xl sm:text-2xl tracking-tight">
 Outstation Rate Card
 </h3>
 <p className="text-xs sm:text-[13px] text-slate-400 mt-1 font-medium">
 Fixed per-km rate &amp; driver allowance (Day DA &amp; Night DA)
 </p>
 </div>
 <span className="text-xs font-bold px-3.5 py-1.5 bg-emerald-50 text-emerald-600 border border-emerald-200/70 rounded-full shrink-0 shadow-2xs">
 All India Rates
 </span>
 </div>

          {/* Mobile View (< sm): Clean, readable vehicle rate cards */}
          <div className="sm:hidden space-y-3">
            {tariffData.map((item, idx) => (
              <div key={idx} className="p-3 bg-slate-50/80 border border-slate-100 rounded-2xl flex flex-col gap-2.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-14 h-10 flex items-center justify-center shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        width="70"
                        height="38"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-xs leading-snug">{item.name}</h4>
                      <p className="text-[10px] text-slate-400 font-medium">{item.models}</p>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-[#1D61F2] font-black text-sm tracking-tight">
                      {currency}{item.rate}
                    </span>
                    <span className="text-[10px] font-semibold text-slate-500 block">/ km</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-200/60 text-xs">
                  <div className="bg-white px-2.5 py-1.5 rounded-xl border border-slate-100 flex items-center justify-between">
                    <span className="text-slate-500 text-[10px]">Day DA</span>
                    <span className="font-bold text-slate-800 text-xs">{currency}{item.dayAllowance}</span>
                  </div>
                  <div className="bg-white px-2.5 py-1.5 rounded-xl border border-slate-100 flex items-center justify-between">
                    <span className="text-slate-500 text-[10px]">Night DA</span>
                    <span className="font-bold text-indigo-600 text-xs">{currency}{item.nightAllowance}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop View (>= sm): 12-Column Grid Table */}
          <div className="hidden sm:block">
            {/* Table Column Header */}
            <div className="grid grid-cols-12 px-3 sm:px-4 py-3 rounded-2xl bg-slate-50/90 text-xs font-bold text-slate-500 tracking-wide mb-2">
              <span className="col-span-5">Vehicle Category</span>
              <span className="col-span-3 text-center">Per KM Rate</span>
              <span className="col-span-2 text-center">Day DA</span>
              <span className="col-span-2 text-right">Night DA</span>
            </div>

            {/* Vehicle Rows */}
            <div className="divide-y divide-slate-100">
              {tariffData.map((item, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-12 items-center px-2 sm:px-4 py-3 sm:py-3.5 hover:bg-blue-50/30 rounded-2xl transition-all"
                >
                  {/* Vehicle Category with Thumbnail */}
                  <div className="col-span-5 flex items-center gap-2.5 sm:gap-3">
                    <div className="w-14 sm:w-20 h-10 sm:h-11 flex items-center justify-center shrink-0">
                      <img
                        src={item.image}
                        alt={item.name}
                        width="80"
                        height="44"
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-contain hover:scale-105 transition-transform"
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-xs sm:text-sm leading-snug">{item.name}</h4>
                      <p className="text-[10px] sm:text-xs text-slate-400 font-medium">{item.models}</p>
                    </div>
                  </div>

                  {/* Per KM Rate */}
                  <div className="col-span-3 text-center">
                    <span className="text-[#1D61F2] font-black text-xs sm:text-base tracking-tight">
                      {currency}{item.rate} <span className="text-[10px] sm:text-xs font-semibold text-slate-400">/ km</span>
                    </span>
                  </div>

                  {/* Day DA */}
                  <div className="col-span-2 text-center">
                    <span className="text-slate-700 font-bold text-xs sm:text-sm">
                      {currency}{item.dayAllowance}
                    </span>
                    <span className="block text-[10px] font-medium text-slate-400">/ day</span>
                  </div>

                  {/* Night DA */}
                  <div className="col-span-2 text-right">
                    <span className="text-indigo-600 font-bold text-xs sm:text-sm">
                      {currency}{item.nightAllowance}
                    </span>
                    <span className="block text-[10px] font-medium text-slate-400">/ night</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footnote */}
          <p className="text-[11px] sm:text-xs text-slate-400 mt-5 leading-relaxed font-normal">
            * Minimum 300 km/day applies on outstation packages. Night driver allowance applies between 10 PM – 6 AM.
 </p>
 </div>
 </ScrollBlurReveal>

 </div>
 </div>
 </section>


 {/* Popular routes and airports: the section the client liked (no rates here) */}
 <LazySection height="min-h-[240px]">
   <PopularRoutesAirports />
 </LazySection>

 {/* Customer stories: the human angle the client liked */}
 <LazySection id="testimonials" className="scroll-mt-24" height="min-h-[240px]">
   <Testimonial />
 </LazySection>

 {/* Frequently Asked Questions */}
 <LazySection id="faq" className="scroll-mt-24" height="min-h-[240px]">
   <HomeFaqSection />
 </LazySection>
 </main>
 );
};

export default Home;
