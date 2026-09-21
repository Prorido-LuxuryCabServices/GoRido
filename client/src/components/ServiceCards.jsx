import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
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

// High quality service photography from services-media assets
import hourlyCabImg from '../services-media/daily-hour-cabs/pexels-pavel-danilyuk-8425420-scaled-1.jpg.webp';
import weddingCarImg from '../services-media/wedding/luxury-wedding-car-rentals-in-mumbai.webp';
import luxuryCarImg from '../services-media/chauffeur-luxury/ozghtg5pfz.webp';
import vanRentalImg from '../services-media/sd_6976b246170e6.webp';
import charterCoachImg from '../services-media/tour-bus-charter-family-sight-seeing-e1778080295948-1024x611.webp';

import airportCabImg from '../services-media/airport-transfer/airport_cab_transfer_clean.webp';

/* ─────────────────────────────────────────────
 The 8 Real GoRido Services (Synced with Services Page)
───────────────────────────────────────────── */
const services = [
  {
    id: 'premium-airport-transfer',
    title: 'Airport Cab Transfer',
    badge: 'Flight Tracking',
    price: 'From ₹2,985',
    subtitle: 'Guaranteed on-time airport pickup & drop-off with live flight tracking.',
    highlights: ['Live flight delay tracking', '30 mins complimentary wait'],
    image: airportCabImg,
    icon: Plane,
    link: '/services#premium-airport-transfer',
  },
  {
    id: 'intercity-outstation-cabs',
    title: 'Intercity Outstation Cabs',
    badge: 'Zero Return Tolls',
    price: 'From ₹18/km',
    subtitle: 'Affordable one-way & round-trip highway journeys across 100+ cities.',
    highlights: ['Pay one-way drop only', 'Verified interstate captains'],
    image: 'https://i.pinimg.com/originals/46/5e/15/465e15721ab233d9d8d5c9a3f76a74e0.jpg',
    icon: MapPin,
    link: '/services#intercity-outstation-cabs',
  },
  {
    id: 'hourly-cabs',
    title: 'Hourly City Cabs',
    badge: 'Chauffeur on Standby',
    price: 'From ₹2,800',
    subtitle: 'Dedicated cab and chauffeur on standby for city travel & multiple errands.',
    highlights: ['Multiple stops in city', '8h / 10h / 12h / Full Day packages'],
    image: hourlyCabImg,
    icon: Clock,
    link: '/services#hourly-cabs',
  },
 {
 id: 'corporate-cab-service',
 title: 'Corporate Cab Service',
 badge: 'GST & Monthly SLA',
 price: 'From ₹2,499/day',
 subtitle: 'Executive fleet mobility with centralized monthly GST tax invoicing.',
 highlights: ['Consolidated GST billing', 'Priority vehicle dispatch'],
 image: 'https://i.pinimg.com/originals/50/dc/41/50dc41445c4c29fff46084b4a1c00cf3.jpg',
 icon: Briefcase,
 link: '/services#corporate-cab-service',
 },
 {
 id: 'private-group-van-rental',
 title: 'Private Group Van Rental',
 badge: 'Force Urbania & Vans',
 price: 'From ₹3,499/day',
 subtitle: 'Spacious luxury vans & tempo travelers for family vacations and group tours.',
 highlights: ['Reclining pushback seats', '9 to 26 passenger capacity'],
 image: vanRentalImg,
 icon: Users,
 link: '/services#private-group-van-rental',
 },
 {
 id: 'wedding-car-rental',
 title: 'Wedding Car Rental',
 badge: 'Decorated Convoys',
 price: 'From ₹7,999',
 subtitle: 'Exquisite decorated bridal luxury cars and coordinated VIP guest convoys.',
 highlights: ['Custom floral car decor', 'Uniformed executive chauffeurs'],
 image: weddingCarImg,
 icon: Heart,
 link: '/services#wedding-car-rental',
 },
 {
 id: 'chauffeur-luxury-rental',
 title: 'Chauffeur-Driven Luxury',
 badge: 'Flagship Fleet',
 price: 'From ₹9,999',
 subtitle: 'Mercedes E/S-Class, BMW & Audi flagship sedans with elite chauffeurs.',
 highlights: ['Mercedes & BMW options', 'Immaculate white-glove service'],
 image: luxuryCarImg,
 icon: Award,
 link: '/services#chauffeur-luxury-rental',
 },
 {
 id: 'luxury-group-charter-coach',
 title: 'Group Charter Coach',
 badge: 'Volvo & Scania Buses',
 price: 'From ₹18,500/day',
 subtitle: 'Deluxe air-suspension coaches for corporate offsites and large group tours.',
 highlights: ['35 to 55 seat capacity', 'Highway 2-driver safety crew'],
 image: charterCoachImg,
 icon: Bus,
 link: '/services#luxury-group-charter-coach',
 },
];

/* ─────────────────────────────────────────────
 Individual Card with Top Image Banner & Dark Mode
───────────────────────────────────────────── */
const ServiceCard = ({ service, index }) => {
 const Icon = service.icon;

 return (
 <BlurRevealItem index={index} stagger={0.06} className="h-full">
 <Link
 to={service.link}
 className="group flex flex-col justify-between bg-white rounded-2xl sm:rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 overflow-hidden h-full text-left"
 >
 {/* Top Photographic Header Inside Card */}
 <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-slate-100 ">
 <img
 src={service.image}
 alt={service.title}
 loading="lazy"
 className="w-full h-full object-cover object-center group-hover:scale-106 transition-transform duration-500 ease-out"
 />
 {/* Subtle scrim overlay for crisp badge readability */}
 <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/35" />

 {/* Floating Pill Tag at Top Left */}
 <div className="absolute top-3 left-3">
 <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/70 backdrop-blur-md text-white text-[11px] font-semibold border border-white/20 shadow-xs">
 <Icon size={12} className="text-blue-400" />
 {service.badge}
 </span>
 </div>

 {/* Transparent Starting Fare Badge at Bottom Right */}
 <div className="absolute bottom-2.5 right-3">
 <span className="inline-block px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur-sm text-slate-900 text-xs font-black shadow-sm tracking-tight border border-white/20 ">
 {service.price}
 </span>
 </div>
 </div>

 {/* Card Body Content */}
 <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between bg-white ">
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
 <li key={i} className="flex items-center gap-1.5 text-xs text-slate-600 ">
 <CheckCircle2 size={13} className="text-emerald-500 shrink-0" />
 <span className="truncate">{feat}</span>
 </li>
 ))}
 </ul>
 </div>

 {/* Card Footer CTA Button */}
 <div className="mt-5 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-primary group-hover:text-blue-700 ">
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

/* ─────────────────────────────────────────────
 Main Service Section Container
───────────────────────────────────────────── */
const ServiceCards = () => {
 return (
 <section
 id="services"
 className="relative scroll-mt-24 py-20 sm:py-28 overflow-hidden bg-gradient-to-b from-[#F8FAFC] via-white to-[#F0F6FF]/30 border-y border-slate-200/70 transition-colors"
 >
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
 <ScrollBlurReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 sm:mb-16">
 <div>
 <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-2">
 <Sparkles size={12} />
 Our Mobility Fleet & Services
 </span>
 <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2 tracking-tight">
 Popular Ways to Ride with{' '}
 <span className="text-primary ">GoRido</span>
 </h2>
 <p className="text-slate-500 text-sm sm:text-base mt-2 max-w-xl">
 From guaranteed airport transfers and intercity highway cabs to luxury chauffeurs and wedding fleets.
 </p>
 </div>
 <Link
 to="/services"
 className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-primary/30 text-primary hover:bg-primary hover:text-white text-xs sm:text-sm font-bold transition-all duration-300 shrink-0 shadow-xs"
 >
 <span>Explore all 8 services</span>
 <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
 </Link>
 </ScrollBlurReveal>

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
