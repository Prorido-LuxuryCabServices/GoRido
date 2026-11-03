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
import AvailabilityCalendar14Days from '../components/AvailabilityCalendar14Days';
import { cleanCarName, getCarComfortUsp, getCarIdealFor, getCarLuggageBags, getSeatLabel } from '../data/carUsp';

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
  const [selectedPickupDate, setSelectedPickupDate] = useState(null);

  useEffect(() => {
    setCar(cars.find((item) => item._id === id) || null);
    setActiveView('front');
  }, [cars, id]);

  if (!car) return <Loader />;

  const specifications = [
    { icon: Users, label: `${getSeatLabel(car)} Seats` },
    { icon: Briefcase, label: `${getCarLuggageBags(car)} Luggage Bags` },
    { icon: ShieldCheck, label: 'Verified Driver' },
    { icon: CheckCircle2, label: 'Clean AC Fleet' },
  ];

  const viewImages = getCarViewImages(car);
  const primaryImage = viewImages?.front || viewImages?.f3qv || getCarDisplayImage(car);

  // Expose all 5 angles (0° Front, Front 3/4, Side, Rear, Inside) cleanly
  const allCarViews = [
    { key: 'front', label: 'Front (0°)', img: viewImages?.front || primaryImage },
    { key: 'f3qv', label: 'Front 3/4', img: viewImages?.f3qv },
    { key: 'side', label: 'Side', img: viewImages?.side },
    { key: 'rear', label: 'Rear', img: viewImages?.rear },
    { key: 'inside', label: 'Inside', img: viewImages?.inside },
  ];

  // Filter only views that exist for this car (avoid showing duplicate if f3qv is same as front)
  const carViews = allCarViews.filter(
    (v) => Boolean(v.img) && (v.key !== 'f3qv' || v.img !== viewImages?.front)
  );

  const mainImage = (activeView === 'front'
    ? (viewImages?.front || primaryImage)
    : (viewImages[activeView] || primaryImage)) || primaryImage;

  const name = cleanCarName(car);
  // Written here rather than taken from the database, whose seeded descriptions were luxury copy
  const description = `${name} with a verified driver, for outstation round trips, airport pickups and drops, and hourly city use. Seats ${
    car.seating_capacity || 4
  } and takes ${getCarLuggageBags(car)} bags. ${getCarComfortUsp(car)}. Best for ${getCarIdealFor(car).toLowerCase()}.`;
  const features = ['Air-conditioned car', 'Verified driver', 'Fuel included in the fare', 'Driver allowance shown as its own line', 'Tolls, parking and permits at actuals', 'GST invoice'];

  const handleProceedToBooking = () => {
    const formattedDate = selectedPickupDate ? new Date(selectedPickupDate).toISOString().split('T')[0] : '';
    if (setBookingDraft) {
      setBookingDraft((prev) => ({
        ...prev,
        selectedCarId: car._id,
        selectedServiceType: selectedService,
        pickupDate: formattedDate || prev?.pickupDate,
      }));
    }
    const dateParam = formattedDate ? `&pickupDate=${formattedDate}` : '';
    navigate(`/booking?carId=${car._id}&mode=individual&serviceType=${selectedService}${dateParam}`);
    window.scrollTo(0, 0);
  };

  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": name,
    "image": car.image,
    "description": description,
    "offers": {
      "@type": "Offer",
      "price": car.pricePerDay,
      "priceCurrency": "INR",
      "availability": (car.isAvailable ?? car.isAvaliable ?? true) ? "https://schema.org/InStock" : "https://schema.org/OutOfStock"
    }
  };

  return (
    <main className="relative overflow-hidden px-4 py-8 sm:px-8 sm:py-10 md:px-16 md:py-14 lg:px-24 xl:px-32 bg-light/30 min-h-screen">
      <SEO
        title={`${name} with Driver: ₹${car.extra_km_rate || car.pricePerKm || 18}/km | GoRido`}
        description={description}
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
            <div className="group relative overflow-hidden rounded-3xl border border-borderColor bg-gradient-to-b from-slate-50 to-slate-100/60 shadow-sm flex items-center justify-center p-4 sm:p-6 cursor-pointer">
              <div className="aspect-[16/9] w-full flex items-center justify-center overflow-hidden">
                <div className="w-full h-full flex items-center justify-center transition-transform duration-700 ease-out group-hover:scale-105">
                  <img
                    src={mainImage}
                    alt={`${car.brand} ${car.model} ${activeView} view`}
                    className={`h-full w-full ${
                      activeView === 'inside'
                        ? 'object-cover rounded-2xl'
                        : activeView === 'side'
                        ? 'object-contain p-2 sm:p-4'
                        : 'object-contain p-1'
                    } select-none`}
                  />
                </div>
              </div>
            </div>

            {/* Angle Views */}
            <div className={`mt-3 grid gap-2 sm:gap-3 ${carViews.length >= 5 ? 'grid-cols-5' : 'grid-cols-4'}`}>
              {carViews.map(({ key, label }) => {
                const isActive = activeView === key;
                const image = key === 'front' ? (viewImages?.front || primaryImage) : viewImages[key];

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
                        <div className="absolute inset-0 bg-gradient-to-b from-slate-50 to-slate-100/60 p-1 flex items-center justify-center overflow-hidden">
                          <img
                            src={image}
                            alt={`${car.brand} ${car.model} ${label} view`}
                            className={`h-full w-full ${
                              key === 'inside' ? 'object-cover' : 'object-contain p-0.5'
                            } transition-transform duration-500 ease-out group-hover:scale-110`}
                          />
                        </div>
                        <span
                          className={`absolute inset-x-0 bottom-0 bg-white/90 py-0.5 text-center text-[9px] sm:text-[10px] truncate px-0.5 font-bold ${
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
                    {!(car.isAvailable ?? car.isAvaliable ?? true) && (
                      <span className="text-xs font-semibold text-slate-500 ml-auto sm:ml-0">On request</span>
                    )}
                  </div>
                  <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mt-3">
                    {name}
                  </h1>
                  <p className="mt-1 text-sm text-gray-500 font-normal">{segment.tagline}</p>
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
                {description}
              </p>
            </div>

            {/* Features */}
            <div className="pt-7">
              <h2 className="text-lg font-bold text-gray-900">What you get</h2>
              <ul className="mt-3 grid grid-cols-1 gap-2.5 text-sm text-gray-700 sm:grid-cols-2">
                {features.map((feature) => (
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
              <span className="text-xs font-bold text-gray-400 uppercase">Fares for this car</span>
              <div className="flex items-baseline justify-between mt-2">
                <div>
                  <span className="text-[11px] text-gray-400 block">Airport (up to 50 km or 2 hrs)</span>
                  <p className="text-2xl sm:text-3xl font-extrabold text-gray-900">
                    {currency}{car.airport_base_price || (car.category === 'Sedan' ? 2985 : car.category === 'SUV' ? 3485 : 4285)}
                  </p>
                </div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 text-slate-600">+ 5% GST</span>
              </div>
              <div className="mt-2.5 text-xs text-primary font-semibold flex items-center justify-between">
                <span>Round-Trip Outstation:</span>
                <span className="font-bold">{currency}{car.extra_km_rate || car.pricePerKm || (car.category === 'Sedan' ? 18 : car.category === 'SUV' ? 24 : 30)} / km</span>
              </div>
              <div className="mt-1.5 text-[11px] text-slate-500 flex items-center justify-between">
                <span>Minimum per day (300 km):</span>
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
                  <option value="airport_transfer">✈️ Airport Transfer (up to 50 km or 2 hrs)</option>
                  <option value="local_hourly">⏱️ Hourly City Rental (up to 8 hrs, up to 12 hrs or full day)</option>
                </select>
              </div>

              <div className="p-3.5 rounded-xl bg-light/60 text-xs text-gray-600 space-y-1.5 border border-borderColor/60">
                <div className="flex justify-between">
                  <span>Driver & Fuel:</span>
                  <span className="font-semibold text-emerald-700">Included</span>
                </div>
                <div className="flex justify-between">
                  <span>Tolls & parking:</span>
                  <span className="font-semibold text-gray-900">At actuals, with receipts</span>
                </div>
                <div className="flex justify-between">
                  <span>Driver details:</span>
                  <span className="font-semibold text-gray-900">Before pickup</span>
                </div>
              </div>

            </div>


              {/* 14-day availability calendar (founder-requested) */}
              <div className="pt-2 mt-4 border-t border-borderColor/60">
                <AvailabilityCalendar14Days
                  carId={car._id}
                  carName={name}
                  selectedDate={selectedPickupDate}
                  onSelectDate={setSelectedPickupDate}
                  interactive={true}
                />
              </div>

            <button
              onClick={handleProceedToBooking}
              className="mt-6 w-full rounded-xl bg-primary hover:bg-primary-dull py-3.5 text-sm font-bold text-white transition shadow-md hover:shadow-lg cursor-pointer inline-flex items-center justify-center gap-1.5"
            >
              <span>Book this cab</span>
              <ArrowRight size={14} />
            </button>

            <a
              href={`https://wa.me/919873041678?text=${encodeURIComponent(`Hi GoRido! I would like to inquire about booking the ${car.brand} ${car.model} (${car.category}). Is it available for an upcoming trip?`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 w-full rounded-xl border border-emerald-500/40 bg-emerald-50 hover:bg-emerald-100/80 text-emerald-800 py-2.5 text-xs font-bold transition inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <MessageCircle size={15} className="text-emerald-600 fill-emerald-600" />
              <span>Ask the fare on WhatsApp</span>
            </a>

            <p className="mt-3 text-center text-xs text-gray-400">
              Pay online, securely
            </p>
          </ScrollBlurReveal>
        </div>

        {/* Similar Vehicles Cross-Sell Section */}
        {cars.filter((c) => c._id !== car._id && c.category === car.category).length > 0 && (
          <ScrollBlurReveal className="relative overflow-hidden rounded-3xl p-6 sm:p-8 mt-16 pt-12 border-t border-borderColor/70">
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
