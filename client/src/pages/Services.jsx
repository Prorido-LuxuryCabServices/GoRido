import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Plane,
  MapPin,
  Clock,
  Briefcase,
  Users,
  Heart,
  Award,
  Bus,
  ShieldCheck,
  Gauge,
  Tag
} from 'lucide-react';
import SEO from '../components/SEO';
import RouteHubs from '../components/RouteHubs';
import { useAppContext } from '../context/AppContext';
import { assets } from '../assets/assets';

const MotionMain = motion.main;
const MotionSection = motion.section;
const MotionDiv = motion.div;

const fallbackServices = [
  {
    id: "premium-airport-transfer",
    aliases: ["airport-transfer", "airport", "airport-transfers"],
    serviceType: "airport_transfer",
    name: "Airport Cab Transfer",
    icon: Plane,
    badgeColor: "bg-blue-500/10 text-blue-600 border-blue-200",
    tagline: "Guaranteed on-time airport pickup and drop-off with live flight tracking",
    description: "Never miss a flight or wait at the arrivals terminal. Our polite drivers track your flight status in real time and provide complimentary 45 minutes of wait time with meet & greet at arrival gates.",
    startingPrice: 799,
    pricingUnit: "flat package",
    features: [
      "Live flight delay & arrival tracking",
      "45 mins complimentary waiting time",
      "Meet & Greet service with personalized nameboard",
      "Spacious boot space for luggage & travel bags"
    ],
    vehicleTiers: [
      { name: "Airport Sedan (Dzire / Etios / Aura)", price: "₹799 flat (upto 25 km)", seats: "4 Seats", luggage: "3 Bags" },
      { name: "Airport SUV (Ertiga / Triber)", price: "₹1,199 flat (upto 25 km)", seats: "6-7 Seats", luggage: "4 Bags" },
      { name: "Premium SUV (Innova Crysta)", price: "₹1,799 flat (upto 25 km)", seats: "7 Seats", luggage: "5 Bags" }
    ],
    image: "https://images.unsplash.com/photo-1506015391300-4802dc74de2e?q=80&w=800"
  },
  {
    id: "intercity-outstation-cabs",
    aliases: ["outstation-cabs", "outstation", "oneway-cabs"],
    serviceType: "outstation_oneway",
    name: "Intercity Outstation Cabs",
    icon: MapPin,
    badgeColor: "bg-emerald-500/10 text-emerald-600 border-emerald-200",
    tagline: "Affordable intercity one-way and round-trip journeys across 150+ cities",
    description: "Enjoy verified, polite chauffeurs for your outstation travel. Pay only for one-way distance with zero return fare charges or plan multi-day scenic road trips across 150+ cities.",
    startingPrice: 12,
    pricingUnit: "per km",
    features: [
      "Zero return fare on one-way journeys",
      "Doorstep pickup & drop in 150+ Indian cities",
      "GPS tracking & emergency SOS enabled",
      "Included driver allowance & toll transparency"
    ],
    vehicleTiers: [
      { name: "Sedan (Dzire / Etios / Aura)", price: "₹12 - ₹14 / km", seats: "4 Seats", luggage: "2 Bags" },
      { name: "SUV (Ertiga / Carens)", price: "₹16 - ₹18 / km", seats: "6 Seats", luggage: "4 Bags" },
      { name: "Premium SUV (Innova Crysta)", price: "₹20 - ₹24 / km", seats: "7 Seats", luggage: "5 Bags" }
    ],
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=800"
  },
  {
    id: "hourly-cabs",
    aliases: ["hourly", "local-hourly", "hourly-rental"],
    serviceType: "local_hourly",
    name: "Hourly City Cabs",
    icon: Clock,
    badgeColor: "bg-amber-500/10 text-amber-600 border-amber-200",
    tagline: "Dedicated cab and chauffeur at your disposal for city travel & errands",
    description: "Need a car for client meetings, shopping sprees, or family visits? Book flexible hourly packages with unlimited stops and complete convenience within city limits.",
    startingPrice: 1199,
    pricingUnit: "per 4 hrs",
    features: [
      "Multiple stops allowed anywhere in city limits",
      "Available in 4hr/40km, 8hr/80km, 12hr/120km packages",
      "Chauffeur on standby throughout your trip",
      "Affordable extra km and hourly extension rates"
    ],
    vehicleTiers: [
      { name: "4 Hours / 40 KM Package", price: "Starting ₹1,199", seats: "4-6 Seats", luggage: "Flexible" },
      { name: "8 Hours / 80 KM Package", price: "Starting ₹2,199", seats: "4-6 Seats", luggage: "Flexible" },
      { name: "12 Hours / 120 KM Package", price: "Starting ₹2,999", seats: "4-6 Seats", luggage: "Flexible" }
    ],
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800"
  },
  {
    id: "corporate-cab-service",
    aliases: ["corporate", "corporate-cabs", "business-travel"],
    serviceType: "corporate",
    name: "Corporate Cab Service",
    icon: Briefcase,
    badgeColor: "bg-purple-500/10 text-purple-600 border-purple-200",
    tagline: "Seamless executive transportation and employee commute solutions",
    description: "Empower your business travel with centralized corporate invoicing, priority vehicle dispatch, executive sedans, and dedicated account support for seamless operations.",
    startingPrice: 2499,
    pricingUnit: "per day",
    features: [
      "Monthly consolidated tax billing & GST invoices",
      "Dedicated corporate SLA and 24/7 operations",
      "Sedans and SUVs on instant dispatch",
      "Custom employee shuttle fleets available"
    ],
    vehicleTiers: [
      { name: "Executive Sedan (Dzire / Ciaz / City)", price: "Custom Monthly Billing", seats: "4 Seats", luggage: "3 Bags" },
      { name: "Corporate SUV (Ertiga / Innova)", price: "On-demand dispatch", seats: "6-7 Seats", luggage: "4 Bags" }
    ],
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=800"
  },
  {
    id: "private-group-van-rental",
    aliases: ["van-rental", "tempo-traveller", "group-travel"],
    serviceType: "van_rental",
    name: "Private Group Van Rental",
    icon: Users,
    badgeColor: "bg-teal-500/10 text-teal-600 border-teal-200",
    tagline: "Spacious vans & tempo travelers for family trips and group tours",
    description: "Travel together in comfort. Force Urbania, Tempo Travelers (12 to 26 seats), and Toyota VIP Commuters with reclining pushback seats, dual AC, and ample luggage space.",
    startingPrice: 3499,
    pricingUnit: "per day",
    features: [
      "Pushback reclining seats with individual AC vents",
      "Force Urbania, Tempo Traveler (12, 17, 20 & 26 Seaters)",
      "Massive luggage capacity for group bags & equipment",
      "Experienced highway chauffeurs for outstation tours"
    ],
    vehicleTiers: [
      { name: "Toyota VIP Commuter (9-10 Pax)", price: "From ₹3,499 / day", seats: "9-10 Seats", luggage: "6 Bags" },
      { name: "Force Urbania (12-17 Pax)", price: "From ₹4,999 / day", seats: "12-17 Seats", luggage: "10+ Bags" },
      { name: "Executive Tempo Traveler (20-26 Pax)", price: "From ₹6,499 / day", seats: "20-26 Seats", luggage: "15+ Bags" }
    ],
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=800"
  },
  {
    id: "wedding-car-rental",
    aliases: ["wedding", "wedding-car", "event-fleet"],
    serviceType: "wedding",
    name: "Wedding Car Rental",
    icon: Heart,
    badgeColor: "bg-rose-500/10 text-rose-600 border-rose-200",
    tagline: "Exquisite bridal cars and coordinated guest convoys",
    description: "Make your special day seamless. Decorated bridal cars, sedans, and coordinated fleet management for family guests and VIPs.",
    startingPrice: 7999,
    pricingUnit: "per event",
    features: [
      "Custom floral car decorations available",
      "Uniformed professional chauffeurs",
      "Premium Sedan & Luxury options",
      "Guest transit coordination with tempo travelers & buses"
    ],
    vehicleTiers: [
      { name: "Bridal Sedan (Ciaz / City / Mercedes)", price: "From ₹7,999 / event", seats: "4 Seats", luggage: "Ample" },
      { name: "VIP Guest Convoys (Innova Crysta Fleet)", price: "Custom package", seats: "7 Seats each", luggage: "Ample" }
    ],
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800"
  },
  {
    id: "chauffeur-luxury-rental",
    aliases: ["luxury-fleet", "luxury", "luxury-rental"],
    serviceType: "luxury",
    name: "Chauffeur-Driven Luxury Car Rental",
    icon: Award,
    badgeColor: "bg-indigo-500/10 text-indigo-600 border-indigo-200",
    tagline: "Premium chauffeur-driven luxury sedans and flagship SUVs",
    description: "Experience premium comfort with our luxury fleet including Mercedes E-Class, BMW 5-Series, Audi A6, and Fortuner with trained professional chauffeurs.",
    startingPrice: 9999,
    pricingUnit: "per package",
    features: [
      "Trained professional chauffeurs",
      "Mercedes, BMW, Audi & Fortuner options",
      "Complimentary refreshments & clean sanitized interiors",
      "Executive security transit available"
    ],
    vehicleTiers: [
      { name: "Executive Luxury (Audi A4 / BMW 3)", price: "Starting ₹9,999", seats: "4 Seats", luggage: "3 Bags" },
      { name: "Flagship Luxury (Mercedes E-Class / BMW 5)", price: "Starting ₹14,999", seats: "4 Seats", luggage: "3 Bags" }
    ],
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=800"
  },
  {
    id: "luxury-group-charter-coach",
    aliases: ["charter-coach", "luxury-coach", "bus-rental"],
    serviceType: "charter_coach",
    name: "Group Charter Coach",
    icon: Bus,
    badgeColor: "bg-sky-500/10 text-sky-600 border-sky-200",
    tagline: "Deluxe Volvo & BharatBenz charter buses for large group travel",
    description: "Large-scale group transit for weddings, corporate offsites, school/college tours, and pilgrimages. Fleet includes 35 to 55-seater Volvo and BharatBenz coaches.",
    startingPrice: 18500,
    pricingUnit: "per day",
    features: [
      "Volvo / BharatBenz luxury air suspension coaches",
      "Seating capacity from 35 to 55 passengers",
      "On-board charging ports and panoramic windows",
      "Professional 2-driver crew for long-distance highway routes"
    ],
    vehicleTiers: [
      { name: "Mini Coach (30-35 Seater)", price: "From ₹18,500 / day", seats: "35 Seats", luggage: "15+ Large" },
      { name: "Luxury Coach (40-45 Seater)", price: "From ₹23,500 / day", seats: "45 Seats", luggage: "20+ Large" },
      { name: "Volvo Multi-Axle (52-55 Seater)", price: "From ₹28,500 / day", seats: "55 Seats", luggage: "30+ Large" }
    ],
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=800"
  }
];

const Services = () => {
  const { currency, setBookingDraft } = useAppContext();
  const navigate = useNavigate();

  const displayServices = fallbackServices;

  const handleBookService = (service) => {
    const serviceType = service.serviceType || "outstation_oneway";
    setBookingDraft(prev => ({ ...prev, serviceType }));
    navigate(`/booking?serviceType=${serviceType}`);
    window.scrollTo(0, 0);
  };

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "provider": {
      "@type": "Organization",
      "name": "GoRido Car Rental & Mobility",
      "url": "https://gorido.com"
    },
    "serviceType": "Car Rental, Outstation Cabs, Airport Transfers, Hourly City Rentals",
    "areaServed": "All major metropolitan areas",
    "description": "Premier car rental, outstation taxi, and airport transfer services with transparent dynamic pricing."
  };

  return (
    <MotionMain initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }} className="bg-slate-50/50">
      <SEO
        title="Mobility Services & Transparent Pricing"
        description="Explore GoRido's full range of car rental services: Premium Airport Transfers, Chauffeur-Driven Luxury, Wedding Car Rentals, Intercity Outstation Cabs, Corporate Cabs, Hourly Cabs, Private Group Vans, and Luxury Charter Coaches."
        schema={schema}
      />

      {/* Hero Header - Clean Light Edition */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50/50 text-slate-900 py-18 md:py-24 border-b border-borderColor/60">
        <div className="absolute inset-0 bg-dot-matrix-subtle opacity-30 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[320px] bg-blue-500/5 blur-3xl rounded-full pointer-events-none" />

        <div className="relative px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto text-center">
          <MotionDiv initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
              <Sparkles size={14} className="text-[#1D61F2]" />
              GoRido Mobility Solutions
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 mt-4 tracking-tight">
              Services Tailored for <span className="text-[#1D61F2]">Every Journey</span>
            </h1>
            <p className="text-slate-600 max-w-2xl mx-auto mt-3 text-sm sm:text-base leading-relaxed">
              Explore our 8 specialized mobility services — from airport transfers and outstation journeys to executive luxury, wedding convoys, group vans, and luxury charter coaches.
            </p>

            {/* Quick Service Anchor Pills */}
            <div className="flex flex-wrap items-center justify-center gap-2 mt-8 max-w-3xl mx-auto">
              {displayServices.map((srv) => (
                <a
                  key={srv.id}
                  href={`#${srv.id}`}
                  className="text-[11px] font-semibold text-slate-700 hover:text-primary bg-white hover:bg-slate-100 border border-slate-200/80 px-3.5 py-1.5 rounded-full transition shadow-2xs"
                >
                  {srv.name}
                </a>
              ))}
            </div>
          </MotionDiv>
        </div>
      </section>

      {/* Services List Section */}
      <section className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto py-14 md:py-20">
        <div className="space-y-14 sm:space-y-18">
          {displayServices.map((service, index) => {
            const isReversed = index % 2 === 1;
            const features = service.features || [
              "Verified Professional Chauffeur",
              "Transparent Per-KM Fare Breakdown",
              "24/7 Customer Support & GPS",
              "Sanitized Air-Conditioned Fleet"
            ];
            const startingPrice = service.startingPrice || 12;
            const pricingUnit = service.pricingUnit || "per km";
            const ServiceIcon = service.icon || Sparkles;

            return (
              <MotionSection
                id={service.id}
                key={service.id || service.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className={`relative scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
                  isReversed ? 'lg:grid-flow-dense' : ''
                }`}
              >
                {/* Secondary Anchor Aliases for Direct Deep-Linking */}
                {service.aliases?.map((alias) => (
                  <span key={alias} id={alias} className="absolute -top-28 left-0 opacity-0 pointer-events-none" aria-hidden="true" />
                ))}

                {/* Image Section */}
                <div className={`lg:col-span-5 ${isReversed ? 'lg:col-start-8' : ''}`}>
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-slate-100 shadow-inner group">
                    <img
                      src={service.image || "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=800"}
                      alt={service.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-md text-white text-xs font-bold px-3.5 py-1.5 rounded-full shadow-lg border border-white/20">
                      Starting {currency}{startingPrice} {pricingUnit}
                    </div>
                  </div>
                </div>

                {/* Details Section */}
                <div className={`lg:col-span-7 ${isReversed ? 'lg:col-start-1' : ''}`}>
                  <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center border text-xs ${service.badgeColor}`}>
                      <ServiceIcon size={16} />
                    </div>
                    <span className="text-primary font-bold text-xs tracking-wider uppercase">
                      GoRido Premium Service
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-3 tracking-tight">
                    {service.name}
                  </h2>
                  <p className="text-primary font-medium text-sm sm:text-base mt-1">
                    {service.tagline || "Dependable, transparent, and built around your schedule."}
                  </p>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed mt-4">
                    {service.description}
                  </p>

                  {/* Feature Bullets */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6 pt-6 border-t border-slate-100">
                    {features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-gray-700">
                        <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-4 mt-8 pt-4">
                    <button
                      onClick={() => handleBookService(service)}
                      className="px-7 py-3 bg-primary hover:bg-primary-dull text-white text-sm font-bold rounded-xl transition shadow-md shadow-primary/20 hover:shadow-lg cursor-pointer inline-flex items-center gap-2 group"
                    >
                      <span>Book {service.name}</span>
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </button>
                    <Link
                      to="/cars"
                      className="px-6 py-3 border border-slate-200 hover:border-primary text-gray-700 hover:text-primary text-sm font-semibold rounded-xl transition cursor-pointer"
                    >
                      View Eligible Fleet
                    </Link>
                  </div>
                </div>
              </MotionSection>
            );
          })}
        </div>
      </section>

      {/* Dynamic Pricing Highlights */}
      <section id="pricing-engine" className="scroll-mt-28 bg-white py-18 md:py-24 border-y border-borderColor/60 relative overflow-hidden">
        <span id="pricing" className="absolute -top-28 left-0 opacity-0 pointer-events-none" aria-hidden="true" />
        <div className="absolute inset-0 bg-dot-matrix-subtle opacity-30 pointer-events-none" />

        <div className="relative px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-wider uppercase">
              Dynamic Pricing Engine
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-3 tracking-tight">
              Transparent, Real-Time Fare Calculations
            </h2>
            <p className="text-gray-500 mt-3 text-sm sm:text-base leading-relaxed">
              Say goodbye to surprise surge fees and hidden charges. Our dynamic pricing engine calculates your exact fare instantly based on vehicle tier, distance, package hours, and driver allowance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14">
            <div className="p-7 rounded-3xl border border-slate-200/90 bg-white hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center font-black text-lg mb-5 shadow-2xs">
                <Gauge size={22} />
              </div>
              <h3 className="text-lg font-bold text-gray-900">Per-KM Distance Rate</h3>
              <p className="text-gray-600 text-xs sm:text-sm mt-2 leading-relaxed">
                Clear per-kilometer tariffs starting from ₹11/km for hatchbacks, ₹13/km for sedans, and ₹18/km for luxury SUVs. Zero return fare on one-way trips.
              </p>
            </div>

            <div className="p-7 rounded-3xl border border-slate-200/90 bg-white hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center font-black text-lg mb-5 shadow-2xs">
                <Clock size={22} />
              </div>
              <h3 className="text-lg font-bold text-gray-900">Included Distance & Hours</h3>
              <p className="text-gray-600 text-xs sm:text-sm mt-2 leading-relaxed">
                Local hourly packages include 40km, 80km, or 120km upfront. Outstation round-trips calculate on a fair 250km/day allowance.
              </p>
            </div>

            <div className="p-7 rounded-3xl border border-slate-200/90 bg-white hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 border border-amber-100 flex items-center justify-center font-black text-lg mb-5 shadow-2xs">
                <Tag size={22} />
              </div>
              <h3 className="text-lg font-bold text-gray-900">GST & Promo Inclusions</h3>
              <p className="text-gray-600 text-xs sm:text-sm mt-2 leading-relaxed">
                Government GST tax (5%) is transparently itemized with official tax invoices, and promotional promo codes apply instant discounts at checkout.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              to="/booking"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary hover:bg-primary-dull text-white font-bold rounded-xl transition shadow-lg shadow-primary/30"
            >
              <span>Try Dynamic Price Calculator</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Popular Intercity Route Hubs */}
      <div id="route-hubs" className="scroll-mt-24">
        <RouteHubs />
      </div>

      {/* Corporate / Custom Fleet CTA Section */}
      <section className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto py-18">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-50 via-white to-blue-50/50 px-8 py-12 md:p-14 text-slate-900 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl border border-blue-200/80">
          <div className="absolute inset-0 bg-dot-matrix-subtle opacity-25 pointer-events-none" />
          <div className="relative max-w-xl">
            <span className="text-primary text-xs font-bold uppercase tracking-wider px-3.5 py-1 bg-primary/10 rounded-full border border-primary/20">
              Custom Business Travel
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 mt-3 leading-tight tracking-tight">
              Need a custom corporate or event fleet package?
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
              Contact our mobility specialists for monthly contracts, dedicated account managers, and custom luxury convoys.
            </p>
          </div>
          <div className="relative flex flex-col sm:flex-row gap-4 shrink-0">
            <Link
              to="/contact"
              className="px-8 py-3.5 bg-white text-slate-800 hover:text-primary hover:border-primary border border-slate-200/90 font-bold text-sm rounded-xl text-center transition shadow-sm"
            >
              Get Custom Quote
            </Link>
            <Link
              to="/booking"
              className="px-8 py-3.5 bg-[#1D61F2] hover:bg-blue-700 text-white font-bold text-sm rounded-xl text-center transition shadow-lg shadow-blue-600/30"
            >
              Instant Booking
            </Link>
          </div>
        </div>
      </section>
    </MotionMain>
  );
};

export default Services;
