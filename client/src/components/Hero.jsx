import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
 RotateCw,
 Clock,
 Plane,
 MapPin,
 Calendar,
 ArrowRight,
 ShieldCheck,
 Headphones,
 Search,
 LocateFixed,
 ChevronDown,
 Tag,
 Zap,
 Car,
 Star,
 ArrowLeftRight,
 Sparkles,
 X
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { assets } from '../assets/assets';
import PaymentLogosStrip from './PaymentLogos';
import { toast } from 'react-hot-toast';
import DatePicker from './DatePicker';
import { trackSearchCabs } from '../utils/analytics';
import { loadGoogleMaps } from '../utils/googleMapsLoader';

const MotionDiv = motion.div;


const tabOptions = [
  { id: 'outstation_roundtrip', label: 'Outstation (Round Trip)', Icon: RotateCw },
  { id: 'airport_transfer', label: 'Airport Cabs', Icon: Plane },
  { id: 'local_hourly', label: 'Hourly Rentals', Icon: Clock },
];

const timeSlots = [
 '12:00 AM', '12:30 AM', '01:00 AM', '01:30 AM', '02:00 AM', '02:30 AM', '03:00 AM', '03:30 AM',
 '04:00 AM', '04:30 AM', '05:00 AM', '05:30 AM', '06:00 AM', '06:30 AM', '07:00 AM', '07:30 AM',
 '08:00 AM', '08:30 AM', '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
 '12:00 PM', '12:30 PM', '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM',
 '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM', '06:00 PM', '06:30 PM', '07:00 PM', '07:30 PM',
 '08:00 PM', '08:30 PM', '09:00 PM', '09:30 PM', '10:00 PM', '10:30 PM', '11:00 PM', '11:30 PM'
];

const Hero = () => {
 const navigate = useNavigate();
 const { setBookingDraft } = useAppContext();

 const [activeTab, setActiveTab] = useState('outstation_roundtrip');
  const [airportList, setAirportList] = useState([]);

  useEffect(() => {
    if (activeTab === 'airport_transfer' && airportList.length === 0) {
      import('../data/airportsData').then((m) => {
        setAirportList(m.allAirportsData.map((a) => `${a.city} (${a.code}) — ${a.name}`));
      });
    }
  }, [activeTab]);
 const [airportTripType, setAirportTripType] = useState('airport_drop');
 const [airportAddress, setAirportAddress] = useState('');
 const [selectedAirport, setSelectedAirport] = useState(airportList[0] || 'Delhi IGI Airport (DEL) T3');
 const [airportOpen, setAirportOpen] = useState(false);
 const [airportSearch, setAirportSearch] = useState('');
 const [pickupLocation, setPickupLocation] = useState('Delhi NCR');
 const [dropLocation, setDropLocation] = useState('Jaipur, Rajasthan');
 const [hourlyPackage, setHourlyPackage] = useState('8hr80km');
 const [pickupDate, setPickupDate] = useState(new Date().toISOString().split('T')[0]);
 const [returnDate, setReturnDate] = useState(new Date(Date.now() + 86400000).toISOString().split('T')[0]);
 const [pickupTime, setPickupTime] = useState('09:00 AM');

 const airportDropdownRef = useRef(null);
 const pickupInputRef = useRef(null);
 const dropInputRef = useRef(null);
 const airportInputRef = useRef(null);

 const autoPickupRef = useRef(null);
 const autoDropRef = useRef(null);
 const autoAirportRef = useRef(null);
 const heroVideoRef = useRef(null);
 const [loadDesktopVideo, setLoadDesktopVideo] = useState(false);

 const todayStr = new Date().toISOString().split('T')[0];

 // Defer desktop ambient video mount to idle/scroll, zero cost on mobile
 useEffect(() => {
   if (typeof window === 'undefined' || window.innerWidth < 1024) return;
   const enableVideo = () => setLoadDesktopVideo(true);
   if ('requestIdleCallback' in window) {
     window.requestIdleCallback(enableVideo, { timeout: 3500 });
   } else {
     setTimeout(enableVideo, 2500);
   }
 }, []);

 // Pause background video when scrolled offscreen to conserve GPU and eliminate scroll lag
 useEffect(() => {
   const video = heroVideoRef.current;
   if (!video || !('IntersectionObserver' in window)) return;

   const observer = new IntersectionObserver(
     ([entry]) => {
       if (entry.isIntersecting) {
         video.play().catch(() => {});
       } else {
         video.pause();
       }
     },
     { threshold: 0.1 }
   );

   observer.observe(video);
   return () => observer.disconnect();
 }, [loadDesktopVideo]);

 // Google Maps Places Autocomplete Integration with Safe Cleanup
 useEffect(() => {
   let timer = null;

   const cleanupAutocomplete = () => {
     try {
       if (window.google?.maps?.event) {
         if (autoPickupRef.current) {
           window.google.maps.event.clearInstanceListeners(autoPickupRef.current);
           autoPickupRef.current = null;
         }
         if (autoDropRef.current) {
           window.google.maps.event.clearInstanceListeners(autoDropRef.current);
           autoDropRef.current = null;
         }
         if (autoAirportRef.current) {
           window.google.maps.event.clearInstanceListeners(autoAirportRef.current);
           autoAirportRef.current = null;
         }
       }
     } catch (err) {
       console.warn('Autocomplete cleanup error:', err);
     }
   };

   cleanupAutocomplete();

   const initPlaces = () => {
     if (!window.google?.maps?.places) return;

     const options = {
       componentRestrictions: { country: 'in' },
       fields: ['address_components', 'formatted_address', 'geometry', 'name'],
     };

     try {
       if (pickupInputRef.current && !autoPickupRef.current) {
         autoPickupRef.current = new window.google.maps.places.Autocomplete(pickupInputRef.current, options);
         autoPickupRef.current.addListener('place_changed', () => {
           const place = autoPickupRef.current?.getPlace();
           const placeName = place?.name || place?.formatted_address || pickupInputRef.current?.value || '';
           if (placeName) setPickupLocation(placeName);
         });
       }
     } catch (err) {
       console.warn('Pickup autocomplete init error:', err);
     }

     try {
       if (dropInputRef.current && !autoDropRef.current) {
         autoDropRef.current = new window.google.maps.places.Autocomplete(dropInputRef.current, options);
         autoDropRef.current.addListener('place_changed', () => {
           const place = autoDropRef.current?.getPlace();
           const placeName = place?.name || place?.formatted_address || dropInputRef.current?.value || '';
           if (placeName) setDropLocation(placeName);
         });
       }
     } catch (err) {
       console.warn('Drop autocomplete init error:', err);
     }

     try {
       if (airportInputRef.current && !autoAirportRef.current) {
         autoAirportRef.current = new window.google.maps.places.Autocomplete(airportInputRef.current, options);
         autoAirportRef.current.addListener('place_changed', () => {
           const place = autoAirportRef.current?.getPlace();
           const placeName = place?.name || place?.formatted_address || airportInputRef.current?.value || '';
           if (placeName) setAirportAddress(placeName);
         });
       }
     } catch (err) {
       console.warn('Airport autocomplete init error:', err);
     }
   };

   if (window.google?.maps?.places) {
     initPlaces();
   } else {
     let observer = null;
     const triggerLoad = () => {
       loadGoogleMaps().then(() => initPlaces()).catch(() => {});
       if (observer) observer.disconnect();
     };

     const heroEl = document.getElementById("hero");
     if (heroEl && "IntersectionObserver" in window) {
       observer = new IntersectionObserver(
         ([entry]) => {
           if (entry.isIntersecting) {
             triggerLoad();
           }
         },
         { rootMargin: "300px 0px" }
       );
       observer.observe(heroEl);
     } else {
       const fallbackTimer = setTimeout(triggerLoad, 4000);
       return () => {
         clearTimeout(fallbackTimer);
         cleanupAutocomplete();
       };
     }

     return () => {
       if (observer) observer.disconnect();
       cleanupAutocomplete();
     };
   }

   return () => {
     cleanupAutocomplete();
   };
 }, [activeTab]);

 // Close airport dropdown on outside click
 useEffect(() => {
 const handler = (e) => {
 if (airportDropdownRef.current && !airportDropdownRef.current.contains(e.target)) {
 setAirportOpen(false);
 setAirportSearch('');
 }
 };
 document.addEventListener('mousedown', handler);
 return () => document.removeEventListener('mousedown', handler);
 }, []);

 const filteredAirports = airportSearch.trim()
 ? airportList.filter((a) => a.toLowerCase().includes(airportSearch.toLowerCase()))
 : airportList;

 const handleGetLocation = () => {
 if (navigator.geolocation) {
 navigator.geolocation.getCurrentPosition(
 (pos) => {
 setAirportAddress(`Current Location (${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)})`);
 },
 () => {
 setAirportAddress('Delhi NCR');
 }
 );
 } else {
 setAirportAddress('Delhi NCR');
 }
 };

 const handleSwapLocations = () => {
 if (activeTab === 'airport_transfer' || activeTab === 'local_hourly') return;
 const temp = pickupLocation;
 setPickupLocation(dropLocation);
 setDropLocation(temp);
 };

  const handleSearch = (e) => {
    if (e && e.preventDefault) e.preventDefault();

    let finalPickup = pickupLocation?.trim();
    let finalDrop = dropLocation?.trim();

    if (activeTab === 'airport_transfer') {
      if (!airportAddress || !airportAddress.trim()) {
        toast.error('Please enter your pickup / drop address for airport transfer');
        airportInputRef.current?.focus();
        return;
      }
      if (airportTripType === 'airport_drop') {
        finalPickup = airportAddress.trim();
        finalDrop = selectedAirport;
      } else {
        finalPickup = selectedAirport;
        finalDrop = airportAddress.trim();
      }
    } else if (activeTab === 'outstation_oneway' || activeTab === 'outstation_roundtrip') {
      if (!finalPickup) {
        toast.error('Please enter your pickup city or location');
        pickupInputRef.current?.focus();
        return;
      }
      if (!finalDrop) {
        toast.error('Please enter your destination drop city or location');
        dropInputRef.current?.focus();
        return;
      }
    } else if (activeTab === 'local_hourly') {
      if (!finalPickup) {
        toast.error('Please enter your pickup city or address for hourly rental');
        pickupInputRef.current?.focus();
        return;
      }
      finalDrop = 'Local City Limits';
    }

    setBookingDraft((prev) => ({
      ...prev,
      serviceType: activeTab,
      pickupLocation: finalPickup,
      dropLocation: finalDrop,
      airport: activeTab === 'airport_transfer' ? selectedAirport : '',
      airportTripType: activeTab === 'airport_transfer' ? airportTripType : '',
      airportAddress: activeTab === 'airport_transfer' ? airportAddress : '',
      packageId: activeTab === 'local_hourly' ? hourlyPackage : '8hr80km',
      pickupDate,
      date: pickupDate,
      returnDate: activeTab === 'outstation_roundtrip' ? returnDate : pickupDate,
      pickupTime,
    }));

 const query = new URLSearchParams({
 serviceType: activeTab,
 pickupLocation: finalPickup,
 dropLocation: finalDrop,
 airport: activeTab === 'airport_transfer' ? selectedAirport : '',
 airportTripType: activeTab === 'airport_transfer' ? airportTripType : '',
 airportAddress: activeTab === 'airport_transfer' ? airportAddress : '',
 packageId: activeTab === 'local_hourly' ? hourlyPackage : '8hr80km',
 pickupDate,
 date: pickupDate,
 returnDate: activeTab === 'outstation_roundtrip' ? returnDate : pickupDate,
 pickupTime,
 }).toString();

  // Track Search Cabs event in GA4 & GTM
  trackSearchCabs({
    serviceType: activeTab,
    pickupLocation: finalPickup,
    dropLocation: finalDrop,
    pickupDate,
    returnDate: activeTab === 'outstation_roundtrip' ? returnDate : pickupDate,
    pickupTime,
    airport: activeTab === 'airport_transfer' ? selectedAirport : '',
  });

 navigate(`/booking?${query}`);
 window.scrollTo(0, 0);
 };

 return (
 <div id="hero" className="relative z-10 overflow-x-clip pt-4 pb-12 sm:pt-6 sm:pb-16 border-b border-borderColor/50 bg-white scroll-mt-16 sm:scroll-mt-20">
 <span id="booking-widget" className="block scroll-mt-16 sm:scroll-mt-20 pointer-events-none opacity-0" aria-hidden="true" />
 {/* Hero Background Media: Lightweight image on mobile, ambient video on desktop */}
 <div className="absolute top-0 right-0 w-full lg:w-[60%] xl:w-[56%] h-[360px] sm:h-[440px] lg:h-[500px] pointer-events-none select-none z-0 overflow-hidden">
   {loadDesktopVideo && (
     <video
       ref={heroVideoRef}
       autoPlay
       loop
       muted
       playsInline
       preload="none"
       poster={assets.hero_car_banner}
       className="hidden lg:block w-full h-full object-cover object-center lg:object-right-center opacity-80 lg:opacity-95 will-change-transform"
     >
       <source src="https://res.cloudinary.com/cke76pe7/video/upload/q_auto,f_auto/v1789305191/gorido/videos/hero_background.mp4" type="video/mp4" />
     </video>
   )}
   <img
     src={assets.hero_car_banner}
     alt="GoRido Premium Cabs"
     className="w-full h-full object-cover object-center opacity-40 sm:opacity-75 lg:hidden will-change-transform"
     fetchPriority="low"
     loading="lazy"
   />
 <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 via-25% to-transparent hidden lg:block" />
 <div className="absolute inset-0 bg-gradient-to-b from-white via-white/90 to-white lg:hidden" />
 <div className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-white via-white/80 to-transparent" />
 </div>

 {/* Radial Blue Accent Glow */}
 <div className="absolute -top-20 -right-20 w-[420px] sm:w-[600px] h-[420px] sm:h-[600px] rounded-full bg-blue-500/15 blur-3xl pointer-events-none z-0" />
 <div className="absolute top-0 left-1/4 -translate-x-1/2 w-80 h-80 bg-primary/10 blur-3xl z-0 rounded-full pointer-events-none" />

 {/* Main Container */}
 <div className="relative z-10 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 max-w-7xl mx-auto w-full">
 {/* Top Headline Section */}
 <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pt-2 sm:pt-4">
 <div className="lg:col-span-8 text-center lg:text-left">
 <MotionDiv
 initial={{ opacity: 0, y: 12 }}
 animate={{ opacity: 1, y: 0 }}
 transition={{ duration: 0.4 }}
 className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-[#1D61F2] text-xs font-bold tracking-wide shadow-2xs mb-3.5"
 >
 <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
 <span>Outstation · Airport · Hourly cabs with driver</span>
 </MotionDiv>

 <MotionDiv
 initial={{ opacity: 0, y: 16 }}
 animate={{ opacity: 1, y: 0 }}
 transition={{ duration: 0.4, delay: 0.1 }}
 >
 <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight sm:leading-tight">
 Book a <span className="text-[#1D61F2]">Cab with Driver</span>.<br />
 <span className="text-slate-800 font-bold text-2xl sm:text-3xl lg:text-4xl">Clean Cars. Clear Fares.</span>
 </h1>
 </MotionDiv>

 <MotionDiv
 initial={{ opacity: 0, y: 16 }}
 animate={{ opacity: 1, y: 0 }}
 transition={{ duration: 0.4, delay: 0.2 }}
 >
 <p className="mt-3 text-slate-600 font-normal text-xs sm:text-sm md:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
 Book clean commercial cabs for intercity travel, airport pickups, and hourly rentals with verified drivers. You see the per-km rate and full breakup before you book.
 </p>
 </MotionDiv>

 {/* 3 Quick Value Badges */}
 <MotionDiv
 initial={{ opacity: 0, y: 16 }}
 animate={{ opacity: 1, y: 0 }}
 transition={{ duration: 0.4, delay: 0.3 }}
 className="flex flex-wrap items-center justify-center lg:justify-start gap-2 sm:gap-3 mt-4"
 >
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold border border-blue-200/80 shadow-2xs">
                <span className="w-3.5 h-3.5 rounded-full bg-[#1D61F2] text-white flex items-center justify-center text-[9px] font-bold">✓</span>
                <span>Verified Commercial Drivers</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold border border-emerald-200/80 shadow-2xs">
                <Tag className="w-3.5 h-3.5 text-emerald-600 " />
                <span>Per-km Rate Shown Upfront</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 text-indigo-800 text-xs font-semibold border border-indigo-200/80 shadow-2xs">
                <Zap className="w-3.5 h-3.5 text-indigo-600 " />
                <span>24x7 WhatsApp Help</span>
              </div>
 </MotionDiv>
 </div>
 </div>

 {/* ================= BOOKING CARD WIDGET ================= */}
 <MotionDiv
 id="booking-engine"
 initial={{ opacity: 0, y: 20 }}
 animate={{ opacity: 1, y: 0 }}
 transition={{ duration: 0.5, delay: 0.25 }}
 className="scroll-mt-16 sm:scroll-mt-20 mt-6 sm:mt-8 bg-white rounded-2xl sm:rounded-3xl shadow-[0_20px_50px_-12px_rgba(15,23,42,0.12),0_4px_16px_rgba(15,23,42,0.04)] border border-slate-200 transition-colors"
 >
 <div className="grid grid-cols-1 lg:grid-cols-12">
 {/* Left Tabs (Desktop: vertical, Mobile: horizontal scrollable pills) */}
 <div className="lg:col-span-3 bg-slate-50/80 p-2.5 sm:p-3.5 border-b lg:border-b-0 lg:border-r border-slate-200/80 flex flex-row lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible no-scrollbar rounded-t-2xl sm:rounded-t-3xl lg:rounded-tr-none lg:rounded-l-2xl sm:lg:rounded-l-3xl">
 {tabOptions.map((tab) => {
 const isSelected = activeTab === tab.id;
 const IconComp = tab.Icon;
 return (
 <button
 key={tab.id}
 type="button"
 onClick={() => setActiveTab(tab.id)}
 className={`flex-shrink-0 lg:flex-shrink flex items-center gap-2.5 px-3.5 py-2.5 lg:py-3 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap text-left ${
 isSelected
 ? 'bg-[#1D61F2] text-white shadow-sm'
 : 'text-slate-700 hover:text-slate-900 hover:bg-white '
 }`}
 >
 <IconComp className={`w-4 h-4 shrink-0 ${isSelected ? 'text-white' : 'text-slate-500'}`} />
 <span>{tab.label}</span>
 </button>
 );
 })}
 </div>

 {/* Right Form Area */}
 <div className="lg:col-span-9 p-4 sm:p-6 flex flex-col justify-between gap-4 sm:gap-5">
 <form onSubmit={handleSearch} id="hero-booking-form">
 {activeTab === 'airport_transfer' ? (
 /* ================= AIRPORT TRANSFER FIELDS ================= */
 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-3.5">
 {/* Trip Type */}
 <div className="sm:col-span-1 lg:col-span-3">
 <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
 Trip Type
 </label>
 <div className="relative bg-white rounded-xl p-3 border border-slate-200 hover:border-slate-300 focus-within:border-[#1D61F2] focus-within:ring-2 focus-within:ring-blue-500/15 transition flex items-center justify-between">
 <select
 value={airportTripType}
 onChange={(e) => setAirportTripType(e.target.value)}
 className="w-full bg-transparent text-xs sm:text-sm font-semibold text-slate-800 outline-none cursor-pointer pr-5 appearance-none"
 >
 <option value="airport_drop" className=" ">Airport Drop</option>
 <option value="airport_pickup" className=" ">Airport Pickup</option>
 </select>
 <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 pointer-events-none" />
 </div>
 </div>

 {/* Airport Terminal */}
 <div className="sm:col-span-1 lg:col-span-4 relative" ref={airportDropdownRef}>
 <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
 Airport / Terminal
 </label>
 <div
 className="bg-white rounded-xl p-3 border border-slate-200 hover:border-slate-300 transition flex items-center gap-2 cursor-pointer select-none"
 style={airportOpen ? { borderColor: '#1D61F2', boxShadow: '0 0 0 2px rgba(29,97,242,0.18)' } : {}}
 onClick={() => { setAirportOpen((o) => !o); setAirportSearch(''); }}
 >
 <Plane className="w-4 h-4 text-[#1D61F2] shrink-0" />
 <span className="flex-1 text-xs sm:text-sm font-medium text-slate-800 truncate">
 {selectedAirport || 'Select Airport'}
 </span>
 <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${airportOpen ? 'rotate-180' : ''}`} />
 </div>

 {airportOpen && (
 <div className="absolute top-full left-0 right-0 mt-1.5 bg-white border border-slate-200 rounded-xl shadow-xl z-50 overflow-hidden">
 <div className="flex items-center gap-2 px-3 py-2 border-b border-slate-100 ">
 <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
 <input
 type="text"
 autoFocus
 value={airportSearch}
 onChange={(e) => setAirportSearch(e.target.value)}
 placeholder="Search airport or city..."
 className="flex-1 text-xs text-slate-700 outline-none bg-transparent placeholder:text-slate-400"
 onClick={(e) => e.stopPropagation()}
 />
 </div>
 <ul className="max-h-48 overflow-y-auto py-1">
 {filteredAirports.length > 0 ? filteredAirports.map((apt) => (
 <li
 key={apt}
 className={`px-3.5 py-2 text-xs sm:text-sm cursor-pointer hover:bg-blue-50 hover:text-[#1D61F2] transition-colors ${
 apt === selectedAirport ? 'bg-blue-50 text-[#1D61F2] font-bold' : 'text-slate-700 '
 }`}
 onClick={() => { setSelectedAirport(apt); setAirportOpen(false); setAirportSearch(''); }}
 >
 {apt}
 </li>
 )) : (
 <li className="px-3 py-2 text-xs text-slate-500 text-center">No airports found</li>
 )}
 </ul>
 </div>
 )}
 </div>

 {/* Address with Google Places Autocomplete */}
 <div className="sm:col-span-2 lg:col-span-5">
 <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
 {airportTripType === 'airport_drop' ? 'Pickup Address / Locality' : 'Drop Address / Locality'}
 </label>
 <div className="bg-white rounded-xl p-3 border border-slate-200 hover:border-slate-300 focus-within:border-[#1D61F2] focus-within:ring-2 focus-within:ring-blue-500/15 transition flex items-center gap-2">
 <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
 <input
 ref={airportInputRef}
 id="airport-address-input"
 aria-label="Airport locality address"
 type="text"
 name="gorido_airport_locality_address"
 value={airportAddress}
 onChange={(e) => setAirportAddress(e.target.value)}
 onInput={(e) => setAirportAddress(e.target.value)}
 placeholder="Search address, hotel, or locality..."
 autoComplete="off"
 autoCorrect="off"
 spellCheck="false"
 className="w-full bg-transparent text-xs sm:text-sm font-medium text-slate-800 outline-none placeholder:text-slate-400"
 required
 />
 {airportAddress && (
 <button
 type="button"
 onClick={() => setAirportAddress('')}
 title="Clear address"
 className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer rounded transition shrink-0"
 >
 <X className="w-3.5 h-3.5" />
 </button>
 )}
 <button
 type="button"
 onClick={handleGetLocation}
 title="Detect my current location"
 className="p-1 text-blue-600 hover:text-blue-800 cursor-pointer rounded transition shrink-0"
 >
 <LocateFixed className="w-4 h-4" />
 </button>
 </div>
 </div>

 {/* Pickup Date */}
 <div className="sm:col-span-1 lg:col-span-6 relative z-20">
 <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
 Pickup Date
 </label>
 <div className="bg-white rounded-xl p-3 border border-slate-200 hover:border-slate-300 focus-within:border-[#1D61F2] focus-within:ring-2 focus-within:ring-blue-500/15 transition">
 <DatePicker value={pickupDate} onChange={setPickupDate} min={todayStr} icon={Calendar} />
 </div>
 </div>

 {/* Pickup Time */}
 <div className="sm:col-span-1 lg:col-span-6">
 <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
 Pickup Time
 </label>
 <div className="relative bg-white rounded-xl p-3 border border-slate-200 hover:border-slate-300 focus-within:border-[#1D61F2] focus-within:ring-2 focus-within:ring-blue-500/15 transition flex items-center">
 <Clock className="w-4 h-4 text-slate-400 shrink-0 mr-2" />
 <select
 value={pickupTime}
 onChange={(e) => setPickupTime(e.target.value)}
 className="w-full bg-transparent text-xs sm:text-sm font-semibold text-slate-800 outline-none cursor-pointer appearance-none pr-6"
 >
 {timeSlots.map((t) => (
 <option key={t} value={t} className=" ">{t}</option>
 ))}
 </select>
 <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 pointer-events-none shrink-0" />
 </div>
 <button
 type="button"
 onClick={() => window.dispatchEvent(new CustomEvent('open-quick-lead', { detail: { tripType: activeTab, pickupCity: selectedAirport || pickupLocation } }))}
 className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-[#1D61F2] text-xs font-bold transition border border-blue-200/60 shadow-2xs cursor-pointer"
 >
 <Sparkles className="w-3.5 h-3.5 text-amber-500" />
 <span>Quick Lead Quote</span>
 </button>
 </div>
 </div>
 ) : (
 /* ================= INTERCITY / ROUND-TRIP / HOURLY FIELDS ================= */
 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 sm:gap-3.5">
 {/* Pickup City / Location with Google Places Autocomplete */}
 <div className="sm:col-span-1 lg:col-span-3">
 <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
 Pickup City / Location
 </label>
 <div className="relative bg-white rounded-xl p-3 border border-slate-200 hover:border-slate-300 focus-within:border-[#1D61F2] focus-within:ring-2 focus-within:ring-blue-500/15 transition flex items-center gap-2">
 <MapPin className="w-4 h-4 text-[#1D61F2] shrink-0" />
 <input
 ref={pickupInputRef}
 id="pickup-city-input"
 aria-label="Pickup city or location"
 type="text"
 name="gorido_pickup_city"
 value={pickupLocation}
 onChange={(e) => setPickupLocation(e.target.value)}
 onInput={(e) => setPickupLocation(e.target.value)}
 placeholder="Type pickup city or area (e.g. Delhi, Gurgaon)..."
 autoComplete="off"
 className="w-full bg-transparent text-xs sm:text-sm font-semibold text-slate-900 outline-none placeholder:font-normal placeholder:text-slate-400"
 required
 />
 </div>
 </div>

 {/* Destination City / Hourly Duration with Google Places Autocomplete */}
 <div className="sm:col-span-1 lg:col-span-3 relative">
 <div className="flex items-center justify-between mb-1">
 <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500">
 {activeTab === 'local_hourly' ? 'Rental Package' : 'Destination City'}
 </label>
 {activeTab !== 'local_hourly' && (
 <button
 type="button"
 onClick={handleSwapLocations}
 title="Swap pickup & destination"
 className="inline-flex items-center gap-1 text-[11px] font-semibold text-blue-600 hover:text-blue-800 cursor-pointer px-2 py-2 -my-2 -mr-2"
 >
 <ArrowLeftRight className="w-3 h-3" />
 <span>Swap</span>
 </button>
 )}
 </div>

 <div className="relative bg-white rounded-xl p-3 border border-slate-200 hover:border-slate-300 focus-within:border-[#1D61F2] focus-within:ring-2 focus-within:ring-blue-500/15 transition flex items-center gap-2">
 {activeTab === 'local_hourly' ? (
 <>
 <Clock className="w-4 h-4 text-amber-600 shrink-0" />
 <select
 id="hourly-package-select"
 aria-label="Select hourly rental package"
 value={hourlyPackage}
 onChange={(e) => setHourlyPackage(e.target.value)}
 className="w-full bg-transparent text-xs sm:text-sm font-semibold text-slate-900 outline-none cursor-pointer appearance-none pr-6"
 >
 <option value="8hr80km" className=" ">Up to 8 Hours / 80 KM</option>
 <option value="12hr120km" className=" ">Up to 12 Hours / 120 KM</option>
 <option value="fullday300km" className=" ">Full Day / 300 KM</option>
 </select>
 <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 pointer-events-none" />
 </>
 ) : (
 <>
 <MapPin className="w-4 h-4 text-[#1D61F2] shrink-0" />
 <input
 ref={dropInputRef}
 id="destination-city-input"
 aria-label="Destination city or location"
 type="text"
 name="gorido_drop_city"
 value={dropLocation}
 onChange={(e) => setDropLocation(e.target.value)}
 onInput={(e) => setDropLocation(e.target.value)}
 placeholder="Type destination city (e.g. Jaipur, Agra)..."
 autoComplete="off"
 className="w-full bg-transparent text-xs sm:text-sm font-semibold text-slate-900 outline-none placeholder:font-normal placeholder:text-slate-400"
 required
 />
 </>
 )}
 </div>
 </div>

 {/* Pickup Date */}
 <div className="sm:col-span-1 lg:col-span-3 relative z-20">
 <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
 Pickup Date
 </label>
 <div className="relative bg-white rounded-xl p-3 border border-slate-200 hover:border-slate-300 focus-within:border-[#1D61F2] focus-within:ring-2 focus-within:ring-blue-500/15 transition">
 <DatePicker value={pickupDate} onChange={setPickupDate} min={todayStr} icon={Calendar} />
 </div>
 </div>

 {/* Return Date (for Round Trip) or Pickup Time */}
 <div className="sm:col-span-1 lg:col-span-3 relative z-20">
 <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1">
 {activeTab === 'outstation_roundtrip' ? 'Return Date' : 'Pickup Time'}
 </label>
 <div className="relative bg-white rounded-xl p-3 border border-slate-200 hover:border-slate-300 focus-within:border-[#1D61F2] focus-within:ring-2 focus-within:ring-blue-500/15 transition flex items-center gap-2">
 {activeTab === 'outstation_roundtrip' ? (
 <DatePicker value={returnDate} onChange={setReturnDate} min={pickupDate || todayStr} icon={RotateCw} align="right" />
 ) : (
 <>
 <Clock className="w-4 h-4 text-slate-400 shrink-0" />
 <select
 value={pickupTime}
 onChange={(e) => setPickupTime(e.target.value)}
 className="w-full bg-transparent text-xs sm:text-sm font-semibold text-slate-900 outline-none cursor-pointer appearance-none pr-6"
 >
 {timeSlots.map((t) => (
 <option key={t} value={t} className=" ">{t}</option>
 ))}
 </select>
 <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 pointer-events-none" />
 </>
 )}
 </div>
 <div className="mt-2 flex items-center justify-start sm:justify-end">
 <button
 type="button"
 onClick={() => window.dispatchEvent(new CustomEvent('open-quick-lead', { detail: { tripType: activeTab, pickupCity: pickupLocation } }))}
 className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-[#1D61F2] text-xs font-bold transition border border-blue-200/60 shadow-2xs cursor-pointer"
 >
 <Sparkles className="w-3.5 h-3.5 text-amber-500" />
 <span>Quick Lead Quote</span>
 </button>
 </div>
 </div>
 </div>
 )}
 </form>

 {/* Bottom Action Row: Trust Indicators + Action Button */}
 <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
 <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 sm:gap-5 text-xs text-slate-600">
 <div className="flex items-center gap-1.5 font-medium">
 <ShieldCheck className="w-4 h-4 text-[#1D61F2] shrink-0" />
 <span>Transparent Per-KM Fares</span>
 </div>
 <div className="hidden lg:flex items-center gap-2 pl-3 border-l border-slate-200">
                <span className="text-[11px] text-slate-500 font-medium">Safe Payments:</span>
                <PaymentLogosStrip />
              </div>
 </div>

 <div className="flex flex-col sm:flex-row items-center gap-2.5 w-full sm:w-auto">
 <button
 type="button"
 onClick={() => window.dispatchEvent(new CustomEvent('open-quick-lead', { detail: { tripType: activeTab, pickupCity: pickupLocation } }))}
 className="w-full sm:w-auto px-4 py-3.5 bg-blue-50 hover:bg-blue-100 text-[#1D61F2] rounded-xl font-bold border border-blue-200/80 transition-all flex items-center justify-center gap-1.5 cursor-pointer text-xs sm:text-sm shadow-2xs"
 >
 <Sparkles className="w-4 h-4 text-amber-500" />
 <span>Quick Lead Quote</span>
 </button>

 <button
 type="submit"
 id="hero-search-cabs-btn"
 aria-label="Search available cabs with driver"
 form="hero-booking-form"
 className="w-full sm:w-auto px-8 py-3.5 bg-[#1D61F2] hover:bg-blue-700 active:scale-[0.99] text-white rounded-xl font-bold shadow-md shadow-blue-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0"
 >
 <span className="text-sm sm:text-base font-extrabold">Search Available Cabs</span>
 <ArrowRight className="w-4 h-4" />
 </button>
 </div>
 </div>
 </div>
 </div>
 </MotionDiv>
 </div>
 </div>
 );
};

export default Hero;
