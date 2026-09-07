import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Route,
  RotateCw,
  Clock,
  PlaneTakeoff,
  Plane,
  MapPin,
  Navigation,
  Calendar,
  ArrowRight,
  ShieldCheck,
  Users,
  Headphones,
  ArrowLeftRight,
  Search,
  LocateFixed,
  ChevronDown,
  Sparkles,
  Tag,
  Zap,
  Car,
  KeyRound,
  Star,
  Target,
} from 'lucide-react';
import { assets, cityList, airportList } from '../assets/assets';
import { useAppContext } from '../context/AppContext';

const MotionDiv = motion.div;

const tabOptions = [
  { id: 'outstation_oneway', label: 'Outstation One-Way', Icon: Car },
  { id: 'outstation_roundtrip', label: 'Outstation Round-Trip', Icon: RotateCw },
  { id: 'local_hourly', label: 'Hourly Rentals', Icon: Clock },
  { id: 'airport_transfer', label: 'Airport Transfers', Icon: Plane },
];

const timeSlots = [
  '12:00 AM', '12:30 AM', '01:00 AM', '01:30 AM', '02:00 AM', '02:30 AM', '03:00 AM', '03:30 AM',
  '04:00 AM', '04:30 AM', '05:00 AM', '05:30 AM', '06:00 AM', '06:30 AM', '07:00 AM', '07:30 AM',
  '08:00 AM', '08:30 AM', '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '01:00 PM', '01:16 PM', '01:30 PM', '02:00 PM', '02:30 PM', '03:00 PM',
  '03:30 PM', '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM', '06:00 PM', '06:30 PM', '07:00 PM',
  '07:30 PM', '08:00 PM', '08:30 PM', '09:00 PM', '09:30 PM', '10:00 PM', '10:30 PM', '11:00 PM', '11:30 PM'
];

const Hero = () => {
  const navigate = useNavigate();
  const { setBookingDraft } = useAppContext();

  const [activeTab, setActiveTab] = useState('outstation_oneway');
  const [airportTripType, setAirportTripType] = useState('airport_drop');
  const [airportAddress, setAirportAddress] = useState('');
  const [selectedAirport, setSelectedAirport] = useState(airportList[0] || 'Delhi IGI T3');
  const [airportOpen, setAirportOpen] = useState(false);
  const [airportSearch, setAirportSearch] = useState('');
  const [pickupLocation, setPickupLocation] = useState('Delhi NCR');
  const [dropLocation, setDropLocation] = useState('Jaipur');
  const [hourlyPackage, setHourlyPackage] = useState('8hr80km');
  const [pickupDate, setPickupDate] = useState(new Date().toISOString().split('T')[0]);
  const [returnDate, setReturnDate] = useState(new Date(Date.now() + 86400000).toISOString().split('T')[0]);
  const [pickupTime, setPickupTime] = useState('01:16 PM');
  const airportDropdownRef = useRef(null);

  const todayStr = new Date().toISOString().split('T')[0];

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
        () => {
          setAirportAddress('Current Location (GPS)');
        },
        () => {
          setAirportAddress('Pune, Maharashtra');
        }
      );
    } else {
      setAirportAddress('Pune, Maharashtra');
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
    
    let finalPickup = pickupLocation;
    let finalDrop = dropLocation;

    if (activeTab === 'airport_transfer') {
      if (airportTripType === 'airport_drop') {
        finalPickup = airportAddress.trim() || 'City Area';
        finalDrop = selectedAirport;
      } else {
        finalPickup = selectedAirport;
        finalDrop = airportAddress.trim() || 'City Area';
      }
    } else if (activeTab === 'local_hourly') {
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
      returnDate: (activeTab === 'outstation_roundtrip') ? returnDate : pickupDate,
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
      returnDate: (activeTab === 'outstation_roundtrip') ? returnDate : pickupDate,
      pickupTime,
    }).toString();

    navigate(`/booking?${query}`);
    window.scrollTo(0, 0);
  };

  return (
    <div id="hero" className="relative overflow-hidden pt-8 pb-14 sm:pt-12 sm:pb-20 border-b border-borderColor/50 bg-white">
      
      {/* Full Background Luxury Car Image on the Right Half (Edge-to-Edge) */}
      <div className="absolute top-0 right-0 w-full lg:w-[62%] xl:w-[58%] 2xl:w-[56%] h-[380px] sm:h-[460px] lg:h-[520px] pointer-events-none select-none z-0 overflow-hidden">
        <img
          src={assets.hero_luxury_sedan}
          alt="GoRido Luxury Rides"
          className="w-full h-full object-cover object-center lg:object-right-center opacity-40 sm:opacity-75 lg:opacity-100 transition-opacity duration-300"
        />
        {/* Horizontal Gradient Mask on Desktop: Blends into solid white on the left for maximum headline contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 via-25% to-transparent hidden lg:block" />
        {/* Strong high-contrast protective gradient on mobile/tablet so text remains 100% crisp and readable */}
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white/95 via-45% to-white lg:hidden" />
        {/* Bottom fade blending seamlessly into the booking card area */}
        <div className="absolute bottom-0 inset-x-0 h-28 bg-gradient-to-t from-white via-white/80 to-transparent" />
      </div>

      {/* Soft Blue Circular Radial Glow Accent in Top-Right Corner */}
      <div className="absolute -top-16 -right-16 w-[450px] sm:w-[650px] h-[450px] sm:h-[650px] rounded-full bg-gradient-to-bl from-blue-500/25 via-sky-400/15 to-transparent blur-3xl pointer-events-none z-0" />
      <div className="absolute top-0 left-1/4 -translate-x-1/2 w-96 h-96 bg-primary/10 blur-3xl z-0 rounded-full pointer-events-none" />

      {/* Main Container */}
      <div className="relative z-10 px-4 sm:px-6 md:px-10 lg:px-12 xl:px-16 2xl:px-20 max-w-[1540px] mx-auto w-full">
        
        {/* ================= TOP SECTION: Headline (Left) & Full Background Car Viewport (Right) ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-2 sm:pt-4 min-h-[220px] sm:min-h-[300px]">
          
          {/* Left Column: Eyebrow + Headline + Subtitle + 3 Feature Pills */}
          <div className="lg:col-span-7 xl:col-span-6 text-center lg:text-left">
            <MotionDiv
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-600 text-xs font-semibold tracking-wide shadow-2xs mb-4"
            >
              <Star className="w-3.5 h-3.5 text-blue-600" />
              <span>Trusted by 10,000+ Happy Customers</span>
            </MotionDiv>

            <MotionDiv
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.14] sm:leading-[1.16]">
                Seamless Rides,<br />
                <span className="text-[#1D61F2]">Transparent Pricing.</span>
              </h1>
            </MotionDiv>

            <MotionDiv
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <p className="mt-3.5 sm:mt-4 text-slate-700 sm:text-slate-600 font-medium sm:font-normal text-sm sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
                Book one-way outstation cabs, hourly city rentals, and airport transfers with verified polite chauffeurs and zero hidden charges.
              </p>
            </MotionDiv>

            {/* 3 Feature Pills Matching Reference Image */}
            <MotionDiv
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3.5 mt-5"
            >
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-50/95 text-blue-700 text-xs font-semibold border border-blue-200/80 shadow-2xs">
                <span className="w-4 h-4 rounded-full bg-[#1D61F2] text-white flex items-center justify-center text-[10px] font-bold">✓</span>
                <span>Verified Chauffeurs</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-50/95 text-emerald-800 text-xs font-semibold border border-emerald-200/80 shadow-2xs">
                <Tag className="w-3.5 h-3.5 text-emerald-600" />
                <span>Zero Hidden Charges</span>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-purple-50/95 text-purple-800 text-xs font-semibold border border-purple-200/80 shadow-2xs">
                <Zap className="w-3.5 h-3.5 text-purple-600" />
                <span>Instant Confirmation</span>
              </div>
            </MotionDiv>
          </div>

          {/* Right Column: Floating Safe & Reliable Badge over the background car view */}
          <div className="hidden sm:flex lg:col-span-5 xl:col-span-6 relative h-full min-h-[80px] lg:min-h-[260px] items-start justify-end pointer-events-none">
            <div className="absolute top-0 right-0 sm:top-2 sm:right-2 z-20 flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-white/95 backdrop-blur-md border border-slate-100/90 shadow-xl text-xs font-bold text-slate-800 pointer-events-auto">
              <div className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-[#1D61F2]" />
              </div>
              <div className="leading-tight text-left">
                <div className="text-slate-900 font-extrabold text-[12px] sm:text-[13px]">Safe. Reliable.</div>
                <div className="text-slate-500 text-[10px] sm:text-[11px] font-medium">On-Time.</div>
              </div>
            </div>
          </div>
        </div>

        {/* ================= BOTTOM SECTION: Wide Floating Booking Card ================= */}
        <MotionDiv
          id="booking-engine"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="scroll-mt-24 mt-8 sm:mt-10 bg-white rounded-3xl shadow-[0_20px_50px_-12px_rgba(15,23,42,0.12),0_4px_16px_rgba(15,23,42,0.04)] border border-slate-200/90 overflow-hidden"
        >
          {/* Main Card Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Left Sidebar: Vertical Service Tabs */}
            <div className="lg:col-span-3 bg-slate-50/70 p-3 sm:p-4 border-b lg:border-b-0 lg:border-r border-slate-200/70 flex flex-row lg:flex-col gap-1.5 overflow-x-auto lg:overflow-visible">
              {tabOptions.map((tab) => {
                const isSelected = activeTab === tab.id;
                const IconComp = tab.Icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 lg:flex-none flex items-center gap-3 px-4 py-3.5 rounded-2xl text-xs sm:text-sm font-bold transition-all cursor-pointer whitespace-nowrap text-left ${
                      isSelected
                        ? 'bg-[#1D61F2] text-white shadow-md shadow-blue-600/25'
                        : 'text-slate-700 hover:text-slate-950 hover:bg-white/80'
                    }`}
                  >
                    <IconComp className={`w-4 h-4 shrink-0 ${isSelected ? 'text-white' : 'text-slate-500'}`} />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Right Form Area */}
            <div className="lg:col-span-9 p-5 sm:p-6 flex flex-col justify-between gap-5 sm:gap-6">
              
              {/* Form Input Fields */}
              <form onSubmit={handleSearch} id="hero-booking-form">
                {activeTab === 'airport_transfer' ? (
                  /* ================= 1. AIRPORT TRANSFER FIELDS ================= */
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5">
                    {/* TRIP Dropdown */}
                    <div className="sm:col-span-1 lg:col-span-2">
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                        TRIP
                      </label>
                      <div className="relative bg-white rounded-2xl p-3 border border-slate-200/90 shadow-2xs hover:border-slate-300 focus-within:border-[#1D61F2] focus-within:ring-2 focus-within:ring-blue-500/20 transition flex items-center justify-between">
                        <select
                          value={airportTripType}
                          onChange={(e) => setAirportTripType(e.target.value)}
                          className="w-full bg-transparent text-xs sm:text-sm font-semibold text-slate-800 outline-none cursor-pointer pr-5 appearance-none"
                        >
                          <option value="airport_drop">Airport Drop</option>
                          <option value="airport_pickup">Airport Pickup</option>
                        </select>
                        <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 pointer-events-none" />
                      </div>
                    </div>

                    {/* PICKUP/DROP ADDRESS with Search & GPS icon */}
                    <div className="sm:col-span-1 lg:col-span-3">
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                        {airportTripType === 'airport_drop' ? 'PICKUP ADDRESS' : 'DROP ADDRESS'}
                      </label>
                      <div className="bg-white rounded-2xl p-3 border border-slate-200/90 shadow-2xs hover:border-slate-300 focus-within:border-[#1D61F2] focus-within:ring-2 focus-within:ring-blue-500/20 transition flex items-center gap-2">
                        <Search className="w-4 h-4 text-slate-400 shrink-0" />
                        <input
                          type="text"
                          value={airportAddress}
                          onChange={(e) => setAirportAddress(e.target.value)}
                          placeholder="Area, city, or PIN (e.g. 4...)"
                          className="w-full bg-transparent text-xs sm:text-sm font-medium text-slate-800 outline-none placeholder:text-slate-400"
                          required
                        />
                        <button
                          type="button"
                          onClick={handleGetLocation}
                          title="Detect my current location"
                          className="p-0.5 text-blue-600 hover:text-blue-800 cursor-pointer rounded transition"
                        >
                          <LocateFixed className="w-4 h-4 shrink-0" />
                        </button>
                      </div>
                    </div>

                    {/* AIRPORT / TERMINAL – custom searchable dropdown */}
                    <div className="sm:col-span-1 lg:col-span-3 relative" ref={airportDropdownRef}>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                        AIRPORT / TERMINAL
                      </label>
                      {/* Trigger button */}
                      <div
                        className="bg-white rounded-2xl p-3 border border-slate-200/90 shadow-2xs hover:border-slate-300 transition flex items-center gap-2 cursor-pointer select-none"
                        style={airportOpen ? { borderColor: '#1D61F2', boxShadow: '0 0 0 2px rgba(29,97,242,0.18)' } : {}}
                        onClick={() => { setAirportOpen((o) => !o); setAirportSearch(''); }}
                      >
                        <Plane className="w-4 h-4 text-[#1D61F2] shrink-0" />
                        <span className="flex-1 text-xs sm:text-sm font-medium text-slate-800 truncate">
                          {selectedAirport || 'Select airport / terminal'}
                        </span>
                        <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${airportOpen ? 'rotate-180' : ''}`} />
                      </div>

                      {/* Dropdown panel */}
                      {airportOpen && (
                        <div className="absolute top-full left-0 right-0 mt-1.5 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 overflow-hidden">
                          {/* Search box */}
                          <div className="flex items-center gap-2 px-3 py-2.5 border-b border-slate-100">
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
                          {/* List */}
                          <ul className="max-h-52 overflow-y-auto py-1">
                            {filteredAirports.length > 0 ? filteredAirports.map((apt) => (
                              <li
                                key={apt}
                                className={`px-4 py-2.5 text-xs sm:text-sm cursor-pointer hover:bg-blue-50 hover:text-[#1D61F2] transition-colors ${
                                  apt === selectedAirport ? 'bg-blue-50 text-[#1D61F2] font-bold' : 'text-slate-700'
                                }`}
                                onClick={() => { setSelectedAirport(apt); setAirportOpen(false); setAirportSearch(''); }}
                              >
                                {apt}
                              </li>
                            )) : (
                              <li className="px-4 py-3 text-xs text-slate-400 text-center">No airports found</li>
                            )}
                          </ul>
                        </div>
                      )}
                    </div>

                    {/* PICKUP DATE */}
                    <div className="sm:col-span-1 lg:col-span-2">
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                        PICKUP DATE
                      </label>
                      <div className="bg-white rounded-2xl p-3 border border-slate-200/90 shadow-2xs hover:border-slate-300 focus-within:border-[#1D61F2] focus-within:ring-2 focus-within:ring-blue-500/20 transition flex items-center gap-2">
                        <input
                          type="date"
                          min={todayStr}
                          value={pickupDate}
                          onChange={(e) => setPickupDate(e.target.value)}
                          className="w-full bg-transparent text-xs sm:text-sm font-semibold text-slate-800 outline-none cursor-pointer"
                          required
                        />
                      </div>
                    </div>

                    {/* PICKUP TIME */}
                    <div className="sm:col-span-1 lg:col-span-2">
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                        TIME
                      </label>
                      <div className="relative bg-white rounded-2xl p-3 border border-slate-200/90 shadow-2xs hover:border-slate-300 focus-within:border-[#1D61F2] focus-within:ring-2 focus-within:ring-blue-500/20 transition flex items-center min-w-0">
                        <Clock className="w-4 h-4 text-slate-500 shrink-0 mr-2" />
                        <select
                          value={pickupTime}
                          onChange={(e) => setPickupTime(e.target.value)}
                          className="w-full bg-transparent text-xs sm:text-sm font-semibold text-slate-800 outline-none cursor-pointer appearance-none pr-6 min-w-0"
                        >
                          {timeSlots.map((t) => (
                            <option key={t} value={t}>{t}</option>
                          ))}
                        </select>
                        <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 pointer-events-none shrink-0" />
                      </div>
                    </div>
                  </div>
                ) : (
                  /* ================= 2. OUTSTATION / LOCAL FIELDS (4 Balanced Columns) ================= */
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
                    {/* PICKUP CITY */}
                    <div className="w-full">
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                        PICKUP CITY
                      </label>
                      <div className="relative bg-white rounded-2xl p-3.5 border border-slate-200/90 shadow-2xs hover:border-slate-300 focus-within:border-[#1D61F2] focus-within:ring-2 focus-within:ring-blue-500/20 transition flex items-center">
                        <MapPin className="w-4 h-4 text-[#1D61F2] shrink-0 mr-2.5" />
                        <select
                          value={pickupLocation}
                          onChange={(e) => setPickupLocation(e.target.value)}
                          className="w-full bg-transparent text-xs sm:text-sm font-semibold text-slate-900 outline-none cursor-pointer appearance-none pr-6"
                          required
                        >
                          {cityList.map((c) => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                        <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 pointer-events-none" />
                      </div>
                    </div>

                    {/* DESTINATION or RENTAL DURATION */}
                    <div className="w-full">
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                        {activeTab === 'local_hourly' ? 'DURATION' : 'DESTINATION'}
                      </label>
                      <div className="relative bg-white rounded-2xl p-3.5 border border-slate-200/90 shadow-2xs hover:border-slate-300 focus-within:border-[#1D61F2] focus-within:ring-2 focus-within:ring-blue-500/20 transition flex items-center">
                        {activeTab === 'local_hourly' ? (
                          <Clock className="w-4 h-4 text-amber-600 shrink-0 mr-2.5" />
                        ) : (
                          <MapPin className="w-4 h-4 text-[#1D61F2] shrink-0 mr-2.5" />
                        )}
                        {activeTab === 'local_hourly' ? (
                          <select
                            value={hourlyPackage}
                            onChange={(e) => setHourlyPackage(e.target.value)}
                            className="w-full bg-transparent text-xs sm:text-sm font-semibold text-slate-900 outline-none cursor-pointer appearance-none pr-6"
                          >
                            <option value="4hr40km">4 Hours / 40 KM</option>
                            <option value="8hr80km">8 Hours / 80 KM</option>
                            <option value="12hr120km">12 Hours / 120 KM</option>
                          </select>
                        ) : (
                          <select
                            value={dropLocation}
                            onChange={(e) => setDropLocation(e.target.value)}
                            className="w-full bg-transparent text-xs sm:text-sm font-semibold text-slate-900 outline-none cursor-pointer appearance-none pr-6"
                            required
                          >
                            {cityList.filter(c => c !== pickupLocation).map((c) => (
                              <option key={c} value={c}>{c}</option>
                            ))}
                          </select>
                        )}
                        <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 pointer-events-none" />
                      </div>
                    </div>

                    {/* PICKUP DATE */}
                    <div className="w-full">
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                        PICKUP DATE
                      </label>
                      <div className="relative bg-white rounded-2xl p-3.5 border border-slate-200/90 shadow-2xs hover:border-slate-300 focus-within:border-[#1D61F2] focus-within:ring-2 focus-within:ring-blue-500/20 transition flex items-center">
                        <Calendar className="w-4 h-4 text-slate-500 shrink-0 mr-2.5" />
                        <input
                          type="date"
                          min={todayStr}
                          value={pickupDate}
                          onChange={(e) => setPickupDate(e.target.value)}
                          className="w-full bg-transparent text-xs sm:text-sm font-semibold text-slate-900 outline-none cursor-pointer"
                          required
                        />
                      </div>
                    </div>

                    {/* PICKUP TIME / RETURN DATE */}
                    <div className="w-full">
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                        {activeTab === 'outstation_roundtrip' ? 'RETURN DATE' : 'PICKUP TIME'}
                      </label>
                      <div className="relative bg-white rounded-2xl p-3.5 border border-slate-200/90 shadow-2xs hover:border-slate-300 focus-within:border-[#1D61F2] focus-within:ring-2 focus-within:ring-blue-500/20 transition flex items-center">
                        {activeTab === 'outstation_roundtrip' ? (
                          <RotateCw className="w-4 h-4 text-slate-500 shrink-0 mr-2.5" />
                        ) : (
                          <Clock className="w-4 h-4 text-slate-500 shrink-0 mr-2.5" />
                        )}
                        {activeTab === 'outstation_roundtrip' ? (
                          <input
                            type="date"
                            min={pickupDate || todayStr}
                            value={returnDate}
                            onChange={(e) => setReturnDate(e.target.value)}
                            className="w-full bg-transparent text-xs sm:text-sm font-semibold text-slate-900 outline-none cursor-pointer"
                            required
                          />
                        ) : (
                          <>
                            <select
                              value={pickupTime}
                              onChange={(e) => setPickupTime(e.target.value)}
                              className="w-full bg-transparent text-xs sm:text-sm font-semibold text-slate-900 outline-none cursor-pointer appearance-none pr-6"
                            >
                              {timeSlots.map((t) => (
                                <option key={t} value={t}>{t}</option>
                              ))}
                            </select>
                            <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 pointer-events-none" />
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </form>

              {/* Bottom Row: 3 Trust Badges (Left) + Find Available Cars Action Button (Right) */}
              <div className="pt-4 border-t border-slate-100/90 flex flex-col lg:flex-row items-center justify-between gap-5">
                
                {/* Left: 3 Trust Items */}
                <div className="flex flex-wrap items-center gap-6 sm:gap-8 text-left">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full border border-slate-300/80 flex items-center justify-center shrink-0">
                      <Target className="w-4 h-4 text-slate-700" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900">Free Cancellation</div>
                      <div className="text-[10px] sm:text-[11px] text-slate-500">Up to 24 hrs</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full border border-slate-300/80 flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-4 h-4 text-slate-700" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900">Best Price Guarantee</div>
                      <div className="text-[10px] sm:text-[11px] text-slate-500">On every booking</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-full border border-slate-300/80 flex items-center justify-center shrink-0">
                      <Headphones className="w-4 h-4 text-slate-700" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900">24/7 Customer Support</div>
                      <div className="text-[10px] sm:text-[11px] text-slate-500">Always here to help</div>
                    </div>
                  </div>
                </div>

                {/* Right: Big Action Button */}
                <button
                  type="submit"
                  form="hero-booking-form"
                  className="w-full lg:w-auto px-8 py-3.5 bg-[#1D61F2] hover:bg-blue-700 text-white rounded-2xl font-bold shadow-lg shadow-blue-600/30 active:scale-[0.99] transition-all flex flex-col items-center sm:items-start justify-center cursor-pointer shrink-0 text-left"
                >
                  <div className="flex items-center gap-2 text-sm sm:text-base font-extrabold text-white">
                    <span>Find Available Cars</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] sm:text-[11px] font-normal text-blue-100 opacity-90">Compare prices & book instantly</span>
                </button>

              </div>

            </div>

          </div>
        </MotionDiv>

      </div>
    </div>
  );
};

export default Hero;

