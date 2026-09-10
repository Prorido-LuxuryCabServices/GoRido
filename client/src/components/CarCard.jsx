import React from 'react';
import { assets } from '../assets/assets';
import { useNavigate } from 'react-router-dom';
import { getCarViewImages } from '../carViewImages';
import { useAppContext } from '../context/AppContext';
import { PlaneTakeoff, Route, Clock, Users, Snowflake, ArrowRight, MessageCircle } from 'lucide-react';

const CarCard = ({ car }) => {
  const { currency = '₹', setBookingDraft } = useAppContext() || {};
  const navigate = useNavigate();
  const viewImages = getCarViewImages(car);
  const cardImage = viewImages?.f3qv || viewImages?.front || car?.image;

  const getTierDetails = () => {
    const name = (car?.model || car?.brand || '').toLowerCase();
    const cat = (car?.category || '').toLowerCase();
    
    if (name.includes('innova') || name.includes('hycross')) {
      return { tier: 'innova', startingAirport: 2399, perKm: car?.pricePerKm || 19, label: 'Premium Innova' };
    }
    if (cat.includes('suv') || (car?.seating_capacity || 4) >= 6) {
      return { tier: 'suv', startingAirport: 1799, perKm: car?.pricePerKm || 15, label: 'Spacious SUV' };
    }
    if (cat.includes('luxury') || (car?.pricePerDay || 0) > 8000) {
      return { tier: 'luxury', startingAirport: 4999, perKm: car?.pricePerKm || 28, label: 'Executive Luxury' };
    }
    return { tier: 'sedan', startingAirport: 1299, perKm: car?.pricePerKm || 13, label: 'Prime Sedan' };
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
    navigate(`/booking?carId=${car._id}&tier=${tierInfo.tier}&pickupLocation=${car.location || 'Delhi'}`);
    window.scrollTo(0, 0);
  };

  return (
    <div
      onClick={() => {
        navigate(`/car-details/${car._id}`);
        window.scrollTo(0, 0);
      }}
      className="group bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-xs hover:shadow-xl hover:border-primary/40 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between cursor-pointer"
    >
      <div>
        {/* Card Header / Image */}
        <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
          <img
            src={cardImage}
            alt={`${car.brand} ${car.model}`}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-md text-primary font-black text-[11px] px-3 py-1 rounded-full shadow-xs border border-primary/20">
            {tierInfo.label}
          </div>

          {(car.isAvailable ?? car.isAvaliable ?? true) ? (
            <div className="absolute top-3 right-3 bg-emerald-500 text-white font-bold text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-xs">
              Instant Confirm
            </div>
          ) : (
            <div className="absolute top-3 right-3 bg-slate-600 text-white font-bold text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-xs">
              On Request
            </div>
          )}

          {/* Pricing Banner */}
          <div className="absolute bottom-3 right-3 bg-slate-900/90 backdrop-blur-md text-white px-3.5 py-1.5 rounded-2xl text-right border border-white/10 shadow-md">
            <span className="text-[10px] text-slate-300 font-medium block">Airport starting</span>
            <span className="font-extrabold text-sm sm:text-base text-white">{currency}{tierInfo.startingAirport.toLocaleString('en-IN')}</span>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-5 sm:p-6">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-gray-900 group-hover:text-primary transition-colors">
                {car.brand} {car.model}
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Chauffeur Driven • {car.location || 'Delhi NCR'}
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs font-black text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2.5 py-1 rounded-lg">
                {currency}{tierInfo.perKm}/km
              </span>
              <span className="block text-[10px] text-slate-400 mt-1">Outstation rate</span>
            </div>
          </div>

          {/* Service Availability Badges with Rich Pastel Colors */}
          <div className="flex items-center gap-1.5 mt-4 text-[11px] font-semibold">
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

          {/* Specs Grid */}
          <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-slate-100 text-xs text-slate-600">
            <div className="flex items-center gap-1.5">
              <Users size={14} className="text-slate-400" />
              <span className="font-medium">{car.seating_capacity} Seats</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Snowflake size={14} className="text-sky-500" />
              <span className="font-medium">AC Vehicle</span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="p-5 pt-0 flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            navigate(`/car-details/${car._id}`);
            window.scrollTo(0, 0);
          }}
          className="flex-1 py-2.5 rounded-xl border border-borderColor hover:border-primary text-gray-700 hover:text-primary text-xs font-semibold transition cursor-pointer text-center"
        >
          View Details
        </button>
        <button
          type="button"
          onClick={handleBookNow}
          className="flex-1 py-2.5 rounded-xl bg-primary hover:bg-primary-dull text-white text-xs font-semibold transition shadow-xs hover:shadow cursor-pointer text-center inline-flex items-center justify-center gap-1"
        >
          <span>Book Cab</span>
          <ArrowRight size={13} />
        </button>
        <a
          href={`https://api.whatsapp.com/send?phone=919873041678&text=${encodeURIComponent(
            `Hi GoRido, I am interested in renting the ${car.brand} ${car.model} (${car.year || 2024}). Could you share availability and fare details?`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2.5 rounded-xl border border-emerald-200 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 transition flex items-center justify-center shrink-0 cursor-pointer"
          title="Instant WhatsApp Booking Inquiry"
        >
          <MessageCircle size={15} />
        </a>
      </div>
    </div>
  );
};

export default CarCard;

