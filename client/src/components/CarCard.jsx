import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCarDisplayImage } from '../data/carViewImages';
import { useAppContext } from '../context/AppContext';
import { PlaneTakeoff, Route, Clock, Users, Snowflake, ArrowRight, MessageCircle, Crown, Gem, BusFront, Bus, Briefcase, Star, Car as CarIcon, Zap, Layers, Calendar as CalendarIcon, X } from 'lucide-react';
import { motion } from 'motion/react';
import TiltCard from './animations/TiltCard';
import { getSegmentForCar } from '../data/fleetSegmentsData';
import { cleanCarName, getCarComfortUsp, getCarIdealFor, getCarLuggageBags, getSeatLabel } from '../data/carUsp';
import AvailabilityCalendar14Days from './AvailabilityCalendar14Days';
import { trackSelectCar, trackContactClick } from '../utils/analytics';

const MotionDiv = motion.div;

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

const CarCard = ({ car, index = 0 }) => {
  const { currency = '₹', setBookingDraft } = useAppContext() || {};
  const navigate = useNavigate();
  const cardImage = getCarDisplayImage(car);
  const [showAvailabilityModal, setShowAvailabilityModal] = useState(false);
  const [selectedCardDate, setSelectedCardDate] = useState(null);

  const segment = getSegmentForCar(car);
  const carName = cleanCarName(car); // no city tags or sales words in car names

  const getTierDetails = () => {
    const startingAirport = car?.airport_base_price || (segment.startingPerKm * 40) || 2985;
    const perKm = car?.pricePerKm || car?.extra_km_rate || segment.startingPerKm || 18;
    const dayDA = car?.driver_allowance_day || (segment.id === 'standard' ? 500 : segment.id === 'premium' ? 750 : 600);
    const nightDA = car?.driver_allowance_night || (segment.id === 'standard' ? 500 : segment.id === 'premium' ? 750 : 600);

    return {
      tier: segment.id,
      startingAirport,
      perKm,
      dayDA,
      nightDA,
      label: segment.shortName,
      badge: segment.badge,
      accentBg: segment.accentBg,
    };
  };

  const tierInfo = getTierDetails();

  const handleBookNow = (e) => {
    e.stopPropagation();
    if (setBookingDraft) {
      setBookingDraft((prev) => ({
        ...prev,
        selectedCarId: car._id,
        selectedTierId: tierInfo.tier,
        pickupLocation: car.location || 'Delhi'
      }));
    }

    // Track Car Selection for GA4 / GTM
    trackSelectCar({
      carId: car._id,
      carName: `${car.brand || ''} ${car.model || ''}`.trim() || carName,
      carType: tierInfo.tier,
      pricePerKm: tierInfo.perKm,
      estimatedTotal: tierInfo.startingAirport,
    });

    navigate(`/booking?carId=${car._id}&tier=${tierInfo.tier}&mode=individual&serviceType=outstation_roundtrip&pickupLocation=${encodeURIComponent(car.location || 'Delhi')}`);
    window.scrollTo(0, 0);
  };

  return (
    /* ── Scroll-reveal wrapper (slide up + blur fade in, staggered by index) ── */
    <MotionDiv
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.3), ease: [0.22, 1, 0.36, 1] }}
      className="w-full h-full will-change-transform"
    >
      <TiltCard
        onClick={() => {
          navigate(`/car-details/${car._id}`);
          window.scrollTo(0, 0);
        }}
        scale={1.025}
        maxTilt={7}
        innerClassName="group bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-2xl hover:border-primary/40 transition-shadow duration-300 flex flex-col justify-between cursor-pointer"
      >

        <div>
          {/* Card Header / Image */}
          <div className="relative aspect-[16/10] overflow-hidden bg-gradient-to-b from-slate-50 to-slate-100/60 p-4 flex items-center justify-center">
            <img
              src={cardImage}
              alt={carName}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
            />

            {(() => {
              const SegmentIcon = SEGMENT_ICONS[segment.id] || CarIcon;
              return (
                <div className={`absolute top-3 left-3 backdrop-blur-md inline-flex items-center gap-1.5 font-medium text-[11px] px-2.5 py-1 rounded-full shadow-xs border ${tierInfo.accentBg || 'bg-white/95 text-primary border-primary/20'}`}>
                  <SegmentIcon size={12} strokeWidth={2} />
                  <span>{tierInfo.badge || tierInfo.label}</span>
                </div>
              );
            })()}

            {(car.isAvailable ?? car.isAvaliable ?? true) ? (
              <div className="absolute top-3 right-3 bg-emerald-500 text-white font-bold text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-xs">
                Available
              </div>
            ) : (
              <div className="absolute top-3 right-3 bg-slate-600 text-white font-bold text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-xs">
                On Request
              </div>
            )}

            {/* Pricing Banner */}
            <div className="absolute bottom-3 right-3 bg-slate-950/85 backdrop-blur-md text-white px-3 py-1.5 rounded-xl text-right border border-white/10 shadow-md">
              <div className="flex items-baseline justify-end gap-1">
                <span className="font-extrabold text-sm sm:text-base text-white">{currency}{(car.outstation_base_price || car.pricePerDay || (tierInfo.perKm * 300)).toLocaleString('en-IN')}</span>
                <span className="text-[10px] text-slate-300">/day</span>
              </div>
              <span className="text-[9px] text-emerald-300 font-semibold block leading-tight">Round trip · min 300 km</span>
            </div>
          </div>

          {/* Card Body */}
          <div className="p-5 sm:p-6">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-gray-900 group-hover:text-primary transition-colors">
                  {carName}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Cab with Driver
                </p>
              </div>
              <div className="text-right">
                <span className="text-xs font-black text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2.5 py-1 rounded-lg">
                  {currency}{tierInfo.perKm}/km
                </span>
                <span className="block text-[10px] font-semibold text-slate-700 mt-1">2-Way Round-Trip</span>
              </div>
            </div>

            {/* Service Availability Badges with Rich Pastel Colors */}
            <div className="flex flex-wrap items-center gap-1.5 mt-4 text-[11px] font-semibold">
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-blue-50 text-blue-700 border border-blue-100/80">
                <PlaneTakeoff size={12} className="text-blue-600" /> Airport
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-violet-50 text-violet-700 border border-violet-100/80">
                <Route size={12} className="text-violet-600" /> Outstation
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-amber-50 text-amber-700 border border-amber-100/80">
                <Clock size={12} className="text-amber-600" /> Hourly
              </span>
            </div>

            {/* Specs Grid: Passengers, Luggage Bags & Comfort USP */}
            <div className="mt-4 pt-3.5 border-t border-slate-100 space-y-2">
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-700">
                <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
                  <Users size={14} className="text-primary shrink-0" />
                  <span className="font-semibold text-slate-900">{getSeatLabel(car)} Seats</span>
                </div>
                <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
                  <Briefcase size={14} className="text-primary shrink-0" />
                  <span className="font-semibold text-slate-900">{getCarLuggageBags(car)} Bags</span>
                </div>
              </div>
              <div className="text-[11px] font-semibold text-slate-700 bg-blue-50/60 border border-blue-100 px-2.5 py-1 rounded-lg truncate">
                ✨ {getCarComfortUsp(car)}
              </div>
              <p className="text-[11px] text-slate-500 px-1 leading-tight">
                <strong className="font-semibold text-slate-700">Best for:</strong> {getCarIdealFor(car)}
              </p>

              {/* Quick 14-Day Live Availability Trigger */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowAvailabilityModal(true);
                }}
                className="w-full py-1.5 px-2.5 rounded-xl border border-slate-200/90 hover:border-primary/50 bg-slate-50/80 hover:bg-blue-50/50 text-[11px] font-semibold text-slate-700 flex items-center justify-between transition cursor-pointer group/avail"
              >
                <span className="flex items-center gap-1.5">
                  <CalendarIcon size={12} className="text-primary" />
                  <span>Available</span>
                </span>
                <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/80 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Available</span>
                </span>
              </button>
            </div>
          </div>
        </div>


        {/* Action Buttons */}
        <div className="p-4 sm:p-5 pt-0 flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={() => {
              navigate(`/car-details/${car._id}`);
              window.scrollTo(0, 0);
            }}
            className="flex-1 py-2.5 px-1.5 sm:px-3 rounded-xl border border-borderColor hover:border-primary text-gray-700 hover:text-primary text-xs font-semibold transition cursor-pointer text-center whitespace-nowrap"
          >
            View Details
          </button>
          <button
            type="button"
            onClick={handleBookNow}
            className="flex-1 py-2.5 px-1.5 sm:px-3 rounded-xl bg-primary hover:bg-primary-dull text-white text-xs font-semibold transition shadow-xs hover:shadow cursor-pointer text-center inline-flex items-center justify-center gap-1 whitespace-nowrap"
          >
            <span>Book Now</span>
            <ArrowRight size={13} />
          </button>
          <a
            href={`https://api.whatsapp.com/send?phone=919873041678&text=${encodeURIComponent(
              `Hi GoRido, I want to book the ${carName}. Please share the fare and availability.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackContactClick({ channel: 'whatsapp', location: 'car_card' })}
            className="p-2.5 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 transition flex items-center justify-center shrink-0 cursor-pointer"
            title="Instant WhatsApp Booking Inquiry"
          >
            <MessageCircle size={15} />
          </a>
        </div>

        {/* 14-Day Availability Interactive Modal */}
        {showAvailabilityModal && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs"
            onClick={(e) => {
              e.stopPropagation();
              setShowAvailabilityModal(false);
            }}
          >
            <div
              className="bg-white rounded-3xl p-5 max-w-md w-full shadow-2xl border border-slate-200 relative animate-in fade-in zoom-in-95 duration-200"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                <div>
                  <h4 className="text-sm font-bold text-slate-900">
                    {carName}
                  </h4>
                  <p className="text-[11px] text-slate-500">
                    Select an available date to reserve this cab instantly
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAvailabilityModal(false)}
                  className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 cursor-pointer transition"
                >
                  <X size={15} />
                </button>
              </div>

              <AvailabilityCalendar14Days
                carId={car._id}
                carName={`${car.brand} ${car.model}`}
                selectedDate={selectedCardDate}
                onSelectDate={(date) => {
                  setSelectedCardDate(date);
                  setShowAvailabilityModal(false);
                  const formatted = date ? new Date(date).toISOString().split('T')[0] : '';
                  if (setBookingDraft) {
                    setBookingDraft((prev) => ({
                      ...prev,
                      selectedCarId: car._id,
                      selectedTierId: tierInfo.tier,
                      pickupDate: formatted || prev?.pickupDate
                    }));
                  }
                  navigate(
                    `/booking?carId=${car._id}&tier=${tierInfo.tier}&mode=individual&serviceType=outstation_roundtrip${
                      formatted ? `&pickupDate=${formatted}` : ''
                    }`
                  );
                  window.scrollTo(0, 0);
                }}
                interactive={true}
              />
            </div>
          </div>
        )}
      </TiltCard>

    </MotionDiv>
  );
};

export default CarCard;
