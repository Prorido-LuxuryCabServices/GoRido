import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { assets, cityList, airportList } from '../assets/assets';
import { useAppContext } from '../context/AppContext';

const MotionDiv = motion.div;

const Icons = {
  Plane: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
    </svg>
  ),
  Road: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
    </svg>
  ),
  Refresh: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
    </svg>
  ),
  Clock: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  ArrowRight: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
  ),
  Shield: ({ className = "w-3.5 h-3.5 text-emerald-600" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  Users: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  )
};

const tabOptions = [
  { id: 'airport_transfer', label: 'Airport Transfer', Icon: Icons.Plane },
  { id: 'outstation_oneway', label: 'Outstation Cabs', Icon: Icons.Road },
  { id: 'outstation_roundtrip', label: 'Round Trip', Icon: Icons.Refresh },
  { id: 'local_hourly', label: 'Hourly City Rental', Icon: Icons.Clock },
];

const timeSlots = ['06:00 AM', '08:00 AM', '10:00 AM', '12:00 PM', '02:00 PM', '04:00 PM', '06:00 PM', '08:00 PM', '10:00 PM'];

const Hero = () => {
  const navigate = useNavigate();
  const { setBookingDraft } = useAppContext();

  const [activeTab, setActiveTab] = useState('airport_transfer');
  const [pickupLocation, setPickupLocation] = useState('Dehradun');
  const [dropLocation, setDropLocation] = useState('Delhi IGI T3');
  const [hourlyPackage, setHourlyPackage] = useState('8hr80km');
  const [pickupDate, setPickupDate] = useState(new Date().toISOString().split('T')[0]);
  const [returnDate, setReturnDate] = useState(new Date(Date.now() + 86400000).toISOString().split('T')[0]);
  const [pickupTime, setPickupTime] = useState('10:00 AM');
  const [passengerCount, setPassengerCount] = useState(1);

  const todayStr = new Date().toISOString().split('T')[0];

  const handleSearch = (e) => {
    if (e && e.preventDefault) e.preventDefault();
    const finalDrop = activeTab === 'local_hourly' ? 'Local City Limits' : dropLocation;

    setBookingDraft((prev) => ({
      ...prev,
      serviceType: activeTab,
      pickupLocation,
      dropLocation: finalDrop,
      airport: activeTab === 'airport_transfer' ? dropLocation : '',
      packageId: activeTab === 'local_hourly' ? hourlyPackage : '8hr80km',
      pickupDate,
      date: pickupDate,
      returnDate: (activeTab === 'outstation_roundtrip') ? returnDate : pickupDate,
      pickupTime,
      passengerCount
    }));

    const query = new URLSearchParams({
      serviceType: activeTab,
      pickupLocation,
      dropLocation: finalDrop,
      airport: activeTab === 'airport_transfer' ? dropLocation : '',
      packageId: activeTab === 'local_hourly' ? hourlyPackage : '8hr80km',
      pickupDate,
      date: pickupDate,
      returnDate: (activeTab === 'outstation_roundtrip') ? returnDate : pickupDate,
      pickupTime,
      passengers: passengerCount
    }).toString();

    navigate(`/booking?${query}`);
    window.scrollTo(0, 0);
  };

  // Live pricing estimates per service
  const previewTiers = [
    {
      id: 'sedan',
      name: 'Prime Sedan',
      models: 'Dzire, Etios, Aura',
      seats: '4 Seats',
      badge: 'Most Popular',
      price: activeTab === 'airport_transfer' ? 1299 : activeTab === 'outstation_oneway' ? 3499 : activeTab === 'outstation_roundtrip' ? 4999 : hourlyPackage === '4hr40km' ? 1199 : hourlyPackage === '8hr80km' ? 2199 : 2999,
      tag: 'Tolls & Fuel Included'
    },
    {
      id: 'suv',
      name: 'Spacious SUV',
      models: 'Ertiga, Carens',
      seats: '6 Seats',
      badge: 'Family Favorite',
      price: activeTab === 'airport_transfer' ? 1799 : activeTab === 'outstation_oneway' ? 4499 : activeTab === 'outstation_roundtrip' ? 6499 : hourlyPackage === '4hr40km' ? 1699 : hourlyPackage === '8hr80km' ? 2899 : 3799,
      tag: 'Extra Boot Space'
    },
    {
      id: 'innova',
      name: 'Innova Crysta',
      models: 'Innova Crysta / Hycross',
      seats: '7 Seats',
      badge: 'Highway Comfort',
      price: activeTab === 'airport_transfer' ? 2399 : activeTab === 'outstation_oneway' ? 5999 : activeTab === 'outstation_roundtrip' ? 8499 : hourlyPackage === '4hr40km' ? 2299 : hourlyPackage === '8hr80km' ? 3999 : 5199,
      tag: 'Pushback Captain Seats'
    },
    {
      id: 'luxury',
      name: 'Executive Luxury',
      models: 'BMW, Mercedes, Audi',
      seats: '4 Seats',
      badge: 'VIP Ride',
      price: activeTab === 'airport_transfer' ? 4999 : activeTab === 'outstation_oneway' ? 11999 : activeTab === 'outstation_roundtrip' ? 16999 : hourlyPackage === '4hr40km' ? 4999 : hourlyPackage === '8hr80km' ? 8999 : 11999,
      tag: 'Uniformed Chauffeur'
    }
  ];

  const handleDirectTierBook = (tier) => {
    const finalDrop = activeTab === 'local_hourly' ? 'Local City Limits' : dropLocation;

    setBookingDraft((prev) => ({
      ...prev,
      serviceType: activeTab,
      pickupLocation,
      dropLocation: finalDrop,
      airport: activeTab === 'airport_transfer' ? dropLocation : '',
      packageId: activeTab === 'local_hourly' ? hourlyPackage : '8hr80km',
      pickupDate,
      date: pickupDate,
      returnDate: (activeTab === 'outstation_roundtrip') ? returnDate : pickupDate,
      pickupTime,
      selectedTierId: tier.id,
      selectedPrice: tier.price,
      passengerCount
    }));

    const query = new URLSearchParams({
      serviceType: activeTab,
      pickupLocation,
      dropLocation: finalDrop,
      airport: activeTab === 'airport_transfer' ? dropLocation : '',
      packageId: activeTab === 'local_hourly' ? hourlyPackage : '8hr80km',
      pickupDate,
      date: pickupDate,
      returnDate: (activeTab === 'outstation_roundtrip') ? returnDate : pickupDate,
      pickupTime,
      tier: tier.id,
      passengers: passengerCount
    }).toString();

    navigate(`/booking?${query}`);
    window.scrollTo(0, 0);
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-light/40 to-white pt-6 pb-12 sm:pt-12 sm:pb-18 md:pt-14 md:pb-24">
      {/* Decorative Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-64 bg-primary/5 blur-2xl -z-10 rounded-full pointer-events-none" />

      <div className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-6xl mx-auto text-center">
        {/* Badge & Title */}
        <MotionDiv
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-[11px] font-medium tracking-wide shadow-2xs">
            Direct Transparent Fares • Verified Polite Chauffeurs
          </span>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-semibold text-slate-900 tracking-tight mt-3 sm:mt-4 leading-tight">
            Book Cabs with <span className="text-primary font-bold">Zero Hidden Charges.</span>
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto mt-2.5 sm:mt-3 text-sm sm:text-base font-normal leading-relaxed">
            Choose your service, view live fares instantly, and confirm in under 30 seconds.
          </p>
        </MotionDiv>

        {/* Dynamic Booking Search Widget */}
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-6 sm:mt-8 max-w-4xl mx-auto bg-white rounded-2xl p-4 sm:p-6 shadow-xl border border-slate-200/80 text-left"
        >
          {/* Service Tabs - Responsive 2x2 Grid on Mobile, 4-col on Tablet & Desktop */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pb-3.5 border-b border-slate-100">
            {tabOptions.map((tab) => {
              const isSelected = activeTab === tab.id;
              const IconComp = tab.Icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer text-center ${
                    isSelected
                      ? 'bg-primary text-white shadow-xs ring-2 ring-primary/25'
                      : 'bg-slate-50 text-slate-700 hover:bg-slate-100 border border-slate-200/60'
                  }`}
                >
                  <IconComp className={`w-4 h-4 shrink-0 ${isSelected ? 'text-white' : 'text-slate-500'}`} />
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Form Fields */}
          <form onSubmit={handleSearch} className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {/* Field 1: Pickup / Origin */}
            <div>
              <label className="block text-[11px] font-medium text-slate-600 mb-1">
                {activeTab === 'airport_transfer' ? 'City / Locality' : 'From City'}
              </label>
              <select
                value={pickupLocation}
                onChange={(e) => setPickupLocation(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-800 bg-slate-50/70 outline-none focus:border-primary font-normal"
                required
              >
                {cityList.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Field 2: Destination / Airport / Package */}
            {activeTab === 'airport_transfer' ? (
              <div>
                <label className="block text-[11px] font-medium text-slate-600 mb-1">
                  Select Airport
                </label>
                <select
                  value={dropLocation}
                  onChange={(e) => setDropLocation(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-800 bg-slate-50/70 outline-none focus:border-primary font-normal"
                  required
                >
                  {airportList.map((apt) => (
                    <option key={apt} value={apt}>{apt}</option>
                  ))}
                </select>
              </div>
            ) : activeTab === 'local_hourly' ? (
              <div>
                <label className="block text-[11px] font-medium text-slate-600 mb-1">
                  Duration Package
                </label>
                <select
                  value={hourlyPackage}
                  onChange={(e) => setHourlyPackage(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-800 bg-slate-50/70 outline-none focus:border-primary font-normal"
                >
                  <option value="4hr40km">4 Hours / 40 KM</option>
                  <option value="8hr80km">8 Hours / 80 KM</option>
                  <option value="12hr120km">12 Hours / 120 KM</option>
                </select>
              </div>
            ) : (
              <div>
                <label className="block text-[11px] font-medium text-slate-600 mb-1">
                  To Destination City
                </label>
                <select
                  value={dropLocation}
                  onChange={(e) => setDropLocation(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-800 bg-slate-50/70 outline-none focus:border-primary font-normal"
                  required
                >
                  {cityList.filter(c => c !== pickupLocation).map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
            )}

            {/* Field 3: Date */}
            <div>
              <label className="block text-[11px] font-medium text-slate-600 mb-1">
                {activeTab === 'outstation_roundtrip' ? 'Departure Date' : 'Travel Date'}
              </label>
              <input
                type="date"
                min={todayStr}
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-800 bg-slate-50/70 outline-none focus:border-primary font-normal"
                required
              />
            </div>

            {/* Field 4: Return Date (Round Trip) or Time */}
            {activeTab === 'outstation_roundtrip' ? (
              <div>
                <label className="block text-[11px] font-medium text-slate-600 mb-1">
                  Return Date
                </label>
                <input
                  type="date"
                  min={pickupDate || todayStr}
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-800 bg-slate-50/70 outline-none focus:border-primary font-normal"
                  required
                />
              </div>
            ) : (
              <div>
                <label className="block text-[11px] font-medium text-slate-600 mb-1">
                  Pickup Time
                </label>
                <select
                  value={pickupTime}
                  onChange={(e) => setPickupTime(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-800 bg-slate-50/70 outline-none focus:border-primary font-normal"
                >
                  {timeSlots.map((t) => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            )}
          </form>

          {/* Passenger Count Row (below the main form) */}
          <div className="mt-3 flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Icons.Users className="w-3.5 h-3.5 text-slate-400" />
              <label className="text-[11px] font-medium text-slate-600">Passengers:</label>
            </div>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setPassengerCount(n)}
                  className={`w-7 h-7 rounded-lg text-xs font-semibold transition cursor-pointer ${
                    passengerCount === n
                      ? 'bg-primary text-white shadow-xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
            {passengerCount >= 5 && (
              <span className="text-[10px] text-amber-600 font-medium bg-amber-50 px-2 py-0.5 rounded-full">
                💡 Consider SUV or Innova for {passengerCount}+ passengers
              </span>
            )}
          </div>

          {/* ⚡ Instant Live Pricing Comparison Grid */}
          <div className="mt-5 pt-4 border-t border-slate-100">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-slate-800 flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                Live Instant Fares for Selected Trip:
              </span>
              <span className="text-[11px] text-slate-500 font-normal">
                Tolls & Fuel Included • No Surprise Charges
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {previewTiers.map((tier) => (
                <div
                  key={tier.id}
                  onClick={() => handleDirectTierBook(tier)}
                  className="group relative bg-slate-50/80 hover:bg-white hover:border-primary/50 border border-slate-200/80 rounded-xl p-3.5 transition-all duration-200 shadow-2xs hover:shadow-md cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-900 group-hover:text-primary transition">
                        {tier.name}
                      </span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-100/70 text-emerald-800 font-medium">
                        {tier.badge}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">{tier.models}</p>
                    <p className="text-[10px] text-slate-400 mt-1">{tier.seats} • {tier.tag}</p>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-slate-200/60 flex items-center justify-between">
                    <div>
                      <span className="text-base font-bold text-slate-900">₹{tier.price.toLocaleString('en-IN')}</span>
                      <span className="text-[10px] text-slate-400 block -mt-0.5">all-inclusive</span>
                    </div>
                    <span className="text-xs font-semibold text-primary group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
                      Book ➔
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Submit Row & Trust Badges */}
          <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-slate-100">
            <div className="flex items-center gap-3 text-xs text-slate-500 font-normal">
              <span className="flex items-center gap-1">
                <Icons.Shield className="w-3.5 h-3.5 text-emerald-600" />
                Verified Chauffeurs
              </span>
              <span>•</span>
              <span>Zero Return Fare</span>
              <span>•</span>
              <span>Instant Confirmation</span>
            </div>
            <button
              onClick={handleSearch}
              type="button"
              className="w-full sm:w-auto px-5 py-2.5 bg-primary hover:bg-primary-dull text-white text-xs sm:text-sm font-medium rounded-xl transition shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>
                {activeTab === 'airport_transfer'
                  ? 'View Full Airport Breakdown'
                  : activeTab === 'outstation_oneway'
                  ? 'View Full Outstation Breakdown'
                  : activeTab === 'outstation_roundtrip'
                  ? 'View Round Trip Fares'
                  : 'View Full City Packages'}
              </span>
              <Icons.ArrowRight className="w-3.5 h-3.5 text-white" />
            </button>
          </div>
        </MotionDiv>

        {/* Hero Car Illustration */}
        <MotionDiv
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-8 sm:mt-12 max-w-3xl mx-auto"
        >
          <img
            src={assets.main_car}
            alt="GoRido Fleet"
            className="w-full h-auto drop-shadow-2xl"
          />
        </MotionDiv>
      </div>
    </div>
  );
};

export default Hero;
