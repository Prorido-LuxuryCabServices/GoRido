import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  CheckCircle2,
  Phone,
  ShieldCheck,
  Clock,
  MapPin,
  ChevronDown,
  ArrowRight,
  Sparkles,
  Users,
  Briefcase,
  Airplay,
  Headset,
  FileText,
  Lock,
  Award,
  Radar,
  UserCheck,
  BadgePercent,
  Coffee,
  Wrench,
  Mic,
  Gauge,
  HelpCircle,
  Car,
  Calendar,
  BookOpen,
  Send,
  Check,
  Plane,
  Navigation,
  ArrowLeftRight,
  MessageCircle
} from 'lucide-react';
import SEO from '../components/SEO';
import ServiceBgPattern from '../components/ServiceBgPattern';
import { PageFaqPattern, BlogEditorialPattern } from '../components/ContextualBgPatterns';
import { getServiceBySlug, servicePageList } from '../data/servicePageData';
import { allCitiesData } from '../data/citiesData';
import { allAirportsData } from '../data/airportsData';
import { useAppContext } from '../context/AppContext';
import { getCarDisplayImage } from '../data/carViewImages';
import AirportTransferPage from './AirportTransferPage';
import RouteMapStory from '../components/RouteMapStory';
import { ROUTE_MAP_SERVICE_SLUGS } from '../data/journeyStory';

const iconMap = {
  radar: Radar,
  userCheck: UserCheck,
  shield: ShieldCheck,
  shieldCheck: ShieldCheck,
  clock: Clock,
  badgePercent: BadgePercent,
  coffee: Coffee,
  wrench: Wrench,
  mapPin: MapPin,
  user: UserCheck,
  sparkles: Sparkles,
  fileText: FileText,
  headset: Headset,
  lock: Lock,
  users: Users,
  award: Award,
  briefcase: Briefcase,
  heart: Award,
  mic: Mic,
  gauge: Gauge
};

const serviceBlogs = [
  {
    id: 'outstation-road-trip-guide',
    title: 'How to Choose the Perfect driver Cab for Interstate Trips',
    category: 'Road Trips',
    date: 'Aug 18, 2024',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=800',
    summary: 'From boot capacity to hill-climb performance, explore how to select the ideal SUV, sedan, or tempo traveller for a safe highway journey.'
  },
  {
    id: 'outstation-roundtrip-pricing-explained',
    title: 'How GoRido Outstation Round-Trip Pricing Works',
    category: 'Booking Guide',
    date: 'Aug 12, 2024',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1506015391300-4802dc74de2e?q=80&w=800',
    summary: 'Outstation bookings are always round-trip. See exactly how the per-km rate, driver allowance, and pickup/drop buffer add up before you book.'
  },
  {
    id: 'airport-transfer-tips',
    title: 'Never Miss a Flight: Executive Guide to Airport Cab Transfers',
    category: 'Travel Tips',
    date: 'Aug 06, 2024',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800',
    summary: 'Everything you need to know about flight radar tracking, meet & greet protocols, luggage space, and buffer timing.'
  }
];

const timeSlots = [
  '04:00 AM', '05:00 AM', '06:00 AM', '07:00 AM', '08:00 AM', '09:00 AM', '10:00 AM',
  '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM',
  '06:00 PM', '07:00 PM', '08:00 PM', '09:00 PM', '10:00 PM', '11:00 PM'
];

const ServiceDetailPage = () => {
  const { serviceSlug } = useParams();
  const navigate = useNavigate();
  const { setBookingDraft } = useAppContext();
  const [openFaq, setOpenFaq] = useState(0);

  const service = getServiceBySlug(serviceSlug);


  // Quick Booking Form State
  const [pickupCity, setPickupCity] = useState('Delhi NCR');
  const [dropCity, setDropCity] = useState('Jaipur');
  const [selectedAirport, setSelectedAirport] = useState(allAirportsData[0] ? `${allAirportsData[0].city} (${allAirportsData[0].code}) — ${allAirportsData[0].name}` : 'Delhi IGI T3');
  const [airportType, setAirportType] = useState('drop'); // 'drop' or 'pickup'
  const [airportAddress, setAirportAddress] = useState('');
  const [hourlyHours, setHourlyHours] = useState('8hr80km');
  const [pickupDate, setPickupDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [pickupTime, setPickupTime] = useState('09:00 AM');
  const [selectedTier, setSelectedTier] = useState('Sedan');

  // Scroll to top on slug change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setOpenFaq(0);
  }, [serviceSlug]);

  if (!service) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 py-20 text-center">
        <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4 text-2xl font-bold">
          !
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-2">Service Not Found</h1>
        <p className="text-slate-600 max-w-md mb-6">
          The requested service page does not exist or has been moved. Explore all our driver services below.
        </p>
        <Link
          to="/services"
          className="px-6 py-2.5 rounded-full bg-blue-600 text-white font-medium hover:bg-blue-700 transition"
        >
          View All Services
        </Link>
      </div>
    );
  }

  const otherServices = servicePageList.filter((s) => s.id !== service.id);

  // Handle Quick Booking Form Submission
  const handleQuickBooking = (e) => {
    e.preventDefault();
    const serviceType = service.serviceType || 'outstation_roundtrip';

    const params = new URLSearchParams({
      serviceType,
      pickupDate,
      pickupTime,
      tier: selectedTier
    });

    if (serviceType === 'airport_transfer') {
      params.append('airport', selectedAirport);
      params.append('airportTripType', airportType === 'drop' ? 'airport_drop' : 'airport_pickup');
      params.append('airportAddress', airportAddress || pickupCity);
    } else if (serviceType === 'local_hourly') {
      params.append('pickupLocation', pickupCity);
      params.append('packageId', hourlyHours);
    } else {
      params.append('pickupLocation', pickupCity);
      params.append('dropLocation', dropCity);
    }

    if (setBookingDraft) {
      setBookingDraft((prev) => ({
        ...prev,
        serviceType,
        pickupLocation: pickupCity,
        dropLocation: dropCity,
        pickupDate,
        pickupTime
      }));
    }

    navigate(`/booking?${params.toString()}`);
    window.scrollTo(0, 0);
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-50 text-slate-800 overflow-clip">
      <SEO
        title={`${service.name} — Premium driver & Cab Service | GoRido`}
        description={service.heroDescription}
      />

      {/* Unique Thematic Vector Background Pattern & Ambient Glows */}
      <ServiceBgPattern type={service.bgPatternType} />

      {/* Top Breadcrumb & Status Pill */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-2">
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-slate-500">
          <nav className="flex items-center gap-2">
            <Link to="/" className="hover:text-blue-600 transition">
              Home
            </Link>
            <span>/</span>
            <Link to="/services" className="hover:text-blue-600 transition">
              Services
            </Link>
            <span>/</span>
            <span className="font-semibold text-slate-800">{service.name}</span>
          </nav>

          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span>Available 24x7</span>
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* 1. HERO SECTION                                              */}
      {/* ============================================================ */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-12 lg:pt-10 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Hero Content */}
          <div className="lg:col-span-7 space-y-6">
            {/* Category Tag */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/80 backdrop-blur-md border border-slate-200 shadow-sm text-xs sm:text-sm font-semibold text-slate-700">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>{service.categoryBadge}</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-[1.18]">
              {service.heroTitle}
            </h1>

            {/* Tagline / Subtitle */}
            <p className="text-lg sm:text-xl font-medium text-slate-700 leading-snug">
              {service.tagline}
            </p>

            {/* Detailed Description */}
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {service.heroDescription}
            </p>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {service.heroStats.map((stat, idx) => (
                <div
                  key={idx}
                  className="bg-white/80 backdrop-blur-sm border border-slate-200/80 rounded-xl p-3 text-center shadow-sm hover:shadow transition"
                >
                  <p className="text-lg sm:text-xl font-bold text-slate-900">{stat.value}</p>
                  <p className="text-xs text-slate-500 font-medium">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#quick-booking"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold text-sm sm:text-base shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/35 hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>Book This Service Now</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="https://wa.me/919873041678?text=Hello%20GoRido!%20I%20want%20to%20inquire%20about%20booking%20a%20cab."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 font-semibold text-sm hover:bg-emerald-100 transition shadow-sm"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            {/* Quick Trust Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 text-xs sm:text-sm text-slate-600">
              {service.features.slice(0, 4).map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Hero Showcase Card */}
          <div className="lg:col-span-5">
            <div className="relative group">
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-blue-500/20 to-indigo-500/20 blur-xl group-hover:blur-2xl transition duration-300" />

              <div className="relative rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-xl">
                {/* Hero Image / Video */}
                <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-slate-900">
                  {service.heroVideo ? (
                    <video
                      key={service.heroVideo}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="auto"
                      poster={service.heroImage}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    >
                      <source src={service.heroVideo} type="video/mp4" />
                    </video>
                  ) : (
                    <img
                      src={service.heroImage}
                      alt={service.name}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent pointer-events-none" />

                  {/* Price Tag Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <div>
                      <span className="text-xs uppercase tracking-wider text-slate-300 font-semibold">
                        Starting Fare
                      </span>
                      <p className="text-2xl sm:text-3xl font-extrabold text-white">
                        {service.startingPrice}
                      </p>
                      <span className="text-xs text-slate-300">{service.pricingUnit}</span>
                    </div>

                    <div className="bg-white/20 backdrop-blur-md border border-white/30 px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-emerald-300" />
                      <span>Zero Hidden Fees</span>
                    </div>
                  </div>
                </div>

                {/* Card Body Highlights */}
                <div className="p-5 sm:p-6 space-y-4">
                  <h3 className="font-bold text-slate-800 text-sm sm:text-base">
                    What's Included in Every Ride:
                  </h3>
                  <div className="space-y-2.5">
                    {service.features.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-600">
                        <CheckCircle2 className="w-4 h-4 text-blue-600 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2">
                    <a
                      href="#quick-booking"
                      className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-900 text-white font-medium text-sm hover:bg-slate-800 transition shadow-md"
                    >
                      <span>Check Live Availability & Rates</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 2. INSTANT BOOKING FORM SECTION                              */}
      {/* ============================================================ */}
      <section id="quick-booking" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="relative rounded-3xl bg-white/95 backdrop-blur-xl border border-blue-200/80 shadow-2xl p-6 sm:p-8 md:p-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-100">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full mb-2">
                <Send className="w-3.5 h-3.5" />
                <span>Instant Online Reservation</span>
              </span>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900">
                Book Your {service.name}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Transparent flat & per-km pricing • Instant SMS & driver dispatch details
              </p>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/919873041678?text=Hello%20GoRido,%20I%20want%20to%20inquire%20about%20cab%20booking"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs sm:text-sm font-semibold hover:bg-emerald-100 transition"
              >
                <Phone className="w-4 h-4 text-emerald-600" />
                <span>WhatsApp Helpdesk</span>
              </a>
            </div>
          </div>

          {/* Dynamic Service Booking Form */}
          <form onSubmit={handleQuickBooking} className="pt-6 space-y-6">
            {/* Route / Location Inputs */}
            {service.serviceType === 'airport_transfer' ? (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Trip Type
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setAirportType('drop')}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 border ${
                        airportType === 'drop'
                          ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <Plane className="w-3.5 h-3.5" />
                      <span>Airport Drop</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setAirportType('pickup')}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 border ${
                        airportType === 'pickup'
                          ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      <UserCheck className="w-3.5 h-3.5" />
                      <span>Airport Pickup</span>
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Select Airport
                  </label>
                  <select
                    value={selectedAirport}
                    onChange={(e) => setSelectedAirport(e.target.value)}
                    className="w-full py-2.5 px-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
                  >
                    {allAirportsData.map((apt) => {
                      const label = `${apt.city} (${apt.code}) — ${apt.name}`;
                      return (
                        <option key={apt.id || apt.code} value={label}>
                          ✈️ {label}
                        </option>
                      );
                    })}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    {airportType === 'drop' ? 'Pickup Address in City' : 'Drop Address in City'}
                  </label>
                  <input
                    type="text"
                    value={airportAddress}
                    onChange={(e) => setAirportAddress(e.target.value)}
                    placeholder="Enter locality, hotel or landmark..."
                    required
                    className="w-full py-2.5 px-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition placeholder:text-slate-400"
                  />
                </div>
              </div>
            ) : service.serviceType === 'local_hourly' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    City of Rental
                  </label>
                  <select
                    value={pickupCity}
                    onChange={(e) => setPickupCity(e.target.value)}
                    className="w-full py-2.5 px-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
                  >
                    {allCitiesData.map((c) => (
                      <option key={c.id || c.name} value={c.name}>
                        📍 {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Hourly Package
                  </label>
                  <select
                    value={hourlyHours}
                    onChange={(e) => setHourlyHours(e.target.value)}
                    className="w-full py-2.5 px-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
                  >
                    <option value="4hr40km">⏱️ 4 Hours / 40 KM Package (Local Errands)</option>
                    <option value="8hr80km">⏱️ 8 Hours / 80 KM Package (Full Business Day)</option>
                    <option value="12hr120km">⏱️ 12 Hours / 120 KM Package (Extended Day & Events)</option>
                  </select>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Pickup Location / City
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-600 pointer-events-none" />
                    <input
                      type="text"
                      value={pickupCity}
                      onChange={(e) => setPickupCity(e.target.value)}
                      placeholder="e.g. Delhi NCR, Mumbai, Bengaluru"
                      required
                      className="w-full py-2.5 pl-10 pr-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition placeholder:text-slate-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Drop Location / Event Venue
                  </label>
                  <div className="relative">
                    <Navigation className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-600 pointer-events-none" />
                    <input
                      type="text"
                      value={dropCity}
                      onChange={(e) => setDropCity(e.target.value)}
                      placeholder="e.g. Agra, Jaipur, Destination Venue"
                      required
                      className="w-full py-2.5 pl-10 pr-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition placeholder:text-slate-400"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Date, Time & Fleet Tier */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Pickup Date
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  <input
                    type="date"
                    value={pickupDate}
                    onChange={(e) => setPickupDate(e.target.value)}
                    required
                    className="w-full py-2.5 pl-10 pr-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Pickup Time
                </label>
                <div className="relative">
                  <Clock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  <select
                    value={pickupTime}
                    onChange={(e) => setPickupTime(e.target.value)}
                    className="w-full py-2.5 pl-10 pr-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
                  >
                    {timeSlots.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Vehicle Preference
                </label>
                <div className="relative">
                  <Car className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                  <select
                    value={selectedTier}
                    onChange={(e) => setSelectedTier(e.target.value)}
                    className="w-full py-2.5 pl-10 pr-3.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition"
                  >
                    {service.fleet.map((car, idx) => (
                      <option key={idx} value={car.name}>
                        🚗 {car.name} ({car.seats})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Submit Action Bar */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>Zero surge pricing</span>
              </div>

              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:from-blue-700 hover:to-indigo-800 text-white font-bold text-sm sm:text-base shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/35 transition cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Calculate Exact Fare & Proceed</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* Journey story on the route map, for the "Services & Fares" menu services ("Book Your Cab Now" returns to the form above) */}
      {ROUTE_MAP_SERVICE_SLUGS.has(service.slug) && <RouteMapStory bookingTargetId="quick-booking" />}

      {/* ============================================================ */}
      {/* 3. VEHICLE FLEET TIERS                                       */}
      {/* ============================================================ */}
      <section id="fleet" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-200/80">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full mb-3">
            Fleet Selection
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900">
            Available Fleet for {service.name}
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Select the perfect vehicle tier matching your passenger count, luggage requirements, and occasion comfort.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {service.fleet.map((car, idx) => (
            <div
              key={idx}
              className="group bg-white rounded-2xl border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden hover:-translate-y-1"
            >
              {/* Badge Tag & Trust Mark */}
              <div className="p-4 pb-2 flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-primary bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
                  {car.tag}
                </span>
                <span className="text-[10.5px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded-md">
                  Cab with Driver
                </span>
              </div>

              {/* Vehicle Image */}
              <div className="relative h-44 flex items-center justify-center p-4 bg-gradient-to-b from-slate-50 to-slate-100/60">
                <img
                  src={getCarDisplayImage(car) || car.image}
                  alt={car.name}
                  className="max-h-36 max-w-full object-contain group-hover:scale-105 transition-transform duration-300 drop-shadow-md"
                />
              </div>

              {/* Vehicle Details */}
              <div className="p-5 flex-1 flex flex-col justify-between border-t border-slate-100 space-y-4">
                <div className="space-y-3">
                  <div>
                    <h3 className="font-bold text-slate-900 text-base">{car.name}</h3>
                    <p className="text-xs text-slate-400 mt-0.5">{car.models}</p>
                  </div>

                  {/* Quick specs pill */}
                  <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 bg-slate-50/80 p-2.5 rounded-xl border border-slate-100 font-medium">
                    <div className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-primary" />
                      <span>{car.seats}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Briefcase className="w-3.5 h-3.5 text-primary" />
                      <span>{car.luggage}</span>
                    </div>
                  </div>

                  {/* Bullet features */}
                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {car.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Clean Tariff & Allowance Card */}
                <div className="space-y-3 pt-2">
                  <div className="bg-slate-50/90 rounded-xl p-3 border border-slate-100 space-y-2">
                    <div className="flex items-baseline justify-between">
                      <span className="text-[10.5px] font-bold text-slate-400 uppercase tracking-wider">Fixed Fare</span>
                      <span className="text-base font-extrabold text-slate-900">
                        {car.price}
                      </span>
                    </div>

                    {car.perKm && (
                      <div className="pt-2 border-t border-slate-200/60 text-[11px] text-slate-600 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="text-slate-400 font-normal">Beyond Package:</span>
                          <span className="font-semibold text-slate-800">
                            {car.perKm.split('(')[0]?.trim() || car.perKm}
                          </span>
                        </div>
                        {car.perKm.includes('DA') && (
                          <div className="flex items-center justify-between text-[10.5px]">
                            <span className="text-slate-400 font-normal">Driver Allowance:</span>
                            <span className="font-semibold text-emerald-700">
                              {car.perKm.match(/\((.*?)\)/)?.[1] || ''}
                            </span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <a
                    href={`/booking?serviceType=${service.serviceType}&vehicle=${encodeURIComponent(car.name)}`}
                    className="w-full flex items-center justify-center gap-1.5 py-3 rounded-xl bg-primary hover:bg-primary-dull text-white font-bold text-xs sm:text-sm transition-all shadow-md hover:shadow-lg cursor-pointer"
                  >
                    <span>Book {car.name.split(' ')[0]}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* WHY CHOOSE GORIDO PILLARS                                    */}
      {/* ============================================================ */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-200/80">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full mb-3">
            The GoRido Advantage
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900">
            Why Discerning Travelers Choose GoRido
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base">
            Engineered for reliability, transparent billing, and executive driver hospitality across India.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {service.whyChooseUs.map((item, idx) => {
            const IconComponent = iconMap[item.icon] || ShieldCheck;
            return (
              <div
                key={idx}
                className="bg-white/90 backdrop-blur-md rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-lg transition-all duration-300 space-y-3"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-50 to-indigo-50 text-blue-600 flex items-center justify-center border border-blue-100 shadow-sm">
                  <IconComponent className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-slate-900 text-base sm:text-lg">{item.title}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ============================================================ */}
      {/* 3-STEP RESERVATION WORKFLOW                                  */}
      {/* ============================================================ */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-200/80">
        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-indigo-950 text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />

          <div className="relative z-10 max-w-3xl mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-400 bg-blue-900/50 px-3 py-1 rounded-full border border-blue-700/50">
              Simple 3-Step Process
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-3">
              How Booking {service.name} Works
            </h2>
            <p className="text-slate-300 text-sm sm:text-base mt-2">
              Book online in under 60 seconds with instant booking receipt and automated dispatch telemetry.
            </p>
          </div>

          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="space-y-3 bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 font-extrabold flex items-center justify-center border border-blue-400/30">
                01
              </div>
              <h3 className="text-lg font-bold">Select Date & Vehicle</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Enter your pickup address, dates, and choose your preferred car or van category.
              </p>
            </div>

            <div className="space-y-3 bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 font-extrabold flex items-center justify-center border border-blue-400/30">
                02
              </div>
              <h3 className="text-lg font-bold">Instant Dispatch Confirmation</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Receive instant booking voucher via SMS & WhatsApp with transparent fare breakdown.
              </p>
            </div>

            <div className="space-y-3 bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10">
              <div className="w-10 h-10 rounded-xl bg-blue-500/20 text-blue-400 font-extrabold flex items-center justify-center border border-blue-400/30">
                03
              </div>
              <h3 className="text-lg font-bold">Doorstep Cab Pickup</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Your sanitized car arrives 15 minutes ahead of schedule with a verified, polite driver.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 4. SERVICE SPECIFIC FAQS SECTION                             */}
      {/* ============================================================ */}
      <section id="faqs" className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-200/80 overflow-hidden rounded-3xl">
        <PageFaqPattern context="services" />
        <div className="text-center mb-10">
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-blue-600 bg-blue-50 px-3 py-1 rounded-full mb-3">
            Got Questions?
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Frequently Asked Questions for {service.name}
          </h2>
          <p className="mt-2 text-slate-600 text-sm">
            Everything you need to know about our {service.name} fares, wait policies, and inclusions.
          </p>
        </div>

        <div className="space-y-3">
          {service.faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="bg-white/90 backdrop-blur-sm rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm transition"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full text-left p-5 flex items-center justify-between gap-4 font-semibold text-slate-900 hover:text-blue-600 transition"
                >
                  <span className="text-sm sm:text-base">{faq.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-blue-600' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* ============================================================ */}
      {/* 5. MOBILITY BLOGS & TRAVEL INSIGHTS SECTION                  */}
      {/* ============================================================ */}
      <section id="blogs" className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 border-t border-slate-200/80 overflow-hidden">
        <BlogEditorialPattern />
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-purple-600 bg-purple-50 px-3 py-1 rounded-full mb-3">
              Mobility Insights
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Travel Guides & Driver Advice
            </h2>
            <p className="mt-2 text-slate-600 text-sm sm:text-base">
              Tips on outstation travel, airport logistics, vehicle selection, and saving on intercity routes.
            </p>
          </div>

          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-blue-600 hover:text-blue-700 hover:underline shrink-0"
          >
            <span>View All Travel Guides</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {serviceBlogs.map((blog, idx) => (
            <article
              key={idx}
              className="group bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col hover:-translate-y-1"
            >
              <div className="relative h-48 overflow-hidden bg-slate-100">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md text-white text-[11px] font-semibold border border-white/20">
                  {blog.category}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center gap-3 text-xs text-slate-400 mb-2">
                    <span>{blog.date}</span>
                    <span>•</span>
                    <span>{blog.readTime}</span>
                  </div>
                  <h3 className="font-bold text-slate-900 text-base group-hover:text-blue-600 transition leading-snug">
                    {blog.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-2 line-clamp-3">
                    {blog.summary}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-100">
                  <Link
                    to="/blog"
                    className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 group-hover:translate-x-1 transition-transform"
                  >
                    <span>Read Full Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ============================================================ */}
      {/* 6. BOTTOM CTA BANNER                                         */}
      {/* ============================================================ */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="relative rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 text-white p-8 sm:p-12 shadow-2xl overflow-hidden text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <span className="inline-block px-3 py-1 rounded-full bg-white/20 text-xs font-semibold backdrop-blur-md">
              Instant Online Dispatch
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold">
              Ready to Book Your {service.name}?
            </h2>
            <p className="text-blue-100 text-sm sm:text-base">
              Secure your ride with zero cancellation fees up to 6 hours before departure.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 flex-shrink-0">
            <a
              href="#quick-booking"
              className="px-6 py-3.5 rounded-xl bg-white text-blue-700 font-bold text-sm sm:text-base hover:bg-blue-50 transition shadow-lg"
            >
              Book Online Now
            </a>
            <a
              href="https://wa.me/919873041678?text=Hello%20GoRido!%20I%20want%20to%20inquire%20about%20booking%20a%20cab."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm transition shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* 7. EXPLORE OTHER SERVICES PILLS                              */}
      {/* ============================================================ */}
      <section className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="text-center mb-6">
          <p className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
            Explore Other GoRido Services
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {otherServices.map((other) => (
            <Link
              key={other.id}
              to={`/services/${other.slug}`}
              className="px-4 py-2 rounded-full bg-white border border-slate-200 text-xs sm:text-sm font-medium text-slate-700 hover:border-blue-300 hover:text-blue-600 hover:bg-blue-50/50 shadow-sm transition"
            >
              {other.name} →
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ServiceDetailPage;
