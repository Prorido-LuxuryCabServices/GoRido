import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  MapPin,
  PlaneTakeoff,
  Route,
  ArrowRight,
  Car,
  Briefcase,
  Clock,
  Gem,
  ArrowRightLeft,
  Sparkles,
} from 'lucide-react';
import {
  MountainWatermark,
  ExpresswayBridgeWatermark,
  AirportWatermark,
  CitySkylineWatermark,
  SpeedometerWatermark,
  RoundTripWatermark,
  LuxuryCarWatermark,
} from './CardWatermarks';

const MotionDiv = motion.div;

/* ─────────────────────────────────────────────
   Service Data with Bespoke Watermarks & Colors
───────────────────────────────────────────── */
const services = [
  {
    id: 'local',
    title: 'Local Cab',
    subtitle: 'Hourly & full-day city rides for errands and local meets',
    icon: MapPin,
    color: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    arrowColor: 'bg-emerald-500 hover:bg-emerald-600 group-hover:bg-emerald-600',
    cardBorderHover: 'hover:border-emerald-300 hover:shadow-emerald-500/10',
    watermark: CitySkylineWatermark,
    watermarkColor: '#10B981',
    link: '/booking?serviceType=local_hourly',
  },
  {
    id: 'airport',
    title: 'Airport Taxi',
    subtitle: 'Pickup & drop, flight tracking & zero wait time buffer',
    icon: PlaneTakeoff,
    color: 'bg-blue-50 text-blue-600 border-blue-100',
    arrowColor: 'bg-blue-500 hover:bg-blue-600 group-hover:bg-blue-600',
    cardBorderHover: 'hover:border-blue-300 hover:shadow-blue-500/10',
    watermark: AirportWatermark,
    watermarkColor: '#2563EB',
    link: '/booking?serviceType=airport_transfer',
  },
  {
    id: 'outstation',
    title: 'Outstation Cab',
    subtitle: 'Intercity & multi-day highway trips across verified routes',
    icon: Route,
    color: 'bg-violet-50 text-violet-600 border-violet-100',
    arrowColor: 'bg-violet-500 hover:bg-violet-600 group-hover:bg-violet-600',
    cardBorderHover: 'hover:border-violet-300 hover:shadow-violet-500/10',
    watermark: MountainWatermark,
    watermarkColor: '#8B5CF6',
    link: '/booking?serviceType=outstation_oneway',
  },
  {
    id: 'oneway',
    title: 'One Way Cab',
    subtitle: 'Pay only for the forward journey, zero return toll charges',
    icon: ArrowRightLeft,
    color: 'bg-orange-50 text-orange-600 border-orange-100',
    arrowColor: 'bg-orange-500 hover:bg-orange-600 group-hover:bg-orange-600',
    cardBorderHover: 'hover:border-orange-300 hover:shadow-orange-500/10',
    watermark: ExpresswayBridgeWatermark,
    watermarkColor: '#F97316',
    link: '/booking?serviceType=outstation_oneway',
  },
  {
    id: 'corporate',
    title: 'Corporate Cab',
    subtitle: 'GST invoices, employee commutes & executive fleet',
    icon: Briefcase,
    color: 'bg-sky-50 text-sky-600 border-sky-100',
    arrowColor: 'bg-sky-500 hover:bg-sky-600 group-hover:bg-sky-600',
    cardBorderHover: 'hover:border-sky-300 hover:shadow-sky-500/10',
    watermark: CitySkylineWatermark,
    watermarkColor: '#0284C7',
    link: '/services#corporate-cab-service',
  },
  {
    id: 'hourly',
    title: 'Hourly Rental',
    subtitle: 'Book flexible 4hr / 8hr / 12hr packages inside the city',
    icon: Clock,
    color: 'bg-amber-50 text-amber-600 border-amber-100',
    arrowColor: 'bg-amber-500 hover:bg-amber-600 group-hover:bg-amber-600',
    cardBorderHover: 'hover:border-amber-300 hover:shadow-amber-500/10',
    watermark: SpeedometerWatermark,
    watermarkColor: '#F59E0B',
    link: '/booking?serviceType=local_hourly',
  },
  {
    id: 'roundtrip',
    title: 'Round Trip',
    subtitle: 'Return journey with same dedicated chauffeur & flexible stops',
    icon: Car,
    color: 'bg-rose-50 text-rose-600 border-rose-100',
    arrowColor: 'bg-rose-500 hover:bg-rose-600 group-hover:bg-rose-600',
    cardBorderHover: 'hover:border-rose-300 hover:shadow-rose-500/10',
    watermark: RoundTripWatermark,
    watermarkColor: '#F43F5E',
    link: '/booking?serviceType=outstation_roundtrip',
  },
  {
    id: 'luxury',
    title: 'Luxury Fleet',
    subtitle: 'BMW, Mercedes & VIP VIP Commuters for supreme comfort',
    icon: Gem,
    color: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    arrowColor: 'bg-indigo-500 hover:bg-indigo-600 group-hover:bg-indigo-600',
    cardBorderHover: 'hover:border-indigo-300 hover:shadow-indigo-500/10',
    watermark: LuxuryCarWatermark,
    watermarkColor: '#6366F1',
    link: '/services#luxury-fleet',
  },
];

/* ─────────────────────────────────────────────
   Individual Card with Inside Watermark & Styling
───────────────────────────────────────────── */
const ServiceCard = ({ service, index }) => {
  const Icon = service.icon;
  const WatermarkComponent = service.watermark;

  return (
    <MotionDiv
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="h-full"
    >
      <Link
        to={service.link}
        className={`group relative flex flex-col justify-between bg-white rounded-3xl border border-slate-200/80 p-6 sm:p-7 h-full shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 overflow-hidden ${service.cardBorderHover}`}
      >
        {/* Inside Card Watermark Ghost Illustration */}
        <div className="absolute right-0 bottom-4 w-32 h-24 sm:w-36 sm:h-28 opacity-[0.14] group-hover:opacity-[0.24] transition-all duration-500 pointer-events-none group-hover:scale-105 group-hover:-translate-y-1">
          <WatermarkComponent color={service.watermarkColor} className="w-full h-full" />
        </div>

        {/* Top: Icon Container */}
        <div>
          <div
            className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 shadow-xs transition-transform duration-300 group-hover:scale-110 ${service.color}`}
          >
            <Icon size={22} strokeWidth={2} />
          </div>

          {/* Text Content */}
          <div className="mt-5 relative z-10">
            <h3 className="text-base sm:text-[17px] font-bold text-slate-900 leading-snug group-hover:text-primary transition-colors duration-200">
              {service.title}
            </h3>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed max-w-[200px]">
              {service.subtitle}
            </p>
          </div>
        </div>

        {/* Bottom: Circular Arrow Button */}
        <div className="mt-6 pt-2 flex items-center justify-end relative z-10">
          <span
            className={`inline-flex items-center justify-center w-8 h-8 rounded-full text-white shadow-xs transition-all duration-300 group-hover:scale-110 group-hover:translate-x-0.5 ${service.arrowColor}`}
          >
            <ArrowRight size={15} strokeWidth={2.5} />
          </span>
        </div>
      </Link>
    </MotionDiv>
  );
};

/* ─────────────────────────────────────────────
   Service Section with Outside Background Accents
───────────────────────────────────────────── */
const ServiceCards = () => {
  return (
    <section id="services" className="relative scroll-mt-24 py-20 sm:py-28 overflow-hidden bg-gradient-to-b from-[#F8FAFC] via-white to-[#F0F6FF]/30 border-y border-slate-200/70">
      {/* Background Micro-Dot Matrix Texture */}
      <div className="absolute inset-0 bg-dot-matrix-subtle opacity-30 pointer-events-none" />

      {/* Topographic Road Contour Waves across backdrop */}
      <svg
        className="absolute inset-0 w-full h-full text-blue-200/25 pointer-events-none"
        preserveAspectRatio="none"
        viewBox="0 0 1200 600"
        fill="none"
      >
        <path d="M 0 120 Q 300 60, 600 140 T 1200 90" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 8" />
        <path d="M 0 260 Q 350 200, 700 290 T 1200 210" stroke="currentColor" strokeWidth="1.5" />
        <path d="M 0 450 Q 400 380, 800 480 T 1200 390" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 6" />
      </svg>

      {/* Ambient Color Glow Orbs */}
      <div className="absolute top-1/3 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-blue-500/[0.04] blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[500px] h-[350px] bg-amber-500/[0.03] blur-[100px] rounded-full pointer-events-none" />

      {/* Left Side: Intercity Transit Network Hub Motif (Unique) */}
      <div className="hidden sm:block absolute -left-8 sm:left-4 top-4 sm:top-8 pointer-events-none select-none z-0">
        {/* Subtle circular radio waves */}
        <div className="absolute -left-12 -top-12 w-64 h-64 rounded-full border border-blue-200/40 pointer-events-none" />
        <div className="absolute -left-4 -top-4 w-48 h-48 rounded-full border border-blue-200/25 pointer-events-none" />

        {/* Transit Network Nodes & Line Vector */}
        <svg
          className="w-56 sm:w-72 h-32 sm:h-40 text-blue-300/70"
          viewBox="0 0 280 140"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Connecting route tracks */}
          <path d="M 15 125 L 80 85 L 170 85 L 235 35" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 80 85 L 140 125 L 210 125" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" strokeLinecap="round" />
          <path d="M 170 85 L 245 85" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.6" />

          {/* Route Station Nodes */}
          <circle cx="80" cy="85" r="7" className="fill-white stroke-blue-500" strokeWidth="3" />
          <circle cx="170" cy="85" r="8" className="fill-white stroke-blue-600" strokeWidth="3.5" />
          <circle cx="235" cy="35" r="6" className="fill-white stroke-blue-400" strokeWidth="2.5" />
          <circle cx="140" cy="125" r="5" className="fill-white stroke-blue-400" strokeWidth="2" />
        </svg>

        {/* Central Pulsing Route Hub Badge */}
        <div className="absolute left-[170px] top-[85px] -translate-x-1/2 -translate-y-1/2">
          <div className="w-8 h-8 rounded-full bg-blue-100/90 border border-blue-300/80 flex items-center justify-center shadow-xs text-blue-600">
            <Route size={16} />
          </div>
        </div>
      </div>

      {/* Right Side: Directional Speed Chevron & Mobility Runway Motif (Unique) */}
      <div className="hidden sm:block absolute right-0 top-0 pointer-events-none select-none z-0">
        {/* Subtle angled radar arcs */}
        <div className="absolute -right-24 -top-24 w-80 h-80 rounded-full border border-slate-200/50 pointer-events-none" />
        <div className="absolute -right-12 -top-12 w-60 h-60 rounded-full border border-slate-200/35 pointer-events-none" />

        {/* Floating Fast Express Badge */}
        <div className="absolute right-36 sm:right-52 top-8 sm:top-12 animate-pulse">
          <div className="w-9 h-9 rounded-full bg-blue-50/90 border border-blue-200 flex items-center justify-center shadow-xs text-blue-600">
            <Sparkles size={17} />
          </div>
        </div>

        {/* Directional Chevron Runway Vector */}
        <svg
          className="w-56 sm:w-80 md:w-96 h-36 sm:h-44 text-blue-200/40"
          viewBox="0 0 380 150"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Angled velocity chevrons */}
          <path d="M 60 40 L 90 75 L 60 110" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.4" />
          <path d="M 120 40 L 150 75 L 120 110" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
          <path d="M 180 40 L 210 75 L 180 110" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" opacity="0.8" />
          <path d="M 240 40 L 270 75 L 240 110" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
          <path d="M 300 40 L 330 75 L 300 110" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" opacity="0.4" />
          
          {/* Horizon trajectory guide line */}
          <line x1="20" y1="75" x2="360" y2="75" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 8" opacity="0.5" />
        </svg>
      </div>

      <div className="relative px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto z-10">
        {/* Header */}
        <MotionDiv
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 sm:mb-16"
        >
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles size={12} />
              Our Services
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2 tracking-tight">
              Popular Ways to Ride with{' '}
              <span className="text-primary">GoRido</span>
            </h2>
            <p className="text-slate-500 text-sm sm:text-base mt-2 max-w-xl">
              From one-way outstation cabs to luxury airport transfers, choose the ideal ride for your itinerary.
            </p>
          </div>
          <Link
            to="/services"
            className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-primary/30 text-primary hover:bg-primary hover:text-white text-xs sm:text-sm font-bold transition-all duration-300 shrink-0 shadow-xs"
          >
            <span>Explore all services</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </MotionDiv>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {services.map((service, idx) => (
            <ServiceCard key={service.id} service={service} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceCards;

