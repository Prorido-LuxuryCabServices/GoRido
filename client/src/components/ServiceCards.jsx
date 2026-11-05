import React from 'react';
import { Link } from 'react-router-dom';
import {
  Plane,
  MapPin,
  Clock,
  Briefcase,
  Users,
  Heart,
  Award,
  Bus,
  ArrowRight,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { ScrollBlurReveal, BlurRevealItem } from './animations/ScrollBlurReveal';
import { servicePageList } from '../data/servicePageData';

// The cards come from the same list as the Services page, so the name, photo and "from" price
// always match it (prices are read from the client's rate sheet). Outstation first, luxury last.
const ICONS = {
  'intercity-outstation-cabs': MapPin,
  'airport-cab-transfer': Plane,
  'hourly-city-cabs': Clock,
  'private-group-van-rental': Users,
  'corporate-cab-service': Briefcase,
  'wedding-car-rental': Heart,
  'luxury-group-charter-coach': Bus,
  'driver-luxury-rental': Award,
};

const ServiceCard = ({ service, index }) => {
  const Icon = ICONS[service.slug] || MapPin;

  return (
    <BlurRevealItem
      index={index}
      stagger={0.06}
      className="w-[80%] max-w-80 shrink-0 snap-start sm:w-full sm:max-w-none sm:shrink h-auto"
    >
      <Link
        to={`/services/${service.slug}`}
        className="group flex flex-col justify-between bg-white rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 overflow-hidden h-full text-left"
      >
        {/* Photo header */}
        <div className="relative h-40 sm:h-48 w-full overflow-hidden bg-slate-100">
          <img
            src={service.heroImage}
            alt={service.name}
            loading="lazy"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30" />

          <div className="absolute top-3 left-3 right-3">
            <span className="inline-flex max-w-full items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-white text-[11px] font-semibold border border-white/20 shadow-xs">
              <Icon size={12} className="text-blue-400 shrink-0" />
              <span className="truncate">{service.categoryBadge}</span>
            </span>
          </div>

          <div className="absolute bottom-2.5 right-3">
            <span className="inline-block px-2.5 py-1 rounded-lg bg-white/95 text-slate-900 text-xs font-black shadow-sm tracking-tight">
              From {service.startingPrice}
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 flex flex-col flex-1 justify-between bg-white">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-primary transition-colors duration-200">
              {service.name}
            </h3>
            <p className="text-xs sm:text-[13px] text-slate-500 mt-1.5 leading-relaxed line-clamp-2">
              {service.tagline}
            </p>

            <ul className="mt-3 space-y-1.5 border-t border-slate-100 pt-3">
              {service.features.slice(0, 2).map((feat) => (
                <li key={feat} className="flex items-start gap-1.5 text-xs text-slate-600">
                  <CheckCircle2 size={13} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span className="line-clamp-2">{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-primary group-hover:text-blue-700">
            <span>View service details</span>
            <span className="w-7 h-7 rounded-full bg-primary/10 group-hover:bg-primary group-hover:text-white flex items-center justify-center transition-all duration-200">
              <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
            </span>
          </div>
        </div>
      </Link>
    </BlurRevealItem>
  );
};

const ServiceCards = () => {
  return (
    <section
      id="services"
      className="relative scroll-mt-24 py-14 sm:py-24 overflow-hidden bg-gradient-to-b from-[#F8FAFC] via-white to-[#F0F6FF] border-y border-slate-200/70 transition-colors"
    >
      <div className="absolute inset-0 bg-dot-matrix-subtle opacity-30 pointer-events-none" />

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

      <div className="relative px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto z-10">
        <ScrollBlurReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-14">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles size={12} />
              Our services
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-2 tracking-tight">
              Popular Ways to Ride with{' '}
              <span className="text-primary">GoRido</span>
            </h2>
            <p className="text-slate-500 text-sm sm:text-base mt-2 max-w-xl">
              Outstation round trips, airport transfers and hourly city cabs, plus vans, buses and cars for weddings.
            </p>
          </div>
          <Link
            to="/services"
            className="group inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full border border-primary/30 text-primary hover:bg-primary hover:text-white text-xs sm:text-sm font-bold transition-all duration-300 shrink-0 shadow-xs self-start"
          >
            <span>Explore all {servicePageList.length} services</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </ScrollBlurReveal>

        {/* Phones: swipe sideways. Larger screens: grid. */}
        <div className="-mx-4 px-4 sm:mx-0 sm:px-0 flex gap-3 overflow-x-auto snap-x snap-mandatory pb-3 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-6 sm:overflow-visible no-scrollbar">
          {servicePageList.map((service, idx) => (
            <ServiceCard key={service.id} service={service} index={idx} />
          ))}
        </div>
        <p className="sm:hidden text-center text-[11px] text-slate-400 mt-1">Swipe to see all {servicePageList.length} →</p>
      </div>
    </section>
  );
};

export default ServiceCards;
