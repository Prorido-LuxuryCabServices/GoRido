import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MapPin, Plane, ArrowRight, Star, ShieldCheck, Car } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { ScrollBlurReveal, BlurRevealItem } from './animations/ScrollBlurReveal';
import TiltCard from './animations/TiltCard';

const popularRoutes = [
  // North
  { from: 'Delhi NCR', to: 'Agra', price: '₹8,600', time: '3.5 hrs', distance: '210 km', region: 'north' },
  { from: 'Delhi NCR', to: 'Jaipur', price: '₹11,120', time: '4.5 hrs', distance: '280 km', region: 'north' },
  { from: 'Delhi NCR', to: 'Dehradun', price: '₹10,040', time: '5 hrs', distance: '250 km', region: 'north' },
  { from: 'Chandigarh', to: 'Shimla', price: '₹5,900', time: '3.5 hrs', distance: '115 km', region: 'north' },
  { from: 'Chandigarh', to: 'Manali', price: '₹11,480', time: '7.5 hrs', distance: '290 km', region: 'north' },
  { from: 'Jaipur', to: 'Udaipur', price: '₹15,080', time: '6 hrs', distance: '390 km', region: 'north' },
  { from: 'Delhi NCR', to: 'Ayodhya', price: '₹18,500', time: '9.5 hrs', distance: '680 km', region: 'north' },
  { from: 'Delhi NCR', to: 'Haridwar', price: '₹9,200', time: '4.5 hrs', distance: '220 km', region: 'north' },

  // West
  { from: 'Mumbai', to: 'Pune', price: '₹6,440', time: '3 hrs', distance: '150 km', region: 'west' },
  { from: 'Mumbai', to: 'Nashik', price: '₹6,980', time: '3.5 hrs', distance: '165 km', region: 'west' },
  { from: 'Mumbai', to: 'Shirdi', price: '₹8,400', time: '4.5 hrs', distance: '240 km', region: 'west' },
  { from: 'Pune', to: 'Shirdi', price: '₹7,880', time: '4.5 hrs', distance: '190 km', region: 'west' },
  { from: 'Ahmedabad', to: 'Vadodara', price: '₹5,900', time: '2 hrs', distance: '110 km', region: 'west' },
  { from: 'Ahmedabad', to: 'Rajkot', price: '₹8,200', time: '4 hrs', distance: '215 km', region: 'west' },
  { from: 'Surat', to: 'Mumbai', price: '₹9,800', time: '5 hrs', distance: '280 km', region: 'west' },

  // South
  { from: 'Bengaluru', to: 'Mysore', price: '₹6,260', time: '3 hrs', distance: '145 km', region: 'south' },
  { from: 'Bengaluru', to: 'Coorg', price: '₹10,400', time: '5.5 hrs', distance: '260 km', region: 'south' },
  { from: 'Bengaluru', to: 'Ooty', price: '₹11,500', time: '6 hrs', distance: '275 km', region: 'south' },
  { from: 'Chennai', to: 'Pondicherry', price: '₹6,620', time: '3.5 hrs', distance: '155 km', region: 'south' },
  { from: 'Chennai', to: 'Tirupati', price: '₹6,800', time: '3.5 hrs', distance: '135 km', region: 'south' },
  { from: 'Hyderabad', to: 'Vijayawada', price: '₹10,940', time: '5 hrs', distance: '275 km', region: 'south' },

  // Central & East
  { from: 'Kolkata', to: 'Digha', price: '₹7,700', time: '4 hrs', distance: '185 km', region: 'central' },
  { from: 'Indore', to: 'Ujjain', price: '₹3,200', time: '1.5 hrs', distance: '55 km', region: 'central' },
  { from: 'Bhopal', to: 'Indore', price: '₹6,800', time: '3.5 hrs', distance: '195 km', region: 'central' },
  { from: 'Raipur', to: 'Bilaspur', price: '₹5,400', time: '2.5 hrs', distance: '115 km', region: 'central' }
];

const topAirports = [
  { name: 'Delhi IGI Airport (DEL)', code: 'DEL', terminals: 'T1, T2, T3', city: 'Delhi NCR' },
  { name: 'Mumbai Airport (BOM)', code: 'BOM', terminals: 'T1, T2', city: 'Mumbai' },
  { name: 'Bengaluru Airport (BLR)', code: 'BLR', terminals: 'T1, T2', city: 'Bengaluru' },
  { name: 'Hyderabad Airport (HYD)', code: 'HYD', terminals: 'Domestic & Intl', city: 'Hyderabad' },
  { name: 'Chennai Airport (MAA)', code: 'MAA', terminals: 'T1, T4', city: 'Chennai' },
  { name: 'Kolkata Airport (CCU)', code: 'CCU', terminals: 'Integrated Terminal', city: 'Kolkata' },
  { name: 'Goa Mopa Airport (GOX)', code: 'GOX', terminals: 'Domestic & Intl', city: 'Goa' },
  { name: 'Ahmedabad Airport (AMD)', code: 'AMD', terminals: 'T1, T2', city: 'Ahmedabad' },
  { name: 'Jaipur Airport (JAI)', code: 'JAI', terminals: 'T1, T2', city: 'Jaipur' },
  { name: 'Kochi Airport (COK)', code: 'COK', terminals: 'T1, T3', city: 'Kochi' },
  { name: 'Pune Airport (PNQ)', code: 'PNQ', terminals: 'New Terminal', city: 'Pune' },
  { name: 'Lucknow Airport (LKO)', code: 'LKO', terminals: 'T2, T3', city: 'Lucknow' },
];

const PopularRoutesAirports = () => {
 const navigate = useNavigate();
 const { setBookingDraft } = useAppContext();
 const [selectedRegion, setSelectedRegion] = React.useState('all');

  const handleRouteClick = (route) => {
    const today = new Date().toISOString().split('T')[0];
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];

    setBookingDraft((prev) => ({
      ...prev,
      serviceType: 'outstation_roundtrip',
      pickupLocation: route.from,
      dropLocation: route.to,
      pickupDate: today,
      date: today,
      returnDate: tomorrow,
      pickupTime: '09:00 AM',
    }));

    const query = new URLSearchParams({
      serviceType: 'outstation_roundtrip',
      pickupLocation: route.from,
      dropLocation: route.to,
      pickupDate: today,
      date: today,
      returnDate: tomorrow,
      pickupTime: '09:00 AM',
    }).toString();

    navigate(`/booking?${query}`);
    window.scrollTo(0, 0);
  };

 const handleAirportClick = (airport) => {
 setBookingDraft((prev) => ({
 ...prev,
 serviceType: 'airport_transfer',
 airport: airport.name,
 airportTripType: 'airport_pickup',
 pickupLocation: airport.name,
 dropLocation: airport.city,
 airportAddress: airport.city,
 pickupDate: new Date().toISOString().split('T')[0],
 date: new Date().toISOString().split('T')[0],
 pickupTime: '09:00 AM',
 }));

 const query = new URLSearchParams({
 serviceType: 'airport_transfer',
 airport: airport.name,
 airportTripType: 'airport_pickup',
 pickupLocation: airport.name,
 dropLocation: airport.city,
 airportAddress: airport.city,
 pickupDate: new Date().toISOString().split('T')[0],
 date: new Date().toISOString().split('T')[0],
 pickupTime: '09:00 AM',
 }).toString();

 navigate(`/booking?${query}`);
 window.scrollTo(0, 0);
 };

 return (
 <section className="relative py-16 sm:py-22 bg-gradient-to-b from-slate-50 via-blue-50/20 to-slate-50 border-t border-slate-200/80 overflow-hidden transition-colors">
 {/* 1. Subtle Dot Matrix Texture */}
 <div className="absolute inset-0 bg-dot-matrix-subtle opacity-30 pointer-events-none" />

 {/* 2. Soft Ambient Radial Glows */}
 <div className="absolute top-1/4 left-1/12 w-96 h-96 bg-blue-500/[0.04] blur-3xl rounded-full pointer-events-none" />
 <div className="absolute bottom-1/4 right-1/12 w-96 h-96 bg-indigo-500/[0.04] blur-3xl rounded-full pointer-events-none" />

 {/* 3. Top-Left Flight Arcs & Radar Pattern */}
 <div className="hidden sm:block absolute top-0 left-0 w-80 sm:w-96 md:w-[460px] h-full pointer-events-none select-none z-0 overflow-hidden">
 <svg viewBox="0 0 460 600" fill="none" className="w-full h-full text-[#1D61F2] ">
 {/* Concentric Airport Radar Rings */}
 <circle cx="40" cy="90" r="80" stroke="currentColor" strokeWidth="1" strokeOpacity="0.08" />
 <circle cx="40" cy="90" r="160" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" strokeOpacity="0.12" />
 <circle cx="40" cy="90" r="250" stroke="currentColor" strokeWidth="1" strokeOpacity="0.06" />

 {/* Flight Path Arc with Plane */}
 <path
 d="M -30 240 C 90 180, 160 140, 260 70 C 310 35, 360 25, 430 15"
 stroke="currentColor"
 strokeWidth="2"
 strokeDasharray="5 7"
 strokeOpacity="0.18"
 />

 {/* Floating Airport Code Badge */}
 <g transform="translate(180, 115)">
 <rect width="64" height="24" rx="12" fill="#1D61F2" fillOpacity="0.06" stroke="#1D61F2" strokeWidth="1" strokeOpacity="0.18" />
 <text x="32" y="16" textAnchor="middle" fill="#1D61F2" fillOpacity="0.4" fontSize="10" fontWeight="bold" fontFamily="sans-serif">DIRECT CAB</text>
 </g>

 {/* Departure Milestone Dots */}
 <circle cx="100" cy="180" r="3" fill="currentColor" fillOpacity="0.25" />
 <circle cx="210" cy="110" r="4" fill="currentColor" fillOpacity="0.3" />
 <circle cx="320" cy="45" r="3" fill="currentColor" fillOpacity="0.2" />

 {/* Compass Crosshairs */}
 <path d="M 50 380 L 62 380 M 56 374 L 56 386" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.16" />
 <path d="M 140 460 L 152 460 M 146 454 L 146 466" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.16" />
 </svg>
 </div>

 {/* 4. Bottom-Right Intercity Highway Spline Pattern */}
 <div className="hidden sm:block absolute bottom-0 right-0 w-80 sm:w-96 md:w-[480px] h-full pointer-events-none select-none z-0 overflow-hidden">
 <svg viewBox="0 0 480 600" fill="none" className="w-full h-full text-[#1D61F2] ">
 {/* Intercity Highway Ribbon */}
 <path
 d="M 480 340 C 370 410, 290 320, 180 430 C 100 510, 40 480, -20 540"
 stroke="currentColor"
 strokeWidth="2.5"
 strokeDasharray="8 6"
 strokeOpacity="0.15"
 />
 <path
 d="M 480 440 C 390 490, 330 420, 230 520"
 stroke="currentColor"
 strokeWidth="1.5"
 strokeOpacity="0.1"
 />

 {/* Highway Junction Rings */}
 <circle cx="410" cy="480" r="90" stroke="currentColor" strokeWidth="1" strokeOpacity="0.08" />
 <circle cx="410" cy="480" r="170" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" strokeOpacity="0.1" />

 {/* Milestone Tag */}
 <g transform="translate(230, 440)">
 <circle cx="0" cy="0" r="3.5" fill="currentColor" fillOpacity="0.35" />
 <text x="8" y="3.5" fill="#1D61F2" fillOpacity="0.32" fontSize="10" fontWeight="bold" fontFamily="sans-serif">ON-TIME PICKUP</text>
 </g>

 {/* Coordinate Marks */}
 <path d="M 320 260 L 332 260 M 326 254 L 326 266" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.16" />
 <path d="M 420 340 L 432 340 M 426 334 L 426 346" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.16" />
 </svg>
 </div>

 {/* Main Content Area */}
 <div className="relative px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto z-10">
 {/* Section Header */}
 <ScrollBlurReveal className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
 <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[#1D61F2] text-xs font-bold uppercase tracking-wider mb-2.5">
 <Car size={13} />
 Verified City Pairs
 </span>
 <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
 Top Intercity Cabs &amp; <span className="text-[#1D61F2] ">Airport Transfers</span>
 </h2>
 <p className="text-slate-500 text-xs sm:text-sm md:text-base mt-2 leading-relaxed">
 Our most booked city pairs and airport rides. Fixed fares, clean cars, and reliable on-time pickup.
 </p>
 </ScrollBlurReveal>

 {/* 10 Popular Intercity Routes Grid */}
 <div className="mb-14">
 <ScrollBlurReveal yOffset={16} blur="8px" className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
 <div>
 <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
 <MapPin size={16} className="text-[#1D61F2]" />
 <span>Popular Intercity Routes</span>
 </h3>
 <p className="text-xs text-slate-400 mt-0.5">Explore by regional hubs with 1-click booking</p>
 </div>

 {/* Geographic Region Filter Pills (HOME-10) */}
 <div className="flex flex-wrap items-center gap-1.5">
 {[
 { id: 'all', label: 'All India' },
 { id: 'north', label: 'North' },
 { id: 'west', label: 'West' },
 { id: 'south', label: 'South' },
 { id: 'central', label: 'Central & East' }
 ].map((reg) => (
 <button
 key={reg.id}
 type="button"
 onClick={() => setSelectedRegion(reg.id)}
 className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
 selectedRegion === reg.id
 ? 'bg-[#1D61F2] text-white shadow-xs'
 : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200'
 }`}
 >
 {reg.label}
 </button>
 ))}
 </div>
 </ScrollBlurReveal>

 <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3">
 {(selectedRegion === 'all' ? popularRoutes : popularRoutes.filter((r) => r.region === selectedRegion)).map((route, idx) => (
 <BlurRevealItem
 key={idx}
 index={idx}
 stagger={0.04}
 className="w-full h-full"
 >
 <TiltCard
 scale={1.03}
 maxTilt={8}
 onClick={() => handleRouteClick(route)}
 innerClassName="bg-white rounded-xl p-3 border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-200 cursor-pointer flex flex-col justify-between group h-full"
 >
 <div>
 <div className="flex items-center justify-between text-[11px] text-slate-400 font-medium mb-1.5 pb-1 border-b border-slate-100">
 <span>{route.time}</span>
 <span>{route.distance}</span>
 </div>

 <div className="text-xs sm:text-[13px] font-extrabold text-slate-900 group-hover:text-[#1D61F2] transition-colors leading-snug mb-0.5 truncate">
 {route.from} ➔ {route.to}
 </div>
 <div className="text-[11px] text-slate-400">AC Sedan / SUV</div>
 </div>

 <div className="mt-2 pt-1.5 border-t border-slate-100 flex items-center justify-between">
 <div>
 <span className="text-[9.5px] text-slate-400 block leading-tight">2-Way Round-Trip</span>
 <span className="text-xs sm:text-sm font-black text-[#1D61F2]">{route.price}</span>
 </div>
 <span className="w-6 h-6 rounded-full bg-blue-50 text-[#1D61F2] group-hover:bg-[#1D61F2] group-hover:text-white transition-colors flex items-center justify-center shrink-0">
 <ArrowRight size={11} />
 </span>
 </div>
 </TiltCard>
 </BlurRevealItem>
 ))}
 </div>
 </div>

 {/* Top Indian Airports Strip */}
 <div>
 <ScrollBlurReveal yOffset={16} blur="8px" className="flex items-center justify-between mb-4">
 <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
 <Plane size={16} className="text-[#1D61F2]" />
 <span>Top Indian Airports</span>
 </h3>
 <span className="text-xs text-slate-500 font-medium hidden sm:inline">15 Minutes Free Waiting</span>
 </ScrollBlurReveal>

 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-2.5 sm:gap-3">
 {topAirports.map((airport, idx) => (
 <BlurRevealItem
 key={idx}
 index={idx}
 stagger={0.05}
 className="w-full h-full"
 >
 <TiltCard
 scale={1.03}
 maxTilt={8}
 onClick={() => handleAirportClick(airport)}
 innerClassName="bg-white rounded-xl p-2.5 sm:p-3 border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-200 cursor-pointer flex flex-col justify-between group h-full"
 >
 <div>
 <div className="flex items-center justify-between mb-1">
 <span className="px-1.5 py-0.5 rounded bg-blue-50 text-[#1D61F2] font-black text-[10.5px] border border-blue-100">
 {airport.code}
 </span>
 <Plane size={13} className="text-slate-400 group-hover:text-[#1D61F2] transition-colors" />
 </div>
 <h4 className="font-bold text-xs text-slate-900 line-clamp-1 leading-snug">
 {airport.name}
 </h4>
 </div>
 <div className="mt-2 pt-1.5 border-t border-slate-100 flex items-center justify-between text-[10.5px] text-slate-400">
 <span className="truncate">{airport.terminals}</span>
 <ArrowRight size={11} className="text-slate-400 group-hover:text-[#1D61F2] shrink-0" />
 </div>
 </TiltCard>
 </BlurRevealItem>
 ))}
 </div>
 </div>
 </div>
 </section>
 );
};

export default PopularRoutesAirports;
