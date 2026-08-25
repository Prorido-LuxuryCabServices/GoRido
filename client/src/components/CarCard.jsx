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

  const handleBookNow = (e) => {
    e.stopPropagation();
    if (setBookingDraft) {
      setBookingDraft((prev) => ({
        ...prev,
        selectedCarId: car._id,
        pickupLocation: car.location || 'Delhi'
      }));
    }
    navigate(`/booking?carId=${car._id}&pickupLocation=${car.location || 'Delhi'}`);
    window.scrollTo(0, 0);
  };

  return (
    <div
      onClick={() => {
        navigate(`/car-details/${car._id}`);
        window.scrollTo(0, 0);
      }}
      className="group bg-white rounded-3xl overflow-hidden border border-borderColor/70 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer"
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
            {car.category}
          </div>

          {car.isAvaliable ? (
            <div className="absolute top-3 right-3 bg-emerald-500 text-white font-semibold text-[11px] px-2.5 py-0.5 rounded-full shadow-xs">
              Available
            </div>
          ) : (
            <div className="absolute top-3 right-3 bg-red-500 text-white font-semibold text-[11px] px-2.5 py-0.5 rounded-full shadow-xs">
              Booked
            </div>
          )}

          <div className="absolute bottom-3 right-3 bg-black/75 backdrop-blur-xs text-white px-3 py-1.5 rounded-xl text-right">
            <span className="font-bold text-base">{currency}{car.pricePerDay}</span>
            <span className="text-[10px] text-gray-300"> / day</span>
          </div>
        </div>

        {/* Card Body */}
        <div className="p-5">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary transition">
                {car.brand} {car.model}
              </h3>
              <p className="text-xs text-gray-400 mt-0.5">
                {car.year} • {car.location}
              </p>
            </div>
            <div className="text-right">
              <span className="text-xs font-bold text-gray-700">
                {currency}{car.pricePerKm || 13}/km
              </span>
              <span className="block text-[10px] text-gray-400">Outstation rate</span>
            </div>
          </div>

          {/* Specs Grid */}
          <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-borderColor/60 text-xs text-gray-600">
            <div className="flex items-center gap-1.5">
              <img src={assets.users_icon} alt="" className="h-3.5 w-3.5 opacity-60" />
              <span>{car.seating_capacity} Seats</span>
            </div>
            <div className="flex items-center gap-1.5">
              <img src={assets.fuel_icon} alt="" className="h-3.5 w-3.5 opacity-60" />
              <span>{car.fuel_type}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <img src={assets.car_icon} alt="" className="h-3.5 w-3.5 opacity-60" />
              <span>{car.transmission}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <img src={assets.location_icon} alt="" className="h-3.5 w-3.5 opacity-60" />
              <span>{car.location}</span>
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
          className="flex-1 py-2.5 rounded-xl bg-primary hover:bg-primary-dull text-white text-xs font-semibold transition shadow-sm hover:shadow cursor-pointer text-center"
        >
          Book Trip ➔
        </button>
      </div>
    </div>
  );
};

export default CarCard;

