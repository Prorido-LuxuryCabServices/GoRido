import React, { useEffect, useState, useMemo } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import Title from '../components/Title';
import SEO from '../components/SEO';
import { assets } from '../assets/assets';
import { useAppContext } from '../context/AppContext';
import { getCarViewImages } from '../carViewImages';

const MotionDiv = motion.div;

const categories = ['All', 'Sedan', 'SUV', 'Innova', 'Luxury'];
const serviceBadges = ['Airport Transfer', 'Outstation Cabs', 'Hourly Rental'];

const Cars = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const pickupLocationParam = searchParams.get('pickupLocation');

  const { cars, currency, setBookingDraft } = useAppContext();

  const [input, setInput] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('price-low');
  const [filteredCars, setFilteredCars] = useState([]);

  useEffect(() => {
    let result = [...cars];

    // Search query filter
    if (input.trim()) {
      const q = input.toLowerCase();
      result = result.filter(
        (c) =>
          c.brand.toLowerCase().includes(q) ||
          c.model.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q) ||
          (c.location && c.location.toLowerCase().includes(q))
      );
    }

    // Category filter
    if (selectedCategory !== 'All') {
      if (selectedCategory === 'Innova') {
        result = result.filter((c) => (c.model || '').toLowerCase().includes('innova') || (c.name || '').toLowerCase().includes('innova'));
      } else {
        result = result.filter((c) => c.category.toLowerCase() === selectedCategory.toLowerCase());
      }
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
  }, [input, selectedCategory, sortBy, cars]);

  const handleBookNow = (car) => {
    setBookingDraft((prev) => ({
      ...prev,
      selectedCarId: car._id,
      pickupLocation: car.location || 'Delhi'
    }));
    navigate(`/booking?carId=${car._id}&pickupLocation=${car.location || 'Delhi'}`);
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
    <div className="bg-light/30 min-h-screen pb-20">
      <SEO
        title="Explore Vehicle Fleet & Transparent Pricing"
        description="Browse GoRido's premium fleet of sedans, SUVs, luxury cars, hatchbacks, and tempo travelers. Clear per-km and per-day tariffs with verified chauffeurs."
        schema={schema}
      />

      {/* Header Banner */}
      <div className="bg-light py-14 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 text-center border-b border-borderColor/60">
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto"
        >
          <span className="text-primary text-xs font-bold uppercase tracking-wider">
            GoRido Fleet Catalog
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">
            Explore Our Premium Fleet
          </h1>
          <p className="text-gray-600 mt-3 text-sm sm:text-base max-w-2xl mx-auto">
            Choose from a wide variety of verified, air-conditioned, and sanitized vehicles for city errands, airport transfers, or multi-day outstation road trips.
          </p>

          {/* Search Input */}
          <div className="flex items-center bg-white px-4 mt-6 max-w-xl mx-auto h-13 rounded-2xl shadow-sm border border-borderColor/80">
            <img src={assets.search_icon} alt="" className="w-4 h-4 mr-3 opacity-60" />
            <input
              onChange={(e) => setInput(e.target.value)}
              value={input}
              type="text"
              placeholder="Search by brand (e.g. BMW, Toyota, Honda), model, or city..."
              className="w-full h-full outline-none text-gray-700 text-sm"
            />
            {input && (
              <button
                onClick={() => setInput('')}
                className="text-xs text-gray-400 hover:text-gray-600 font-semibold cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        </MotionDiv>
      </div>

      {/* Filter Bar */}
      <div className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto mt-8">
        <div className="bg-white rounded-2xl p-5 border border-borderColor/70 shadow-xs flex flex-wrap items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-gray-400 uppercase mr-1">Category:</span>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${selectedCategory === cat
                  ? 'bg-primary text-white shadow-xs'
                  : 'bg-light text-gray-600 hover:bg-gray-200'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Dropdown & Sort Filters */}
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3.5 py-1.5 rounded-xl border border-borderColor text-xs text-gray-700 bg-white outline-none cursor-pointer font-medium"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="seats">Capacity: Seats</option>
            </select>
          </div>
        </div>

        {/* Cars Counter */}
        <div className="flex items-center justify-between mt-6 text-sm text-gray-500">
          <p>
            Showing <strong>{filteredCars.length}</strong> cab{filteredCars.length !== 1 ? 's' : ''} available with verified chauffeurs
          </p>
          {(selectedCategory !== 'All' || input) && (
            <button
              onClick={() => {
                setSelectedCategory('All');
                setInput('');
              }}
              className="text-primary text-xs font-semibold hover:underline cursor-pointer"
            >
              Reset Filters
            </button>
          )}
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
          /* Cars Grid */
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {filteredCars.map((car, index) => (
              <MotionDiv
                key={car._id || index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(0.04 * index, 0.25), duration: 0.35 }}
                className="group bg-white rounded-3xl overflow-hidden border border-borderColor/70 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Image Box */}
                  <div
                    onClick={() => {
                      navigate(`/car-details/${car._id}`);
                      window.scrollTo(0, 0);
                    }}
                    className="relative aspect-[16/10] overflow-hidden bg-light cursor-pointer"
                  >
                    <img
                      src={getCarViewImages(car)?.f3qv || getCarViewImages(car)?.front || car.image}
                      alt={`${car.brand} ${car.model}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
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
                    onClick={() => {
                      navigate(`/car-details/${car._id}`);
                      window.scrollTo(0, 0);
                    }}
                    className="flex-1 py-2.5 rounded-xl border border-borderColor hover:border-primary text-gray-700 hover:text-primary text-xs font-semibold transition cursor-pointer"
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => handleBookNow(car)}
                    className="flex-1 py-2.5 rounded-xl bg-primary hover:bg-primary-dull text-white text-xs font-semibold transition shadow-sm hover:shadow cursor-pointer"
                  >
                    Book Trip ➔
                  </button>
                </div>
              </MotionDiv>
            ))}
          </div>
        )}

        {cars.length > 0 && filteredCars.length === 0 && (
          <div className="text-center py-20 bg-white rounded-3xl border border-borderColor mt-6 p-8">
            <span className="text-4xl">🚗</span>
            <h3 className="text-lg font-bold text-gray-800 mt-3">No vehicles found</h3>
            <p className="text-sm text-gray-500 mt-1">Try adjusting your filters or search keywords.</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSelectedFuel('All');
                setSelectedTransmission('All');
                setInput('');
              }}
              className="mt-4 px-5 py-2 bg-primary text-white text-xs font-semibold rounded-xl"
            >
              Reset All Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cars;
