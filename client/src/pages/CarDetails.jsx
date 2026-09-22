import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Users,
  CheckCircle2,
  MapPin,
  Check,
  ShieldCheck,
  Calendar as CalendarIcon,
  MessageCircle,
  Crown,
  Gem,
  BusFront,
  Bus,
  Briefcase,
  Star,
  Car as CarIcon,
  Zap,
  Layers,
} from 'lucide-react';
import axios from 'axios';
import { assets } from '../assets/assets';
import Loader from '../components/Loader';
import SEO from '../components/SEO';
import CarCard from '../components/CarCard';
import { useAppContext } from '../context/AppContext';
import { getCarViewImages, getCarDisplayImage } from '../data/carViewImages';
import { ScrollBlurReveal } from '../components/animations/ScrollBlurReveal';
import { getSegmentForCar } from '../data/fleetSegmentsData';
import { CarDetailsPattern, SimilarCarsPattern } from '../components/ContextualBgPatterns';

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

const CarDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { cars, currency, setBookingDraft } = useAppContext();
  const [car, setCar] = useState(null);
  const [activeView, setActiveView] = useState('front');
  const [selectedService, setSelectedService] = useState('outstation_roundtrip');
  const [bookedRanges, setBookedRanges] = useState([]);

  useEffect(() => {
    setCar(cars.find((item) => item._id === id) || null);
    setActiveView('front');
    if (id) {
      axios.get(`/api/bookings/booked-dates/${id}`)
        .then(({ data }) => {
          if (data.success) {
            setBookedRanges(data.bookedRanges || []);
          }
        })
        .catch((err) => console.error('Error fetching car booked dates:', err));
    }
  }, [cars, id]);

  const isDateBooked = (dateObj) => {
    const time = dateObj.getTime();
    return bookedRanges.some((range) => {
      const from = new Date(range.from).setHours(0, 0, 0, 0);
      const to = new Date(range.to).setHours(23, 59, 59, 999);
      return time >= from && time <= to;
    });
  };

  const next14Days = Array.from({ length: 14 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i);
    d.setHours(0, 0, 0, 0);
    return d;
  });

  if (!car) return <Loader />;

  const specifications = [
    { icon: Users, label: `${car.seating_capacity || 4} Passenger Seats` },
    { icon: Briefcase, label: `${car.luggage_capacity || (car.category === 'Sedan' ? 2 : car.category === 'SUV' ? 4 : 5)} Luggage Bags` },
    { icon: ShieldCheck, label: 'Verified Chauffeur' },
    { icon: CheckCircle2, label: 'Clean AC Fleet' },
  ];

  const viewImages = getCarViewImages(car);
  const carViews = [
    { key: 'front', label: 'Front' },
    { key: 'inside', label: 'Inside' },
    { key: 'side', label: 'Side' },
    { key: 'rear', label: 'Rear' },
  ];
  const mainImage = (activeView === 'front' ? getCarDisplayImage(car) : (viewImages[activeView] || getCarDisplayImage(car))) || getCarDisplayImage(car);

  const handleProceedToBooking = () => {
    if (setBookingDraft) {
      setBookingDraft((prev) => ({
        ...prev,
        selectedCarId: car._id,
        selectedServiceType: selectedService
      }));
    }
    navigate(`/booking?carId=${car._id}&mode=individual&serviceType=${selectedService}`);
    window.scrollTo(0, 0);
  };

  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": `${car.brand} ${car.model}`,
    "image": car.image,
    "description": car.description,
    "offers": {
      "@type": "Offer",
      "price": car.pricePerDay,
      "priceCurrency": "INR",
      "availability": (car.isAvailable ?? car.isAvaliable ?? true) ? "https://schema.org/InStock" : "https://schema.org/OutOfStock"
    }
  };

  return (
    <main className="relative overflow-hidden px-4 py-8 sm:px-8 sm:py-10 md:px-16 md:py-14 lg:px-24 xl:px-32 bg-light/30 min-h-screen">
      <CarDetailsPattern />
      <SEO
        title={`${car.brand} ${car.model} Rental | Transparent Cab Fares | GoRido`}
        description={`Rent ${car.brand} ${car.model} with GoRido. Cab with driver cab rental with transparent per-km pricing, instant confirmation & airport transfer.`}
        canonical={`https://gorido.in/car-details/${car._id}`}
        schema={schema}
      />
      <div className="max-w-7xl mx-auto">
        <Link
          to="/cars"
          className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-gray-600 transition hover:text-primary cursor-pointer"
        >
          <ArrowLeft size={16} />
          <span>Back to all fleet vehicles</span>
        </Link>

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_22rem] xl:gap-12">
          {/* Left Column: Photos & Details */}
          <ScrollBlurReveal as="section">
            <div className="overflow-hidden rounded-3xl border border-borderColor bg-gradient-to-b from-slate-50 to-slate-100/60 shadow-sm flex items-center justify-center p-4">
              <div className="aspect-[16/9] w-full flex items-center justify-center">
                <img
                  src={mainImage}
                  alt={`${car.brand} ${car.model} ${activeView} view`}
                  className="h-full w-full object-contain"
                />
              </div>
            </div>

            {/* Angle Views */}
            <div className="mt-3 grid grid-cols-4 gap-2 sm:gap-3">
              {carViews.map(({ key, label }) => {
                const isActive = activeView === key;
                const image = key === 'front' ? getCarDisplayImage(car) : viewImages[key];

                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => image && setActiveView(key)}
                    aria-pressed={isActive}
                    disabled={!image}
                    className={`group relative min-h-16 overflow-hidden rounded-xl border text-xs font-medium transition ${
                      image ? 'cursor-pointer' : 'cursor-not-allowed bg-light'
                    } ${
                      isActive
                        ? 'border-primary ring-2 ring-primary/20 shadow-sm'
                        : 'border-borderColor'
                    } ${image ? 'hover:border-primary/50' : ''}`}
                  >
                    {image ? (
                      <>
                        <div className="absolute inset-0 bg-gradient-to-b from-slate-50 to-slate-100/60 p-1 flex items-center justify-center">
                          <img
                            src={image}
                            alt={`${car.brand} ${car.model} ${label} view`}
                            className={`h-full w-full ${key === 'front' ? 'object-contain' : 'object-cover'} transition group-hover:scale-105`}
                          />
                        </div>
                        <span
                          className={`absolute inset-x-0 bottom-0 bg-white/90 py-0.5 text-center text-[10px] font-bold ${
                            isActive ? 'text-primary' : 'text-gray-700'
                          }`}
                        >
                          {label}
                        </span>
                      </>
                    ) : (
                      <span className="px-1 text-center leading-tight text-gray-500">
                        {label}
                        <span className="mt-1 block text-[10px]">Not available</span>
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Title & Category Header */}
            {(() => {
              const segment = getSegmentForCar(car);
              const SegmentIcon = SEGMENT_ICONS[segment.id] || CarIcon;
              return (
                <div className="mt-8 border-b border-borderColor pb-6">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full border shadow-2xs ${segment.accentBg}`}>
                      <SegmentIcon size={13} strokeWidth={2} />
                      <span>{segment.badge}</span>
                    </span>
                    <span className="text-xs font-medium text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
                      {segment.name}
                    </span>
                    {(car.isAvailable ?? car.isAvaliable ?? true) ? (
                      <span className="text-xs font-semibold text-emerald-600 flex items-center gap-1 ml-auto sm:ml-0">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" /> Available Now
                      </span>
                    ) : (
                      <span className="text-xs font-semibold text-red-500 ml-auto sm:ml-0">Currently Booked</span>
                    )}
                  </div>
                  <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mt-3">
                    {car.brand} {car.model}
                  </h1>
                  <p className="mt-1 text-sm text-gray-500 font-normal">
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full mr-2">✓ Sanitized &amp; AC Guaranteed</span> {segment.tagline}
                  </p>
                </div>
              );
            })()}

            {/* Specifications Grid */}
            <div className="grid grid-cols-2 gap-y-6 border-b border-borderColor py-6 sm:grid-cols-4">
              {specifications.map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-2 px-2 text-center text-sm text-gray-700">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
                    <Icon size={20} />
                  </div>
                  <span className="font-semibold">{label}</span>
                </div>
              ))}
            </div>

            {/* Description */}
            <div className="pt-7">
              <h2 className="text-lg font-bold text-gray-900">About This Vehicle</h2>
              <p className="mt-2 max-w-3xl leading-7 text-gray-600 text-sm sm:text-base">
                {car.description}
              </p>
            </div>

            {/* Features */}
            <div className="pt-7">
              <h2 className="text-lg font-bold text-gray-900">Included Amenities & Features</h2>
              <ul className="mt-3 grid grid-cols-1 gap-2.5 text-sm text-gray-700 sm:grid-cols-2">
                {(car.features && car.features.length > 0
                  ? car.features
                  : ['Air Conditioning & Heater', 'Bluetooth Audio & Handsfree', 'GPS Navigation System', 'Dual Front Airbags', 'Spacious Boot Space']
                ).map((feature) => (
                  <li key={feature} className="flex items-center gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-green-50 text-green-600 flex items-center justify-center font-bold text-xs shrink-0">
                      <Check size={12} strokeWidth={2.5} />
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollBlurReveal>

          {/* Right Column: Pricing Card & Direct Booking */}
          <ScrollBlurReveal delay={0.15} className="rounded-3xl border border-borderColor bg-white p-5 sm:p-6 shadow-xl lg:sticky lg:top-24">
            <div className="border-b border-borderColor pb-5">
              <span className="text-xs font-bold text-gray-400 uppercase">Fixed & Transparent Cab Pricing</span>
              <div className="flex items-baseline justify-between mt-2">
                <div>
                  <span className="text-[11px] text-gray-400 block">Airport starting fare</span>
                  <p className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                    {currency}{car.airport_base_price || (car.category === 'Sedan' ? 2985 : car.category === 'SUV' ? 3485 : 4285)}
                  </p>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700">All-Inclusive</span>
              </div>
              <div className="mt-2.5 text-xs text-primary font-semibold flex items-center justify-between">
                <span>Round-Trip Outstation:</span>
                <span className="font-bold">{currency}{car.extra_km_rate || car.pricePerKm || (car.category === 'Sedan' ? 18 : car.category === 'SUV' ? 24 : 30)} / km</span>
              </div>
              <div className="mt-1.5 text-[11px] text-slate-500 flex items-center justify-between">
                <span>Base Package (300 km/day):</span>
                <span className="font-semibold text-slate-700">{currency}{car.outstation_base_price || (car.pricePerDay || 5400)} / day</span>
              </div>
              <div className="mt-2 text-[11px] text-slate-500 flex items-center justify-between pt-2 border-t border-slate-100">
                <span>Driver Allowance:</span>
                <span className="font-semibold text-slate-700">
                  Day DA: +{currency}{car.driver_allowance_day || (car.category === 'Sedan' ? 500 : car.category === 'SUV' ? 600 : 750)} • Night DA: +{currency}{car.driver_allowance_night || (car.category === 'Sedan' ? 500 : car.category === 'SUV' ? 600 : 750)}
                </span>
              </div>
            </div>

            <div className="space-y-4 pt-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                  Select Your Trip Service
                </label>
                <select
                  value={selectedService}
                  onChange={(e) => setSelectedService(e.target.value)}
                  className="w-full rounded-xl border border-borderColor bg-white px-3.5 py-2.5 text-sm text-gray-800 outline-none focus:border-primary font-medium"
                >
                  <option value="outstation_roundtrip">🔄 Outstation Round-Trip (Min 300 km/day)</option>
                  <option value="airport_transfer">✈️ Airport Transfer (Flat Fixed Fare)</option>
                  <option value="local_hourly">⏱️ Hourly City Rental (4h/8h/12h)</option>
                </select>
              </div>

              <div className="p-3.5 rounded-xl bg-light/60 text-xs text-gray-600 space-y-1.5 border border-borderColor/60">
                <div className="flex justify-between">
                  <span>Driver & Fuel:</span>
                  <span className="font-semibold text-emerald-700">100% Included</span>
                </div>
                <div className="flex justify-between">
                  <span>Toll & Taxes:</span>
                  <span className="font-semibold text-gray-900">Zero Hidden Charges</span>
                </div>
                <div className="flex justify-between">
                  <span>Confirmation:</span>
                  <span className="font-semibold text-gray-900">Instant SMS & WhatsApp</span>
                </div>
              </div>

              {/* 14-Day Availability Preview */}
              <div className="pt-2 border-t border-borderColor/60">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-gray-700 flex items-center gap-1.5">
                    <CalendarIcon size={13} className="text-primary" />
                    Next 14 Days Availability
                  </span>
                  <span className="text-[10px] text-gray-400">Live Status</span>
                </div>
                <div className="overflow-x-auto scroller-thin pb-1">
                  <div className="grid grid-cols-7 gap-1 min-w-[260px]">
                  {next14Days.map((d, idx) => {
                    const booked = isDateBooked(d);
                    const dayName = d.toLocaleDateString('en-US', { weekday: 'narrow' });
                    const dayNum = d.getDate();
                    return (
                      <div
                        key={idx}
                        title={`${d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}: ${booked ? 'Already Reserved' : 'Available for Booking'}`}
                        className={`flex flex-col items-center justify-center py-1 px-0.5 rounded-lg border text-center transition ${
                          booked
                            ? 'bg-red-50/70 border-red-200 text-red-700'
                            : 'bg-emerald-50/80 border-emerald-200 text-emerald-800'
                        }`}
                      >
                        <span className="text-[8px] font-semibold opacity-70">{dayName}</span>
                        <span className="text-[11px] font-bold leading-tight">{dayNum}</span>
                        <span className={`w-1 h-1 mt-0.5 rounded-full ${booked ? 'bg-red-500' : 'bg-emerald-500'}`} />
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="mt-2 flex items-center justify-center gap-4 text-[10px] text-gray-500">
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" /> Available
                  </span>
                  <span className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 inline-block" /> Reserved
                  </span>
                </div>
              </div>
            </div>

            <button
              onClick={handleProceedToBooking}
              className="mt-6 w-full rounded-xl bg-primary hover:bg-primary-dull py-3.5 text-sm font-bold text-white transition shadow-md hover:shadow-lg cursor-pointer inline-flex items-center justify-center gap-1.5"
            >
              <span>Book This Cab Now</span>
              <ArrowRight size={14} />
            </button>

            <a
              href={`https://wa.me/919873041678?text=${encodeURIComponent(`Hi GoRido! I would like to inquire about booking the ${car.brand} ${car.model} (${car.category}). Is it available for an upcoming trip?`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 w-full rounded-xl border border-emerald-500/40 bg-emerald-50 hover:bg-emerald-100/80 text-emerald-800 py-2.5 text-xs font-bold transition inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <MessageCircle size={15} className="text-emerald-600 fill-emerald-600" />
              <span>Ask Fare Quote on WhatsApp</span>
            </a>

            <p className="mt-3 text-center text-xs text-gray-400">
              No advance credit card required • Pay on pickup
            </p>
          </ScrollBlurReveal>
        </div>

        {/* Similar Vehicles Cross-Sell Section */}
        {cars.filter((c) => c._id !== car._id && c.category === car.category).length > 0 && (
          <ScrollBlurReveal className="relative overflow-hidden rounded-3xl p-6 sm:p-8 mt-16 pt-12 border-t border-borderColor/70">
            <SimilarCarsPattern />
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-primary text-xs font-bold uppercase tracking-wider">
                  Recommendations
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-1">
                  Similar {car.category} Vehicles
                </h2>
              </div>
              <Link
                to="/cars"
                className="text-primary text-xs sm:text-sm font-semibold hover:underline inline-flex items-center gap-1"
              >
                <span>View Full Fleet</span>
                <ArrowRight size={13} />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {cars
                .filter((c) => c._id !== car._id && c.category === car.category)
                .slice(0, 3)
                .map((similarCar, i) => (
                  <CarCard key={similarCar._id} car={similarCar} index={i} />
                ))}
            </div>
          </ScrollBlurReveal>
        )}
      </div>
    </main>
  );
};

export default CarDetails;
