import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { assets, cityList, airportList } from '../assets/assets';
import { useAppContext } from '../context/AppContext';

const MotionDiv = motion.div;

const tabOptions = [
  { id: 'airport_transfer', label: 'Airport Cab', icon: '✈️' },
  { id: 'outstation_oneway', label: 'Outstation One-Way', icon: '🛣️' },
  { id: 'outstation_roundtrip', label: 'Outstation Round-Trip', icon: '🔄' },
  { id: 'local_hourly', label: 'Hourly Rental', icon: '⏱️' },
];

const Hero = () => {
  const navigate = useNavigate();
  const { setBookingDraft } = useAppContext();

  const [activeTab, setActiveTab] = useState('airport_transfer');
  const [pickupLocation, setPickupLocation] = useState('Mumbai');
  const [dropLocation, setDropLocation] = useState('Mumbai CSMIA T1');
  const [pickupDate, setPickupDate] = useState(new Date().toISOString().split('T')[0]);
  const [returnDate, setReturnDate] = useState(new Date(Date.now() + 86400000).toISOString().split('T')[0]);
  const [pickupTime, setPickupTime] = useState('10:00 AM');

  const handleSearch = (e) => {
    e.preventDefault();
    setBookingDraft((prev) => ({
      ...prev,
      serviceType: activeTab,
      pickupLocation,
      dropLocation: activeTab === 'local_hourly' ? 'Local City Area' : dropLocation,
      pickupDate,
      returnDate: activeTab === 'outstation_roundtrip' || activeTab === 'daily_rental' ? returnDate : pickupDate,
      pickupTime
    }));

    const query = new URLSearchParams({
      serviceType: activeTab,
      pickupLocation,
      dropLocation: activeTab === 'local_hourly' ? 'Local City Area' : dropLocation,
      pickupDate,
      returnDate: activeTab === 'outstation_roundtrip' || activeTab === 'daily_rental' ? returnDate : pickupDate,
      pickupTime
    }).toString();

    navigate(`/booking?${query}`);
    window.scrollTo(0, 0);
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-light to-white pt-12 pb-20 md:pt-16 md:pb-28">
      {/* Decorative Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-tr from-primary/15 via-blue-400/10 to-transparent blur-3xl -z-10 rounded-full" />

      <div className="px-6 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto text-center">
        {/* Badge & Title */}
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider shadow-2xs">
            ✨ India & US Premier Intercity Mobility
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight mt-4 leading-tight">
            Seamless Rides, <span className="text-primary">Transparent Pricing.</span>
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto mt-4 text-base sm:text-lg leading-relaxed">
            Book one-way outstation cabs, hourly city rentals, and airport transfers with verified polite chauffeurs and zero hidden charges.
          </p>
        </MotionDiv>

        {/* Dynamic Booking Search Widget */}
        <MotionDiv
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-10 max-w-4xl mx-auto bg-white rounded-3xl p-4 sm:p-6 shadow-xl border border-borderColor/70 text-left"
        >
          {/* Service Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-3 border-b border-borderColor/60 scrollbar-none">
            {tabOptions.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-light text-gray-600 hover:bg-gray-200'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* Form Fields */}
          <form onSubmit={handleSearch} className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Pickup */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">
                Pickup City
              </label>
              <select
                value={pickupLocation}
                onChange={(e) => setPickupLocation(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-borderColor text-sm text-gray-800 bg-white outline-none focus:border-primary"
                required
              >
                {cityList.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Destination / Duration */}
            {activeTab === 'airport_transfer' ? (
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">
                  Select Airport / Terminal
                </label>
                <select
                  value={dropLocation}
                  onChange={(e) => setDropLocation(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-borderColor text-sm text-gray-800 bg-white outline-none focus:border-primary"
                  required
                >
                  {airportList.map((apt) => (
                    <option key={apt} value={apt}>{apt}</option>
                  ))}
                </select>
              </div>
            ) : activeTab !== 'local_hourly' ? (
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">
                  Destination City
                </label>
                <select
                  value={dropLocation}
                  onChange={(e) => setDropLocation(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-borderColor text-sm text-gray-800 bg-white outline-none focus:border-primary"
                  required
                >
                  {cityList.filter(c => c !== pickupLocation).map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            ) : (
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">
                  Package Duration
                </label>
                <select
                  defaultValue="8"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-borderColor text-sm text-gray-800 bg-white outline-none focus:border-primary"
                >
                  <option value="4">4 Hours / 40 KM</option>
                  <option value="8">8 Hours / 80 KM</option>
                  <option value="12">12 Hours / 120 KM</option>
                </select>
              </div>
            )}

            {/* Date */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">
                Pickup Date
              </label>
              <input
                type="date"
                min={new Date().toISOString().split('T')[0]}
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-borderColor text-sm text-gray-800 bg-white outline-none focus:border-primary"
                required
              />
            </div>

            {/* Time */}
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-500 mb-1">
                Pickup Time
              </label>
              <select
                value={pickupTime}
                onChange={(e) => setPickupTime(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-borderColor text-sm text-gray-800 bg-white outline-none focus:border-primary"
              >
                {['06:00 AM', '08:00 AM', '10:00 AM', '12:00 PM', '02:00 PM', '04:00 PM', '06:00 PM', '08:00 PM', '10:00 PM'].map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            {/* Submit Button */}
            <div className="sm:col-span-2 lg:col-span-4 mt-2 flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-borderColor/50">
              <div className="flex items-center gap-4 text-xs text-gray-500">
                <span>🛡️ Verified Chauffeurs</span>
                <span>•</span>
                <span>🏷️ Zero Return Fare</span>
                <span>•</span>
                <span>⚡ Instant Confirmation</span>
              </div>
              <button
                type="submit"
                className="w-full sm:w-auto px-8 py-3 bg-primary hover:bg-primary-dull text-white text-sm font-bold rounded-xl transition shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                <img src={assets.search_icon} alt="" className="w-4 h-4 brightness-200" />
                Find Available Cars & Calculate Fare ➔
              </button>
            </div>
          </form>
        </MotionDiv>

        {/* Hero Car Illustration */}
        <MotionDiv
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-12 max-w-3xl mx-auto"
        >
          <img src={assets.main_car} alt="GoRido Luxury Fleet" className="w-full h-auto drop-shadow-2xl" />
        </MotionDiv>
      </div>
    </div>
  );
};

export default Hero;
