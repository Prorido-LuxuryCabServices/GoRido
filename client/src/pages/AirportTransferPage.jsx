import React, { useState, useMemo, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'react-hot-toast';
import {
  Plane,
  Radar,
  Shield,
  ShieldCheck,
  Clock,
  MapPin,
  LocateFixed,
  Calendar,
  CheckCircle2,
  ChevronRight,
  ChevronDown,
  ArrowRight,
  Phone,
  Car,
  Users,
  Luggage,
  Sparkles,
  Receipt,
  Building2,
  Search,
  Check,
  Star,
  Timer,
  Navigation,
  FileText,
  BadgeCheck,
  Compass,
  MessageCircle
} from 'lucide-react';
import SEO from '../components/SEO';
import ServiceBgPattern from '../components/ServiceBgPattern';
import { allAirportsData, getAirportsByRegion, searchAirports, mergeAirportsWithDb } from '../data/airportsData';
import { useAppContext } from '../context/AppContext';
import { ScrollBlurReveal, BlurRevealItem } from '../components/animations/ScrollBlurReveal';
import { CountUpNumber, LineMaskReveal, ShimmerText } from '../components/animations/TextAnimations';
import TiltCard from '../components/animations/TiltCard';
import RouteMapStory from '../components/RouteMapStory';

const AirportTransferPage = () => {
  const navigate = useNavigate();
  const { setBookingDraft, airports, cars } = useAppContext();

  // Booking Engine Form State
  const [tripType, setTripType] = useState('pickup'); // 'pickup' | 'drop'
  const [selectedAirportCode, setSelectedAirportCode] = useState('DEL');
  const [destinationAddress, setDestinationAddress] = useState('DLF CyberCity, Phase 2, Gurugram');
  const destinationInputRef = useRef(null);
  const [flightNumber, setFlightNumber] = useState('AI 102 (JFK to DEL)');
  const [date, setDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [time, setTime] = useState('18:30');

  // Directory Search & Region Filter
  const [activeRegion, setActiveRegion] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Merged airports with live DB charges & toll pricing
  const liveAirports = useMemo(() => {
    return mergeAirportsWithDb(allAirportsData, airports);
  }, [airports]);

  // Selected airport details
  const currentAirport = useMemo(() => {
    return liveAirports.find((a) => a.code === selectedAirportCode) || liveAirports[0];
  }, [liveAirports, selectedAirportCode]);

  // Accurate all-inclusive starting fare (Base + Toll + Airport Entry)
  const currentAirportTotalFare = useMemo(() => {
    const sedan = cars?.find((c) => c.category?.toLowerCase() === 'sedan');
    const base = sedan?.airport_base_price || 2985;
    const toll = Number(currentAirport?.toll_car_num) || 0;
    const entry = Number(currentAirport?.entry_fee_num) || 0;
    return base + toll + entry;
  }, [cars, currentAirport]);

  // All-inclusive fares per vehicle tier for the current airport
  const tierFares = useMemo(() => {
    const toll = Number(currentAirport?.toll_car_num) || 0;
    const entry = Number(currentAirport?.entry_fee_num) || 0;
    const sedanBase = cars?.find((c) => c.category?.toLowerCase() === 'sedan')?.airport_base_price || 2985;
    const suvBase = cars?.find((c) => c.category?.toLowerCase() === 'suv' || (c.seating_capacity || 4) === 6)?.airport_base_price || 3485;
    const innovaBase = cars?.find((c) => c.model?.toLowerCase().includes('innova'))?.airport_base_price || 3685;
    const luxuryBase = cars?.find((c) => c.category?.toLowerCase() === 'luxury')?.airport_base_price || 13185;

    return {
      sedan: sedanBase + toll + entry,
      suv: suvBase + toll + entry,
      innova: innovaBase + toll + entry,
      luxury: luxuryBase + toll + entry
    };
  }, [cars, currentAirport]);

  // Filtered Airports
  const filteredAirports = useMemo(() => {
    let list = liveAirports;
    if (activeRegion !== 'All') {
      list = list.filter((a) => a.region.toLowerCase() === activeRegion.toLowerCase());
    }
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (a) =>
          a.name.toLowerCase().includes(q) ||
          a.city.toLowerCase().includes(q) ||
          (a.code && a.code.toLowerCase().includes(q)) ||
          a.state.toLowerCase().includes(q)
      );
    }
    return list;
  }, [liveAirports, activeRegion, searchQuery]);

  // Handle Instant Booking Submission with tier and airport routing
  const handleBookingSubmit = (tierOrAirport) => {
    const tier = typeof tierOrAirport === 'string' ? tierOrAirport : undefined;
    const airportToBook = typeof tierOrAirport === 'object' && tierOrAirport?.code ? tierOrAirport : currentAirport;
    const apt = airportToBook || currentAirport;
    const pickupLoc = tripType === 'pickup' ? `${apt.name} (${apt.code})` : destinationAddress;
    const dropLoc = tripType === 'pickup' ? destinationAddress : `${apt.name} (${apt.code})`;

    setBookingDraft((prev) => ({
      ...prev,
      serviceType: 'airport_transfer',
      pickupLocation: pickupLoc,
      dropLocation: dropLoc,
      pickupDate: date,
      pickupTime: time,
      additionalRequirements: `Flight: ${flightNumber || 'Not specified'}`
    }));

    // Forward to /booking with query params in a new tab
    const query = {
      serviceType: 'airport_transfer',
      airportTripType: tripType === 'pickup' ? 'airport_pickup' : 'airport_drop',
      airport: `${apt.name} (${apt.code})`,
      airportAddress: destinationAddress,
      pickupLocation: pickupLoc,
      dropLocation: dropLoc,
      flight: flightNumber || '',
      date: date,
      time: time
    };
    if (tier) query.tier = tier;

    const params = new URLSearchParams(query);
    navigate(`/booking?${params.toString()}`);
    window.scrollTo(0, 0);
  };

  // Google Maps Places Autocomplete Integration on Drop/Pickup input
  useEffect(() => {
    let autocomplete = null;

    const initAutocomplete = () => {
      if (!destinationInputRef.current) return;
      if (!window.google || !window.google.maps || !window.google.maps.places) return;

      const options = {
        componentRestrictions: { country: 'in' },
        fields: ['formatted_address', 'geometry', 'name', 'address_components'],
      };

      try {
        autocomplete = new window.google.maps.places.Autocomplete(destinationInputRef.current, options);
        autocomplete.addListener('place_changed', () => {
          const place = autocomplete.getPlace();
          const address = place.formatted_address || place.name || destinationInputRef.current?.value;
          if (address) {
            setDestinationAddress(address);
          }
        });
      } catch (err) {
        console.warn('Google Places Autocomplete init error:', err);
      }
    };

    if (window.google?.maps?.places) {
      initAutocomplete();
    } else {
      let attempts = 0;
      const interval = setInterval(() => {
        attempts++;
        if (window.google?.maps?.places) {
          clearInterval(interval);
          initAutocomplete();
        } else if (attempts > 20) {
          clearInterval(interval);
        }
      }, 300);
      return () => clearInterval(interval);
    }

    return () => {
      if (window.google?.maps?.event && autocomplete) {
        window.google.maps.event.clearInstanceListeners(autocomplete);
      }
    };
  }, [tripType]);

  // GPS Geolocation Detector with reverse geocode
  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      toast.error('Geolocation is not supported by your browser');
      return;
    }
    toast.loading('Detecting your GPS location...', { id: 'geo-detect' });
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        if (window.google?.maps?.Geocoder) {
          const geocoder = new window.google.maps.Geocoder();
          geocoder.geocode(
            { location: { lat: latitude, lng: longitude } },
            (results, status) => {
              if (status === 'OK' && results && results[0]) {
                setDestinationAddress(results[0].formatted_address);
                toast.success('Location detected!', { id: 'geo-detect' });
              } else {
                setDestinationAddress(`${currentAirport.city || 'City Center'} (GPS Location)`);
                toast.success('Location coordinates saved!', { id: 'geo-detect' });
              }
            }
          );
        } else {
          setDestinationAddress(`${currentAirport.city || 'City Center'} (GPS Location)`);
          toast.success('Location coordinates saved!', { id: 'geo-detect' });
        }
      },
      (error) => {
        console.warn('Geolocation error:', error.message);
        toast.error('Location permission denied or unavailable. Please type your address.', { id: 'geo-detect' });
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  // Popular quick-select landmarks for the currently selected airport city
  const popularLocalities = useMemo(() => {
    const city = currentAirport?.city?.toLowerCase() || '';
    if (city.includes('kolkata')) return ['Park Street', 'New Town Eco Park', 'Salt Lake Sector V', 'Howrah Station', 'Alipore'];
    if (city.includes('delhi')) return ['Aerocity', 'DLF CyberCity Gurugram', 'Connaught Place', 'Noida Sector 62', 'South Extension'];
    if (city.includes('mumbai')) return ['Bandra Kurla Complex (BKC)', 'Nariman Point', 'Andheri East', 'Powai', 'Thane'];
    if (city.includes('bengaluru') || city.includes('bangalore')) return ['Whitefield', 'Electronic City', 'Indiranagar', 'Koramangala', 'Manyata Tech Park'];
    if (city.includes('hyderabad')) return ['HITEC City', 'Gachibowli', 'Banjara Hills', 'Jubilee Hills', 'Secunderabad'];
    if (city.includes('chennai')) return ['OMR IT Expressway', 'T. Nagar', 'Guindy', 'Adyar', 'Anna Nagar'];
    if (city.includes('pune')) return ['Hinjewadi IT Park', 'Koregaon Park', 'Viman Nagar', 'Magarpatta', 'Baner'];
    if (city.includes('dehradun')) return ['Rajpur Road', 'Clock Tower', 'Rishikesh Bypass', 'Mussoorie Diversion', 'ISBT'];
    return [`${currentAirport?.city || 'City'} Center`, 'Central Railway Station', 'Business District', 'IT Park'];
  }, [currentAirport]);

  return (
    <div className="min-h-screen bg-[#F8F9FF] text-[#0B1C30] relative overflow-clip font-sans selection:bg-blue-100 selection:text-blue-900">
      <SEO
        title="Executive Airport Cabs & Driver Transfers | GoRido"
        description="Luxury cab with driver airport transfers across 100+ major Indian airport hubs. Automated live flight delay tracking, 60-min free grace period, inside-terminal meet & greet, and transparent flat fares."
      />

      {/* Background Thematic Aviation Pattern & Glow */}
      <ServiceBgPattern patternType="airport" themeColor="blue-600" />

      {/* TOP TRUST STRIP */}
      <div className="relative z-10 bg-white/80 backdrop-blur-md border-b border-blue-100/80 py-2.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
          <div className="flex items-center gap-2">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="font-bold text-slate-800">4.9/5 Google Verified</span>
            <span className="text-slate-500 hidden sm:inline">(1,480+ Executive Reviews)</span>
          </div>

          <div className="hidden md:flex items-center gap-2 text-slate-600">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="font-semibold text-slate-700">5/5 AmbitionBox Excellence</span>
          </div>

          <div className="flex items-center gap-2 text-slate-700">
            <Clock className="w-3.5 h-3.5 text-[#1D61F2]" />
            <span className="font-medium">Available 24x7 (Night Bookings Too)</span>
          </div>

          <div className="hidden lg:flex items-center gap-2 text-slate-700 font-semibold">
            <ShieldCheck className="w-4 h-4 text-[#1D61F2]" />
            <span>On-Time Flight Guarantee</span>
          </div>
        </div>
      </div>

      {/* HERO SECTION: Editorial & Instant Fare Engine */}
      <section className="relative w-full overflow-hidden border-b border-blue-100/70">
        {/* Full-width Panoramic Modern Airplane Flying Background Image (Ultra-HD 2K) */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <img
            src="https://i.pinimg.com/originals/ca/ca/98/caca98f0598bb1190ab25019894c6069.jpg"
            alt="Modern Passenger Airliner Soaring Above Sunset Clouds"
            className="w-full h-full object-cover object-[center_35%] scale-100 opacity-95"
            onError={(e) => {
              e.currentTarget.src = 'https://i.pinimg.com/originals/17/45/98/17459866458409dbd5c669e243fd9bbb.jpg';
            }}
          />
          {/* High-visibility responsive contrast overlay:
              - Mobile & Tablet: soft translucent wash so dark text is 100% legible against sunset clouds
              - Desktop: pristine horizontal gradient that protects text on the left (col 1-7) while fading to clear transparency over the soaring airplane on the right (col 8-12)
          */}
          <div className="absolute inset-0 bg-white/85 sm:bg-white/80 lg:hidden" />
          <div className="absolute inset-0 hidden lg:block bg-gradient-to-r from-white via-white/85 via-50% to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#F8F9FF] via-transparent to-transparent" />
        </div>

        <div className="relative z-10 pt-10 pb-16 lg:pt-14 lg:pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Editorial, Open Stats & Frosted Terminal Hubs (Refined, light & elegant typography) */}
          <ScrollBlurReveal className="lg:col-span-7 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50/90 text-[#1D61F2] border border-blue-200/80 w-fit text-xs font-medium uppercase tracking-wider shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-[#1D61F2] animate-ping"></span>
              GoRido Premium Aviation Transit
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-800 tracking-tight leading-[1.2]">
              Executive Cab with Driver{' '}
              <ShimmerText gradient="from-[#1D61F2] via-sky-500 to-[#1D61F2]">
                Airport Transfers
              </ShimmerText>{' '}
              Across India
            </h1>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
              Seamless 24x7 curbside & tarmac connectivity across <strong className="text-slate-800 font-medium">100+ Indian airport hubs</strong>. Enjoy live flight tracking with our <strong className="text-blue-600 font-medium">60-minute complimentary grace period</strong>, inside-terminal personalized meet & greet, and crystal-clear flat fares spanning DEL, BOM, BLR, HYD, CCU, MAA, and more.
            </p>

            {/* Flight Shield Assurance Pills */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-2xs">
                <Radar className="w-4 h-4 text-[#1D61F2]" />
                <span className="text-xs font-medium text-slate-600">Live Flight Radar Sync</span>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-2xs">
                <BadgeCheck className="w-4 h-4 text-[#1D61F2]" />
                <span className="text-xs font-medium text-slate-600">Terminal Name Placard</span>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-2xs">
                <Receipt className="w-4 h-4 text-[#1D61F2]" />
                <span className="text-xs font-medium text-slate-600">Tolls & Parking Included</span>
              </div>
            </div>

            {/* Open KPI Stats Row */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200/80">
              <div>
                <p className="text-3xl sm:text-4xl font-semibold text-slate-800 tracking-tight">
                  <CountUpNumber value="60" duration={1.6} />
                  <span className="text-blue-600 text-2xl font-semibold">m</span>
                </p>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mt-1">Free Grace Buffer</p>
                <p className="text-[11px] text-slate-400 font-normal">Flight delay auto-adjusted</p>
              </div>
              <div>
                <p className="text-3xl sm:text-4xl font-semibold text-slate-800 tracking-tight">
                  <CountUpNumber value="100+" duration={1.6} />
                </p>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mt-1">Indian Terminals</p>
                <p className="text-[11px] text-slate-400 font-normal">T1, T2 & T3 gate coverage</p>
              </div>
              <div>
                <p className="text-3xl sm:text-4xl font-semibold text-slate-800 tracking-tight">
                  <CountUpNumber value="0" duration={1.2} />
                  <span className="text-blue-600 text-2xl font-semibold">₹</span>
                </p>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mt-1">Hidden Surcharges</p>
                <p className="text-[11px] text-slate-400 font-normal">All parking & tolls included</p>
              </div>
            </div>

            {/* Interactive Quick-Select Airport Route Chips */}
            <div className="flex flex-col gap-2.5 pt-2">
              <span className="text-xs font-medium uppercase tracking-wider text-slate-500 flex items-center gap-1.5">
                <Plane className="w-3.5 h-3.5 text-blue-600" />
                Quick Select Major Airport Hub:
              </span>
              <div className="flex flex-wrap gap-2">
                {[
                  { code: 'DEL', name: 'Delhi IGI' },
                  { code: 'BOM', name: 'Mumbai CSMIA' },
                  { code: 'BLR', name: 'Bengaluru Kempegowda' },
                  { code: 'HYD', name: 'Hyderabad RGI' },
                  { code: 'CCU', name: 'Kolkata Netaji' },
                  { code: 'MAA', name: 'Chennai Anna' }
                ].map((hub) => (
                  <button
                    key={hub.code}
                    type="button"
                    onClick={() => setSelectedAirportCode(hub.code)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer border ${
                      selectedAirportCode === hub.code
                        ? 'bg-[#1D61F2] text-white border-[#1D61F2] shadow-xs'
                        : 'bg-white/90 hover:bg-white text-slate-600 border-slate-200/90 hover:border-blue-400 shadow-2xs'
                    }`}
                  >
                    {hub.code} • {hub.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Executive Service Standards Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-xs font-normal text-slate-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Uniformed Driver with arrival terminal placard</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Luggage handling from carousel to boot</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Real-time aircraft tail tracking via radar</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Executive sanitized fleet with bottled water</span>
              </div>
            </div>
          </ScrollBlurReveal>

          {/* Right Column: Instant Airport Fare Engine Card */}
          <ScrollBlurReveal delay={0.15} className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-blue-100 shadow-xl relative" id="book-transfer">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
              <div>
                <h2 className="text-lg sm:text-xl font-semibold text-slate-800">Instant Airport Fare Engine</h2>
                <p className="text-xs text-slate-500 mt-0.5">Flat rate • Automated tail tracking</p>
              </div>
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#1D61F2] flex items-center justify-center">
                <Sparkles className="w-5 h-5" />
              </div>
            </div>

            {/* Tabs: Airport Pickup vs Airport Drop */}
            <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100/80 rounded-xl mb-5">
              <button
                type="button"
                onClick={() => setTripType('pickup')}
                className={`py-2 text-xs font-medium rounded-lg transition-all text-center cursor-pointer ${
                  tripType === 'pickup'
                    ? 'bg-[#1D61F2] text-white shadow-xs'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Airport Pickup
              </button>
              <button
                type="button"
                onClick={() => setTripType('drop')}
                className={`py-2 text-xs font-medium rounded-lg transition-all text-center cursor-pointer ${
                  tripType === 'drop'
                    ? 'bg-[#1D61F2] text-white shadow-xs'
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Airport Drop
              </button>
            </div>

            {/* Form Fields */}
            <div className="space-y-4">
              {/* Select Airport (all 100 airports) */}
              <div>
                <label className="block text-[11px] font-medium uppercase tracking-wider text-slate-500 mb-1.5">
                  Select Hub Airport ({allAirportsData.length} Pan-India Hubs)
                </label>
                <div className="relative">
                  <select
                    value={selectedAirportCode}
                    onChange={(e) => setSelectedAirportCode(e.target.value)}
                    className="w-full h-11 bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 pr-10 text-sm font-normal text-slate-700 outline-none focus:border-[#1D61F2] focus:ring-2 focus:ring-blue-100 transition appearance-none cursor-pointer"
                  >
                    {allAirportsData.map((apt) => (
                      <option key={apt.id} value={apt.code}>
                        {apt.city} ({apt.code}) — {apt.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-3.5 pointer-events-none" />
                </div>
              </div>

              {/* Destination Address with Google Maps Places Autocomplete */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                    {tripType === 'pickup' ? 'Drop Location (City / Hotel / Office)' : 'Pickup Location (City / Address)'}
                  </label>
                  <span className="text-[11px] font-medium text-blue-600 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-blue-600" /> Google Places
                  </span>
                </div>
                <div className="relative">
                  <input
                    ref={destinationInputRef}
                    type="text"
                    value={destinationAddress}
                    onChange={(e) => setDestinationAddress(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') e.preventDefault();
                    }}
                    placeholder={tripType === 'pickup' ? 'Search drop hotel, office, landmark, or address...' : 'Search pickup address, hotel, or city...'}
                    autoComplete="off"
                    className="w-full h-11 bg-slate-50/70 border border-slate-200 rounded-xl pl-3.5 pr-12 text-sm text-slate-700 outline-none focus:border-[#1D61F2] focus:ring-2 focus:ring-blue-100 transition"
                  />
                  <button
                    type="button"
                    onClick={handleDetectLocation}
                    title="Detect current GPS location"
                    className="absolute right-2.5 top-2.5 p-1 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition cursor-pointer"
                  >
                    <LocateFixed className="w-4 h-4" />
                  </button>
                </div>
                {/* Quick Landmark Chips */}
                {popularLocalities && popularLocalities.length > 0 && (
                  <div className="flex items-center gap-1.5 flex-wrap mt-2">
                    <span className="text-[10px] text-slate-400 font-medium uppercase">Popular:</span>
                    {popularLocalities.slice(0, 4).map((loc) => (
                      <button
                        key={loc}
                        type="button"
                        onClick={() => setDestinationAddress(loc)}
                        className="text-[11px] px-2.5 py-0.5 bg-slate-100 hover:bg-blue-50 hover:text-blue-600 text-slate-600 rounded-lg transition cursor-pointer font-normal border border-slate-200/60"
                      >
                        {loc}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Flight Number with Delay Shield Indicator */}
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="text-[11px] font-medium uppercase tracking-wider text-slate-500">
                    Flight Number
                  </label>
                  <span className="text-[11px] font-medium text-[#1D61F2] flex items-center gap-1">
                    <Shield className="w-3 h-3" /> Auto-Sync Delay Shield
                  </span>
                </div>
                <div className="relative">
                  <input
                    type="text"
                    value={flightNumber}
                    onChange={(e) => setFlightNumber(e.target.value)}
                    placeholder="e.g. AI-102, 6E-205, EK-510"
                    className="w-full h-11 bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 pr-10 text-sm text-slate-700 outline-none focus:border-[#1D61F2] focus:ring-2 focus:ring-blue-100 transition"
                  />
                  <Plane className="w-4 h-4 text-[#1D61F2] absolute right-3 top-3.5 pointer-events-none" />
                </div>
              </div>

              {/* Date & Time Row */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-wider text-slate-500 mb-1.5">
                    {tripType === 'pickup' ? 'Arrival Date' : 'Departure Date'}
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full h-11 bg-slate-50/70 border border-slate-200 rounded-xl px-3 text-sm text-slate-700 outline-none focus:border-[#1D61F2] focus:ring-2 focus:ring-blue-100 transition"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium uppercase tracking-wider text-slate-500 mb-1.5">
                    Scheduled Time
                  </label>
                  <input
                    type="time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full h-11 bg-slate-50/70 border border-slate-200 rounded-xl px-3 text-sm text-slate-700 outline-none focus:border-[#1D61F2] focus:ring-2 focus:ring-blue-100 transition"
                  />
                </div>
              </div>

              {/* Transparent Estimated Fare Card */}
              <div className="p-4 bg-blue-50/60 rounded-2xl border border-blue-200/60 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-medium uppercase tracking-wider text-slate-500 block">
                    Transparent Starting Fare
                  </span>
                  <span className="text-2xl font-bold text-slate-800">
                    ₹{currentAirportTotalFare.toLocaleString('en-IN')}
                  </span>
                </div>
                <div className="text-right">
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 bg-emerald-100/70 px-2 py-0.5 rounded-md">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    100% All-inclusive
                  </span>
                  <p className="text-[11px] text-slate-400 mt-1">
                    {currentAirport?.toll_car_num > 0 || currentAirport?.entry_fee_num > 0
                      ? `Includes ${currentAirport.toll_car_num ? `₹${currentAirport.toll_car_num} Toll` : ''} ${currentAirport.toll_car_num && currentAirport.entry_fee_num ? '& ' : ''}${currentAirport.entry_fee_num ? `₹${currentAirport.entry_fee_num} Airport Fee` : ''}`
                      : 'Tolls, Airport Parking, Fastag'}
                  </p>
                </div>
              </div>

              {/* Action Trigger */}
              <button
                type="button"
                onClick={() => handleBookingSubmit()}
                className="w-full h-12 bg-[#1D61F2] hover:bg-blue-700 text-white font-semibold text-sm tracking-wider uppercase rounded-xl transition-all shadow-md shadow-blue-500/25 flex items-center justify-center gap-2 cursor-pointer active:scale-[0.99]"
              >
                <span>Check Airport Cab Availability</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <p className="text-center text-xs text-slate-500 mt-4 leading-relaxed">
              Zero cancellation fee up to 2 hours prior to touchdown. Instant corporate GST invoice provided.
            </p>
          </ScrollBlurReveal>
        </div>
        </div>
      </section>

      {/* Journey story on the route map ("Book Your Cab Now" returns to the booking card above) */}
      <RouteMapStory bookingTargetId="book-transfer" />

      {/* 3-COLUMN BENTO EXECUTIVE ASSURANCE */}
      <section className="relative z-10 py-16 bg-white border-y border-blue-100/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollBlurReveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1D61F2] bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200/60 inline-block mb-2">
              Executive Assurance
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-800 tracking-tight">
              Designed for Frictionless Aviation Transitions
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Where traditional rideshare leaves you waiting curbside, GoRido synchronizes with airport flight towers.
            </p>
          </ScrollBlurReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <BlurRevealItem index={0} stagger={0.08} className="bg-slate-50/70 p-7 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col justify-between hover:border-blue-300 hover:bg-white transition-all duration-200">
              <div>
                <div className="w-12 h-12 rounded-xl bg-blue-100/70 text-[#1D61F2] flex items-center justify-center mb-5">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  Complimentary Flight Delay Shield
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Live radar telemetry monitors your incoming flight tail-number in real time. Driver dispatch times automatically adjust if you touch down early or endure air traffic delays—with <strong className="text-slate-900 font-semibold">zero surcharge for delayed flights</strong> and an included 60-minute holding grace window.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-200/60 flex items-center justify-between text-xs font-bold text-[#1D61F2] uppercase tracking-wider">
                <span>60-Min Grace Period</span>
                <Clock className="w-4 h-4" />
              </div>
            </BlurRevealItem>

            {/* Feature 2 */}
            <BlurRevealItem index={1} stagger={0.08} className="bg-slate-50/70 p-7 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col justify-between hover:border-blue-300 hover:bg-white transition-all duration-200">
              <div>
                <div className="w-12 h-12 rounded-xl bg-blue-100/70 text-[#1D61F2] flex items-center justify-center mb-5">
                  <BadgeCheck className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  Inside Terminal Name-Placard Meet & Greet
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Step off the baggage carousel directly into dedicated care. Your vetted, uniform-clad driver stands at the primary arrivals exit holding a personalized high-resolution name board, providing total porter luggage handling straight to the vehicle bay.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-200/60 flex items-center justify-between text-xs font-bold text-[#1D61F2] uppercase tracking-wider">
                <span>Porters & Tarmac Clearance</span>
                <Luggage className="w-4 h-4" />
              </div>
            </BlurRevealItem>

            {/* Feature 3 */}
            <BlurRevealItem index={2} stagger={0.08} className="bg-slate-50/70 p-7 rounded-2xl border border-slate-200/80 shadow-2xs flex flex-col justify-between hover:border-blue-300 hover:bg-white transition-all duration-200">
              <div>
                <div className="w-12 h-12 rounded-xl bg-blue-100/70 text-[#1D61F2] flex items-center justify-center mb-5">
                  <Receipt className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">
                  Transparent Airport Billing
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Never haggle or pay surprise terminal exit tolls. Tolls, airport parking fees, driver allowance, and GST are each itemized in your fare breakup before you book — no rainy-day or red-eye surge pricing.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-200/60 flex items-center justify-between text-xs font-bold text-[#1D61F2] uppercase tracking-wider">
                <span>No Surge Pricing</span>
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </BlurRevealItem>
          </div>
        </div>
      </section>

      {/* MAJOR AIRPORTS HUB SHOWCASE & 100-AIRPORT DIRECTORY */}
      <section className="relative z-10 py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="airports">
        {/* Section Header */}
        <ScrollBlurReveal className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-[#1D61F2] text-xs font-bold uppercase tracking-wider mb-2 border border-blue-200/60">
              <Plane className="w-3.5 h-3.5" />
              <span>Pan-India Aviation Ground Network</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-slate-800 tracking-tight">
              Serving 100+ Flight Hubs & VIP Terminals Across India
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-3xl">
              Precision terminal protocols, dedicated curbside driver staging bays, and inside-terminal concourse escorts across all major international and domestic commercial airports.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="px-3.5 py-1.5 bg-white border border-blue-200/70 rounded-full text-xs font-bold text-slate-800 shadow-2xs flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#1D61F2]"></span>
              <strong>100+</strong> Hub Airports Active
            </span>
            <span className="px-3.5 py-1.5 bg-slate-900 text-white rounded-full text-xs font-bold shadow-2xs">
              All-India Tourist Permit (AITP) Cleared
            </span>
          </div>
        </ScrollBlurReveal>

        {/* Operational Guarantees Banner */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
          <BlurRevealItem index={0} stagger={0.06} className="bg-white p-4 rounded-xl border border-slate-200/70 flex items-center gap-3 shadow-2xs">
            <Radar className="w-8 h-8 text-[#1D61F2] shrink-0" />
            <div>
              <p className="text-xs font-bold text-slate-900">Live Radar Telemetry</p>
              <p className="text-[11px] text-slate-500">Auto tail-tracking sync</p>
            </div>
          </BlurRevealItem>
          <BlurRevealItem index={1} stagger={0.06} className="bg-white p-4 rounded-xl border border-slate-200/70 flex items-center gap-3 shadow-2xs">
            <Timer className="w-8 h-8 text-[#1D61F2] shrink-0" />
            <div>
              <p className="text-xs font-bold text-slate-900">60-Min Grace Period</p>
              <p className="text-[11px] text-slate-500">Post-touchdown hold free</p>
            </div>
          </BlurRevealItem>
          <BlurRevealItem index={2} stagger={0.06} className="bg-white p-4 rounded-xl border border-slate-200/70 flex items-center gap-3 shadow-2xs">
            <BadgeCheck className="w-8 h-8 text-[#1D61F2] shrink-0" />
            <div>
              <p className="text-xs font-bold text-slate-900">In-Terminal Placard</p>
              <p className="text-[11px] text-slate-500">Baggage exit greeting</p>
            </div>
          </BlurRevealItem>
          <BlurRevealItem index={3} stagger={0.06} className="bg-white p-4 rounded-xl border border-slate-200/70 flex items-center gap-3 shadow-2xs">
            <Receipt className="w-8 h-8 text-[#1D61F2] shrink-0" />
            <div>
              <p className="text-xs font-bold text-slate-900">₹0 Toll & Parking</p>
              <p className="text-[11px] text-slate-500">Fastag & airport entry 100% bundled</p>
            </div>
          </BlurRevealItem>
        </div>

        {/* TOP 3 FEATURED TERMINAL SPOTLIGHTS (DEL, BOM, BLR) */}
        <div className="mb-16">
          <ScrollBlurReveal className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#1D61F2]" />
              <h3 className="text-xl font-extrabold text-slate-900">Featured Hub Spotlights & VIP Curbside Protocols</h3>
            </div>
            <span className="text-xs font-bold text-slate-500 hidden sm:inline">Priority VIP Driver Infrastructure</span>
          </ScrollBlurReveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {allAirportsData.filter((a) => a.featured).map((spot, spotIdx) => (
              <BlurRevealItem
                key={spot.id}
                index={spotIdx}
                stagger={0.08}
                className="w-full h-full"
              >
                <TiltCard
                  scale={1.025}
                  maxTilt={7}
                  innerClassName="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-sm hover:shadow-2xl hover:border-primary/40 transition-all duration-300 flex flex-col justify-between h-full"
                >
                  <div>
                    <div className="relative h-60 w-full overflow-hidden bg-slate-900">
                      <img
                        src={spot.image}
                        alt={`${spot.name} Terminal`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-900/20 to-transparent" />
                      <div className="absolute top-3 left-3 flex items-center gap-2">
                        <span className="bg-[#1D61F2] text-white font-black text-sm px-3 py-0.5 rounded-lg shadow-sm">
                          {spot.code}
                        </span>
                        <span className="bg-white/90 backdrop-blur-md text-slate-900 text-xs font-bold px-2.5 py-1 rounded-full border border-white/40">
                          {spot.city}
                        </span>
                      </div>
                      <div className="absolute top-3 right-3">
                        <span className="bg-slate-900/85 backdrop-blur-md text-amber-300 text-xs font-bold px-2.5 py-1 rounded-full border border-white/20 flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Verified Bay
                        </span>
                      </div>
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs">
                        <span className="font-semibold flex items-center gap-1">
                          <Timer className="w-3.5 h-3.5 text-blue-300" /> Gate-to-Car: <strong>{spot.gateToCar}</strong>
                        </span>
                        <span className="bg-white/20 backdrop-blur-md px-2 py-0.5 rounded text-[11px]">
                          {spot.pickupBay.split('&')[0]}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <h4 className="text-lg font-bold text-slate-900">{spot.name}</h4>
                        <p className="text-xs text-slate-500 mt-1">{spot.terminal}</p>

                        <div className="mt-4 space-y-2 text-xs text-slate-700 bg-slate-50 p-3.5 rounded-xl border border-slate-200/60">
                          <div className="flex items-start gap-2">
                            <MapPin className="w-3.5 h-3.5 text-[#1D61F2] shrink-0 mt-0.5" />
                            <span><strong>Pickup Bay:</strong> {spot.pickupBay}</span>
                          </div>
                          <div className="flex items-start gap-2">
                            <BadgeCheck className="w-3.5 h-3.5 text-[#1D61F2] shrink-0 mt-0.5" />
                            <span><strong>Inside Escort:</strong> {spot.insideEscort}</span>
                          </div>
                          <div className="flex items-start gap-2">
                            <Navigation className="w-3.5 h-3.5 text-[#1D61F2] shrink-0 mt-0.5" />
                            <span><strong>Express Routing:</strong> {spot.expressRouting}</span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">Flat Executive Rate</span>
                          <span className="text-xl font-extrabold text-slate-900">
                            ₹{spot.startingFare.toLocaleString()}{' '}
                            <span className="text-xs font-normal text-slate-500">all-incl.</span>
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleBookingSubmit(spot)}
                          className="bg-slate-900 hover:bg-[#1D61F2] text-white text-xs font-bold px-4 py-2.5 rounded-xl transition-all shadow-sm inline-flex items-center gap-1 cursor-pointer"
                        >
                          <span>Book {spot.code}</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </BlurRevealItem>
            ))}
          </div>
        </div>

        {/* EXPANDED 100-AIRPORT PAN-INDIA DIRECTORY (Interactive Filter & Search) */}
        <div>
          <ScrollBlurReveal className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#1D61F2] block mb-1">
                Complete Aviation Network
              </span>
              <h3 className="text-xl sm:text-2xl font-semibold text-slate-800">
                Pan-India Airport Terminal Bay Directory ({allAirportsData.length} Hubs)
              </h3>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by city, airport, code..."
                className="w-full h-10 pl-9 pr-3 text-xs bg-white border border-slate-200 rounded-xl outline-none focus:border-[#1D61F2] focus:ring-2 focus:ring-blue-100 shadow-2xs"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3 pointer-events-none" />
            </div>
          </ScrollBlurReveal>

          {/* Region Tabs */}
          <ScrollBlurReveal className="flex items-center gap-1.5 overflow-x-auto pb-3 mb-6 scrollbar-none">
            {['All', 'North', 'South', 'West', 'East', 'Central'].map((reg) => (
              <button
                key={reg}
                type="button"
                onClick={() => setActiveRegion(reg)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all shrink-0 cursor-pointer ${
                  activeRegion === reg
                    ? 'bg-[#1D61F2] text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:text-slate-900 border border-slate-200'
                }`}
              >
                {reg} {reg === 'All' ? `(${allAirportsData.length})` : ''}
              </button>
            ))}
          </ScrollBlurReveal>

          {/* Directory Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAirports.map((apt, aptIdx) => (
              <BlurRevealItem
                key={apt.id}
                index={aptIdx % 6}
                stagger={0.06}
                className="w-full h-full"
              >
                <TiltCard
                  scale={1.025}
                  maxTilt={7}
                  innerClassName="bg-white rounded-2xl border border-slate-200/80 shadow-2xs hover:border-[#1D61F2] hover:shadow-2xl transition-all duration-300 flex flex-col justify-between overflow-hidden group h-full"
                >
                  <div>
                    {/* Visual Header with Landmark/Airport Image and Badges */}
                    <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-slate-100">
                      <img
                        src={apt.image || 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=800'}
                        alt={`${apt.name} (${apt.code})`}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.src = 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=800';
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />

                      {/* Top Overlay Badges: Code & Gate-to-Car */}
                      <div className="absolute top-3 inset-x-3 flex items-center justify-between pointer-events-none">
                        <span className="font-extrabold text-xs text-white bg-[#1D61F2]/90 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/20 font-mono shadow-xs">
                          {apt.code}
                        </span>
                        <span className="text-[11px] font-bold text-white bg-slate-950/60 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/15 flex items-center gap-1.5 shadow-xs">
                          <Timer className="w-3 h-3 text-blue-400" /> {apt.gateToCar} to car
                        </span>
                      </div>

                      {/* Bottom Image Overlay: City & State */}
                      <div className="absolute bottom-3 left-3.5 right-3.5 text-white pointer-events-none">
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-300 block">
                          {apt.state}
                        </span>
                        <h3 className="text-lg font-bold leading-tight drop-shadow-sm text-white line-clamp-1">
                          {apt.city} • {apt.code}
                        </h3>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div className="p-5">
                      <h4 className="text-base font-bold text-slate-900 group-hover:text-[#1D61F2] transition line-clamp-1">
                        {apt.name}
                      </h4>
                      <p className="text-xs text-slate-500 mt-0.5 font-medium line-clamp-1">
                        {apt.city}, {apt.state} • {apt.terminal}
                      </p>

                      <div className="mt-3.5 space-y-1.5 text-xs text-slate-600 bg-slate-50 p-3.5 rounded-xl border border-slate-200/60">
                        <p className="leading-snug">
                          <strong className="text-slate-800">Curbside Bay:</strong> {apt.pickupBay}
                        </p>
                        <p className="leading-snug">
                          <strong className="text-slate-800">Routing:</strong> {apt.expressRouting}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer: Tariff & Action Button */}
                  <div className="px-5 pb-5 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase block">Starting Fare</span>
                      <span className="text-sm font-extrabold text-slate-900">
                        ₹{apt.startingFare.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleBookingSubmit(apt)}
                      className="text-xs font-bold text-[#1D61F2] hover:text-blue-800 inline-flex items-center gap-1 cursor-pointer group-hover:translate-x-1 transition-transform"
                    >
                      <span>Book {apt.code}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </TiltCard>
              </BlurRevealItem>
            ))}
          </div>
        </div>
      </section>

      {/* AIRPORT FLEET TIERS MATRIX */}
      <section className="relative z-10 py-16 bg-white border-y border-blue-100/80" id="fleet">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollBlurReveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1D61F2] bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200/60 inline-block mb-2">
              Executive Fleet Classification
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-800 tracking-tight">
              Transparent Pricing Tiers Across India
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              All-inclusive rates: No toll stops, no parking vouchers, complimentary bottled water, onboard high-speed Wi-Fi, and luggage assistance.
            </p>
          </ScrollBlurReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Tier 1: Prime Business Sedan */}
            <BlurRevealItem index={0} stagger={0.08} className="w-full h-full">
              <TiltCard
                scale={1.025}
                maxTilt={7}
                innerClassName="bg-slate-50/60 rounded-2xl p-6 border border-slate-200/80 flex flex-col justify-between hover:shadow-2xl hover:bg-white transition-all h-full"
              >
                <div>
                  <div className="h-36 rounded-xl overflow-hidden mb-4 bg-slate-100 relative">
                    <img
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuD0D4DB7OJGM06Sd5lggwZ38UKQQ9eD270Q81NSvYHyfHoNoKsRoN96WTgs5W_hJt8_-OE9alQujBTj1Jhon3wICT_FVkrSFFoQyNEpCVmVMaO4guiEmiKb3-yALH1A23mOgZe_PbvKlqmJyqzJy8TeIUFU8db-GVauxtYu_ri20SXRLpjLRDGmHxn0KH3-J3UvBZU2i2c0I7Vmy7Awh51WrfQZAosX1F9tJ6tNOomYFB--xfE7Hs3cnA"
                      alt="Prime Business Sedan"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-2 left-2 px-2 py-0.5 bg-slate-900/90 text-white rounded text-[10px] font-bold">
                      Class A
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">Prime Business Sedan</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Swift Dzire, Toyota Etios, Hyundai Aura</p>
                  <div className="mt-3 py-2 border-y border-slate-200/60 flex items-center justify-between text-xs text-slate-600 font-semibold">
                    <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5 text-[#1D61F2]" /> 4 Seats</span>
                    <span className="flex items-center gap-1"><Luggage className="w-3.5 h-3.5 text-[#1D61F2]" /> 2 Large Bags</span>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-xs text-slate-600">
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> Up to 50 km / 2 hr transfer</li>
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> Climate controlled AC</li>
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> Live GPS safety tracking</li>
                  </ul>
                </div>
                <div className="mt-6 pt-3 border-t border-slate-100">
                  <div className="flex items-baseline justify-between mb-3">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Starting Rate</span>
                    <span className="text-xl font-extrabold text-slate-900">₹{tierFares.sedan.toLocaleString('en-IN')}<span className="text-xs font-normal text-slate-500"> (All-incl.)</span></span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleBookingSubmit('sedan')}
                    className="w-full py-2.5 bg-white hover:bg-slate-900 hover:text-white text-slate-900 border border-slate-300 font-bold text-xs rounded-xl transition shadow-2xs cursor-pointer"
                  >
                    Select Sedan
                  </button>
                </div>
              </TiltCard>
            </BlurRevealItem>

            {/* Tier 2: Executive SUV / MPV */}
            <BlurRevealItem index={1} stagger={0.08} className="w-full h-full">
              <TiltCard
                scale={1.025}
                maxTilt={7}
                innerClassName="bg-white rounded-2xl p-6 border-2 border-[#1D61F2] shadow-md hover:shadow-2xl flex flex-col justify-between relative h-full"
              >
                <div className="absolute -top-3 right-5 bg-[#1D61F2] text-white px-3 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm z-20">
                  Most Popular
                </div>
                <div>
                  <div className="h-36 rounded-xl overflow-hidden mb-4 bg-slate-100 relative">
                    <img
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVOM9uBDy9vnslrqSfvzjRxssA4G1CtHUco66yo9vMnGaLczZZTyQMahpJUgj-4ow8n75RbHOc6AXPAnmuJPOmCMmD-pc2oXiSnZ16B_FIZcAHWfRyajm2iLWT6FNOfLH0uLFkSAqC5KyRs-UOW-kx_vNDk-2gI0wiFVkpI0dtUTD-rXJQpYeOwcHmIh-SQiJ8yoNdt7c1BRg34JiwolaZoHbSbwVtnHp5u1-ZL9DIXWEcpHASDF7L3w"
                      alt="Executive SUV MPV"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-2 left-2 px-2 py-0.5 bg-[#1D61F2] text-white rounded text-[10px] font-bold">
                      Executive
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">Executive SUV / MPV</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Toyota Innova Crysta, Maruti Ertiga, Carens</p>
                  <div className="mt-3 py-2 border-y border-slate-200/60 flex items-center justify-between text-xs text-slate-600 font-semibold">
                    <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5 text-[#1D61F2]" /> 6-7 Seats</span>
                    <span className="flex items-center gap-1"><Luggage className="w-3.5 h-3.5 text-[#1D61F2]" /> 4 Large Bags</span>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-xs text-slate-600">
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> Reclining captain armchairs</li>
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> Inside arrival placard greeting</li>
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> Fastag expressway priority</li>
                  </ul>
                </div>
                <div className="mt-6 pt-3 border-t border-slate-100">
                  <div className="flex items-baseline justify-between mb-3">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Starting Rate</span>
                    <span className="text-xl font-extrabold text-[#1D61F2]">₹{tierFares.suv.toLocaleString('en-IN')}<span className="text-xs font-normal text-slate-500"> (All-incl.)</span></span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleBookingSubmit('suv')}
                    className="w-full py-2.5 bg-[#1D61F2] hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition shadow-md cursor-pointer"
                  >
                    Select SUV / MPV
                  </button>
                </div>
              </TiltCard>
            </BlurRevealItem>

            {/* Tier 3: Luxury Driver Sedan */}
            <BlurRevealItem index={2} stagger={0.08} className="w-full h-full">
              <TiltCard
                scale={1.025}
                maxTilt={7}
                innerClassName="bg-slate-50/60 rounded-2xl p-6 border border-slate-200/80 flex flex-col justify-between hover:shadow-2xl hover:bg-white transition-all h-full"
              >
                <div>
                  <div className="h-36 rounded-xl overflow-hidden mb-4 bg-slate-100 relative">
                    <img
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuCTLBoTVY5m4KyflRVgkFqd51H7VMw8zd8i_bZeklDeT_aOMTUpGuOoeUlpKCdwwoSmkq0v-SxbJGvLPUD1laZCwqqVG7HS2RwPB5TB03vMgi_t-21BQsfBevITheoC5xXkexcwfK2mXpC1R8IuajxL8-WnclEEFIAuUVN5FnWR-C1HOTBOtCedWE-uSudq6HWBRDoLXLc2WK-52YlPMu7QJ2SXAKRrSjjeh6Ym8xIcjc-NEbYvBhFKZQ"
                      alt="Luxury Driver Sedan"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-2 left-2 px-2 py-0.5 bg-slate-900 text-white rounded text-[10px] font-bold">
                      First Class
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">Luxury Driver Sedan</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Mercedes-Benz E-Class, BMW 5, Audi A6</p>
                  <div className="mt-3 py-2 border-y border-slate-200/60 flex items-center justify-between text-xs text-slate-600 font-semibold">
                    <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5 text-[#1D61F2]" /> 3 Seats</span>
                    <span className="flex items-center gap-1"><Luggage className="w-3.5 h-3.5 text-[#1D61F2]" /> 3 Large Bags</span>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-xs text-slate-600">
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> Quiet acoustic cabin</li>
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> Onboard Wi-Fi & device chargers</li>
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> NDA-verified senior driver</li>
                  </ul>
                </div>
                <div className="mt-6 pt-3 border-t border-slate-100">
                  <div className="flex items-baseline justify-between mb-3">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Starting Rate</span>
                    <span className="text-xl font-extrabold text-slate-900">₹{tierFares.luxury.toLocaleString('en-IN')}<span className="text-xs font-normal text-slate-500"> (All-incl.)</span></span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleBookingSubmit('luxury')}
                    className="w-full py-2.5 bg-white hover:bg-slate-900 hover:text-white text-slate-900 border border-slate-300 font-bold text-xs rounded-xl transition shadow-2xs cursor-pointer"
                  >
                    Select Luxury Sedan
                  </button>
                </div>
              </TiltCard>
            </BlurRevealItem>

            {/* Tier 4: VIP Delegation Van */}
            <BlurRevealItem index={3} stagger={0.08} className="w-full h-full">
              <TiltCard
                scale={1.025}
                maxTilt={7}
                innerClassName="bg-slate-50/60 rounded-2xl p-6 border border-slate-200/80 flex flex-col justify-between hover:shadow-2xl hover:bg-white transition-all h-full"
              >
                <div>
                  <div className="h-36 rounded-xl overflow-hidden mb-4 bg-slate-100 relative">
                    <img
                      src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5TEYYGW36w6qhpXF_d8QoUrSopCbWpyI-l3EsTHnCE312keHT-mF2-R_1vuYBTYJvjpraNLHYNbaac6jvE5bUoL8WwIjb-MM49ugAov4FETxsglZ5FdCb3Dm7y_Va5JO0_MP8BgHQ8_iyDvC1TY_eS9NZ_Fv2gKkjziz6ROC0mZoBaMFnWqXVB656PvYPj-qbPpEyEGe8F4gHzhW8-cUKOvqbIfCyrBwY8tH9JFucI6x9hDZOeHSoMw"
                      alt="VIP Delegation Van"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-2 left-2 px-2 py-0.5 bg-slate-900 text-white rounded text-[10px] font-bold">
                      Delegation
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">VIP Delegation Van</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Mercedes V-Class, Vellfire, Force Urbania</p>
                  <div className="mt-3 py-2 border-y border-slate-200/60 flex items-center justify-between text-xs text-slate-600 font-semibold">
                    <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5 text-[#1D61F2]" /> 8-12 Seats</span>
                    <span className="flex items-center gap-1"><Luggage className="w-3.5 h-3.5 text-[#1D61F2]" /> 10 Large Bags</span>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-xs text-slate-600">
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> Executive conference seating</li>
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> Dedicated airport porter crew</li>
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> Corporate consolidated billing</li>
                  </ul>
                </div>
                <div className="mt-6 pt-3 border-t border-slate-100">
                  <div className="flex items-baseline justify-between mb-3">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Starting Rate</span>
                    <span className="text-xl font-extrabold text-slate-900">₹{(tierFares.luxury + 2500).toLocaleString('en-IN')}<span className="text-xs font-normal text-slate-500"> (All-incl.)</span></span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleBookingSubmit('luxury')}
                    className="w-full py-2.5 bg-white hover:bg-slate-900 hover:text-white text-slate-900 border border-slate-300 font-bold text-xs rounded-xl transition shadow-2xs cursor-pointer"
                  >
                    Select VIP Van
                  </button>
                </div>
              </TiltCard>
            </BlurRevealItem>
          </div>
        </div>
      </section>

      {/* FLIGHT DELAY TELEMETRY & RADAR DISPATCH SIMULATOR */}
      <ScrollBlurReveal as="section" className="relative z-10 py-16 lg:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" id="tracking">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-2xl">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-blue-500/20 rounded-full blur-3xl pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-blue-300 text-xs font-bold mb-4 border border-white/15">
                <Radar className="w-3.5 h-3.5" /> Automated Tail Number Telemetry
              </div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white mb-4 leading-tight">
                How the GoRido Flight Delay Shield Operates
              </h2>
              <p className="text-slate-300 text-sm sm:text-base mb-8 leading-relaxed">
                Commercial flights in India experience average runway holding times of 22–45 minutes during peak traffic. Unlike standard on-demand app cabs that cancel or impose waiting fees, our command system syncs directly with live ADS-B flight radar telemetry.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                  <span className="text-2xl font-black text-blue-400 block">60 Min</span>
                  <span className="text-xs text-slate-300 mt-1 block">Free Grace Period after touchdown</span>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                  <span className="text-2xl font-black text-emerald-400 block">₹0 SURCHARGE</span>
                  <span className="text-xs text-slate-300 mt-1 block">Zero penalty for late evening delays</span>
                </div>
                <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                  <span className="text-2xl font-black text-amber-300 block">SMS + WA</span>
                  <span className="text-xs text-slate-300 mt-1 block">Direct driver card upon deplaning</span>
                </div>
              </div>
            </div>

            {/* Radar Simulator Tile */}
            <div className="lg:col-span-5 bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 text-white shadow-xl">
              <div className="flex items-center justify-between pb-3 border-b border-white/15 mb-4">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-300">Live Dispatch Telemetry</span>
                </div>
                <span className="text-xs text-slate-400 font-mono">DEL / VIDP Staging</span>
              </div>

              <div className="space-y-3 text-xs">
                <div className="flex justify-between items-center bg-white/5 p-3 rounded-xl">
                  <span className="text-slate-400">Tracking Flight:</span>
                  <span className="font-bold text-white">AI 102 (New York JFK → Delhi IGI)</span>
                </div>
                <div className="flex justify-between items-center bg-white/5 p-3 rounded-xl">
                  <span className="text-slate-400">Air Traffic Status:</span>
                  <span className="text-amber-300 font-bold">Delayed +38 mins • ETA 19:08</span>
                </div>
                <div className="flex justify-between items-center bg-white/5 p-3 rounded-xl">
                  <span className="text-slate-400">Driver Action:</span>
                  <span className="text-white font-medium">Staging held at T3 VIP Lane Bay C</span>
                </div>
                <div className="flex justify-between items-center bg-white/5 p-3 rounded-xl">
                  <span className="text-slate-400">Assigned Driver:</span>
                  <span className="font-bold text-blue-300">Rajesh K. (Badge #AC-4918)</span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-white/15 text-center">
                <span className="text-[11px] text-slate-400">Automated Telemetry Sync Enabled • No Client Action Needed</span>
              </div>
            </div>
          </div>
        </div>
      </ScrollBlurReveal>

      {/* CORPORATE MOBILITY & SLA GUARANTEE */}
      <ScrollBlurReveal as="section" className="relative z-10 py-16 bg-white border-y border-blue-100/80" id="corporate">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#1D61F2] bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200/60 inline-block mb-3">
                Corporate Mobility Managers
              </span>
              <h2 className="text-2xl sm:text-3xl font-semibold text-slate-800 mb-4">
                Centralized Billing & VIP Ground Handling for Enterprises
              </h2>
              <p className="text-slate-600 text-sm sm:text-base mb-6 leading-relaxed">
                Whether welcoming international board members, hosting multi-city delegations, or managing executive assistant travel desks, GoRido delivers consolidated corporate invoicing with automated GST compliance and dedicated account managers.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-blue-50 rounded-xl text-[#1D61F2] shrink-0 mt-1">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Consolidated Monthly GST Invoicing</h3>
                    <p className="text-xs text-slate-500 mt-0.5">Single automated billing cycle with itemized flight logs, passenger manifests, and instant digital vouchers for your finance team.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-blue-50 rounded-xl text-[#1D61F2] shrink-0 mt-1">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Dedicated 24/7 Executive Travel Desk</h3>
                    <p className="text-xs text-slate-500 mt-0.5">Direct escalation hotline and WhatsApp booking desk for executive assistants and corporate travel administrators.</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-blue-50 rounded-xl text-[#1D61F2] shrink-0 mt-1">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900">Discretion & Strict NDA Enforcement</h3>
                    <p className="text-xs text-slate-500 mt-0.5">Strict non-disclosure protocols, zero eavesdropping guidelines, and background-vetted personnel for sensitive business transit.</p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <a
                  href="https://wa.me/919873041678?text=Hello%20GoRido!%20I%20want%20to%20enquire%20about%20corporate%20airport%20transfers."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl text-xs font-bold tracking-wider uppercase transition-all shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Chat With Corporate Travel Desk (WhatsApp)</span>
                </a>
              </div>
            </div>

            {/* Corporate SLA Card */}
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200/80 shadow-sm">
              <div className="mb-6">
                <h3 className="text-lg font-bold text-slate-900 mb-1">Corporate Mobility SLA Guarantee</h3>
                <p className="text-xs text-slate-500">Backed by verifiable service agreements across 400+ enterprise accounts.</p>
              </div>

              <div className="space-y-4">
                <div className="bg-white p-4 rounded-2xl border border-slate-200/60 flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-black text-slate-900">99.8%</span>
                    <span className="text-xs text-slate-500 block">On-Time Terminal Staging Rate</span>
                  </div>
                  <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                </div>
                <div className="bg-white p-4 rounded-2xl border border-slate-200/60 flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-black text-slate-900">100%</span>
                    <span className="text-xs text-slate-500 block">Commercial Fleet Registration & Comprehensive Insurance</span>
                  </div>
                  <BadgeCheck className="w-8 h-8 text-[#1D61F2]" />
                </div>
                <div className="bg-white p-4 rounded-2xl border border-slate-200/60 flex items-center justify-between">
                  <div>
                    <span className="text-2xl font-black text-slate-900">15 Min</span>
                    <span className="text-xs text-slate-500 block">Driver Pre-Arrival Terminal Readiness</span>
                  </div>
                  <Timer className="w-8 h-8 text-amber-500" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </ScrollBlurReveal>

      {/* FREQUENTLY ASKED QUESTIONS (FAQ) ACCORDIONS */}
      <section className="relative z-10 py-16 lg:py-24 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollBlurReveal className="text-center mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#1D61F2] bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200/60 inline-block mb-2">
            Clear Answers
          </span>
          <h2 className="text-2xl sm:text-3xl font-semibold text-slate-800 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Everything you need to know about our airport cab operations, waiting policies, and booking workflows.
          </p>
        </ScrollBlurReveal>

        <div className="space-y-3">
          {[
            {
              q: "What are your operational hours for airport transfers?",
              a: "GoRido operates 24 hours a day, 7 days a week, 365 days a year across all 100 Indian hub airports. Our operations center and driver dispatch units run continuous day and night shifts, ensuring reliable pickup even for red-eye flights arriving at 2:00 AM or 4:00 AM."
            },
            {
              q: "What happens if my flight is delayed or arrives early?",
              a: "Our Automated Flight Delay Shield tracks your flight number in real time via direct radar telemetry. If your flight is delayed by 30 minutes, 2 hours, or even re-routed, your driver's dispatch time is automatically synchronized to your new actual touchdown time. You incur zero penalty or waiting fees. Additionally, we include a 60-minute complimentary grace period starting from the actual moment of landing."
            },
            {
              q: "How will I locate my driver inside the arrival terminal?",
              a: "For all airport pickups, your driver will be waiting inside the arrival terminal right at the designated passenger exit gate holding a customized electronic or printed placard with your name or corporate logo. You will also receive an SMS and WhatsApp message with your driver's photo, name, badge number, and direct contact details 45 minutes prior to landing."
            },
            {
              q: "What payment methods and corporate billing channels do you support?",
              a: "We support all major payment methods including UPI (Google Pay, PhonePe, Paytm), Net Banking, International Credit/Debit Cards, American Express, and Razorpay secure payment gateways. For registered corporate clients, we offer 30-day billing cycles with automated GST-compliant consolidated invoices and employee booking access."
            },
            {
              q: "Are expressway tolls, airport access charges, and parking fees included in the price?",
              a: "Yes, 100%. All quotes displayed on GoRido are fully all-inclusive. They include state automated Fastag tolls, designated airport parking and concession entry fees, driver allowance, and GST. There are never any cash demands or hidden surprise add-ons."
            }
          ].map((item, idx) => (
            <BlurRevealItem
              key={idx}
              index={idx}
              stagger={0.06}
              as="div"
            >
              <details className="group bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs open:border-[#1D61F2] transition-colors">
                <summary className="flex items-center justify-between cursor-pointer text-sm sm:text-base font-bold text-slate-900 list-none select-none">
                  <span>{item.q}</span>
                  <ChevronDown className="w-5 h-5 text-[#1D61F2] transition-transform duration-200 group-open:rotate-180 shrink-0 ml-2" />
                </summary>
                <div className="mt-3 pt-3 border-t border-slate-100 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {item.a}
                </div>
              </details>
            </BlurRevealItem>
          ))}
        </div>
      </section>

      {/* FINAL CALL TO ACTION STRIP */}
      <ScrollBlurReveal as="section" className="relative z-10 pt-14 pb-24 md:pb-14 bg-blue-50/70 border-t border-blue-200/70">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-semibold text-slate-800 mb-2">
            Ready for Seamless Airport Cab Mobility?
          </h2>
          <p className="text-slate-600 text-sm max-w-xl mx-auto mb-6">
            Reserve your executive transfer now or schedule custom delegation transport with our aviation dispatch desk.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => handleBookingSubmit()}
              className="bg-[#1D61F2] hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider px-7 py-3.5 rounded-xl transition-all shadow-md shadow-blue-500/25 inline-flex items-center gap-2 cursor-pointer"
            >
              <span>Book Instant Airport Transfer</span>
              <Calendar className="w-4 h-4" />
            </button>
            <a
              href="https://wa.me/919873041678?text=Hello%20GoRido!%20I%20need%20help%20booking%20an%20airport%20transfer."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 font-bold text-xs uppercase tracking-wider px-7 py-3.5 rounded-xl transition-all shadow-2xs inline-flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-[#1D61F2]" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </ScrollBlurReveal>
    </div>
  );
};

export default AirportTransferPage;
