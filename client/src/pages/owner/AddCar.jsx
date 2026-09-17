import React, { useState } from 'react';
import Title from '../../components/owner/Title';
import { assets } from '../../assets/assets';
import { allCitiesData } from '../../data/citiesData';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

const emptyCar = {
  brand: '',
  model: '',
  year: 2024,
  pricePerDay: 1800,
  pricePerKm: 13,
  baseFare: 500,
  category: 'Sedan',
  transmission: 'Automatic',
  fuel_type: 'Petrol',
  seating_capacity: 4,
  baggage_capacity: 3,
  location: 'Delhi NCR',
  description: '',
  image: '',
};

const viewInputs = [
  { key: 'f3qv', label: 'Main view (F3QV)' },
  { key: 'front', label: 'Front view' },
  { key: 'inside', label: 'Inside view' },
  { key: 'side', label: 'Side view' },
  { key: 'rear', label: 'Rear view' },
];

const AddCar = () => {
  const { axios, currency, fetchCars } = useAppContext();
  const [images, setImages] = useState({});
  const [car, setCar] = useState(emptyCar);
  const [isLoading, setIsLoading] = useState(false);

  const setViewImage = (view, file) =>
    setImages((current) => ({ ...current, [view]: file }));

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    if (isLoading) return;

    setIsLoading(true);
    try {
      const formData = new FormData();
      viewInputs.forEach(({ key }) => {
        if (images[key]) formData.append(key, images[key]);
      });
      formData.append('carData', JSON.stringify(car));

      const { data } = await axios.post('/api/owner/add-car', formData);

      if (data.success) {
        toast.success(data.message);
        setImages({});
        setCar(emptyCar);
        fetchCars();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 px-4 py-8 md:px-10 bg-light/20 min-h-screen">
      <Title
        title="Add Vehicle to Fleet"
        subTitle="List a new car on GoRido with dynamic pricing parameters (per-day, per-km, base fare), seating capacity, and multi-angle photo uploads."
      />

      <form
        onSubmit={onSubmitHandler}
        className="mt-6 flex max-w-3xl flex-col gap-6 text-sm text-gray-600 bg-white p-6 sm:p-8 rounded-3xl border border-borderColor shadow-xs"
      >
        {/* Photos Upload */}
        <div>
          <p className="font-bold text-gray-800 text-base">Vehicle Photos & Views</p>
          <p className="mt-1 text-xs text-gray-400">
            Upload images for all 5 perspectives or provide a direct Image URL below.
          </p>
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-5 gap-3">
            {viewInputs.map(({ key, label }) => (
              <label
                key={key}
                htmlFor={`car-${key}`}
                className="group relative flex aspect-[4/3] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-borderColor bg-light/50 p-2 text-center transition hover:border-primary"
              >
                {images[key] ? (
                  <img
                    src={URL.createObjectURL(images[key])}
                    alt={`${label} preview`}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : (
                  <img src={assets.upload_icon} alt="" className="h-6 opacity-60" />
                )}
                <span
                  className={`relative mt-1 rounded px-1 text-[10px] font-semibold ${
                    images[key] ? 'bg-white/90 text-gray-800' : 'text-gray-500'
                  }`}
                >
                  {label}
                </span>
                <input
                  id={`car-${key}`}
                  type="file"
                  accept="image/*"
                  hidden
                  onChange={(event) => setViewImage(key, event.target.files[0])}
                />
              </label>
            ))}
          </div>

          <div className="mt-3">
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Fallback Main Image URL (Optional if uploading files)
            </label>
            <input
              type="text"
              placeholder="https://images.unsplash.com/..."
              value={car.image}
              onChange={(e) => setCar({ ...car, image: e.target.value })}
              className="w-full rounded-xl border border-borderColor px-3.5 py-2.5 text-xs outline-none focus:border-primary"
            />
          </div>
        </div>

        {/* Specifications Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-borderColor/60">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Make / Brand *</label>
            <input
              type="text"
              placeholder="e.g. Toyota, Honda, BMW..."
              required
              className="w-full rounded-xl border border-borderColor px-3.5 py-2.5 text-xs outline-none focus:border-primary"
              value={car.brand}
              onChange={(event) => setCar({ ...car, brand: event.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Model Name *</label>
            <input
              type="text"
              placeholder="e.g. Innova Crysta, City, X5..."
              required
              className="w-full rounded-xl border border-borderColor px-3.5 py-2.5 text-xs outline-none focus:border-primary"
              value={car.model}
              onChange={(event) => setCar({ ...car, model: event.target.value })}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Model Year *</label>
            <input
              type="number"
              placeholder="2024"
              required
              className="w-full rounded-xl border border-borderColor px-3.5 py-2.5 text-xs outline-none focus:border-primary"
              value={car.year}
              onChange={(event) => setCar({ ...car, year: Number(event.target.value) })}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Category *</label>
            <select
              required
              value={car.category}
              onChange={(event) => setCar({ ...car, category: event.target.value })}
              className="w-full rounded-xl border border-borderColor px-3.5 py-2.5 text-xs outline-none focus:border-primary bg-white"
            >
              <option value="Sedan">Sedan</option>
              <option value="SUV">SUV</option>
              <option value="Luxury">Luxury</option>
              <option value="Hatchback">Hatchback</option>
              <option value="Tempo">Tempo Traveler</option>
            </select>
          </div>
        </div>

        {/* Dynamic Pricing Parameters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-borderColor/60">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Daily Rental Price ({currency}) *
            </label>
            <input
              type="number"
              placeholder="1800"
              required
              className="w-full rounded-xl border border-borderColor px-3.5 py-2.5 text-xs outline-none focus:border-primary font-bold text-gray-900"
              value={car.pricePerDay}
              onChange={(event) => setCar({ ...car, pricePerDay: Number(event.target.value) })}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Outstation Per KM Rate ({currency}) *
            </label>
            <input
              type="number"
              placeholder="13"
              required
              className="w-full rounded-xl border border-borderColor px-3.5 py-2.5 text-xs outline-none focus:border-primary font-bold text-primary"
              value={car.pricePerKm}
              onChange={(event) => setCar({ ...car, pricePerKm: Number(event.target.value) })}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              Base Booking Fare ({currency}) *
            </label>
            <input
              type="number"
              placeholder="500"
              required
              className="w-full rounded-xl border border-borderColor px-3.5 py-2.5 text-xs outline-none focus:border-primary"
              value={car.baseFare}
              onChange={(event) => setCar({ ...car, baseFare: Number(event.target.value) })}
            />
          </div>
        </div>

        {/* Transmission & Fuel */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-borderColor/60">
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Transmission *</label>
            <select
              required
              value={car.transmission}
              onChange={(event) => setCar({ ...car, transmission: event.target.value })}
              className="w-full rounded-xl border border-borderColor px-3.5 py-2.5 text-xs outline-none focus:border-primary bg-white"
            >
              <option value="Automatic">Automatic</option>
              <option value="Manual">Manual</option>
              <option value="Semi-Automatic">Semi-Automatic</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Fuel Type *</label>
            <select
              required
              value={car.fuel_type}
              onChange={(event) => setCar({ ...car, fuel_type: event.target.value })}
              className="w-full rounded-xl border border-borderColor px-3.5 py-2.5 text-xs outline-none focus:border-primary bg-white"
            >
              <option value="Petrol">Petrol</option>
              <option value="Diesel">Diesel</option>
              <option value="CNG / Petrol">CNG / Petrol</option>
              <option value="Electric">Electric</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Location City *</label>
            <select
              required
              value={car.location}
              onChange={(event) => setCar({ ...car, location: event.target.value })}
              className="w-full rounded-xl border border-borderColor px-3.5 py-2.5 text-xs outline-none focus:border-primary bg-white"
            >
              {allCitiesData.map((c) => (
                <option key={c.id || c.name} value={c.name}>{c.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Passenger Seats *</label>
            <input
              type="number"
              placeholder="4"
              required
              className="w-full rounded-xl border border-borderColor px-3.5 py-2.5 text-xs outline-none focus:border-primary"
              value={car.seating_capacity}
              onChange={(event) => setCar({ ...car, seating_capacity: Number(event.target.value) })}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">Luggage Bags Capacity</label>
            <input
              type="number"
              placeholder="3"
              className="w-full rounded-xl border border-borderColor px-3.5 py-2.5 text-xs outline-none focus:border-primary"
              value={car.baggage_capacity}
              onChange={(event) => setCar({ ...car, baggage_capacity: Number(event.target.value) })}
            />
          </div>
        </div>

        {/* Description */}
        <div className="pt-4 border-t border-borderColor/60">
          <label className="block text-xs font-semibold text-gray-700 mb-1">Vehicle Description *</label>
          <textarea
            rows={4}
            placeholder="Describe vehicle condition, features, ideal journey types..."
            required
            className="w-full rounded-xl border border-borderColor px-3.5 py-2.5 text-xs outline-none focus:border-primary resize-y"
            value={car.description}
            onChange={(event) => setCar({ ...car, description: event.target.value })}
          />
        </div>

        <div className="flex justify-end pt-4 border-t border-borderColor/60">
          <button
            type="submit"
            disabled={isLoading}
            className="flex items-center gap-2 rounded-xl bg-primary hover:bg-primary-dull px-7 py-3 font-bold text-white text-xs shadow-md cursor-pointer"
          >
            <img src={assets.tick_icon} alt="" className="w-3.5 h-3.5" />
            {isLoading ? 'Uploading & Listing...' : 'Add Vehicle to Fleet'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddCar;
