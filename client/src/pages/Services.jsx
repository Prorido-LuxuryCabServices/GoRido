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
import PageFaqSection from '../components/PageFaqSection';
import { useAppContext } from '../context/AppContext';
import { assets } from '../assets/assets';
import { ScrollBlurReveal } from '../components/animations/ScrollBlurReveal';
import { getCloudinaryUrl } from '../utils/cloudinary';

import hourlyCabImg from '../ourservices/daily hour cabs/pexels-pavel-danilyuk-8425420-scaled-1.jpg.webp';
import weddingCarImg from '../ourservices/wedding/luxury-wedding-car-rentals-in-mumbai.jpg';
import luxuryCarImg from '../ourservices/chaeuffer  driven luxury car/ozghtg5pfz.webp';
import vanRentalImg from '../ourservices/sd_6976b246170e6.jpg';
import charterCoachImg from '../ourservices/tour-bus-charter-family-sight-seeing-e1778080295948-1024x611.jpg';
import airportCabImg from '../ourservices/airport transfer/airport_cab_transfer_clean.jpg';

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
    description: "Never miss a flight or wait at the arrivals terminal. Our polite drivers track your flight status in real time and provide complimentary 15 minutes of wait time with meet & greet at arrival gates.",
    startingPrice: 799,
    pricingUnit: "flat package",
    features: [
      "Live flight delay & arrival tracking",
      "15 mins complimentary waiting time",
      "Meet & Greet service with personalized nameboard",
      "Spacious boot space for luggage & travel bags"
    ],
    vehicleTiers: [
      { name: "Airport Sedan (Dzire / Etios / Aura)", price: "₹799 flat (upto 25 km)", seats: "4 Seats", luggage: "3 Bags" },
      { name: "Airport SUV (Ertiga / Triber)", price: "₹1,199 flat (upto 25 km)", seats: "6-7 Seats", luggage: "4 Bags" },
      { name: "Premium SUV (Innova Crysta)", price: "₹1,799 flat (upto 25 km)", seats: "7 Seats", luggage: "5 Bags" }
    ],
    image: airportCabImg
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
    image: "https://i.pinimg.com/originals/46/5e/15/465e15721ab233d9d8d5c9a3f76a74e0.jpg",
    video: getCloudinaryUrl("/videos/highway_journey.mp4")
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
    image: hourlyCabImg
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
    image: "https://i.pinimg.com/originals/50/dc/41/50dc41445c4c29fff46084b4a1c00cf3.jpg",
    video: getCloudinaryUrl("/videos/executive_commercial.mp4")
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
    image: vanRentalImg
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
    image: weddingCarImg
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
    image: luxuryCarImg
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
    image: charterCoachImg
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
    case 'chauffeur-luxury-rental':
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
  const { currency, setBookingDraft } = useAppContext();
  const navigate = useNavigate();

  const displayServices = fallbackServices;

  const handleBookService = (service) => {
    const serviceType = service.serviceType || "outstation_oneway";
    setBookingDraft(prev => ({ ...prev, serviceType }));
    window.open(`/booking?serviceType=${serviceType}`, '_blank', 'noopener,noreferrer');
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
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[320px] bg-blue-500/10 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-indigo-500/5 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-sky-500/5 blur-3xl rounded-full pointer-events-none" />

        {/* Decorative Trajectory Navigation Arcs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
          <svg className="absolute w-full h-full text-blue-500/[0.08]" viewBox="0 0 1200 400" fill="none" preserveAspectRatio="none">
            <path d="M -50 350 C 300 350, 450 80, 850 60 C 1050 50, 1150 150, 1250 120" stroke="currentColor" strokeWidth="2" strokeDasharray="8 6" />
            <path d="M -50 380 C 280 380, 430 110, 830 90 C 1030 80, 1130 180, 1250 150" stroke="currentColor" strokeWidth="1" strokeOpacity="0.5" />
            <circle cx="850" cy="60" r="5" fill="#2563EB" fillOpacity="0.4" />
            <circle cx="450" cy="80" r="4" fill="#38BDF8" fillOpacity="0.4" />
          </svg>
          <div className="absolute top-12 left-1/4 w-3 h-3 rounded-full border border-blue-400/40" />
          <div className="absolute bottom-16 right-1/4 w-4 h-4 rounded-full border border-indigo-400/40" />
        </div>

        <div className="relative z-10 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto text-center">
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

      {/* Services List Section with Directional Animations */}
      <section className="relative px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto py-14 md:py-20 overflow-x-clip">
        {/* Page-Level Background Motifs & Ambient Auras */}
        <div className="absolute inset-0 pointer-events-none select-none z-0">
          <div className="absolute inset-0 bg-dot-matrix-subtle opacity-25" />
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

        <div className="relative z-10 space-y-14 sm:space-y-18">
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
                className={`relative overflow-hidden scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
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
                <div className={`relative z-10 lg:col-span-7 ${isReversed ? 'lg:col-start-1' : ''}`}>
                  <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center border text-xs ${service.badgeColor}`}>
                      <ServiceIcon size={16} />
                    </div>
                    <span className="text-primary font-bold text-xs tracking-wider uppercase">
                      GoRido Premium Service
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-3 tracking-tight">
                    <Link to={`/services/${service.id}`} className="hover:text-primary transition">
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
                      to={`/services/${service.id}`}
                      className="px-6 py-3 bg-primary hover:bg-primary-dull text-white text-sm font-bold rounded-xl transition shadow-md shadow-primary/20 hover:shadow-lg inline-flex items-center gap-2 group"
                    >
                      <span>Explore {service.name}</span>
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <button
                      onClick={() => handleBookService(service)}
                      className="px-6 py-3 border border-slate-300 hover:border-primary text-gray-700 hover:text-primary text-sm font-semibold rounded-xl transition cursor-pointer"
                    >
                      Instant Book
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
              Custom Business Travel
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 mt-3 leading-tight tracking-tight">
              Need a custom corporate or event fleet package?
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
              Contact our mobility specialists for monthly contracts, dedicated account managers, and custom luxury convoys.
            </p>
          </div>
          <div className="relative z-10 flex flex-col sm:flex-row gap-4 shrink-0">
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

      {/* Services & Fares FAQs Section */}
      <PageFaqSection
        badge="Services & Fares FAQs"
        title="Frequently Asked Questions on Services & Tariffs"
        subtitle="Clear answers on one-way distance billing, hourly city packages, airport flight wait times, and corporate invoicing."
        faqs={[
          {
            q: "How does One-Way Outstation cab pricing work without return fare?",
            a: "With GoRido, you only pay for the exact distance travelled between your pickup city and destination city. We eliminate dead-kilometer return charges, saving you up to 45% compared to conventional two-way taxi operators."
          },
          {
            q: "What is included in the Hourly City Rental packages (4h/40km, 8h/80km, 12h/120km)?",
            a: "You get a dedicated car and polite chauffeur at your disposal for the full package duration, with unlimited stops anywhere within municipal city limits. Extra kilometers or hours beyond the package are billed at transparent, pre-disclosed rates."
          },
          {
            q: "Do you provide GST tax invoices for corporate input credit?",
            a: "Yes, 100% of our bookings generate digital, GST-compliant invoices containing your enterprise name, GSTIN number, route details, and categorized expense items for effortless accounting audit."
          },
          {
            q: "What benefits are included with the Airport Cab Transfer service?",
            a: "Every airport transfer includes live flight delay tracking, complimentary 15 minutes of terminal wait time from touchdown, Meet & Greet with personalized nameboards, and spacious luggage boot space."
          },
          {
            q: "Can I book multiple vehicles for weddings, conferences, or group events?",
            a: "Yes, our events dispatch team manages synchronized convoys, Baraat luxury bridal cars (Mercedes/BMW), and guest shuttles using Innova Crysta fleets, Force Urbanias, and Volvo charter coaches with on-ground marshals."
          }
        ]}
      />
    </MotionMain>
  );
};

export default Services;
