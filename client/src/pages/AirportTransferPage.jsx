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
import { fallbackOnce } from '../utils/imageFallback';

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
    <div className="min-h-screen bg-[#F8F9FF] text-[#0B1C30] relative overflow-hidden font-sans selection:bg-blue-100 selection:text-blue-900">
      <SEO
        title="Airport Cabs with Driver | 100+ Airports | GoRido"
        description="Airport pickup and drop cabs with driver at 100+ Indian airports. Flight delays tracked, name board at arrivals, free waiting time, and a fare breakup with toll and parking itemised."
      />

      {/* Background Thematic Aviation Pattern & Glow */}
      <ServiceBgPattern patternType="airport" themeColor="blue-600" />

      {/* TOP TRUST STRIP */}
      <div className="relative z-10 bg-white/80 backdrop-blur-md border-b border-blue-100/80 py-2.5 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
          <div className="flex items-center gap-2 text-slate-700">
            <Clock className="w-3.5 h-3.5 text-[#1D61F2]" />
            <span className="font-medium">Available 24x7 (night flights too)</span>
          </div>

          <div className="hidden md:flex items-center gap-2 text-slate-700">
            <BadgeCheck className="w-4 h-4 text-[#1D61F2]" />
            <span className="font-medium">Driver details before pickup</span>
          </div>

          <div className="flex items-center gap-2 text-slate-700">
            <Receipt className="w-4 h-4 text-[#1D61F2]" />
            <span className="font-medium">Toll &amp; parking itemised</span>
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
            onError={fallbackOnce('https://i.pinimg.com/originals/17/45/98/17459866458409dbd5c669e243fd9bbb.jpg')}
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
              GoRido Airport Cabs
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-slate-800 tracking-tight leading-[1.2]">
              Cab with Driver{' '}
              <ShimmerText gradient="from-[#1D61F2] via-sky-500 to-[#1D61F2]">
                Airport Transfers
              </ShimmerText>{' '}
              Across India
            </h1>

            <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-normal">
              Airport pickups and drops at <strong className="text-slate-800 font-medium">100+ Indian airports</strong>, day or night. Your driver tracks your flight, waits at arrivals with your name board, and you see the full fare before you book.
            </p>

            {/* Flight Shield Assurance Pills */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-2xs">
                <Radar className="w-4 h-4 text-[#1D61F2]" />
                <span className="text-xs font-medium text-slate-600">Flight delays tracked</span>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-2xs">
                <BadgeCheck className="w-4 h-4 text-[#1D61F2]" />
                <span className="text-xs font-medium text-slate-600">Name board at arrivals</span>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/90 backdrop-blur-md border border-slate-200/80 shadow-2xs">
                <Receipt className="w-4 h-4 text-[#1D61F2]" />
                <span className="text-xs font-medium text-slate-600">Toll &amp; parking itemised</span>
              </div>
            </div>

            {/* Open KPI Stats Row */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200/80">
              <div>
                <p className="text-3xl sm:text-4xl font-semibold text-slate-800 tracking-tight">
                  24<span className="text-blue-600 text-2xl font-semibold">x7</span>
                </p>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mt-1">Pickups</p>
                <p className="text-[11px] text-slate-400 font-normal">Night flights too</p>
              </div>
              <div>
                <p className="text-3xl sm:text-4xl font-semibold text-slate-800 tracking-tight">
                  <CountUpNumber value="100+" duration={1.6} />
                </p>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mt-1">Airports</p>
                <p className="text-[11px] text-slate-400 font-normal">Across India</p>
              </div>
              <div>
                <p className="text-3xl sm:text-4xl font-semibold text-slate-800 tracking-tight">
                  <CountUpNumber value="0" duration={1.2} />
                  <span className="text-blue-600 text-2xl font-semibold">₹</span>
                </p>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mt-1">Hidden Charges</p>
                <p className="text-[11px] text-slate-400 font-normal">Toll &amp; parking shown upfront</p>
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

            {/* What you get: 3 points */}
            <div className="grid grid-cols-1 gap-2.5 pt-2 text-sm font-normal text-slate-700">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Driver waits at arrivals with your name board</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Flight delays tracked, waiting time included</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Transparent billing: toll and parking itemised</span>
              </div>
            </div>
          </ScrollBlurReveal>

          {/* Right Column: Instant Airport Fare Engine Card */}
          <ScrollBlurReveal delay={0.15} className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-blue-100 shadow-xl relative" id="book-transfer">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-5">
              <div>
                <h2 className="text-lg sm:text-xl font-semibold text-slate-800">Airport Fare</h2>
                <p className="text-xs text-slate-500 mt-0.5">Sedan fare incl. 50 km / 2 hrs</p>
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
                    Full breakup
                  </span>
                  <p className="text-[11px] text-slate-400 mt-1">
                    {currentAirport?.toll_car_num > 0 || currentAirport?.entry_fee_num > 0
                      ? `Includes ${currentAirport.toll_car_num ? `₹${currentAirport.toll_car_num} Toll` : ''} ${currentAirport.toll_car_num && currentAirport.entry_fee_num ? '& ' : ''}${currentAirport.entry_fee_num ? `₹${currentAirport.entry_fee_num} Airport Fee` : ''}`
                      : 'Toll & parking shown in breakup'}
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
              GST invoice with every trip. Cancellation charges as per our cancellation policy.
            </p>
          </ScrollBlurReveal>
        </div>
        </div>
      </section>

      {/* 3 REASONS TO BOOK */}
      <section className="relative z-10 py-16 bg-white border-y border-blue-100/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollBlurReveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1D61F2] bg-blue-50 px-3.5 py-1 rounded-full border border-blue-200/60 inline-block mb-2">
              Why Book With Us
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-800 tracking-tight">
              Made For Airport Runs
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Your driver follows your flight, waits for you at arrivals and gets you home on time.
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
                  Flight Delays Tracked
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Share your flight number and we follow it. If you land early or late, the pickup moves with it, and waiting time after landing is included.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-200/60 flex items-center justify-between text-xs font-bold text-[#1D61F2] uppercase tracking-wider">
                <span>Waiting Time Included</span>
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
                  Name Board At Arrivals
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Your verified driver waits at the arrivals exit with your name on a board and helps with your bags to the car.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-200/60 flex items-center justify-between text-xs font-bold text-[#1D61F2] uppercase tracking-wider">
                <span>Help With Bags</span>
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
                  Toll, airport parking and GST are listed as separate lines before you book, and no extra charge for night or rain.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-200/60 flex items-center justify-between text-xs font-bold text-[#1D61F2] uppercase tracking-wider">
                <span>Fare Fixed At Booking</span>
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </BlurRevealItem>
          </div>
        </div>
      </section>

      {/* REAL PEOPLE, ON TIME */}
      <section className="relative z-10 py-12 bg-[#F8F9FF]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollBlurReveal className="text-center max-w-2xl mx-auto mb-8">
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-800 tracking-tight">Families Who Made Their Flights</h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">From the front door to the departure gate, without the rush.</p>
          </ScrollBlurReveal>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { src: '/story-journey/step1-arrival.webp', alt: 'GoRido driver loading a family’s bags into the cab at home', caption: 'Driver at the door, bags loaded' },
              { src: '/story-journey/step2-comfort.webp', alt: 'Family relaxing in the back of an air-conditioned GoRido cab', caption: 'A calm ride to the airport' },
              { src: '/story-journey/step4-farewell.webp', alt: 'Passenger thanking his GoRido driver after the trip', caption: 'On time, fare as quoted' },
            ].map((photo, i) => (
              <BlurRevealItem key={photo.src} index={i} stagger={0.08} className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-2xs">
                <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" className="aspect-[16/10] w-full object-cover" />
                <p className="px-4 py-3 text-sm font-semibold text-slate-800">{photo.caption}</p>
              </BlurRevealItem>
            ))}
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
              <span>Airports We Serve</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-semibold text-slate-800 tracking-tight">
              Popular Airport Journeys: 100+ Airports
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-3xl">
              Flying into or out of any of these airports? Pick yours and book your pickup or drop.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="px-3.5 py-1.5 bg-white border border-blue-200/70 rounded-full text-xs font-bold text-slate-800 shadow-2xs flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#1D61F2]"></span>
              <strong>100+</strong> Airports
            </span>
          </div>
        </ScrollBlurReveal>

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
                        onError={fallbackOnce('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=800')}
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
              Choose Your Cab
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold text-slate-800 tracking-tight">
              Airport Fares By Car Type
            </h2>
            <p className="text-slate-600 text-sm sm:text-base mt-2">
              Starting fares for a 50 km / 2 hr airport transfer. Toll, parking and GST are shown in your breakup before you book.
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
                      alt="Sedan cab"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-2 left-2 px-2 py-0.5 bg-slate-900/90 text-white rounded text-[10px] font-bold">
                      Class A
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">Sedan</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Swift Dzire, Toyota Etios, Hyundai Aura</p>
                  <div className="mt-3 py-2 border-y border-slate-200/60 flex items-center justify-between text-xs text-slate-600 font-semibold">
                    <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5 text-[#1D61F2]" /> 4 Seats</span>
                    <span className="flex items-center gap-1"><Luggage className="w-3.5 h-3.5 text-[#1D61F2]" /> 2 Large Bags</span>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-xs text-slate-600">
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> Up to 50 km / 2 hr transfer</li>
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> AC cab</li>
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> GPS-tracked trip</li>
                  </ul>
                </div>
                <div className="mt-6 pt-3 border-t border-slate-100">
                  <div className="flex items-baseline justify-between mb-3">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Starting Rate</span>
                    <span className="text-xl font-extrabold text-slate-900">₹{tierFares.sedan.toLocaleString('en-IN')}<span className="text-xs font-normal text-slate-500"> + toll/parking</span></span>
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

            {/* Tier 2: SUV / MUV */}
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
                      alt="SUV / MUV cab"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-2 left-2 px-2 py-0.5 bg-[#1D61F2] text-white rounded text-[10px] font-bold">
                      Spacious
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">SUV / MUV</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Toyota Innova Crysta, Maruti Ertiga, Carens</p>
                  <div className="mt-3 py-2 border-y border-slate-200/60 flex items-center justify-between text-xs text-slate-600 font-semibold">
                    <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5 text-[#1D61F2]" /> 6-7 Seats</span>
                    <span className="flex items-center gap-1"><Luggage className="w-3.5 h-3.5 text-[#1D61F2]" /> 4 Large Bags</span>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-xs text-slate-600">
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> 6-7 seats, bigger boot</li>
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> Name board at arrivals</li>
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> Room for extra bags</li>
                  </ul>
                </div>
                <div className="mt-6 pt-3 border-t border-slate-100">
                  <div className="flex items-baseline justify-between mb-3">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Starting Rate</span>
                    <span className="text-xl font-extrabold text-[#1D61F2]">₹{tierFares.suv.toLocaleString('en-IN')}<span className="text-xs font-normal text-slate-500"> + toll/parking</span></span>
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
                  <h3 className="text-base font-bold text-slate-900">Premium Sedan</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Mercedes-Benz E-Class, BMW 5, Audi A6</p>
                  <div className="mt-3 py-2 border-y border-slate-200/60 flex items-center justify-between text-xs text-slate-600 font-semibold">
                    <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5 text-[#1D61F2]" /> 3 Seats</span>
                    <span className="flex items-center gap-1"><Luggage className="w-3.5 h-3.5 text-[#1D61F2]" /> 3 Large Bags</span>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-xs text-slate-600">
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> Quieter, roomier cabin</li>
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> Phone chargers on board</li>
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> Senior driver</li>
                  </ul>
                </div>
                <div className="mt-6 pt-3 border-t border-slate-100">
                  <div className="flex items-baseline justify-between mb-3">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Starting Rate</span>
                    <span className="text-xl font-extrabold text-slate-900">₹{tierFares.luxury.toLocaleString('en-IN')}<span className="text-xs font-normal text-slate-500"> + toll/parking</span></span>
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

            {/* Tier 4: Van */}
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
                      alt="Van for groups"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-2 left-2 px-2 py-0.5 bg-slate-900 text-white rounded text-[10px] font-bold">
                      Delegation
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900">Van / Tempo Traveller</h3>
                  <p className="text-xs text-slate-500 mt-0.5">Mercedes V-Class, Vellfire, Force Urbania</p>
                  <div className="mt-3 py-2 border-y border-slate-200/60 flex items-center justify-between text-xs text-slate-600 font-semibold">
                    <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5 text-[#1D61F2]" /> 8-12 Seats</span>
                    <span className="flex items-center gap-1"><Luggage className="w-3.5 h-3.5 text-[#1D61F2]" /> 10 Large Bags</span>
                  </div>
                  <ul className="mt-3 space-y-1.5 text-xs text-slate-600">
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> Seats for the whole group</li>
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> Help with bags</li>
                    <li className="flex items-center gap-1.5"><Check className="w-3.5 h-3.5 text-emerald-600" /> One GST invoice for the group</li>
                  </ul>
                </div>
                <div className="mt-6 pt-3 border-t border-slate-100">
                  <div className="flex items-baseline justify-between mb-3">
                    <span className="text-[10px] font-bold text-slate-400 uppercase">Starting Rate</span>
                    <span className="text-xl font-extrabold text-slate-900">₹{(tierFares.luxury + 2500).toLocaleString('en-IN')}<span className="text-xs font-normal text-slate-500"> + toll/parking</span></span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleBookingSubmit('luxury')}
                    className="w-full py-2.5 bg-white hover:bg-slate-900 hover:text-white text-slate-900 border border-slate-300 font-bold text-xs rounded-xl transition shadow-2xs cursor-pointer"
                  >
                    Select Van
                  </button>
                </div>
              </TiltCard>
            </BlurRevealItem>
          </div>
        </div>
      </section>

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
              a: "GoRido airport cabs run 24x7, including late-night and early-morning flights, at 100+ Indian airports."
            },
            {
              q: "What happens if my flight is delayed or arrives early?",
              a: "Share your flight number when you book. We track it, and if you land early or late the pickup time moves with your flight. Free waiting time after landing is included; after that, waiting is charged per the rate shown in your booking."
            },
            {
              q: "How will I locate my driver inside the arrival terminal?",
              a: "Your driver waits at the arrivals exit with your name on a board. Once the driver is assigned you also get their name, mobile number and car number."
            },
            {
              q: "What payment methods and corporate billing channels do you support?",
              a: "Pay online by UPI (Google Pay, PhonePe, Paytm), card or NetBanking, or pay the driver at pickup. Every trip gets a GST invoice; companies can add their GSTIN."
            },
            {
              q: "Are expressway tolls, airport access charges, and parking fees included in the price?",
              a: "Your fare breakup lists the airport toll, parking or entry fee and GST as separate lines before you book, so you know exactly what you pay. There are no cash demands on the day."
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
            Flying Soon? Book Your Airport Cab
          </h2>
          <p className="text-slate-600 text-sm max-w-xl mx-auto mb-6">
            Book online in a couple of minutes, or message us on WhatsApp and we will set it up for you.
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
