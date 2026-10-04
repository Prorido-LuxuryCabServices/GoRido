import React from 'react';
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
import PageFaqSection from '../components/PageFaqSection';
import { BlueprintGridPattern } from '../components/ContextualBgPatterns';
import { useAppContext } from '../context/AppContext';
import { ScrollBlurReveal } from '../components/animations/ScrollBlurReveal';

import weddingCarImg from '../services-media/wedding/luxury-wedding-car-rentals-in-mumbai.webp';
import luxuryCarImg from '../services-media/chauffeur-luxury/ozghtg5pfz.webp';
import vanRentalImg from '../services-media/sd_6976b246170e6.webp';
import charterCoachImg from '../services-media/tour-bus-charter-family-sight-seeing-e1778080295948-1024x611.webp';
import airportCabImg from '../services-media/airport-transfer/airport_cab_transfer_clean.webp';
import { TIERS, GROUP_TIERS, COACH_TIERS, LUXURY_TIERS, SEDAN, SUV, AIRPORT_INCLUDED, inr } from '../data/fares';

const MotionMain = motion.main;
const MotionSection = motion.section;
const MotionDiv = motion.div;

const [economy, spacious] = TIERS;
const [tempo9, tempo12] = GROUP_TIERS;

// Outstation first (the main service), luxury last. Prices come from the client's rate sheet.
const fallbackServices = [
  {
    id: "intercity-outstation-cabs",
    slug: "intercity-outstation-cabs",
    aliases: ["outstation-cabs", "outstation"],
    serviceType: "outstation_roundtrip",
    name: "Outstation Round-Trip Cabs",
    icon: MapPin,
    badgeColor: "bg-emerald-500/10 text-emerald-600 border-emerald-200",
    tagline: "Go to another city and come back in the same car, with the same driver",
    description: "The car and driver stay with you for the whole trip. You pay a per-km rate on a minimum of 300 km a day, a fixed driver allowance per day, and tolls and state permits at actuals. Every line is shown before you book.",
    priceLabel: `${inr(SEDAN.perKm)}/km`,
    priceNote: "sedan · min 300 km/day",
    features: [
      `Sedan ${inr(economy.rate.perKm)}/km · SUV ${inr(spacious.rate.perKm)}/km`,
      `Driver allowance ${inr(economy.rate.dayDA)}/day (sedan)`,
      "Pickup from your home or office",
      "Tolls and permits at actuals, with receipts"
    ],
    image: "/story-journey/step3-roundtrip.webp"
  },
  {
    id: "premium-airport-transfer",
    slug: "airport-cab-transfer",
    aliases: ["airport-transfer", "airport", "airport-transfers"],
    serviceType: "airport_transfer",
    name: "Airport Cab Transfer",
    icon: Plane,
    badgeColor: "bg-blue-500/10 text-blue-600 border-blue-200",
    tagline: "Pickup from or drop to the airport at one flat fare",
    description: `One price covers ${AIRPORT_INCLUDED.label}, which is enough for most airport runs. Share your flight number and the driver plans the pickup around your landing time. Airport parking and tolls are added at actuals.`,
    priceLabel: inr(SEDAN.airport),
    priceNote: `sedan · ${AIRPORT_INCLUDED.label}`,
    features: [
      `Sedan ${inr(economy.rate.airport)} · SUV ${inr(spacious.rate.airport)}`,
      `${AIRPORT_INCLUDED.label} included`,
      "Driver plans around your flight time",
      "Parking and tolls at actuals"
    ],
    image: airportCabImg
  },
  {
    id: "hourly-cabs",
    slug: "hourly-city-cabs",
    aliases: ["hourly", "local-hourly", "hourly-rental"],
    serviceType: "local_hourly",
    name: "Hourly City Cabs",
    icon: Clock,
    badgeColor: "bg-amber-500/10 text-amber-600 border-amber-200",
    tagline: "A car and driver for your day in the city",
    description: "Meetings, shopping, hospital visits or a family day out: keep the car as long as your package lasts and stop wherever you need inside the city.",
    priceLabel: inr(SEDAN.h8),
    priceNote: "sedan · up to 8 hrs / 80 km",
    features: [
      `Up to 8 hrs / 80 km from ${inr(SEDAN.h8)}`,
      `Up to 12 hrs / 120 km from ${inr(SEDAN.h12)}`,
      `Full day / 300 km from ${inr(SEDAN.fullDay)}`,
      `Extra hour ${inr(SEDAN.extraHour)} · extra km ${inr(SEDAN.perKm)}`
    ],
    image: "/story-journey/step2-comfort.webp"
  },
  {
    id: "private-group-van-rental",
    slug: "private-group-van-rental",
    aliases: ["van-rental", "tempo-traveller", "group-travel"],
    serviceType: "outstation_roundtrip",
    name: "Tempo Traveller & Group Van",
    icon: Users,
    badgeColor: "bg-teal-500/10 text-teal-600 border-teal-200",
    tagline: "One vehicle for the whole family or group",
    description: "Tempo Travellers and Force Urbania vans for 8 to 18 people, for family trips, pilgrimages and office outings. Everyone travels together and the bags fit in one vehicle.",
    priceLabel: `${inr(tempo9.rate.perKm)}/km`,
    priceNote: "8-seater · outstation",
    features: [
      `8-seater: ${inr(tempo9.rate.perKm)}/km outstation`,
      `11–18 seater: ${inr(tempo12.rate.perKm)}/km outstation`,
      `In the city: up to 8 hrs / 80 km from ${inr(tempo9.rate.h8)}`,
      "Pushback seats and room for luggage"
    ],
    image: vanRentalImg
  },
  {
    id: "corporate-cab-service",
    slug: "corporate-cab-service",
    aliases: ["corporate", "corporate-cabs", "business-travel"],
    serviceType: "local_hourly",
    name: "Corporate Cab Service",
    icon: Briefcase,
    badgeColor: "bg-purple-500/10 text-purple-600 border-purple-200",
    tagline: "Cabs for your team, billed to your company",
    description: "Airport runs, client visits and outstation travel for employees, on the same per-km and package rates. GST invoices carry your company name and GSTIN.",
    priceLabel: inr(SEDAN.h8),
    priceNote: "sedan · up to 8 hrs / 80 km",
    features: [
      "Same published rates as retail",
      "GST invoice with your company GSTIN",
      "Monthly billing on request",
      "One WhatsApp number for all bookings"
    ],
    image: "/story-journey/step1-arrival.webp"
  },
  {
    id: "wedding-car-rental",
    slug: "wedding-car-rental",
    aliases: ["wedding", "wedding-car", "event-fleet"],
    serviceType: "local_hourly",
    name: "Wedding Car Rental",
    icon: Heart,
    badgeColor: "bg-rose-500/10 text-rose-600 border-rose-200",
    tagline: "Cars for guests, family and the couple",
    description: "Book several cabs together for guest pickups, family movement and the wedding car. Each car is priced on the hourly package, so you know the cost of every vehicle.",
    priceLabel: inr(SEDAN.h8),
    priceNote: "per sedan · up to 8 hrs / 80 km",
    features: [
      `Sedan ${inr(SEDAN.h8)} · SUV ${inr(SUV.h8)} (up to 8 hrs / 80 km)`,
      "Several cars on one booking",
      "Tempo Travellers for guests",
      "Decoration can be arranged at extra cost"
    ],
    image: weddingCarImg
  },
  {
    id: "luxury-group-charter-coach",
    slug: "luxury-group-charter-coach",
    aliases: ["charter-coach", "luxury-coach", "bus-rental"],
    serviceType: "outstation_roundtrip",
    name: "Bus & Coach Hire",
    icon: Bus,
    badgeColor: "bg-sky-500/10 text-sky-600 border-sky-200",
    tagline: "Buses for 20 to 54 people",
    description: "For weddings, school and college trips, pilgrimages and office offsites. One booking moves the whole group, with a driver who knows long highway runs.",
    priceLabel: inr(COACH_TIERS[0].rate.h8),
    priceNote: "20-seater · up to 8 hrs / 80 km",
    features: [
      `20–24 seater: ${inr(COACH_TIERS[0].rate.perKm)}/km outstation`,
      `32–54 seater: ${inr(COACH_TIERS[1].rate.perKm)}/km outstation`,
      `In the city from ${inr(COACH_TIERS[0].rate.h8)} (up to 8 hrs / 80 km)`,
      "Luggage space for the whole group"
    ],
    image: charterCoachImg
  },
  {
    id: "driver-luxury-rental",
    slug: "driver-luxury-rental",
    aliases: ["luxury-fleet", "luxury", "luxury-rental"],
    serviceType: "local_hourly",
    name: "Luxury Car with Driver",
    icon: Award,
    badgeColor: "bg-indigo-500/10 text-indigo-600 border-indigo-200",
    tagline: "For the occasional special day",
    description: "Camry, Fortuner, Mercedes and BMW with a driver, for a wedding, an important guest or a family celebration. Same clear packages as the rest of our fleet.",
    priceLabel: inr(LUXURY_TIERS[0].rate.h8),
    priceNote: "Camry · up to 8 hrs / 80 km",
    features: [
      `Camry / Fortuner from ${inr(LUXURY_TIERS[0].rate.h8)}`,
      `Mercedes E / BMW 5 from ${inr(LUXURY_TIERS[1].rate.h8)}`,
      "Up to 8 hrs, up to 12 hrs or full day",
      "Outstation on per-km rates"
    ],
    image: luxuryCarImg
  }
];

const cardVariants = {
  hidden: (direction) => {
    switch (direction) {
      case 'left':
        return { opacity: 0, x: -60, y: 0, filter: 'blur(12px)' };
      case 'right':
        return { opacity: 0, x: 60, y: 0, filter: 'blur(12px)' };
      case 'top':
        return { opacity: 0, y: -50, x: 0, filter: 'blur(12px)' };
      case 'bottom':
      default:
        return { opacity: 0, y: 50, x: 0, filter: 'blur(12px)' };
    }
  },
  visible: {
    opacity: 1,
    x: 0,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.65,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const directions = ['left', 'right', 'top', 'bottom'];

// Custom theme-specific vector background motifs and ambient backlights for each card
const ServiceBackgroundPattern = ({ serviceId }) => {
  switch (serviceId) {
    case 'premium-airport-transfer':
      return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl z-0">
          <div className="absolute -top-16 -right-16 w-80 h-80 bg-blue-500/[0.06] rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-sky-400/[0.05] rounded-full blur-2xl" />
          <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full border border-blue-200/40" />
          <div className="absolute -right-6 -top-6 w-52 h-52 rounded-full border border-blue-200/25" />
          <svg className="absolute bottom-2 right-4 w-96 h-56 text-blue-300/35 select-none" viewBox="0 0 380 220" fill="none">
            <path d="M 0 200 C 120 180, 200 120, 320 40" stroke="currentColor" strokeWidth="2" strokeDasharray="6 6" />
            <path d="M 40 220 C 160 200, 240 140, 360 60" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.4" />
            <circle cx="320" cy="40" r="4" fill="#2563eb" fillOpacity="0.5" />
            <circle cx="200" cy="120" r="3" fill="#2563eb" fillOpacity="0.4" />
          </svg>
        </div>
      );
    case 'intercity-outstation-cabs':
      return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl z-0">
          <div className="absolute -top-16 -right-16 w-80 h-80 bg-emerald-500/[0.06] rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-teal-400/[0.05] rounded-full blur-2xl" />
          <div className="absolute -left-16 -bottom-16 w-72 h-72 rounded-full border border-emerald-200/40" />
          <div className="absolute -left-6 -bottom-6 w-48 h-48 rounded-full border border-emerald-200/25" />
          <svg className="absolute top-2 right-4 w-96 h-52 text-emerald-300/35 select-none" viewBox="0 0 360 180" fill="none">
            <path d="M 10 160 C 90 160, 140 70, 220 50 C 270 38, 310 60, 350 70" stroke="currentColor" strokeWidth="2.5" strokeDasharray="7 5" />
            <path d="M 0 175 C 80 175, 130 85, 210 65 C 260 53, 300 75, 340 85" stroke="currentColor" strokeWidth="1" strokeOpacity="0.5" />
            <circle cx="220" cy="50" r="4" fill="#059669" fillOpacity="0.5" />
          </svg>
        </div>
      );
    case 'hourly-cabs':
      return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl z-0">
          <div className="absolute -top-16 -right-16 w-80 h-80 bg-amber-500/[0.06] rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-orange-400/[0.05] rounded-full blur-2xl" />
          <div className="absolute -right-24 -bottom-24 w-80 h-80 rounded-full border border-amber-200/40" />
          <div className="absolute -right-10 -bottom-10 w-52 h-52 rounded-full border border-amber-200/25" />
          <svg className="absolute top-2 right-8 w-80 h-48 text-amber-300/35 select-none" viewBox="0 0 320 180" fill="none">
            <circle cx="160" cy="90" r="70" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 6" />
            <circle cx="160" cy="90" r="45" stroke="currentColor" strokeWidth="1" strokeOpacity="0.6" />
            <path d="M 160 35 L 160 90 L 200 90" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <circle cx="160" cy="90" r="3.5" fill="#d97706" />
          </svg>
        </div>
      );
    case 'corporate-cab-service':
      return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl z-0">
          <div className="absolute -top-16 -right-16 w-80 h-80 bg-purple-500/[0.06] rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-indigo-400/[0.05] rounded-full blur-2xl" />
          <svg className="absolute inset-0 w-full h-full text-purple-200/25 select-none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="corp-grid-services" width="36" height="36" patternUnits="userSpaceOnUse">
                <path d="M 36 0 L 0 0 0 36" fill="none" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 3" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#corp-grid-services)" />
          </svg>
          <div className="absolute -right-12 -top-12 w-56 h-56 rounded-3xl border border-purple-200/35 rotate-12" />
        </div>
      );
    case 'private-group-van-rental':
      return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl z-0">
          <div className="absolute -top-16 -right-16 w-80 h-80 bg-teal-500/[0.06] rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-emerald-400/[0.05] rounded-full blur-2xl" />
          <div className="absolute -left-20 top-10 w-72 h-72 rounded-full border border-teal-200/35" />
          <svg className="absolute bottom-0 right-0 w-96 h-48 text-teal-300/30 select-none" viewBox="0 0 380 180" fill="none">
            <path d="M 0 160 Q 90 100 180 140 T 360 80" stroke="currentColor" strokeWidth="2" strokeDasharray="6 4" />
            <path d="M 20 180 Q 110 120 200 160 T 380 100" stroke="currentColor" strokeWidth="1" strokeOpacity="0.5" />
            <circle cx="180" cy="140" r="4" fill="#0d9488" fillOpacity="0.5" />
          </svg>
        </div>
      );
    case 'wedding-car-rental':
      return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl z-0">
          <div className="absolute -top-16 -right-16 w-80 h-80 bg-rose-500/[0.06] rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-pink-400/[0.05] rounded-full blur-2xl" />
          <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full border border-rose-200/40" />
          <div className="absolute -right-8 -top-8 w-48 h-48 rounded-full border border-rose-200/25" />
          <svg className="absolute top-4 right-10 w-80 h-48 text-rose-300/30 select-none" viewBox="0 0 320 180" fill="none">
            <path d="M 20 140 C 90 60, 160 160, 240 80 C 280 40, 310 90, 320 70" stroke="currentColor" strokeWidth="1.75" />
            <path d="M 30 155 C 100 75, 170 175, 250 95 C 290 55, 320 105, 330 85" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.5" />
          </svg>
        </div>
      );
    case 'driver-luxury-rental':
      return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl z-0">
          <div className="absolute -top-16 -right-16 w-80 h-80 bg-indigo-500/[0.06] rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-purple-400/[0.05] rounded-full blur-2xl" />
          <div className="absolute -left-16 -bottom-16 w-60 h-60 rounded-full border border-indigo-200/35" />
          <svg className="absolute right-6 top-2 w-80 h-52 text-indigo-300/25 select-none" viewBox="0 0 300 200" fill="none">
            <polygon points="150,20 230,100 150,180 70,100" stroke="currentColor" strokeWidth="1.5" />
            <polygon points="150,45 205,100 150,155 95,100" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
            <circle cx="150" cy="100" r="4" fill="#4f46e5" fillOpacity="0.5" />
          </svg>
        </div>
      );
    case 'luxury-group-charter-coach':
      return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl z-0">
          <div className="absolute -top-16 -right-16 w-80 h-80 bg-sky-500/[0.06] rounded-full blur-3xl" />
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-blue-400/[0.05] rounded-full blur-2xl" />
          <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full border border-sky-200/40" />
          <svg className="absolute bottom-0 right-0 w-96 h-52 text-sky-300/30 select-none" viewBox="0 0 380 200" fill="none">
            <path d="M 0 170 C 130 170, 220 90, 380 40" stroke="currentColor" strokeWidth="3" />
            <path d="M 0 185 C 130 185, 220 105, 380 55" stroke="currentColor" strokeWidth="1.5" strokeDasharray="8 6" />
            <path d="M 0 200 C 130 200, 220 120, 380 70" stroke="currentColor" strokeWidth="3" />
          </svg>
        </div>
      );
    default:
      return null;
  }
};

const Services = () => {
  const { setBookingDraft } = useAppContext();
  const navigate = useNavigate();

  const displayServices = fallbackServices;

  const handleBookService = (service) => {
    const serviceType = service.serviceType || "outstation_roundtrip";
    setBookingDraft(prev => ({ ...prev, serviceType }));
    navigate(`/booking?serviceType=${serviceType}`);
    window.scrollTo(0, 0);
  };

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "provider": {
      "@type": "Organization",
      "name": "GoRido",
      "url": "https://gorido.in"
    },
    "serviceType": "Cab with driver: outstation round trips, airport transfers, hourly rentals",
    "areaServed": { "@type": "Country", "name": "India" },
    "description": "Cabs with a verified driver for outstation round trips, airport transfers and hourly city use, with per-km fares shown before booking."
  };

  return (
    <MotionMain initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }} className="relative w-full min-h-screen overflow-hidden bg-slate-50/50 pb-20 sm:pb-8">
      <SEO
        title="Cab Booking: Outstation Cabs, Airport Taxi & Hourly Car Rental | GoRido Premium Cabs"
        description="Outstation round trips from ₹18/km, airport cabs from ₹2,985 and 8-hour city packages from ₹2,800, all with a verified driver. Tempo Travellers, buses and wedding cars too."
        schema={schema}
      />

      {/* Continuous Full-Screen Blueprint Grid Lattice & Crosshairs (from img 1) */}
      <BlueprintGridPattern patternId="services-page-blueprint" opacity={0.22} />

      {/* Hero Header - Clean Light Edition */}
      <section className="relative overflow-hidden py-18 md:py-24 border-b border-borderColor/40">
        <div className="relative z-10 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto text-center">
          <MotionDiv initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
              <Sparkles size={14} className="text-[#1D61F2]" />
              Cabs with driver
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 mt-4 tracking-tight">
              Our services <span className="text-[#1D61F2]">and fares</span>
            </h1>
            <p className="text-slate-600 max-w-2xl mx-auto mt-3 text-sm sm:text-base leading-relaxed">
              Outstation round trips, airport runs and hourly city use, plus Tempo Travellers and buses for groups. Every fare below is the starting rate for that service.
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

      {/* Services List Section with Directional Animations */}
      <section className="relative w-full py-14 md:py-20 overflow-visible">
        {/* Page-Level Background Motifs & Ambient Auras */}
        <div className="absolute inset-0 pointer-events-none select-none z-0">
          {/* Ambient Glows along the stream */}
          <div className="absolute top-20 -left-48 w-96 h-96 bg-blue-500/[0.04] rounded-full blur-3xl" />
          <div className="absolute top-[35%] -right-48 w-[450px] h-[450px] bg-emerald-500/[0.04] rounded-full blur-3xl" />
          <div className="absolute top-[65%] -left-48 w-[450px] h-[450px] bg-purple-500/[0.04] rounded-full blur-3xl" />
          <div className="absolute bottom-20 -right-48 w-96 h-96 bg-sky-500/[0.04] rounded-full blur-3xl" />

          {/* Continuous Winding Highway Vector Path on background margin */}
          <svg className="absolute left-1/2 -translate-x-1/2 top-0 w-full h-full text-slate-300/30 max-w-7xl" fill="none" preserveAspectRatio="none" viewBox="0 0 800 2400">
            <path d="M 120 0 Q 30 400, 150 800 T 200 1600 T 100 2400" stroke="currentColor" strokeWidth="1.5" strokeDasharray="8 8" />
            <path d="M 680 100 Q 770 500, 650 900 T 600 1700 T 700 2400" stroke="currentColor" strokeWidth="1.5" strokeDasharray="8 8" />
          </svg>
        </div>

        <div className="relative z-10 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto space-y-14 sm:space-y-18">
          {displayServices.map((service, index) => {
            const isReversed = index % 2 === 1;
            const features = service.features || [
              "Verified Professional driver",
              "Transparent Per-KM Fare Breakdown",
              "24/7 Customer Support & GPS",
              "Clean Air-Conditioned Fleet"
            ];
            const ServiceIcon = service.icon || Sparkles;

            const direction = directions[index % 4];

            return (
              <MotionSection
                id={service.id}
                key={service.id || service.name}
                custom={direction}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.08, margin: "0px 0px -40px 0px" }}
                style={{ willChange: 'transform, opacity, filter' }}
                className={`relative overflow-hidden scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-200/90 shadow-sm ${
                  isReversed ? 'lg:grid-flow-dense' : ''
                }`}
              >
                {/* Bespoke Thematic Vector Background Pattern & Radial Ambient Glow */}
                <ServiceBackgroundPattern serviceId={service.id} />

                {/* Secondary Anchor Aliases for Direct Deep-Linking */}
                {service.aliases?.map((alias) => (
                  <span key={alias} id={alias} className="absolute -top-28 left-0 opacity-0 pointer-events-none" aria-hidden="true" />
                ))}

                {/* Image / Video Section */}
                <div className={`relative z-10 lg:col-span-5 ${isReversed ? 'lg:col-start-8' : ''}`}>
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-slate-900 shadow-inner group">
                    <Link to={`/services/${service.slug}`} aria-label={service.name}>
                      <img
                        src={service.image}
                        alt={service.name}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                    </Link>
                    <div className="absolute bottom-3 left-3 bg-white/95 text-slate-900 px-3 py-1.5 rounded-xl shadow-lg pointer-events-none">
                      <span className="text-[10px] font-semibold text-slate-500 block leading-none">From</span>
                      <span className="text-base font-extrabold leading-tight">{service.priceLabel}</span>
                      <span className="text-[10px] font-medium text-slate-500 block leading-none mt-0.5">{service.priceNote}</span>
                    </div>
                  </div>
                </div>

                {/* Details Section */}
                <div className={`relative z-10 lg:col-span-7 ${isReversed ? 'lg:col-start-1' : ''}`}>
                  <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center border text-xs ${service.badgeColor}`}>
                      <ServiceIcon size={16} />
                    </div>
                    <span className="text-primary font-bold text-xs tracking-wider uppercase">
                      Cab with driver
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-3 tracking-tight">
                    <Link to={`/services/${service.slug}`} className="hover:text-primary transition">
                      {service.name}
                    </Link>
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
                    <Link
                      to={`/services/${service.slug}`}
                      className="px-6 py-3 bg-primary hover:bg-primary-dull text-white text-sm font-bold rounded-xl transition shadow-md shadow-primary/20 hover:shadow-lg inline-flex items-center gap-2 group"
                    >
                      <span>See fares & details</span>
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <button
                      onClick={() => handleBookService(service)}
                      className="px-6 py-3 border border-slate-300 hover:border-primary text-gray-700 hover:text-primary text-sm font-semibold rounded-xl transition cursor-pointer"
                    >
                      Book now
                    </button>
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

        {/* Dynamic Pricing Engine Decorative Background Tech Patterns */}
        <div className="absolute inset-0 pointer-events-none select-none z-0">
          <div className="absolute -top-20 -right-20 w-80 h-80 bg-blue-500/5 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl" />

          {/* Radar Distance Range Rings in Top-Right */}
          <svg className="absolute -top-16 -right-16 w-80 h-80 text-blue-400/20" viewBox="0 0 300 300" fill="none">
            <circle cx="150" cy="150" r="140" stroke="currentColor" strokeWidth="1" strokeDasharray="6 6" />
            <circle cx="150" cy="150" r="100" stroke="currentColor" strokeWidth="1" />
            <circle cx="150" cy="150" r="60" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
            <circle cx="150" cy="150" r="20" stroke="currentColor" strokeWidth="1" />
            <line x1="10" y1="150" x2="290" y2="150" stroke="currentColor" strokeWidth="0.75" />
            <line x1="150" y1="10" x2="150" y2="290" stroke="currentColor" strokeWidth="0.75" />
          </svg>

          {/* Geometric Elevation/Distance Grid in Bottom-Left */}
          <svg className="absolute -bottom-10 -left-10 w-72 h-72 text-slate-300/35" viewBox="0 0 200 200" fill="none">
            <path d="M 0 50 L 200 50 M 0 100 L 200 100 M 0 150 L 200 150" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 3" />
            <path d="M 50 0 L 50 200 M 100 0 L 100 200 M 150 0 L 150 200" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 3" />
          </svg>
        </div>

        <div className="relative z-10 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold tracking-wider uppercase">
              How fares work
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-3 tracking-tight">
              Three things decide your fare
            </h2>
            <p className="text-gray-500 mt-3 text-sm sm:text-base leading-relaxed">
              The car you pick, the kilometres or hours you use, and the driver allowance. You see each one as a separate line before you pay.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-14">
            <div className="p-7 rounded-3xl border border-slate-200/90 bg-white">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center font-black text-lg mb-5 shadow-2xs">
                <Gauge size={22} />
              </div>
              <h3 className="text-lg font-bold text-gray-900">Per-km rate</h3>
              <p className="text-gray-600 text-xs sm:text-sm mt-2 leading-relaxed">
                Outstation: sedan {inr(economy.rate.perKm)}/km, SUV {inr(spacious.rate.perKm)}/km, Innova Crysta {inr(TIERS[2].rate.perKm)}/km, counted both ways with a minimum of 300 km a day.
              </p>
            </div>

            <div className="p-7 rounded-3xl border border-slate-200/90 bg-white">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center font-black text-lg mb-5 shadow-2xs">
                <Clock size={22} />
              </div>
              <h3 className="text-lg font-bold text-gray-900">Packages</h3>
              <p className="text-gray-600 text-xs sm:text-sm mt-2 leading-relaxed">
                City: up to 8 hrs / 80 km, up to 12 hrs / 120 km or full day / 300 km. Airport: one flat fare for {AIRPORT_INCLUDED.label}. Extra hours and km are charged at the listed rate.
              </p>
            </div>

            <div className="p-7 rounded-3xl border border-slate-200/90 bg-white">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 border border-amber-100 flex items-center justify-center font-black text-lg mb-5 shadow-2xs">
                <Tag size={22} />
              </div>
              <h3 className="text-lg font-bold text-gray-900">Allowance, tolls and GST</h3>
              <p className="text-gray-600 text-xs sm:text-sm mt-2 leading-relaxed">
                Driver allowance per day (sedan {inr(economy.rate.dayDA)}). Tolls, parking and state permits at actuals with receipts. 5% GST on a proper tax invoice.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              to="/booking"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary hover:bg-primary-dull text-white font-bold rounded-xl transition shadow-lg shadow-primary/30"
            >
              <span>Get your exact fare</span>
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Corporate / Custom Fleet CTA Section */}
      <section className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto py-18">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-50 via-white to-blue-50/50 px-8 py-12 md:p-14 text-slate-900 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl border border-blue-200/80">
          <div className="absolute inset-0 bg-dot-matrix-subtle opacity-25 pointer-events-none" />

          {/* Executive Speedline Ribbon & Accent Glow */}
          <div className="absolute inset-0 pointer-events-none select-none">
            <div className="absolute -top-20 -right-20 w-80 h-80 bg-blue-500/10 rounded-full blur-2xl" />
            <svg className="absolute right-0 bottom-0 w-full h-full text-blue-400/15" viewBox="0 0 600 200" fill="none" preserveAspectRatio="none">
              <path d="M 100 200 C 250 160, 400 60, 600 20" stroke="currentColor" strokeWidth="3" />
              <path d="M 150 200 C 280 170, 430 80, 600 40" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" />
              <path d="M 200 200 C 310 180, 460 100, 600 60" stroke="currentColor" strokeWidth="2" />
            </svg>
          </div>

          <div className="relative z-10 max-w-xl">
            <span className="text-primary text-xs font-bold uppercase tracking-wider px-3.5 py-1 bg-primary/10 rounded-full border border-primary/20">
              Groups and companies
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 mt-3 leading-tight tracking-tight">
              Need several cars, or monthly billing?
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
              Tell us the dates, the number of people and the cities. We send one quote for all the vehicles.
            </p>
          </div>
          <div className="relative z-10 flex flex-col sm:flex-row gap-4 shrink-0">
            <Link
              to="/business-enquiry"
              className="px-8 py-3.5 bg-white text-slate-800 hover:text-primary hover:border-primary border border-slate-200/90 font-bold text-sm rounded-xl text-center transition shadow-sm"
            >
              Ask for a group quote
            </Link>
            <Link
              to="/booking"
              className="px-8 py-3.5 bg-[#1D61F2] hover:bg-blue-700 text-white font-bold text-sm rounded-xl text-center transition shadow-lg shadow-blue-600/30"
            >
              Book a cab
            </Link>
          </div>
        </div>
      </section>

      {/* Services & Fares FAQs Section */}
      <PageFaqSection
        patternContext="services"
        badge="Services & Fares FAQs"
        title="Questions about services and fares"
        subtitle="Round-trip billing, hourly packages, airport pickups and GST invoices."
        faqs={[
          {
            q: "Why are outstation trips always round trips?",
            a: "The car and driver have to come back to the city they started from, so the return distance is part of every outstation fare. Your car and driver stay with you and bring you home. The per-km rate, kilometres and driver allowance are shown before you pay."
          },
          {
            q: "Which hourly packages can I book in the city?",
            a: `Up to 8 hrs / 80 km, up to 12 hrs / 120 km and full day / 300 km. A sedan starts at ${inr(SEDAN.h8)} for up to 8 hrs / 80 km. Extra hours are ${inr(SEDAN.extraHour)} each and extra km ${inr(SEDAN.perKm)} each for a sedan.`
          },
          {
            q: "Do I get a GST invoice?",
            a: "Yes. Every booking has a GST invoice you can download from My Bookings. Add your company name and GSTIN while booking if you need to claim input credit."
          },
          {
            q: "What does the airport fare cover?",
            a: `One flat fare covers ${AIRPORT_INCLUDED.label}. Airport parking and tolls are added at actuals. Share your flight number so the driver can plan the pickup around your landing time.`
          },
          {
            q: "Can I book several vehicles for a wedding or group trip?",
            a: "Yes. Send the dates, number of people and pickup points through the group enquiry form or on WhatsApp, and we send one quote for all the cars, Tempo Travellers or buses."
          }
        ]}
      />
    </MotionMain>
  );
};

export default Services;
