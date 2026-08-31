import React from 'react';
import { assets } from '../assets/assets';
import { useNavigate } from 'react-router-dom';
import { getCarViewImages } from '../carViewImages';
import { useAppContext } from '../context/AppContext';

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
      className="group bg-white rounded-3xl overflow-hidden border border-borderColor/70 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer"
    >
      <div>
        {/* Card Header / Image */}
        <div className="relative aspect-[16/10] overflow-hidden bg-light">
          <img
            src={cardImage}
            alt={`${car.brand} ${car.model}`}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />

          <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-xs text-primary font-bold text-xs px-2.5 py-1 rounded-full shadow-xs">
            {tierInfo.label}
          </div>

          {car.isAvaliable ? (
            <div className="absolute top-3 right-3 bg-emerald-500 text-white font-semibold text-[11px] px-2.5 py-0.5 rounded-full shadow-xs">
              Instant Confirm
            </div>
          ) : (
            <div className="absolute top-3 right-3 bg-slate-500 text-white font-semibold text-[11px] px-2.5 py-0.5 rounded-full shadow-xs">
              On Request
            </div>
          )}

          {/* Pricing Banner */}
          <div className="absolute bottom-3 right-3 bg-slate-900/85 backdrop-blur-xs text-white px-3 py-1.5 rounded-xl text-right">
            <span className="text-[10px] text-slate-300 block">Airport starting</span>
            <span className="font-bold text-sm sm:text-base text-white">{currency}{tierInfo.startingAirport.toLocaleString('en-IN')}</span>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-5">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-gray-900 group-hover:text-primary transition">
                {car.brand} {car.model}
              </h3>
              <p className="text-xs text-gray-400 mt-0.5">
                Chauffeur Driven • {car.location || 'Delhi NCR'}
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md">
                {currency}{tierInfo.perKm}/km
              </span>
              <span className="block text-[10px] text-gray-400 mt-0.5">Outstation rate</span>
            </div>
          </div>

          {/* Service Availability Badges */}
          <div className="flex items-center gap-1.5 mt-3 text-[11px] font-medium text-slate-600">
            <span className="px-2 py-0.5 rounded bg-slate-100">✈️ Airport</span>
            <span className="px-2 py-0.5 rounded bg-slate-100">🛣️ Outstation</span>
            <span className="px-2 py-0.5 rounded bg-slate-100">⏱️ Hourly</span>
          </div>

          {/* Specs Grid */}
          <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-borderColor/60 text-xs text-gray-600">
            <div className="flex items-center gap-1.5">
              <img src={assets.users_icon} alt="" className="h-3.5 w-3.5 opacity-60" />
              <span>{car.seating_capacity} Seats</span>
            </div>
            <div className="flex items-center gap-1.5">
              <img src={assets.fuel_icon} alt="" className="h-3.5 w-3.5 opacity-60" />
              <span>AC Vehicle</span>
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
          className="flex-1 py-2.5 rounded-xl bg-primary hover:bg-primary-dull text-white text-xs font-semibold transition shadow-xs hover:shadow cursor-pointer text-center"
        >
          Book Cab ➔
        </button>
      </div>
    </div>
  );
};

export default CarCard;

