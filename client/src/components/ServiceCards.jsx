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
  CheckCircle2,
} from 'lucide-react';

const MotionDiv = motion.div;

/* ─────────────────────────────────────────────
   Verified Service Data with Real Photography
───────────────────────────────────────────── */
const services = [
  {
    id: 'airport',
    title: 'Airport Taxi',
    badge: 'Flight Tracking',
    price: 'From ₹899',
    subtitle: 'Terminal curbside pickup & drop with real-time flight tracking & wait buffer.',
    highlights: ['Flight delay buffer included', 'Zero parking or toll surcharges'],
    image: 'https://images.unsplash.com/photo-1542296332-2e4473faf563?auto=format&fit=crop&w=800&q=80',
    icon: PlaneTakeoff,
    link: '/booking?serviceType=airport_transfer',
  },
  {
    id: 'oneway',
    title: 'One Way Cab',
    badge: 'Zero Return Tolls',
    price: 'From ₹13/km',
    subtitle: 'Pay strictly for the forward highway trip with zero return toll penalties.',
    highlights: ['Pay one-way drop only', 'Verified interstate highway captains'],
    image: 'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=800&q=80',
    icon: ArrowRightLeft,
    link: '/booking?serviceType=outstation_oneway',
  },
  {
    id: 'outstation',
    title: 'Outstation Cab',
    badge: 'Intercity Highway',
    price: 'From ₹12/km',
    subtitle: 'Intercity & multi-day holiday journeys across verified national routes.',
    highlights: ['Clean AC sedans & SUVs', 'Flexible sightseeing & tea halts'],
    image: 'https://images.unsplash.com/photo-1485291571150-772bcfc10da5?auto=format&fit=crop&w=800&q=80',
    icon: Route,
    link: '/booking?serviceType=outstation_oneway',
  },
  {
    id: 'hourly',
    title: 'Hourly Rental',
    badge: '4h / 8h / 12h Packages',
    price: 'From ₹799',
    subtitle: 'Dedicated car & chauffeur on standby for business meetings & city errands.',
    highlights: ['Multiple stops & waits', 'Zero peak-hour surge charges'],
    image: 'https://images.unsplash.com/photo-1508974239320-0a029497e820?auto=format&fit=crop&w=800&q=80',
    icon: Clock,
    link: '/booking?serviceType=local_hourly',
  },
  {
    id: 'local',
    title: 'Local Cab',
    badge: 'City Commute',
    price: 'From ₹399',
    subtitle: 'Fast and reliable intracity point-to-point rides for daily urban commute.',
    highlights: ['Doorstep arrival in 15 mins', 'Sanitized air-conditioned cabs'],
    image: 'https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=800&q=80',
    icon: MapPin,
    link: '/booking?serviceType=local_hourly',
  },
  {
    id: 'roundtrip',
    title: 'Round Trip',
    badge: 'Dedicated Chauffeur',
    price: 'From ₹11/km',
    subtitle: 'Return journey with the same trusted driver across multiple days and halts.',
    highlights: ['Chauffeur stays with you', 'Transparent driver allowance'],
    image: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=800&q=80',
    icon: Car,
    link: '/booking?serviceType=outstation_roundtrip',
  },
  {
    id: 'corporate',
    title: 'Corporate Cab',
    badge: 'GST Invoicing',
    price: 'Custom Plans',
    subtitle: 'Executive fleet with centralized monthly invoicing and priority dispatch.',
    highlights: ['100% GST input tax claim', 'Uniformed executive chauffeurs'],
    image: 'https://images.unsplash.com/photo-1551522435-a13afa10f103?auto=format&fit=crop&w=800&q=80',
    icon: Briefcase,
    link: '/services#corporate-cab-service',
  },
  {
    id: 'luxury',
    title: 'Luxury Fleet',
    badge: 'Mercedes & BMW',
    price: 'VIP Experience',
    subtitle: 'Mercedes-Benz, BMW & Audi executive sedans for VIP transits and weddings.',
    highlights: ['Pristine leather interiors', 'White-glove hospitality protocol'],
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=800&q=80',
    icon: Gem,
    link: '/services#luxury-fleet',
  },
];

/* ─────────────────────────────────────────────
   Individual Card with Top Image Banner & Concrete Perks
───────────────────────────────────────────── */
const ServiceCard = ({ service, index }) => {
  const Icon = service.icon;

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
        className="group flex flex-col justify-between bg-white rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 overflow-hidden h-full text-left"
      >
        {/* Top Photographic Header Inside Card */}
        <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-slate-100">
          <img
            src={service.image}
            alt={service.title}
            loading="lazy"
            className="w-full h-full object-cover object-center group-hover:scale-106 transition-transform duration-500 ease-out"
          />
          {/* Subtle scrim overlay for crisp badge readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/30" />

          {/* Floating Pill Tag at Top Left */}
          <div className="absolute top-3 left-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md text-white text-[11px] font-semibold border border-white/20 shadow-xs">
              <Icon size={12} className="text-blue-400" />
              {service.badge}
            </span>
          </div>

          {/* Transparent Starting Fare Badge at Bottom Right */}
          <div className="absolute bottom-2.5 right-3">
            <span className="inline-block px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur-sm text-slate-900 text-xs font-black shadow-sm tracking-tight">
              {service.price}
            </span>
          </div>
        </div>

        {/* Card Body Content */}
        <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-primary transition-colors duration-200">
              {service.title}
            </h3>
            <p className="text-xs sm:text-[13px] text-slate-500 mt-1.5 leading-relaxed line-clamp-2">
              {service.subtitle}
            </p>

            {/* Operational Perks Bullets */}
            <ul className="mt-3.5 space-y-1.5 border-t border-slate-100 pt-3">
              {service.highlights.map((feat, i) => (
                <li key={i} className="flex items-center gap-1.5 text-xs text-slate-600">
                  <CheckCircle2 size={13} className="text-emerald-500 shrink-0" />
                  <span className="truncate">{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Card Footer CTA Button */}
          <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-primary group-hover:text-blue-700">
            <span>Book this ride</span>
            <span className="w-7 h-7 rounded-full bg-primary/10 group-hover:bg-primary group-hover:text-white flex items-center justify-center transition-all duration-200">
              <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
            </span>
          </div>
        </div>
      </Link>
    </MotionDiv>
  );
};

/* ─────────────────────────────────────────────
   Main Service Section Container
───────────────────────────────────────────── */
const ServiceCards = () => {
  return (
    <section id="services" className="relative scroll-mt-24 py-20 sm:py-28 overflow-hidden bg-gradient-to-b from-[#F8FAFC] via-white to-[#F0F6FF]/30 border-y border-slate-200/70">
      {/* Background Subtle Dot Matrix Texture */}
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
              Our Mobility Fleet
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

        {/* Cards Grid with Photographic Cards */}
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
