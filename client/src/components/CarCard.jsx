import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Briefcase, Bus, BusFront, Car as CarIcon, Clock, Crown, Gem, Layers, MessageCircle, PlaneTakeoff, Route, Star, Users, Zap } from 'lucide-react';
import { getCarDisplayImage } from '../data/carViewImages';
import { useAppContext } from '../context/AppContext';
import { getSegmentForCar } from '../data/fleetSegmentsData';
import { cleanCarName, getCarComfortUsp, getCarIdealFor, getCarLuggageBags } from '../data/carUsp';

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

/** Card label in the client's order: Economy, Spacious, Premium, ... Luxury */
const cardLabel = (car, segment) => {
  if (segment.id === 'standard' && (car.seating_capacity || 4) >= 6) return 'Spacious';
  return segment.badge;
};

// One car in the fleet. The photo and name open the car page; the per-km rate leads, since that is
// how outstation fares are charged.
const CarCard = ({ car, index = 0 }) => {
  const { currency = '₹', setBookingDraft } = useAppContext() || {};
  const navigate = useNavigate();
  const segment = getSegmentForCar(car);
  const SegmentIcon = SEGMENT_ICONS[segment.id] || CarIcon;
  const name = cleanCarName(car);
  const perKm = car?.extra_km_rate || car?.pricePerKm || segment.startingPerKm || 18;
  const dayDA = car?.driver_allowance_day || 500;
  const available = car.isAvailable ?? car.isAvaliable ?? true;
  const detailsPath = `/car-details/${car._id}`;

  const handleBookNow = () => {
    setBookingDraft?.((prev) => ({ ...prev, selectedCarId: car._id, selectedTierId: segment.id }));
    navigate(`/booking?carId=${car._id}&tier=${segment.id}&mode=individual&serviceType=outstation_roundtrip`);
    window.scrollTo(0, 0);
  };

  return (
    <MotionDiv
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="w-full h-full"
    >
      <div className="group h-full bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-primary/40 transition-shadow duration-300 flex flex-col justify-between">
        <div>
          <Link
            to={detailsPath}
            className="relative block aspect-[16/10] overflow-hidden bg-gradient-to-b from-slate-50 to-slate-100/60 p-4"
            aria-label={`${name} details`}
          >
            <img
              src={getCarDisplayImage(car)}
              alt={name}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105"
            />
            <span
              className={`absolute top-3 left-3 inline-flex items-center gap-1.5 font-semibold text-[11px] px-2.5 py-1 rounded-full shadow-xs border ${
                segment.accentBg || 'bg-white/95 text-primary border-primary/20'
              }`}
            >
              <SegmentIcon size={12} strokeWidth={2} />
              {cardLabel(car, segment)}
            </span>
            {!available && (
              <span className="absolute top-3 right-3 bg-slate-600 text-white font-bold text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                On request
              </span>
            )}
          </Link>

          <div className="p-5 sm:p-6">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <Link to={detailsPath} className="block text-base sm:text-lg font-bold text-gray-900 hover:text-primary truncate">
                  {name}
                </Link>
                <p className="text-xs text-slate-400 mt-0.5">Cab with driver</p>
              </div>
              <div className="text-right shrink-0">
                <span className="text-lg font-black text-gray-900">
                  {currency}
                  {perKm}
                  <span className="text-xs font-semibold text-slate-500">/km</span>
                </span>
                <span className="block text-[10px] font-medium text-slate-500">Min 300 km/day</span>
                <span className="block text-[10px] font-medium text-slate-500">
                  Driver {currency}
                  {dayDA}/day
                </span>
              </div>
            </div>

            <div className="hidden sm:flex flex-wrap items-center gap-1.5 mt-4 text-[11px] font-semibold">
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-50 text-blue-700">
                <PlaneTakeoff size={12} /> Airport
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-violet-50 text-violet-700">
                <Route size={12} /> Outstation
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 text-amber-700">
                <Clock size={12} /> Hourly
              </span>
            </div>

            <div className="mt-4 pt-3.5 border-t border-slate-100 space-y-2">
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-700">
                <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
                  <Users size={14} className="text-primary shrink-0" />
                  <span className="font-semibold text-slate-900">{car.seating_capacity || 4} seats</span>
                </div>
                <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100">
                  <Briefcase size={14} className="text-primary shrink-0" />
                  <span className="font-semibold text-slate-900">{getCarLuggageBags(car)} bags</span>
                </div>
              </div>
              <p className="text-[11px] font-semibold text-slate-700 bg-blue-50/60 border border-blue-100 px-2.5 py-1 rounded-lg truncate">
                {getCarComfortUsp(car)}
              </p>
              <p className="text-[11px] text-slate-500 px-1">
                <span className="font-semibold text-slate-700">Best for:</span> {getCarIdealFor(car)}
              </p>
            </div>
          </div>
        </div>

        <div className="p-4 sm:p-5 pt-0 flex items-center gap-2">
          <Link
            to={detailsPath}
            className="flex-1 py-2.5 px-2 rounded-xl border border-borderColor hover:border-primary text-gray-700 hover:text-primary text-xs font-semibold transition text-center whitespace-nowrap"
          >
            View details
          </Link>
          <button
            type="button"
            onClick={handleBookNow}
            className="flex-1 py-2.5 px-2 rounded-xl bg-primary hover:bg-primary-dull text-white text-xs font-semibold transition shadow-xs cursor-pointer inline-flex items-center justify-center gap-1 whitespace-nowrap"
          >
            Book now <ArrowRight size={13} />
          </button>
          <a
            href={`https://api.whatsapp.com/send?phone=919873041678&text=${encodeURIComponent(`Hi GoRido, I want to book the ${name}. Please share the fare.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2.5 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 transition flex items-center justify-center shrink-0"
            title="Ask on WhatsApp"
            aria-label="Ask on WhatsApp"
          >
            <MessageCircle size={15} />
          </a>
        </div>
      </div>
    </MotionDiv>
  );
};

export default CarCard;
