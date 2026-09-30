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
 BadgeCheck,
 Award
} from 'lucide-react';
import { fallbackOnce } from '../utils/imageFallback';
import SEO from '../components/SEO';
import PresenceBgPattern from '../components/PresenceBgPattern';
import { allCitiesData, regionalCategories, executivePromiseList } from '../data/citiesData';
import { ROUTE_CITIES_BY_STATE, cityName, cityPagePath, routesFrom } from '../data/routeCatalog';
import { useAppContext } from '../context/AppContext';
import { ScrollBlurReveal, BlurRevealItem } from '../components/animations/ScrollBlurReveal';
import { CountUpNumber, LineMaskReveal, ShimmerText } from '../components/animations/TextAnimations';
import TiltCard from '../components/animations/TiltCard';

const fadeUp = (delay = 0) => ({
 initial: { opacity: 0, filter: 'blur(10px)', y: 24 },
 whileInView: { opacity: 1, filter: 'blur(0px)', y: 0 },
 viewport: { once: true, margin: '-30px' },
 transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] },
 style: { willChange: 'transform, opacity, filter' }
});

const getTagTheme = (tag, region = []) => {
 if (tag === 'VIP Leisure' || region.includes('leisure')) {
 return {
 badge: 'bg-amber-500 text-slate-950 font-bold',
 subtitle: 'text-amber-200',
 button: 'text-amber-700 hover:text-amber-900 bg-amber-50 hover:bg-amber-100'
 };
 }
 if (tag === 'Heritage' || region.includes('heritage')) {
 return {
 badge: 'bg-rose-500 text-white',
 subtitle: 'text-rose-200',
 button: 'text-rose-700 hover:text-rose-900 bg-rose-50 hover:bg-rose-100'
 };
 }
 if (tag === 'Coastal' || region.includes('coastal')) {
 return {
 badge: 'bg-teal-600 text-white',
 subtitle: 'text-teal-200',
 button: 'text-teal-700 hover:text-teal-900 bg-teal-50 hover:bg-teal-100'
 };
 }
 if (tag === 'Clean City') {
 return {
 badge: 'bg-emerald-600 text-white',
 subtitle: 'text-emerald-200',
 button: 'text-emerald-700 hover:text-emerald-900 bg-emerald-50 hover:bg-emerald-100'
 };
 }
 if (tag === 'Port Hub') {
 return {
 badge: 'bg-cyan-700 text-white',
 subtitle: 'text-cyan-200',
 button: 'text-cyan-700 hover:text-cyan-900 bg-cyan-50 hover:bg-cyan-100'
 };
 }
 if (tag === 'HQ Hub') {
 return {
 badge: 'bg-orange-600 text-white',
 subtitle: 'text-orange-200',
 button: 'text-orange-700 hover:text-orange-900 bg-orange-50 hover:bg-orange-100'
 };
 }
 if (tag === 'Metro Hub' || region.includes('tier1')) {
 return {
 badge: 'bg-blue-600/90 text-white',
 subtitle: 'text-blue-200',
 button: 'text-blue-600 hover:text-blue-800 bg-blue-50/80 hover:bg-blue-100'
 };
 }
 return {
 badge: 'bg-slate-800 text-white',
 subtitle: 'text-blue-200',
 button: 'text-blue-600 hover:text-blue-800 bg-blue-50/80 hover:bg-blue-100'
 };
};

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
 title="Cities We Serve - 100 Cities | GoRido Cabs with Driver"
 description="Explore GoRido's executive driver network operating across 100 premier cities in India. Verified drivers, luxury fleets, and transparent pricing nationwide."
 keywords="GoRido cities, car rental India, outstation cabs 100 cities, airport transfers Bengaluru Mumbai Delhi, corporate driver India"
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
 PAN-INDIA CAB &amp; DRIVER NETWORK
 </span>
 </motion.div>

 <h1 className="text-3xl sm:text-5xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.15]">
 100+ Connected Cities. <br />
 <ShimmerText gradient="from-primary via-blue-600 to-indigo-600">
 One Transparent Standard of Cab Travel.
 </ShimmerText>
 </h1>

 <motion.p
 {...fadeUp(0.2)}
 className="text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed"
 >
 From Delhi NCR to Mumbai, Bengaluru to Ahmedabad, experience punctual, verified,
 cab travel with commercial drivers for airport transfers, business trips,
 and outstation journeys across 100 Indian cities.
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
 <span className="text-2xl sm:text-3xl font-extrabold text-primary ">
 <CountUpNumber value="100+" duration={1.6} />
 </span>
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
 <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 ">
 <CountUpNumber value="500+" duration={1.8} />
 </span>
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
 <span className="text-2xl sm:text-3xl font-extrabold text-slate-900 ">
 <CountUpNumber value="4.9" duration={1.6} />/5
 </span>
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
 <span className="text-2xl sm:text-3xl font-extrabold text-emerald-600 ">24/7/365</span>
 <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
 <Headphones size={20} className="sm:w-[22px] sm:h-[22px]" />
 </div>
 </div>
 <h3 className="font-bold text-slate-900 text-sm sm:text-base mt-2 sm:mt-2.5">Dedicated Support</h3>
 <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5">Direct VIP flight concierge</p>
 </div>
 </motion.div>

 {/* Hero Quick Navigation Action */}
 <motion.div {...fadeUp(0.4)} className="mt-8 flex flex-wrap items-center gap-3">
 <a
 href="#all-cities-directory"
 className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary hover:bg-primary-dull text-white text-xs font-bold shadow-sm hover:shadow transition-all cursor-pointer"
 >
 <span>Explore All 100 Cities &amp; Hubs</span>
 <ArrowRight size={14} />
 </a>
 <span className="text-xs text-slate-500 ">
 Uniform fixed rates &amp; flight delay protection nationwide
 </span>
 </motion.div>
 </div>
 </section>

 {/* =========================================================================
 SECTION 2: PRIMARY TIER-1 DRIVER HUBS (6 Hero Hub Cards)
 ========================================================================= */}
 <section className="w-full bg-slate-100/60 py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200 ">
 <div className="max-w-7xl mx-auto space-y-8">
 <ScrollBlurReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4">
 <div>
 <span className="text-xs font-bold uppercase tracking-wider text-primary ">
 Priority Gateways
 </span>
 <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
 Primary Tier-1 Driver Hubs
 </h2>
 </div>
 <p className="text-sm text-slate-600 max-w-md">
 Dedicated VIP tarmacs, 24/7 flight monitoring, and flagship executive sedans reserved
 at India’s key corporate aerodromes.
 </p>
 </ScrollBlurReveal>

 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
 {priorityHubs.map((hub, hubIdx) => (
 <BlurRevealItem
 key={hub.id}
 index={hubIdx}
 stagger={0.08}
 className="w-full h-full"
 >
 <TiltCard
 scale={1.025}
 maxTilt={7}
 innerClassName="group rounded-3xl bg-white border border-slate-200 overflow-hidden shadow-xs hover:shadow-2xl hover:border-primary/40 transition-all duration-300 flex flex-col justify-between h-full"
 >
 {/* Visual Header with Skyline and Badges */}
 <div className="h-48 sm:h-52 w-full relative overflow-hidden bg-slate-100 ">
 <img
 src={hub.image}
 alt={`${hub.displayName || hub.name} Skyline`}
 className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
 loading="lazy"
 onError={fallbackOnce('https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=800')}
 />
 <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/30 to-transparent" />

 {/* Top Pill */}
 <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-lg bg-white/95 backdrop-blur-md shadow-xs border border-transparent ">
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
 <div className="space-y-2.5 text-xs text-slate-600 ">
 <div className="flex items-start gap-2.5">
 <Plane className="w-4 h-4 text-primary shrink-0 mt-0.5" />
 <span className="font-semibold text-slate-800 ">{hub.airportName}</span>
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
 <p className="text-xl font-extrabold text-slate-900 ">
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
 </TiltCard>
 </BlurRevealItem>
 ))}
 </div>
 </div>
 </section>

 {/* =========================================================================
 BROWSE BY STATE: India → state → city → routes (every city links to its routes page)
 ========================================================================= */}
 <section id="cities-by-state" className="w-full py-14 px-4 sm:px-6 lg:px-8 bg-white border-y border-slate-200/70">
 <div className="max-w-7xl mx-auto">
 <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Outstation Cabs by State</h2>
 <p className="text-sm text-slate-600 mt-1.5">Pick your pickup city to see every round trip we run from it.</p>
 <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5">
 {Object.entries(ROUTE_CITIES_BY_STATE).map(([state, cities]) => (
 <div key={state}>
 <h3 className="text-xs font-bold uppercase tracking-wider text-[#1D61F2]">{state}</h3>
 <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1.5">
 {cities.map((key) => (
 <Link key={key} to={cityPagePath(key)} className="text-sm text-slate-700 hover:text-primary hover:underline">
 {cityName(key)} <span className="text-slate-400">({routesFrom(key).length})</span>
 </Link>
 ))}
 </div>
 </div>
 ))}
 </div>
 </div>
 </section>

 {/* =========================================================================
 SECTION 3: ALL 100 CITIES REGIONAL DIRECTORY
 ========================================================================= */}
 <section id="all-cities-directory" className="w-full py-16 px-4 sm:px-6 lg:px-8 scroll-mt-6 " data-purpose="hub-directory-content">
 <div className="max-w-7xl mx-auto space-y-8">
 {/* Hero Directory Title Section */}
 <ScrollBlurReveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200 ">
 <div>
 <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-bold uppercase tracking-wider mb-2.5">
 <span className="w-1.5 h-1.5 rounded-full bg-blue-600 animate-pulse" />
 Regional Directory
 </div>
 <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
 All 100 Cities &amp; Regional Hubs
 </h2>
 <p className="text-slate-600 text-sm sm:text-base mt-1 max-w-2xl">
 Transparent fares, verified driver background checks, and flight delay protection nationwide.
 </p>
 </div>

 {/* Live Total Counter Badge */}
 <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-slate-200/80 shadow-xs self-start md:self-auto">
 <MapPin className="w-4 h-4 text-blue-600 " />
 <span className="text-xs text-slate-500 font-medium">Displaying:</span>
 <span className="text-xs font-bold text-slate-900 bg-slate-100 px-2 py-0.5 rounded-md">
 {filteredCities.length} Locations
 </span>
 </div>
 </ScrollBlurReveal>

 {/* Filters & Category Navigation Bar */}
 <ScrollBlurReveal className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Filter Tabs */}
        <div className="flex items-center space-x-2 overflow-x-auto scroller-thin pb-2 pt-1">
 {regionalCategories.map((cat) => {
 const isActive = activeFilter === cat.id;
 return (
 <button
 key={cat.id}
 type="button"
 onClick={() => setActiveFilter(cat.id)}
 className={`px-4 py-2 text-xs font-semibold rounded-lg transition cursor-pointer whitespace-nowrap ${isActive
 ? 'bg-blue-600 text-white shadow-xs'
 : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 hover:border-slate-300 '
 }`}
 >
 {cat.label}
 </button>
 );
 })}
 </div>

 {/* Fast Search Input */}
 <div className="relative w-full md:w-72">
 <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
 <input
 type="text"
 value={searchQuery}
 onChange={(e) => setSearchQuery(e.target.value)}
 placeholder="Filter by city, code (BLR, DEL)..."
 className="w-full text-xs bg-white text-slate-900 pl-9 pr-8 py-2 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent placeholder-slate-400 transition shadow-xs"
 />
 {searchQuery && (
 <button
 type="button"
 onClick={() => setSearchQuery('')}
 className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
 >
 <X className="w-3.5 h-3.5" />
 </button>
 )}
 </div>
 </ScrollBlurReveal>

 {/* 4-Column PresenceGrid */}
 {filteredCities.length > 0 ? (
 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" data-purpose="city-cards-grid">
 {filteredCities.map((city, cityIdx) => {
 const theme = getTagTheme(city.tag, city.region);
 const displayAirportCode = city.airportCode || city.name;

 return (
 <BlurRevealItem
 as="article"
 key={city.id}
 index={cityIdx % 8}
 stagger={0.05}
 className="w-full h-full"
 >
 <TiltCard
 scale={1.025}
 maxTilt={7}
 innerClassName="city-card group bg-white rounded-2xl border border-slate-200/80 shadow-subtle hover:shadow-2xl hover:border-primary/40 transition-all duration-300 flex flex-col overflow-hidden h-full"
 >
 {/* Visual Header with Landmark Image and Badges */}
 <div className="relative h-44 w-full overflow-hidden bg-slate-100 ">
 <img
 src={city.image}
 alt={`${city.displayName || city.name} Landmark`}
 className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
 loading="lazy"
 onError={fallbackOnce('https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=800')}
 />
 <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

 {/* Category Badge */}
 <div className="absolute top-3 right-3">
 <span
 className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider backdrop-blur-sm shadow-xs ${theme.badge}`}
 >
 {city.tag || 'Metro Hub'}
 </span>
 </div>

 {/* State & City Overlay */}
 <div className="absolute bottom-3 left-3.5 text-white">
 <span
 className={`text-[10px] font-semibold uppercase tracking-wider block ${theme.subtitle}`}
 >
 {city.state}
 </span>
 <h3 className="text-xl font-bold leading-tight drop-shadow-sm">
 {city.displayName || city.name}
 </h3>
 </div>
 </div>

 {/* Card Body */}
 <div className="p-4 flex-grow flex flex-col justify-between">
 <div className="space-y-2.5 mb-4">
 <div className="flex items-start gap-2 text-xs text-slate-700 ">
 <Plane className="w-3.5 h-3.5 text-blue-600 mt-0.5 shrink-0" />
 <span className="line-clamp-1">
 {city.airportName}{' '}
 <strong className="text-blue-700 font-mono">
 ({city.airportCode})
 </strong>
 </span>
 </div>
 <div className="flex items-start gap-2 text-xs text-slate-500 ">
 <Navigation className="w-3.5 h-3.5 text-slate-400 mt-0.5 shrink-0" />
 <span className="line-clamp-2">{city.corridors}</span>
 </div>
 </div>

 {/* Tariff and Direct Booking CTA */}
 <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
 <div>
 <span className="text-[10px] text-slate-400 block font-medium">Fixed Fare</span>
 <span className="text-sm font-extrabold text-slate-900 ">
 From ₹{city.startingFare.toLocaleString('en-IN')}
 </span>
 </div>
 <button
 type="button"
 onClick={() => handleBookCity(city.name)}
 className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${theme.button}`}
 >
 <span>Book {displayAirportCode.split(' ')?.[0] || city.name}</span>
 <ArrowRight className="w-3 h-3" />
 </button>
 </div>
 </div>
 </TiltCard>
 </BlurRevealItem>
 );
 })}
 </div>
 ) : (
 /* No Results Placeholder */
 <div className="py-16 text-center">
 <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600 ">
 <MapPin className="w-8 h-8 opacity-60" />
 </div>
 <h3 className="text-lg font-bold text-slate-900 ">No regional hubs found</h3>
 <p className="text-slate-500 text-sm mt-1 max-w-sm mx-auto">
 Try searching for another airport code (like BLR, BOM, GOX) or clear your current filters.
 </p>
 <button
 type="button"
 onClick={() => {
 setSearchQuery('');
 setActiveFilter('all');
 }}
 className="mt-4 px-4 py-2 bg-blue-600 text-white text-xs font-semibold rounded-lg hover:bg-blue-700 transition cursor-pointer"
 >
 View All 100 Cities
 </button>
 </div>
 )}

 {/* Assurance Banner Strip */}
 <ScrollBlurReveal as="section" className="mt-14 p-6 sm:p-8 bg-slate-900 border border-transparent rounded-3xl text-white shadow-xl relative overflow-hidden" data-purpose="service-assurance">
 <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
 <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
 <div className="flex items-start gap-4">
 <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0 border border-white/10">
 <ShieldCheck className="w-6 h-6 text-blue-400" />
 </div>
 <div>
 <h4 className="font-bold text-base text-white">Uniform Nationwide Fares</h4>
 <p className="text-xs text-slate-300 mt-1">No rush-hour surges. Fares are fixed once you book, for corporate and airport trips in all 100 connected cities.</p>
 </div>
 </div>
 <div className="flex items-start gap-4">
 <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0 border border-white/10">
 <Clock className="w-6 h-6 text-amber-400" />
 </div>
 <div>
 <h4 className="font-bold text-base text-white">Automated Flight Tracking</h4>
 <p className="text-xs text-slate-300 mt-1">Drivers automatically adjust pickup times for delayed, diverted, or early domestic flights.</p>
 </div>
 </div>
 <div className="flex items-start gap-4">
 <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0 border border-white/10">
 <Award className="w-6 h-6 text-emerald-400" />
 </div>
 <div>
 <h4 className="font-bold text-base text-white">Top 1% Vetted Drivers</h4>
 <p className="text-xs text-slate-300 mt-1">Police background checked, English-speaking, trained for VIP, business and embassy guests.</p>
 </div>
 </div>
 </div>
 </ScrollBlurReveal>
 </div>
 </section>

 {/* =========================================================================
 SECTION 4: EXECUTIVE PROMISE & CORPORATE CONCIERGE BANNER
 ========================================================================= */}
 <ScrollBlurReveal as="section" className="w-full bg-slate-100/60 pt-16 pb-20 md:pb-16 px-4 sm:px-6 lg:px-8 border-t border-slate-200 ">
 <div className="max-w-7xl mx-auto">
 <div className="p-6 sm:p-10 rounded-3xl bg-white border border-slate-200 shadow-xl relative overflow-hidden">
 {/* Subtle Ambient Glow */}
 <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-blue-100/60 rounded-full blur-2xl pointer-events-none" />

 <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
 {/* Left: Promise Grid */}
 <div className="lg:col-span-7 space-y-6">
 <div>
 <span className="text-xs font-bold uppercase tracking-wider text-primary ">
 Same Service in Every City
 </span>
 <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
 The GoRido National Executive Promise
 </h2>
 <p className="text-sm text-slate-600 mt-2 leading-relaxed">
 Whether you land late at night in Mumbai or leave an office in Gurugram, you get
 the same verified drivers, clean cabs and clear fares in all 100 cities.
 </p>
 </div>

 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
 <BlurRevealItem index={0} stagger={0.06} className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 ">
 <div className="w-10 h-10 rounded-xl bg-blue-50 text-primary flex items-center justify-center shrink-0">
 <Radar size={20} />
 </div>
 <div>
 <h4 className="text-sm font-bold text-slate-900 ">Flight Radar Monitoring</h4>
 <p className="text-xs text-slate-500 mt-1 leading-relaxed">
 Complimentary 60-minute buffer on all delayed inbound flights.
 </p>
 </div>
 </BlurRevealItem>

 <BlurRevealItem index={1} stagger={0.06} className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 ">
 <div className="w-10 h-10 rounded-xl bg-blue-50 text-primary flex items-center justify-center shrink-0">
 <ShieldCheck size={20} />
 </div>
 <div>
 <h4 className="text-sm font-bold text-slate-900 ">Uniformed Drivers</h4>
 <p className="text-xs text-slate-500 mt-1 leading-relaxed">
 Background-checked, experienced drivers in executive attire with signboards.
 </p>
 </div>
 </BlurRevealItem>

 <BlurRevealItem index={2} stagger={0.06} className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 ">
 <div className="w-10 h-10 rounded-xl bg-blue-50 text-primary flex items-center justify-center shrink-0">
 <FileText size={20} />
 </div>
 <div>
 <h4 className="text-sm font-bold text-slate-900 ">Single-Window GST</h4>
 <p className="text-xs text-slate-500 mt-1 leading-relaxed">
 Automated consolidated billing and digital corporate expense integration.
 </p>
 </div>
 </BlurRevealItem>

 <BlurRevealItem index={3} stagger={0.06} className="flex items-start gap-3.5 p-4 rounded-2xl bg-slate-50 border border-slate-200/80 ">
 <div className="w-10 h-10 rounded-xl bg-blue-50 text-primary flex items-center justify-center shrink-0">
 <Sparkles size={20} />
 </div>
 <div>
 <h4 className="text-sm font-bold text-slate-900 ">Pristine Clean Fleet</h4>
 <p className="text-xs text-slate-500 mt-1 leading-relaxed">
 Bottled spring water, wet tissues, Wi-Fi hotspots, and phone cables.
 </p>
 </div>
 </BlurRevealItem>
 </div>
 </div>

 {/* Right: Corporate Concierge Box */}
 <ScrollBlurReveal delay={0.15} className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-slate-950 to-slate-900 text-white shadow-2xl flex flex-col justify-between space-y-6 border border-slate-800">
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
 href="https://wa.me/919873041678?text=Hello%20GoRido%20Concierge,%20I%20would%20like%20to%20inquire%20about%20a%20luxury%20driver%20inquiry"
 target="_blank"
 rel="noopener noreferrer"
 className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold transition-all shadow-md active:scale-98"
 >
 <MessageCircle size={18} />
 <span>Chat on WhatsApp</span>
 </a>

 <Link
 to="/booking"
 className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-primary hover:bg-primary-dull text-white text-sm font-bold transition-all shadow-md shadow-blue-500/20 active:scale-98"
 >
 <CheckCircle2 size={18} />
 <span>Online Instant Reservation</span>
 </Link>

 <p className="text-center text-xs text-slate-400 pt-1">
 Questions?{' '}
 <a
 href="https://api.whatsapp.com/send?phone=919873041678&text=Hi%20GoRido%2C%20I%20need%20help%20with%20a%20cab%20booking."
 target="_blank"
 rel="noopener noreferrer"
 className="text-blue-400 hover:underline font-semibold"
 >
 Chat on WhatsApp
 </a>
 </p>
 </div>
 </ScrollBlurReveal>
 </div>
 </div>
 </div>
 </ScrollBlurReveal>
 </div>
 );
};

export default OurPresence;
