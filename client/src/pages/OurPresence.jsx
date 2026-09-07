import React, { useState, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search,
  MapPin,
  Building2,
  Plane,
  Car,
  Star,
  ShieldCheck,
  Radar,
  Clock,
  ArrowRight,
  Phone,
  Mail,
  MessageCircle,
  CheckCircle2,
  Sparkles,
  FileText,
  Navigation,
  Compass,
  Headphones,
  ChevronRight,
  RotateCw,
  X,
  SlidersHorizontal,
  BadgeCheck
} from 'lucide-react';
import SEO from '../components/SEO';
import PresenceBgPattern from '../components/PresenceBgPattern';
import { allCitiesData, regionalCategories, executivePromiseList } from '../data/citiesData';
import { useAppContext } from '../context/AppContext';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay }
});

const OurPresence = () => {
  const navigate = useNavigate();
  const { setBookingDraft } = useAppContext() || {};

  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('all');

  // Filtered cities list based on search and region
  const filteredCities = useMemo(() => {
    return allCitiesData.filter((city) => {
      const matchesFilter =
        activeFilter === 'all' || (city.region && city.region.includes(activeFilter));

      if (!matchesFilter) return false;

      if (!searchQuery.trim()) return true;

      const q = searchQuery.toLowerCase().trim();
      const name = (city.name || '').toLowerCase();
      const displayName = (city.displayName || '').toLowerCase();
      const state = (city.state || '').toLowerCase();
      const corridors = (city.corridors || '').toLowerCase();
      const airportName = (city.airportName || '').toLowerCase();
      const airportCode = (city.airportCode || '').toLowerCase();

      return (
        name.includes(q) ||
        displayName.includes(q) ||
        state.includes(q) ||
        corridors.includes(q) ||
        airportName.includes(q) ||
        airportCode.includes(q)
      );
    });
  }, [searchQuery, activeFilter]);

  // Featured Priority Hubs (Top 6 tier-1 hubs)
  const priorityHubs = useMemo(() => {
    return allCitiesData.filter((c) => c.featured);
  }, []);

  // Handle direct reservation click
  const handleBookCity = (cityName) => {
    if (setBookingDraft) {
      setBookingDraft((prev) => ({
        ...prev,
        pickupLocation: cityName,
        dropLocation: 'Local City Limits'
      }));
    }
    navigate(`/booking?pickupLocation=${encodeURIComponent(cityName)}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="w-full bg-slate-50/50 min-h-screen font-sans text-slate-900 antialiased selection:bg-primary selection:text-white">
      <SEO
        title="Our Presence - 32 Cities Served | Pan-India Executive Mobility"
        description="Explore GoRido's executive chauffeur network operating across 32 premier cities in India. Verified drivers, luxury fleets, and transparent pricing nationwide."
        keywords="GoRido cities, car rental India, outstation cabs 32 cities, airport transfers Bengaluru Mumbai Delhi, corporate chauffeur India"
      />

      {/* =========================================================================
          HERO SECTION with Animated Background Pattern & KPI Cards
      ========================================================================= */}
      <section className="relative w-full bg-gradient-to-b from-white via-slate-50 to-slate-100/70 pt-8 pb-16 sm:pt-12 sm:pb-20 px-4 sm:px-6 lg:px-8 border-b border-slate-200/80 overflow-hidden">
        {/* Dynamic Vector Transit Mesh and Radial Glows */}
        <PresenceBgPattern />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Eyebrow Badge & Main Headline */}
          <div className="flex flex-col items-start max-w-3xl space-y-4">
            <motion.div
              {...fadeUp(0)}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50/90 border border-blue-200/80 text-primary shadow-xs backdrop-blur-xs"
            >
              <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider">
                PAN-INDIA CHAUFFEUR NETWORK
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.1)}
              className="text-3xl sm:text-5xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]"
            >
              32+ Powerful Cities. <br />
              <span className="bg-gradient-to-r from-primary via-blue-600 to-indigo-600 bg-clip-text text-transparent">
                One Flawless Standard of Luxury Mobility.
              </span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.2)}
              className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed"
            >
              From Delhi NCR to Mumbai, Bengaluru to Ahmedabad, experience punctual, verified,
              white-glove chauffeur-driven travel for airport transfers, corporate delegations,
              and bespoke outstation journeys nationwide.
            </motion.p>
          </div>

          {/* 4 Metric Highlight Cards */}
          <motion.div
            {...fadeUp(0.3)}
            className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 mt-10"
          >
            {/* Metric 1 */}
            <div className="p-3.5 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:shadow-md hover:border-primary/30 transition-all duration-200">
              <div className="flex items-center justify-between">
                <span className="text-2xl sm:text-3xl font-extrabold text-primary">32+</span>
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-blue-50 text-primary flex items-center justify-center shrink-0">
                  <Building2 size={20} className="sm:w-[22px] sm:h-[22px]" />
                </div>
              </div>
              <h3 className="font-bold text-slate-900 text-sm sm:text-base mt-2 sm:mt-2.5">Cities Active</h3>
              <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">Fully operational fleet depots</p>
            </div>

            {/* Metric 2 */}
            <div className="p-3.5 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:shadow-md hover:border-primary/30 transition-all duration-200">
              <div className="flex items-center justify-between">
                <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">500+</span>
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-blue-50 text-primary flex items-center justify-center shrink-0">
                  <Car size={20} className="sm:w-[22px] sm:h-[22px]" />
                </div>
              </div>
              <h3 className="font-bold text-slate-900 text-sm sm:text-base mt-2 sm:mt-2.5">Luxury Vehicles</h3>
              <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">Mercedes, BMW, Hycross fleets</p>
            </div>

            {/* Metric 3 */}
            <div className="p-3.5 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:shadow-md hover:border-primary/30 transition-all duration-200">
              <div className="flex items-center justify-between">
                <span className="text-2xl sm:text-3xl font-extrabold text-slate-900">4.9/5</span>
                <div className="flex text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-amber-400 text-amber-400 sm:w-[15px] sm:h-[15px]" />
                  ))}
                </div>
              </div>
              <h3 className="font-bold text-slate-900 text-sm sm:text-base mt-2 sm:mt-2.5">Average Rating</h3>
              <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">18,400+ audited client trips</p>
            </div>

            {/* Metric 4 */}
            <div className="p-3.5 sm:p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:shadow-md hover:border-emerald-300 transition-all duration-200">
              <div className="flex items-center justify-between">
                <span className="text-2xl sm:text-3xl font-extrabold text-emerald-600">24/7/365</span>
                <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                  <Headphones size={20} className="sm:w-[22px] sm:h-[22px]" />
                </div>
              </div>
              <h3 className="font-bold text-slate-900 text-sm sm:text-base mt-2 sm:mt-2.5">Dedicated Support</h3>
              <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">Direct VIP flight concierge</p>
            </div>
          </motion.div>

          {/* Interactive Search & Regional Categorization Tabs */}
          <motion.div
            {...fadeUp(0.4)}
            className="mt-8 p-3 bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3"
          >
            {/* Live City Search Field */}
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={19} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search pickup city (e.g. Mumbai, Bengaluru, Visakhapatnam)..."
                className="w-full h-12 pl-11 pr-10 bg-slate-50 border border-transparent focus:border-primary focus:bg-white rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none transition-all"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-1"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Regional Quick Filter Segment Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 no-scrollbar touch-pan-x scroll-smooth overscroll-x-contain">
              {regionalCategories.map((cat) => {
                const isActive = activeFilter === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setActiveFilter(cat.id);
                    }}
                    className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                      isActive
                        ? 'bg-primary text-white shadow-sm'
                        : 'bg-slate-100 text-slate-600 hover:text-primary hover:bg-slate-200/70'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2: PRIMARY TIER-1 CHAUFFEUR HUBS (6 Hero Hub Cards)
      ========================================================================= */}
      <section className="w-full bg-slate-100/60 py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Priority Gateways
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                Primary Tier-1 Chauffeur Hubs
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Dedicated VIP tarmacs, 24/7 flight monitoring, and flagship executive sedans reserved
              at India’s key corporate aerodromes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {priorityHubs.map((hub) => (
              <div
                key={hub.id}
                className="group rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-xs hover:shadow-xl hover:border-primary/40 transition-all duration-300 flex flex-col justify-between"
              >
                {/* Visual Header with Skyline and Badges */}
                <div className="h-48 sm:h-52 w-full relative overflow-hidden bg-slate-100">
                  <img
                    src={hub.image}
                    alt={`${hub.displayName || hub.name} Skyline`}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=800';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/30 to-transparent" />
                  
                  {/* Top Pill */}
                  <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-lg bg-white/95 backdrop-blur-md shadow-xs">
                    <span className="text-[11px] font-bold text-primary uppercase tracking-wide">
                      {hub.badge}
                    </span>
                  </div>

                  {/* Bottom City Title */}
                  <div className="absolute bottom-3.5 left-4">
                    <h3 className="text-2xl font-extrabold text-white tracking-tight">
                      {hub.displayName || hub.name}
                    </h3>
                  </div>
                </div>

                {/* Hub Specs & Transit Details */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5 text-xs text-slate-600">
                    <div className="flex items-start gap-2.5">
                      <Plane className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span className="font-semibold text-slate-800">{hub.airportName}</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Car className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>Fleet: {hub.fleet}</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Navigation className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>Corridor: {hub.corridors}</span>
                    </div>
                  </div>

                  {/* Pricing & Reservation CTA */}
                  <div className="pt-3.5 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                        Transfers From
                      </span>
                      <p className="text-xl font-extrabold text-slate-900">
                        ₹{hub.startingFare.toLocaleString('en-IN')}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleBookCity(hub.name)}
                      className="px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-dull text-white text-xs font-bold shadow-sm hover:shadow transition-all cursor-pointer flex items-center gap-1.5"
                    >
                      <span>Reserve {hub.airportCode}</span>
                      <ArrowRight size={13} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3: ALL 32 CITIES REGIONAL DIRECTORY
      ========================================================================= */}
      <section className="w-full py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Section Header with Realtime Counter */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Regional Directory
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                All 32 Cities & Regional Hubs
              </h2>
              <p className="text-sm text-slate-600 mt-1">
                Guaranteed uniform tariffs, chauffeur background checks, and flight delay protection
                nationwide.
              </p>
            </div>
            
            <div className="flex items-center gap-2 text-slate-700 font-medium text-xs bg-white border border-slate-200 px-4 py-2 rounded-xl shadow-xs self-start sm:self-auto">
              <SlidersHorizontal size={15} className="text-primary" />
              <span>
                Displaying:{' '}
                <strong className="text-slate-900 font-bold text-sm">
                  {filteredCities.length}
                </strong>{' '}
                Locations
              </span>
            </div>
          </div>

          {/* 4-Column Card Grid covering filtered cities */}
          {filteredCities.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredCities.map((city) => {
                const isMetro = city.region && city.region.includes('tier1');
                const isHeritage = city.region && city.region.includes('heritage');

                return (
                  <div
                    key={city.id}
                    className="flex flex-col p-5 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-md hover:border-primary/40 hover:-translate-y-0.5 transition-all duration-200"
                  >
                    {/* Header: State & Badge */}
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-[11px] font-bold text-primary uppercase tracking-wide">
                          {city.state}
                        </span>
                        <h4 className="text-lg font-extrabold text-slate-900 tracking-tight">
                          {city.displayName || city.name}
                        </h4>
                      </div>

                      <span
                        className={`px-2 py-0.5 rounded-md text-[10px] uppercase font-bold border shrink-0 ${
                          isMetro
                            ? 'bg-blue-50 text-primary border-blue-100'
                            : isHeritage
                            ? 'bg-amber-50 text-amber-700 border-amber-200'
                            : 'bg-slate-100 text-slate-600 border-slate-200'
                        }`}
                      >
                        {city.tag || 'Active Hub'}
                      </span>
                    </div>

                    {/* Middle: Airport & Corridors */}
                    <div className="mt-4 space-y-2 text-xs text-slate-600 flex-1">
                      <div className="flex items-center gap-2">
                        <Plane size={15} className="text-primary shrink-0" />
                        <span className="truncate">{city.airportName}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Navigation size={15} className="text-slate-400 shrink-0" />
                        <span className="truncate">{city.corridors}</span>
                      </div>
                    </div>

                    {/* Footer: Price & Direct Booking Link */}
                    <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-xs text-slate-500">
                        From{' '}
                        <strong className="text-slate-900 font-bold text-sm">
                          ₹{city.startingFare.toLocaleString('en-IN')}
                        </strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => handleBookCity(city.name)}
                        className="text-xs font-bold text-primary hover:text-primary-dull transition-colors flex items-center gap-1 group cursor-pointer"
                      >
                        <span>Book {city.airportCode || city.name}</span>
                        <ArrowRight
                          size={13}
                          className="group-hover:translate-x-0.5 transition-transform"
                        />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            /* Empty State */
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center max-w-md mx-auto space-y-4 shadow-xs">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 text-primary flex items-center justify-center mx-auto">
                <Search size={26} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">No matching locations found</h3>
              <p className="text-xs text-slate-500">
                We couldn't find any served cities matching &quot;{searchQuery}&quot;. Try checking
                the spelling or resetting the regional filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveFilter('all');
                }}
                className="px-5 py-2.5 bg-primary text-white text-xs font-bold rounded-xl shadow-xs hover:bg-primary-dull transition cursor-pointer"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* =========================================================================
          SECTION 4: EXECUTIVE PROMISE & CORPORATE CONCIERGE BANNER
      ========================================================================= */}
      <section className="w-full bg-slate-100/60 pt-16 pb-20 md:pb-16 px-4 sm:px-6 lg:px-8 border-t border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="p-6 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-xl relative overflow-hidden">
            {/* Subtle Ambient Glow */}
            <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-blue-100/60 rounded-full blur-2xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
              {/* Left: Promise Grid */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    Uniform Service Guarantee
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                    The GoRido National Executive Promise
                  </h2>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    Whether arriving on an international redeye into Mumbai or stepping out from a
                    business roundtable in Gurugram, our service blueprint guarantees absolute
                    parity across all 32 cities.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-primary flex items-center justify-center shrink-0">
                      <Radar size={20} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">Flight Radar Monitoring</h4>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        Complimentary 60-minute buffer on all delayed inbound flights.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-primary flex items-center justify-center shrink-0">
                      <ShieldCheck size={20} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">Uniformed Chauffeurs</h4>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        Police-verified, English-fluent drivers in executive attire with signboards.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-primary flex items-center justify-center shrink-0">
                      <FileText size={20} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">Single-Window GST</h4>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        Automated consolidated billing and digital corporate expense integration.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                    <div className="w-10 h-10 rounded-xl bg-blue-50 text-primary flex items-center justify-center shrink-0">
                      <Sparkles size={20} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">Pristine Sanitized Fleet</h4>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        Bottled spring water, wet tissues, Wi-Fi hotspots, and phone cables.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Corporate Concierge Box */}
              <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-950 to-slate-900 text-white shadow-2xl flex flex-col justify-between space-y-6 border border-slate-800">
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/90 border border-slate-700">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wide">
                      Live Dispatch Active
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold tracking-tight">
                    Immediate Pan-India Coordination
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Need customized multicity corporate travel, VIP motorcades, or chartered luxury
                    coach transfers? Connect directly with our national dispatch operations desk.
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <a
                    href="https://wa.me/919108670001?text=Hello%20GoRido%20Concierge,%20I%20would%20like%20to%20inquire%20about%20a%20luxury%20chauffeur%20inquiry"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition-all shadow-md active:scale-98"
                  >
                    <MessageCircle size={18} />
                    <span>Chat with WhatsApp VIP Concierge</span>
                  </a>

                  <Link
                    to="/booking"
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-primary hover:bg-primary-dull text-white text-sm font-bold transition-all shadow-md shadow-blue-500/20 active:scale-98"
                  >
                    <CheckCircle2 size={18} />
                    <span>Online Instant Reservation</span>
                  </Link>

                  <p className="text-center text-xs text-slate-400 pt-1">
                    Direct concierge phone:{' '}
                    <a
                      href="tel:+919108670001"
                      className="text-blue-400 hover:underline font-semibold"
                    >
                      +91 9108670001
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default OurPresence;
