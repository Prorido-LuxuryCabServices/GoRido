import React, { useEffect, useState, useMemo, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  Search, X, Users, MapPin, ArrowRight, 
  Car as CarIcon, Briefcase, ShieldCheck, Sparkles, CheckCircle2, 
  Crown, Zap, Gem, Bus, Star, Layers, BusFront,
  ChevronLeft, ChevronRight, Laptop, MessageCircle, Bot, FileText 
} from 'lucide-react';
import Title from '../components/Title';
import SEO from '../components/SEO';
import { assets } from '../assets/assets';
import { useAppContext } from '../context/AppContext';
import { getCarViewImages, getCarDisplayImage } from '../data/carViewImages';
import PageFaqSection from '../components/PageFaqSection';
import { ScrollBlurReveal, BlurRevealItem } from '../components/animations/ScrollBlurReveal';
import TiltCard from '../components/animations/TiltCard';
import { FLEET_SEGMENTS, getSegmentById, getSegmentForCar } from '../data/fleetSegmentsData';
import { CarsCatalogPattern, VehicleGuidePattern } from '../components/ContextualBgPatterns';

export const getCarComfortUsp = (car) => {
  if (car.comfortUsp) return car.comfortUsp;
  const name = `${car.brand || ''} ${car.model || ''} ${car.name || ''}`.toLowerCase();
  const cat = (car.category || '').toLowerCase();
  const seats = car.seating_capacity || 4;

  if (seats >= 12) return 'Executive Recliner Captain Seats & High Roof';
  if (seats >= 9) return 'Dedicated Chauffeur & Ample Luggage Bay';
  if (name.includes('innova hycross')) return 'Ottoman Recliners & Panoramic Dual AC';
  if (name.includes('crysta') || name.includes('innova')) return 'Ultra-Smooth Highway Suspension & Captain Seats';
  if (name.includes('fortuner')) return 'High Ground Clearance & Command Seating';
  if (name.includes('mercedes') || name.includes('bmw') || name.includes('audi')) return 'First-Class Chauffeur Comfort & Ambient Cabin';
  if (name.includes('camry')) return 'Executive Hybrid Ride & Rear Armrest Controls';
  if (name.includes('ertiga') || name.includes('carens') || name.includes('rumion')) return 'Efficient Family Touring & Generous Legroom';
  if (name.includes('city') || name.includes('ciaz') || name.includes('verna')) return 'Spacious Rear Sofa & Executive Legroom';
  if (name.includes('dzire') || name.includes('amaze') || name.includes('aura')) return 'Budget Friendly & Chilled Rapid AC';
  if (cat.includes('sedan')) return 'Plush Rear Bench & Smooth Ride';
  if (cat.includes('suv')) return 'Elevated Road View & Large Boot Capacity';
  return 'Chilled Air Conditioning & Sanitized Fleet';
};

export const getCarIdealFor = (car) => {
  if (car.idealFor) return car.idealFor;
  const name = `${car.brand || ''} ${car.model || ''} ${car.name || ''}`.toLowerCase();
  const cat = (car.category || '').toLowerCase();
  const seats = car.seating_capacity || 4;

  if (seats >= 12) return 'Corporate Groups, Wedding Guests & Pilgrimages';
  if (seats >= 7) return 'Big Families, Hill Station Getaways & Heavy Luggage';
  if (seats === 6) return 'Executive Team Outings & Airport Group Transfers';
  if (name.includes('mercedes') || name.includes('bmw') || name.includes('audi') || name.includes('camry')) {
    return 'VIP Delegates, Weddings, High-Profile Airport Pickups';
  }
  if (cat.includes('sedan')) return 'Airport Runs, Couple Trips & Business Commutes';
  return 'City Rides, Quick Outstation Trips & Budget Travel';
};

export const getCarLuggageBags = (car) => {
  if (car.luggage_capacity) return car.luggage_capacity;
  const seats = car.seating_capacity || 4;
  if (seats >= 12) return 10;
  if (seats >= 7) return 4;
  if (seats >= 6) return 3;
  return 2;
};

const SEGMENT_ICONS = {
 all: Layers,
 'ultra-luxury': Crown,
 'mid-luxury': Gem,
 'luxury-van': BusFront,
 'luxury-coach': Bus,
 'executive-luxury': Briefcase,
 premium: Star,
 standard: CarIcon,
 'electric-ev': Zap,
};

const MotionDiv = ({ children, className = '', style = {}, delay = 0, yOffset = 20, blur = '10px', ...props }) => (
 <ScrollBlurReveal className={className} style={style} delay={delay} yOffset={yOffset} blur={blur} {...props}>
 {children}
 </ScrollBlurReveal>
);

const serviceBadges = ['Airport Transfer', 'Outstation Cabs', 'Hourly Rental'];

const Cars = () => {
 const [searchParams, setSearchParams] = useSearchParams();
 const navigate = useNavigate();
 const pickupLocationParam = searchParams.get('pickupLocation');
 const segmentParam = (searchParams.get('segment') || searchParams.get('category') || 'all').toLowerCase();

 const { cars, currency, setBookingDraft } = useAppContext();

 const [input, setInput] = useState('');
 const [selectedSegment, setSelectedSegment] = useState(segmentParam);
 const [selectedSeats, setSelectedSeats] = useState('All');
 const [maxPrice, setMaxPrice] = useState(0);
 const [sortBy, setSortBy] = useState('price-low');
 const [filteredCars, setFilteredCars] = useState([]);

  const PAGE_SIZE = 12;
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const tabsContainerRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  // Check overflow and scroll positions for Left/Right scroller arrows
  const checkScroll = () => {
    const el = tabsContainerRef.current;
    if (el) {
      const hasOverflow = el.scrollWidth > el.clientWidth;
      setCanScrollLeft(el.scrollLeft > 6);
      setCanScrollRight(hasOverflow && el.scrollLeft < el.scrollWidth - el.clientWidth - 6);
    }
  };

  useEffect(() => {
    checkScroll();
    const el = tabsContainerRef.current;
    if (el) {
      el.addEventListener('scroll', checkScroll, { passive: true });
    }
    window.addEventListener('resize', checkScroll);
    return () => {
      if (el) el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, [cars]);

  const scrollTabs = (direction) => {
    if (tabsContainerRef.current) {
      const offset = direction === 'left' ? -260 : 260;
      tabsContainerRef.current.scrollBy({ left: offset, behavior: 'smooth' });
    }
  };

  // Sync state if URL searchParam changes
  useEffect(() => {
    const currentParam = (searchParams.get('segment') || searchParams.get('category') || 'all').toLowerCase();
    setSelectedSegment(currentParam);
  }, [searchParams]);

 // Dynamic Segment vehicle count computation
 const segmentCounts = useMemo(() => {
 const map = { all: cars.length };
 FLEET_SEGMENTS.forEach((seg) => {
 if (seg.id !== 'all') {
 map[seg.id] = cars.filter((c) => getSegmentForCar(c).id === seg.id).length;
 }
 });
 return map;
 }, [cars]);

 const handleSelectSegment = (segId) => {
 setSelectedSegment(segId);
 const newParams = new URLSearchParams(searchParams);
 if (segId === 'all') {
 newParams.delete('segment');
 newParams.delete('category');
 } else {
 newParams.set('segment', segId);
 newParams.delete('category');
 }
 setSearchParams(newParams, { replace: true });
 };

 useEffect(() => {
 let result = [...cars];

 // Search query filter
 if (input.trim()) {
 const q = input.toLowerCase();
 result = result.filter(
 (c) =>
 (c.brand && c.brand.toLowerCase().includes(q)) ||
 (c.model && c.model.toLowerCase().includes(q)) ||
 (c.name && c.name.toLowerCase().includes(q)) ||
 (c.category && c.category.toLowerCase().includes(q)) ||
 (c.segment && c.segment.toLowerCase().includes(q)) ||
 (c.segment_name && c.segment_name.toLowerCase().includes(q)) ||
 (c.location && c.location.toLowerCase().includes(q))
 );
 }

 // 8-Segment Hierarchy Filter
 if (selectedSegment !== 'all') {
 result = result.filter((c) => getSegmentForCar(c).id === selectedSegment);
 }

 // Seating Capacity filter
 if (selectedSeats !== 'All') {
 if (selectedSeats === '4-5') {
 result = result.filter((c) => (c.seating_capacity || 4) <= 5);
 } else if (selectedSeats === '6-7') {
 result = result.filter((c) => (c.seating_capacity || 4) >= 6 && (c.seating_capacity || 4) <= 7);
 } else if (selectedSeats === '8+') {
 result = result.filter((c) => (c.seating_capacity || 4) >= 8);
 }
 }

 // Max Price filter
 if (maxPrice > 0) {
 result = result.filter((c) => (c.starting_from || c.pricePerDay || c.airport_base_price || 0) <= maxPrice);
 }

 // Sort (default: price-low / economy first)
 if (sortBy === 'price-low' || sortBy === 'featured') {
 result.sort((a, b) => (a.airport_base_price || a.starting_from || a.pricePerDay || 0) - (b.airport_base_price || b.starting_from || b.pricePerDay || 0));
 } else if (sortBy === 'price-high') {
 result.sort((a, b) => (b.airport_base_price || b.starting_from || b.pricePerDay || 0) - (a.airport_base_price || a.starting_from || a.pricePerDay || 0));
 } else if (sortBy === 'seats') {
 result.sort((a, b) => (b.seating_capacity || 0) - (a.seating_capacity || 0));
 }

 setFilteredCars(result);
 setVisibleCount(PAGE_SIZE);
 }, [input, selectedSegment, selectedSeats, maxPrice, sortBy, cars]);

  const handleBookNow = (car) => {
    setBookingDraft((prev) => ({
      ...prev,
      selectedCarId: car._id
    }));
    navigate(`/booking?carId=${car._id}&mode=individual&serviceType=outstation_roundtrip`);
    window.scrollTo(0, 0);
  };

 const schema = {
 "@context": "https://schema.org",
 "@type": "ItemList",
 "name": "GoRido Vehicle Fleet",
 "itemListElement": filteredCars.slice(0, 10).map((c, idx) => ({
 "@type": "ListItem",
 "position": idx + 1,
 "name": `${c.brand} ${c.model}`,
 "description": c.description,
 "image": c.image
 }))
 };

 return (
 <div className="relative overflow-hidden bg-light/30 min-h-screen pb-24 sm:pb-16 transition-colors duration-200">
 <CarsCatalogPattern />
 <SEO
 title="Explore Vehicle Fleet & Transparent Pricing"
 description="Browse GoRido's premium fleet of sedans, SUVs, luxury cars, hatchbacks, and tempo travelers. Clear per-km and per-day fares with verified professional drivers."
 schema={schema}
 />

 {/* Header Banner - Clean Light/Dark Edition */}
 <div className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50/50 text-slate-900 py-16 md:py-20 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 text-center border-b border-borderColor/60 ">
 <div className="absolute inset-0 bg-dot-matrix-subtle opacity-30 pointer-events-none" />
 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[280px] bg-blue-500/5 blur-3xl rounded-full pointer-events-none" />

 <MotionDiv
 initial={{ opacity: 0, y: 20 }}
 animate={{ opacity: 1, y: 0 }}
 transition={{ duration: 0.5 }}
 className="relative max-w-4xl mx-auto"
 >
 <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
 <CarIcon size={14} className="text-[#1D61F2]" />
 GoRido Fleet Catalog
 </span>
 <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 mt-4 tracking-tight">
 Explore Our <span className="text-[#1D61F2]">Premium Fleet</span>
 </h1>
 <p className="text-slate-600 mt-3 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
 Choose from a wide variety of verified, air-conditioned, and sanitized vehicles for city errands, airport transfers, or multi-day outstation road trips.
 </p>

 {/* Search Input */}
 <div className="flex items-center bg-white px-4 mt-7 max-w-xl mx-auto h-13 rounded-2xl border border-slate-200/90 focus-within:border-primary focus-within:ring-2 focus-within:ring-blue-500/20 shadow-md transition">
 <Search size={18} className="mr-3 text-slate-400 shrink-0" />
 <input
 onChange={(e) => setInput(e.target.value)}
 value={input}
 type="text"
 placeholder="Search by brand (e.g. BMW, Toyota, Innova), model, or city..."
 className="w-full h-full outline-none text-slate-900 placeholder-slate-400 text-sm bg-transparent"
 />
 {input && (
 <button
 onClick={() => setInput('')}
 className="text-xs text-slate-400 hover:text-white font-semibold cursor-pointer p-1 bg-white/10 rounded-full"
 >
 <X size={15} />
 </button>
 )}
 </div>
 </MotionDiv>
    </div>

    {/* 4 Convenient Ways to Book Your Fleet Showcase */}
    <section className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto -mt-6 mb-3 relative z-10">
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-md">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-primary text-xs font-bold uppercase tracking-wider">
              <Sparkles size={13} className="text-primary" />
              Ways to Book
            </span>
            <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 mt-2 tracking-tight">
              4 Seamless Ways to <span className="text-primary">Book Your Ride</span>
            </h2>
            <p className="text-slate-500 text-xs sm:text-sm mt-1 max-w-2xl">
              Choose the booking method that matches your convenience — from instant web booking to direct WhatsApp dispatch, 24/7 AI chat, or multi-vehicle custom quotes.
            </p>
          </div>
          <div className="hidden lg:flex items-center gap-2 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-3.5 py-1.5 rounded-full shrink-0">
            <CheckCircle2 size={15} className="text-emerald-600" />
            <span>Zero Booking Surcharge • Instant Slip</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Way 1: Online Booking Form */}
          <div className="rounded-2xl border border-slate-200/80 bg-gradient-to-b from-slate-50/60 to-white p-5 flex flex-col justify-between hover:border-primary/50 hover:shadow-md transition group">
            <div>
              <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-primary flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Laptop size={20} />
              </div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded-md">Way 01</span>
                <span className="text-[11px] font-semibold text-emerald-600">Self-Service</span>
              </div>
              <h3 className="text-base font-bold text-slate-900">Online Booking Form</h3>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                Select your route, dates, and pick your preferred cab with transparent per-km rates and flat airport fares.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('fleet-list');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="mt-4 w-full py-2.5 px-3 rounded-xl bg-slate-900 hover:bg-primary text-white text-xs font-semibold transition cursor-pointer flex items-center justify-center gap-1.5 shadow-xs"
            >
              <span>Select Fleet Below</span>
              <ArrowRight size={13} />
            </button>
          </div>

          {/* Way 2: Direct WhatsApp Concierge */}
          <div className="rounded-2xl border border-emerald-200/80 bg-gradient-to-b from-emerald-50/40 to-white p-5 flex flex-col justify-between hover:border-emerald-500/50 hover:shadow-md transition group">
            <div>
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <MessageCircle size={20} />
              </div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-100/70 px-2 py-0.5 rounded-md">Way 02</span>
                <span className="text-[11px] font-semibold text-emerald-600">⚡ 60s Dispatch</span>
              </div>
              <h3 className="text-base font-bold text-slate-900">WhatsApp Concierge</h3>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                Connect directly with our 24/7 dispatch desk at <strong className="text-slate-700">+91 9873041678</strong>. Send your itinerary for instant fare lock.
              </p>
            </div>
            <a
              href="https://wa.me/919873041678?text=Hello%20GoRido!%20I%20want%20to%20book%20a%20cab%20for%20an%20upcoming%20trip.%20Please%20share%20availability%20and%20rates."
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 w-full py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold transition cursor-pointer flex items-center justify-center gap-1.5 shadow-xs"
            >
              <MessageCircle size={14} />
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Way 3: AI Assistant (24/7) */}
          <div className="rounded-2xl border border-indigo-200/80 bg-gradient-to-b from-indigo-50/40 to-white p-5 flex flex-col justify-between hover:border-indigo-500/50 hover:shadow-md transition group">
            <div>
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Bot size={20} />
              </div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-100/70 px-2 py-0.5 rounded-md">Way 03</span>
                <span className="text-[11px] font-semibold text-indigo-600">Smart Agent</span>
              </div>
              <h3 className="text-base font-bold text-slate-900">Ask AI Assistant</h3>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                Need help sizing seats, luggage space, or finding the cheapest tier? Get instant personalized recommendations from AI.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                window.dispatchEvent(
                  new CustomEvent('open-gorido-ai-chat', {
                    detail: { prompt: 'Recommend the best cab category for my outstation journey.' }
                  })
                );
              }}
              className="mt-4 w-full py-2.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition cursor-pointer flex items-center justify-center gap-1.5 shadow-xs"
            >
              <Sparkles size={14} />
              <span>Ask AI Assistant</span>
            </button>
          </div>

          {/* Way 4: Custom Group & Event Quote */}
          <div className="rounded-2xl border border-amber-200/80 bg-gradient-to-b from-amber-50/40 to-white p-5 flex flex-col justify-between hover:border-amber-500/50 hover:shadow-md transition group">
            <div>
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-600 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <FileText size={20} />
              </div>
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-700 bg-amber-100/70 px-2 py-0.5 rounded-md">Way 04</span>
                <span className="text-[11px] font-semibold text-amber-600">B2B & Events</span>
              </div>
              <h3 className="text-base font-bold text-slate-900">Custom Group Quote</h3>
              <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                Multi-vehicle convoy for weddings, corporate offsites, or group airport shuttles. Receive a digital lead-to-estimate quotation.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                navigate('/contact');
                window.scrollTo(0, 0);
              }}
              className="mt-4 w-full py-2.5 px-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold transition cursor-pointer flex items-center justify-center gap-1.5 shadow-xs"
            >
              <span>Request Custom Quote</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </div>
      </div>
    </section>

    {/* Search & Filter Bar */}
    <div id="fleet-list" className="relative scroll-mt-24 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto mt-6">
      <span id="fleet" className="absolute -top-24 left-0 opacity-0 pointer-events-none" aria-hidden="true" />
      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200/80 shadow-xs space-y-3.5">
      
        {/* Header & Quick Counter */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sparkles size={16} className="text-primary" />
            <h2 className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">Fleet Segments</h2>
            <span className="text-xs text-slate-400 font-normal">
              • {filteredCars.length} of {cars.length} vehicles available
            </span>
          </div>

          {/* Reset All Filters if Active */}
          {(selectedSegment !== 'all' || selectedSeats !== 'All' || maxPrice > 0 || input) && (
            <button
              type="button"
              onClick={() => {
                handleSelectSegment('all');
                setSelectedSeats('All');
                setMaxPrice(0);
                setInput('');
              }}
              className="text-primary text-xs font-bold hover:underline cursor-pointer flex items-center gap-1"
            >
              <span>Reset All Filters</span>
            </button>
          )}
        </div>

        {/* 8-Segment Horizontal Scroller with Controls */}
        <div className="relative group/scroller">
          {/* Left Scroller Arrow */}
          {canScrollLeft && (
            <div className="absolute left-0 top-0 bottom-1 z-20 flex items-center pr-3 pl-0.5 bg-gradient-to-r from-white via-white/90 to-transparent pointer-events-auto transition-opacity duration-200">
              <button
                type="button"
                onClick={() => scrollTabs('left')}
                aria-label="Scroll left"
                className="w-7 h-7 rounded-full bg-white border border-slate-200 text-slate-700 hover:text-primary hover:border-primary/40 shadow-sm flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
              >
                <ChevronLeft size={15} strokeWidth={2.4} />
              </button>
            </div>
          )}

          {/* Scrollable Tabs Bar */}
          <div
            ref={tabsContainerRef}
            onScroll={checkScroll}
            onWheel={(e) => {
              if (tabsContainerRef.current && Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
                if (tabsContainerRef.current.scrollWidth > tabsContainerRef.current.clientWidth) {
                  tabsContainerRef.current.scrollLeft += e.deltaY;
                }
              }
            }}
            className="overflow-x-auto scroll-smooth py-1 px-0.5 scroller-thin"
          >
            <div className="flex items-center gap-2 min-w-max pb-0.5">
              {FLEET_SEGMENTS.map((seg) => {
                const isSelected = selectedSegment === seg.id;
                const count = segmentCounts[seg.id] ?? 0;
                const IconComp = SEGMENT_ICONS[seg.id] || CarIcon;
                return (
                  <button
                    key={seg.id}
                    type="button"
                    onClick={() => handleSelectSegment(seg.id)}
                    className={`group flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs sm:text-[13px] font-medium transition-all duration-200 cursor-pointer select-none whitespace-nowrap ${
                      isSelected
                        ? 'bg-primary text-white shadow-xs shadow-primary/30'
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-900 border border-slate-200/70'
                    }`}
                  >
                    <IconComp
                      size={14}
                      strokeWidth={isSelected ? 2.2 : 1.8}
                      className={isSelected ? 'text-white' : 'text-slate-500 group-hover:text-primary transition-colors'}
                    />
                    <span>{seg.shortName}</span>
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10.5px] font-normal leading-none ${
                        isSelected
                          ? 'bg-white/20 text-white'
                          : 'bg-slate-200/70 text-slate-600'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Scroller Arrow */}
          {canScrollRight && (
            <div className="absolute right-0 top-0 bottom-1 z-20 flex items-center pl-3 pr-0.5 bg-gradient-to-l from-white via-white/90 to-transparent pointer-events-auto transition-opacity duration-200">
              <button
                type="button"
                onClick={() => scrollTabs('right')}
                aria-label="Scroll right"
                className="w-7 h-7 rounded-full bg-white border border-slate-200 text-slate-700 hover:text-primary hover:border-primary/40 shadow-sm flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
              >
                <ChevronRight size={15} strokeWidth={2.4} />
              </button>
            </div>
          )}
        </div>

        {/* Unified Single-Line Filter Row: Capacity + Budget + Sort All Together */}
        <div className="pt-2.5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            {/* Seating Filter */}
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-slate-600">Capacity:</span>
              <select
                value={selectedSeats}
                onChange={(e) => setSelectedSeats(e.target.value)}
                className="px-2.5 py-1.5 rounded-xl border border-slate-200 text-xs text-slate-700 bg-slate-50/70 focus:bg-white font-medium cursor-pointer transition hover:border-slate-300 outline-none"
              >
                <option value="All">All Capacities</option>
                <option value="4-5">4 - 5 Seater</option>
                <option value="6-7">6 - 7 Seater (Family)</option>
                <option value="8+">8+ Seater (Tempo/Van/Bus)</option>
              </select>
            </div>

            {/* Price Cap Filter */}
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-slate-600">Max Budget:</span>
              <select
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="px-2.5 py-1.5 rounded-xl border border-slate-200 text-xs text-slate-700 bg-slate-50/70 focus:bg-white font-medium cursor-pointer transition hover:border-slate-300 outline-none"
              >
                <option value="0">Any Budget</option>
                <option value="5000">Under {currency}5,000</option>
                <option value="15000">Under {currency}15,000</option>
                <option value="35000">Under {currency}35,000</option>
              </select>
            </div>

            {/* Sort Filter - Integrated in the same single filter row */}
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-slate-600">Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-2.5 py-1.5 rounded-xl border border-slate-200 text-xs text-slate-700 bg-slate-50/70 focus:bg-white font-medium cursor-pointer transition hover:border-slate-300 outline-none"
              >
                <option value="featured">Featured / Recommended</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="seats">Capacity: Seats (High to Low)</option>
              </select>
            </div>
          </div>

          {/* Quick 14-Day Live Availability Live Status Hint */}
          <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-2.5 py-1 rounded-lg">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-medium">14-Day Live Availability Active</span>
          </div>
        </div>

        {/* Active Segment Spotlight Banner */}
        {selectedSegment !== 'all' && (() => {
          const currentSeg = getSegmentById(selectedSegment);
          const SpotlightIcon = SEGMENT_ICONS[currentSeg.id] || CarIcon;
          return (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="p-3.5 rounded-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-indigo-950 text-white shadow-xs border border-slate-800"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2.5">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <div className="w-6 h-6 rounded-lg bg-white/10 flex items-center justify-center text-amber-400">
                      <SpotlightIcon size={14} strokeWidth={2} />
                    </div>
                    <h3 className="font-bold text-sm text-white tracking-tight">
                      {currentSeg.name}
                    </h3>
                    <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full border ${currentSeg.accentBg}`}>
                      <span>{currentSeg.badge}</span>
                    </span>
                    <span className="text-xs font-semibold text-emerald-400 bg-emerald-950/40 border border-emerald-500/25 px-2 py-0.5 rounded-lg">
                      Starting ₹{currentSeg.startingPerKm}/km
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 mt-1 max-w-2xl font-normal">
                    {currentSeg.tagline} • <span className="text-amber-200 font-medium">{currentSeg.fleetModels || currentSeg.sampleModels}</span>
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {currentSeg.highlights?.slice(0, 3).map((hl, i) => (
                    <span key={i} className="text-[10.5px] bg-white/10 text-slate-200 px-2 py-0.5 rounded-lg border border-white/10 font-normal whitespace-nowrap">
                      ✓ {hl}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })()}
      </div>


 {/* Cars Counter */}
 <div className="flex items-center justify-between mt-6 text-sm text-gray-500">
 <p>
 Showing <strong>{filteredCars.length}</strong> cab{filteredCars.length !== 1 ? 's' : ''} available with verified drivers
 </p>
 </div>

 {/* Loading Skeleton */}
 {cars.length === 0 ? (
 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
 {[1, 2, 3, 4, 5, 6].map((sk) => (
 <div key={sk} className="bg-white rounded-3xl overflow-hidden border border-borderColor/60 shadow-xs animate-pulse">
 <div className="aspect-[16/10] bg-gray-200" />
 <div className="p-5 space-y-3">
 <div className="h-5 bg-gray-200 rounded-md w-2/3" />
 <div className="h-3 bg-gray-200 rounded-md w-1/3" />
 <div className="grid grid-cols-2 gap-2 pt-3">
 <div className="h-4 bg-gray-100 rounded" />
 <div className="h-4 bg-gray-100 rounded" />
 </div>
 <div className="h-9 bg-gray-200 rounded-xl mt-4" />
 </div>
 </div>
 ))}
 </div>
 ) : (
  <>
  {/* Cars Grid */}
  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
  {filteredCars.map((car, index) => {
  const carSeg = getSegmentForCar(car);
 return (
 <BlurRevealItem
 key={car._id || index}
 index={index}
 stagger={0.04}
 className="w-full h-full"
 >
 <TiltCard
 scale={1.025}
 maxTilt={7}
 innerClassName="group bg-white rounded-3xl overflow-hidden border border-borderColor/70 shadow-sm hover:shadow-2xl hover:border-primary/40 transition-all duration-300 flex flex-col justify-between h-full"
 >
 <div>
 {/* Image Box */}
 <div
 onClick={() => {
 navigate(`/car-details/${car._id}`);
 window.scrollTo(0, 0);
 }}
 className="relative aspect-[16/10] overflow-hidden bg-gradient-to-b from-slate-50 via-slate-50 to-slate-100/70 px-4 pt-8 pb-4 flex items-end justify-center cursor-pointer"
 >
 {/* Shared Ground Contact Shadow Baseline */}
 <div className="absolute bottom-5 left-1/2 -translate-x-1/2 w-3/4 h-3 bg-slate-300/35 rounded-[100%] blur-[3px] pointer-events-none" />
 <img
 src={getCarDisplayImage(car)}
 alt={`${car.brand} ${car.model}`}
 loading="lazy"
 decoding="async"
 className="w-full h-[78%] max-h-[148px] object-contain object-bottom transition-transform duration-700 group-hover:scale-105 z-1 relative"
 />

 {(() => {
 const CardSegmentIcon = SEGMENT_ICONS[carSeg.id] || CarIcon;
 return (
 <div className={`absolute top-3 left-3 backdrop-blur-md inline-flex items-center gap-1.5 font-medium text-[11px] px-2.5 py-1 rounded-full shadow-xs border ${carSeg.accentBg || 'bg-white/95 text-primary border-primary/20'}`}>
 <CardSegmentIcon size={12} strokeWidth={2} />
 <span>{carSeg.badge || car.category}</span>
 </div>
 );
 })()}

 {(car.isAvailable ?? car.isAvaliable ?? true) ? (
 <div className="absolute top-3 right-3 bg-emerald-500 text-white font-bold text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-xs">
 Instant Confirm
 </div>
 ) : (
 <div className="absolute top-3 right-3 bg-slate-600 text-white font-bold text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-xs">
 On Request
 </div>
 )}

 {car.monthlyPromo?.active && (
 <div className="absolute top-10 left-3 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold text-[10px] px-2.5 py-0.5 rounded-full shadow-xs flex items-center gap-1">
 <Sparkles size={11} />
 <span>{car.monthlyPromo.badge || 'Monthly Special'}</span>
 </div>
 )}
 <div className="absolute bottom-3 right-3 bg-black/80 backdrop-blur-xs text-white px-3 py-1.5 rounded-xl text-right shadow-sm">
 <span className="font-bold text-base">{currency}{car.pricePerDay || 5400}</span>
 <span className="text-[10px] text-gray-300"> / day</span>
 <span className="block text-[9px] text-emerald-300 font-semibold">2-Way Base (300 km + 2hr)</span>
 </div>
 </div>

 {/* Content */}
 <div className="p-5">
 <div className="flex items-start justify-between">
 <div>
 <h3
 onClick={() => {
 navigate(`/car-details/${car._id}`);
 window.scrollTo(0, 0);
 }}
 className="text-lg font-bold text-gray-900 group-hover:text-primary transition cursor-pointer"
 >
 {car.brand} {car.model}
 </h3>
 <p className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded-md inline-block mt-1">✓ Clean &amp; Sanitized AC Cab</p>
 </div>
 <div className="text-right">
 <span className="text-xs font-bold text-gray-800 bg-slate-100 border border-slate-200/80 px-2 py-0.5 rounded-md inline-block">
 {currency}{car.extra_km_rate || car.pricePerKm || 18}/km
 </span>
 <span className="block text-[10px] font-semibold text-slate-700 mt-1">2-Way Round-Trip</span>
 <span className="block text-[9px] font-medium text-slate-500 mt-0.5">
 Min 300 km/day • +30 km & 2h buffer
 </span>
 <span className="block text-[9px] font-medium text-slate-500">
 Day DA: +{currency}{car.driver_allowance_day || (car.category === 'Sedan' ? 500 : car.category === 'SUV' ? 600 : 750)}
 </span>
 </div>
 </div>

                  {/* Specs & USPs Grid */}
                  <div className="mt-4 pt-3.5 border-t border-slate-100 space-y-2.5">
                    {/* Top Row: Passengers & Luggage Bags Prominently on Top */}
                    <div className="grid grid-cols-2 gap-2 text-xs font-medium text-slate-700">
                      <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
                        <Users size={15} className="text-primary shrink-0" />
                        <span className="font-semibold text-slate-900">{car.seating_capacity || 4} Passengers</span>
                      </div>
                      <div className="flex items-center gap-2 bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-100">
                        <Briefcase size={15} className="text-primary shrink-0" />
                        <span className="font-semibold text-slate-900">{getCarLuggageBags(car)} Luggage Bags</span>
                      </div>
                    </div>

                    {/* Comfort USP Pill */}
                    <div className="text-[11px] font-semibold text-slate-800 bg-blue-50/70 border border-blue-200/60 px-3 py-1.5 rounded-xl flex items-center gap-1.5">
                      <Sparkles size={13} className="text-primary shrink-0" />
                      <span className="truncate">{getCarComfortUsp(car)}</span>
                    </div>

                    {/* Ideal For Snippet */}
                    <p className="text-[11px] text-slate-500 font-normal leading-tight px-1">
                      🎯 <strong className="text-slate-700 font-medium">Best for:</strong> {getCarIdealFor(car)}
                    </p>

                    {/* Quality Badges */}
                    <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-600 pt-0.5">
                      <div className="flex items-center gap-1.5">
                        <ShieldCheck size={14} className="text-emerald-600 shrink-0" />
                        <span className="truncate">Verified Driver</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />
                        <span className="truncate">Clean AC Fleet</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons: Details, WhatsApp, Book Now */}
              <div className="p-5 pt-0 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    navigate(`/car-details/${car._id}`);
                    window.scrollTo(0, 0);
                  }}
                  className="py-2.5 px-3 rounded-xl border border-slate-200 hover:border-primary text-slate-700 hover:text-primary text-xs font-semibold transition cursor-pointer text-center whitespace-nowrap"
                >
                  Details
                </button>
                <a
                  href={`https://wa.me/919873041678?text=${encodeURIComponent(
                    `Hi GoRido! I want to book the ${car.brand} ${car.model} (${car.seating_capacity || 4} Seater). Please share fare & availability.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="py-2.5 px-3 rounded-xl border border-emerald-300 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-semibold transition cursor-pointer flex items-center justify-center gap-1 shrink-0 whitespace-nowrap"
                  title="Book via WhatsApp"
                >
                  <MessageCircle size={14} className="text-emerald-600 fill-emerald-600" />
                  <span>WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleBookNow(car)}
                  className="flex-1 py-2.5 px-3 rounded-xl bg-primary hover:bg-primary-dull text-white text-xs font-semibold transition shadow-xs hover:shadow cursor-pointer flex items-center justify-center gap-1 whitespace-nowrap"
                >
                  <span>Book Now</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            </TiltCard>
          </BlurRevealItem>
        );
      })}
    </div>
  </>
  )}

 {cars.length > 0 && filteredCars.length === 0 && (
 <div className="text-center py-20 bg-white rounded-3xl border border-borderColor mt-6 p-8">
 <CarIcon size={44} className="mx-auto text-slate-300 mb-2" />
 <h3 className="text-lg font-bold text-gray-800 mt-3">No vehicles found</h3>
 <p className="text-sm text-gray-500 mt-1">Try adjusting your filters or search keywords.</p>
 <button
 onClick={() => {
 handleSelectSegment('all');
 setInput('');
 }}
 className="mt-4 px-5 py-2 bg-primary text-white text-xs font-semibold rounded-xl cursor-pointer"
 >
 Reset All Filters
 </button>
 </div>
 )}

 {/* Fleet Capacity & Luggage Fit Guide */}
 <section className="relative overflow-hidden rounded-3xl p-6 sm:p-8 mt-20 pt-16 border-t border-slate-200/80">
 <VehicleGuidePattern />
 <div className="text-center max-w-2xl mx-auto mb-12">
 <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/70 text-blue-600 text-xs font-bold uppercase tracking-wider mb-3 shadow-2xs">
 <Briefcase size={13} className="text-blue-500" />
 Vehicle Capacity Guide
 </span>
 <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
 Not Sure Which Cab <span className="text-[#1D61F2]">Fits Your Trip?</span>
 </h2>
 <p className="text-slate-500 text-xs sm:text-sm mt-2 leading-relaxed">
 Compare seating capacity, luggage allowances, and ideal use cases to pick the perfect ride for your journey.
 </p>
 </div>

 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
 {/* Sedan */}
 <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between">
 <div>
 <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center mb-4">
 <CarIcon size={22} />
 </div>
 <h3 className="text-lg font-bold text-slate-900">Prime Sedan</h3>
 <p className="text-xs text-slate-400 font-medium mt-0.5">Dzire, Etios, Aura, Ciaz</p>
 
 <div className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-600">
 <div className="flex items-center justify-between">
 <span className="text-slate-400">Passengers:</span>
 <span className="font-bold text-slate-800">4 Passengers</span>
 </div>
 <div className="flex items-center justify-between">
 <span className="text-slate-400">Luggage Space:</span>
 <span className="font-bold text-slate-800">2 Medium Bags</span>
 </div>
 <div className="flex items-center justify-between">
 <span className="text-slate-400">Air Conditioning:</span>
 <span className="font-bold text-emerald-600">Guaranteed AC</span>
 </div>
 </div>
 </div>

 <div className="mt-4 pt-3 border-t border-slate-100">
 <p className="text-[11px] text-slate-500 leading-relaxed">
 <strong className="text-slate-700">Ideal for:</strong> Couples, small families, airport pickups, and budget-friendly city rentals.
 </p>
 </div>
 </div>

 {/* SUV */}
 <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between">
 <div>
 <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center mb-4">
 <Users size={22} />
 </div>
 <h3 className="text-lg font-bold text-slate-900">Spacious SUV / MUV</h3>
 <p className="text-xs text-slate-400 font-medium mt-0.5">Ertiga, Carens, XL6</p>
 
 <div className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-600">
 <div className="flex items-center justify-between">
 <span className="text-slate-400">Passengers:</span>
 <span className="font-bold text-slate-800">6 Passengers</span>
 </div>
 <div className="flex items-center justify-between">
 <span className="text-slate-400">Luggage Space:</span>
 <span className="font-bold text-slate-800">3-4 Medium Bags</span>
 </div>
 <div className="flex items-center justify-between">
 <span className="text-slate-400">Rear AC Vents:</span>
 <span className="font-bold text-emerald-600">Dual Zone AC</span>
 </div>
 </div>
 </div>

 <div className="mt-4 pt-3 border-t border-slate-100">
 <p className="text-[11px] text-slate-500 leading-relaxed">
 <strong className="text-slate-700">Ideal for:</strong> Family outstation road trips, airport transfers with luggage, and group travel.
 </p>
 </div>
 </div>

 {/* Innova Crysta / Hycross */}
 <div className="bg-white rounded-3xl p-6 border border-amber-200/80 shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden flex flex-col justify-between">
 <span className="absolute top-4 right-4 bg-amber-500 text-white text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full">
 Top Pick
 </span>
 <div>
 <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 border border-amber-100 flex items-center justify-center mb-4">
 <Sparkles size={22} />
 </div>
 <h3 className="text-lg font-bold text-slate-900">Innova Crysta / Hycross</h3>
 <p className="text-xs text-slate-400 font-medium mt-0.5">Toyota Innova Crysta, Hycross</p>
 
 <div className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-600">
 <div className="flex items-center justify-between">
 <span className="text-slate-400">Passengers:</span>
 <span className="font-bold text-slate-800">7 Passengers</span>
 </div>
 <div className="flex items-center justify-between">
 <span className="text-slate-400">Luggage Space:</span>
 <span className="font-bold text-slate-800">4-5 Large Bags</span>
 </div>
 <div className="flex items-center justify-between">
 <span className="text-slate-400">Seating Style:</span>
 <span className="font-bold text-amber-600">Captain Reclining Seats</span>
 </div>
 </div>
 </div>

 <div className="mt-4 pt-3 border-t border-slate-100">
 <p className="text-[11px] text-slate-500 leading-relaxed">
 <strong className="text-slate-700">Ideal for:</strong> Long-distance highway travel, hill stations, corporate VIPs, and maximum comfort.
 </p>
 </div>
 </div>

 {/* Luxury & Executive */}
 <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between">
 <div>
 <div className="w-12 h-12 rounded-2xl bg-violet-50 text-violet-600 border border-violet-100 flex items-center justify-center mb-4">
 <ShieldCheck size={22} />
 </div>
 <h3 className="text-lg font-bold text-slate-900">Luxury & Executive</h3>
 <p className="text-xs text-slate-400 font-medium mt-0.5">Mercedes, BMW, Audi, Urbania</p>
 
 <div className="mt-4 pt-4 border-t border-slate-100 space-y-2 text-xs text-slate-600">
 <div className="flex items-center justify-between">
 <span className="text-slate-400">Driver:</span>
 <span className="font-bold text-slate-800">Uniformed & Groomed</span>
 </div>
 <div className="flex items-center justify-between">
 <span className="text-slate-400">Amenities:</span>
 <span className="font-bold text-slate-800">Water, WiFi, Chargers</span>
 </div>
 <div className="flex items-center justify-between">
 <span className="text-slate-400">Status:</span>
 <span className="font-bold text-violet-600">White Glove VIP</span>
 </div>
 </div>
 </div>

 <div className="mt-4 pt-3 border-t border-slate-100">
 <p className="text-[11px] text-slate-500 leading-relaxed">
 <strong className="text-slate-700">Ideal for:</strong> Weddings, celebrity travel, diplomatic delegations, and high-profile corporate events.
 </p>
 </div>
 </div>
 </div>
 </section>

 {/* Fleet & Vehicle FAQs Section */}
 <PageFaqSection
 patternContext="cars"
 badge="Fleet & Capacity FAQs"
 title="Frequently Asked Questions About Our Fleet"
 subtitle="Learn about passenger capacities, luggage allowances, AC hill performance, and commercial vehicle safety."
 faqs={[
 {
 q: "How do I choose between a Sedan, SUV, and Innova Crysta for my luggage?",
 a: "A Sedan (Dzire/Etios) comfortably fits 4 passengers with 2 medium suitcases. A Family SUV (Ertiga/Carens) accommodates 6 passengers with 3 to 4 bags. For maximum highway comfort and large luggage capacity (up to 5 large bags), we recommend the Toyota Innova Crysta or Hycross with reclining captain seats."
 },
 {
 q: "Is air conditioning (AC) kept on during steep hill climbs (Ooty, Manali, Shimla)?",
 a: "Air conditioning remains on throughout all plains, expressways, and regular highways. During exceptionally steep, high-gradient hill climbs, drivers may temporarily regulate the AC blower to prevent engine overheating, in accordance with standard automotive safety protocols."
 },
 {
 q: "Are all vehicles verified, sanitized, and commercially permitted?",
 a: "Yes, 100% of our fleet holds valid yellow commercial registrations, All-India Tourist Permits (AITP), up-to-date fitness certificates, and comprehensive passenger liability insurance. Every vehicle undergoes full cabin sanitization and vacuuming prior to dispatch."
 },
 {
 q: "Can I request a specific vehicle model or color preference?",
 a: "Yes! While booking online or coordinating with our concierge, you can specify your model preference (e.g. Maruti Dzire vs Honda Amaze, or Innova Crysta vs Innova Hycross), and our dispatch managers will prioritize your choice based on hub availability."
 },
 {
 q: "Do you offer group vans (Force Urbania) and charter coaches (Volvo)?",
 a: "Yes, our fleet includes 9 to 26-seater Force Urbania and luxury Tempo Travellers, as well as 35 to 55-seater Volvo and BharatBenz air-suspension coaches with verified dual-driver crews for large group travel."
 }
 ]}
 />
 </div>
 </div>
 );
};

export default Cars;
