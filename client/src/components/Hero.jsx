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
  )
};

const tabOptions = [
  { id: 'airport_transfer', label: 'Airport Transfer', Icon: Icons.Plane },
  { id: 'outstation_oneway', label: 'Outstation Cabs', Icon: Icons.Road },
  { id: 'local_hourly', label: 'Hourly City Rental', Icon: Icons.Clock },
];

const Hero = () => {
  const navigate = useNavigate();
  const { setBookingDraft } = useAppContext();

  const [activeTab, setActiveTab] = useState('airport_transfer');
  const [pickupLocation, setPickupLocation] = useState('Dehradun');
  const [dropLocation, setDropLocation] = useState('Delhi IGI T3');
  const [pickupDate, setPickupDate] = useState(new Date().toISOString().split('T')[0]);
  const [returnDate, setReturnDate] = useState(new Date(Date.now() + 86400000).toISOString().split('T')[0]);
  const [pickupTime, setPickupTime] = useState('10:00 AM');

  const handleSearch = (e) => {
    e.preventDefault();
    setBookingDraft((prev) => ({
      ...prev,
      serviceType: activeTab,
      pickupLocation,
      dropLocation: activeTab === 'local_hourly' ? 'Local City Limits' : dropLocation,
      pickupDate,
      returnDate: activeTab === 'outstation_roundtrip' ? returnDate : pickupDate,
      pickupTime
    }));

    const query = new URLSearchParams({
      serviceType: activeTab,
      pickupLocation,
      dropLocation: activeTab === 'local_hourly' ? 'Local City Limits' : dropLocation,
      pickupDate,
      returnDate: activeTab === 'outstation_roundtrip' ? returnDate : pickupDate,
      pickupTime
    }).toString();

    navigate(`/booking?${query}`);
    window.scrollTo(0, 0);
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-primary/5 via-light/40 to-white pt-8 pb-14 sm:pt-12 sm:pb-18 md:pt-14 md:pb-24">
      {/* Decorative Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-80 bg-gradient-to-tr from-primary/10 via-blue-400/5 to-transparent blur-3xl -z-10 rounded-full" />

      <div className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-6xl mx-auto text-center">
        {/* Badge & Title */}
        <MotionDiv
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-[11px] font-medium tracking-wide shadow-2xs">
            Affordable Economy Cabs • Transparent Fixed Pricing
          </span>
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-semibold text-slate-900 tracking-tight mt-3 sm:mt-4 leading-tight">
            Book Cabs with <span className="text-primary font-bold">Zero Hidden Charges.</span>
          </h1>
          <p className="text-slate-600 max-w-2xl mx-auto mt-2.5 sm:mt-3 text-sm sm:text-base font-normal leading-relaxed">
            Direct transparent fares for airport transfers, outstation one-way cabs, and hourly rentals with verified polite chauffeurs.
          </p>
        </MotionDiv>

        {/* Dynamic Booking Search Widget */}
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-6 sm:mt-8 max-w-3xl mx-auto bg-white rounded-2xl p-4 sm:p-5 shadow-lg border border-slate-200/80 text-left"
        >
          {/* Service Tabs */}
          <div className="flex items-center gap-1.5 pb-3 border-b border-slate-100">
            {tabOptions.map((tab) => {
              const isSelected = activeTab === tab.id;
              const IconComp = tab.Icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition cursor-pointer ${
                    isSelected
                      ? 'bg-primary text-white font-semibold shadow-xs'
                      : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  <IconComp className={`w-4 h-4 ${isSelected ? 'text-white' : 'text-slate-500'}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Form Fields for the 3 Separate Workflows */}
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
                  defaultValue="8hr80km"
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
                Travel Date
              </label>
              <input
                type="date"
                min={new Date().toISOString().split('T')[0]}
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-800 bg-slate-50/70 outline-none focus:border-primary font-normal"
                required
              />
            </div>

            {/* Field 4: Time */}
            <div>
              <label className="block text-[11px] font-medium text-slate-600 mb-1">
                Pickup Time
              </label>
              <select
                value={pickupTime}
                onChange={(e) => setPickupTime(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-800 bg-slate-50/70 outline-none focus:border-primary font-normal"
              >
                {['06:00 AM', '08:00 AM', '10:00 AM', '12:00 PM', '02:00 PM', '04:00 PM', '06:00 PM', '08:00 PM', '10:00 PM'].map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </div>

            {/* Submit Row */}
            <div className="sm:col-span-2 lg:col-span-4 mt-1 flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-slate-100">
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
                type="submit"
                className="w-full sm:w-auto px-5 py-2.5 bg-primary hover:bg-primary-dull text-white text-xs sm:text-sm font-medium rounded-xl transition shadow-xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>
                  {activeTab === 'airport_transfer'
                    ? 'See Airport Fares'
                    : activeTab === 'outstation_oneway'
                    ? 'See Outstation Fares'
                    : 'See City Packages'}
                </span>
                <Icons.ArrowRight className="w-3.5 h-3.5 text-white" />
              </button>
            </div>
          </form>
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
