import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { toast } from 'react-hot-toast';
import { useAppContext } from '../context/AppContext';
import SEO from '../components/SEO';
import { getCarViewImages } from '../carViewImages';

const MotionDiv = motion.div;

const richAirportList = [
  "Delhi IGI T1 – Delhi (T1)",
  "Delhi IGI T2 – Delhi (T2)",
  "Delhi IGI T3 – Delhi (T3)",
  "Mumbai CSMIA T1 – Domestic",
  "Mumbai CSMIA T2 – International",
  "Bengaluru Kempegowda T1 (BLR)",
  "Bengaluru Kempegowda T2 (BLR)",
  "Hyderabad Rajiv Gandhi Intl (HYD)",
  "Chennai International (MAA)",
  "Kolkata NSCB International (CCU)",
  "Ahmedabad Sardar Vallabhbhai Patel (AMD)",
  "Pune International Airport (PNQ)",
  "Jaipur International Airport (JAI)",
  "Chandigarh Shaheed Bhagat Singh (IXC)",
  "Lucknow CCS Airport (LKO)",
  "Goa Dabolim Airport (GOI)",
  "Goa Manohar Intl Airport Mopa (GOX)",
  "Kochi Cochin International (COK)"
];

const Booking = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const {
    cars,
    currency,
    token,
    user,
    setShowLogin,
    calculateAirportFare,
    validateCoupon,
    axios
  } = useAppContext();

  // Primary Booking Flow Step (1: Form & Vehicle Selection, 2: Checkout & Billing)
  const [viewStep, setViewStep] = useState(1);

  // Main Service Tab: airport_transfer | city_service | outstation_service
  const [mainService, setMainService] = useState('airport_transfer');

  // Airport Transfer Sub-type: airport_pickup | airport_drop
  const [airportTripType, setAirportTripType] = useState('airport_pickup');

  // Form Fields
  const [selectedAirport, setSelectedAirport] = useState(
    searchParams.get('airport') || 'Delhi IGI T1 – Delhi (T1)'
  );
  const [streetAddress, setStreetAddress] = useState('');
  const [addressState, setAddressState] = useState('Delhi');
  const [addressCity, setAddressCity] = useState('New Delhi');
  const [addressPinCode, setAddressPinCode] = useState('');

  // Date and Time
  const todayStr = new Date().toISOString().split('T')[0];
  const [travelDate, setTravelDate] = useState(
    searchParams.get('date') || todayStr
  );
  const [travelTime, setTravelTime] = useState('17:19');

  // Extra KM Calculator
  const [extraKmInput, setExtraKmInput] = useState(12);

  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [selectedSeating, setSelectedSeating] = useState('All');

  // Selected Vehicle
  const [selectedCar, setSelectedCar] = useState(null);
  const [activeImageAngle, setActiveImageAngle] = useState('f3qv');

  // Live Fare Breakdown (from backend)
  const [fareData, setFareData] = useState(null);
  const [isFareLoading, setIsFareLoading] = useState(false);

  // Checkout fields
  const [carDecorated, setCarDecorated] = useState('No');
  const [petAccompanied, setPetAccompanied] = useState('No');
  const [isTraveller, setIsTraveller] = useState(true);

  const [customerName, setCustomerName] = useState(user?.name || '');
  const [customerEmail, setCustomerEmail] = useState(user?.email || '');
  const [customerPhone, setCustomerPhone] = useState(user?.phone || '');
  const [flightNumber, setFlightNumber] = useState('');

  const [passengerName, setPassengerName] = useState('');
  const [passengerPhone, setPassengerPhone] = useState('');

  // Synchronize profile data when user logs in
  useEffect(() => {
    if (user) {
      setCustomerName((prev) => prev || user.name || '');
      setCustomerEmail((prev) => prev || user.email || '');
      setCustomerPhone((prev) => prev || user.phone || '');
    }
  }, [user]);

  const [couponCode, setCouponCode] = useState('');
  const [couponApplied, setCouponApplied] = useState(null);
  const [isBookingSubmitting, setIsBookingSubmitting] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('pay_on_pickup');

  // Populate first car as default selection once fleet loads
  useEffect(() => {
    if (cars.length > 0 && !selectedCar) {
      const defaultCar =
        cars.find((c) => c.model?.toLowerCase().includes('aura') || c.name?.toLowerCase().includes('aura')) ||
        cars.find((c) => c.model?.toLowerCase().includes('etios') || c.name?.toLowerCase().includes('etios')) ||
        cars[0];
      setSelectedCar(defaultCar);
    }
  }, [cars, selectedCar]);

  // Derive unique categories and brands
  const availableCategories = useMemo(() => {
    const set = new Set(cars.map((c) => c.category).filter(Boolean));
    return ['All Categories', ...Array.from(set)];
  }, [cars]);

  const availableBrands = useMemo(() => {
    const set = new Set(cars.map((c) => c.brand).filter(Boolean));
    return ['All Brands', ...Array.from(set)];
  }, [cars]);

  // Filtered cars list
  const filteredCars = useMemo(() => {
    return cars.filter((car) => {
      const name = (car.name || `${car.brand} ${car.model}`).toLowerCase();
      const matchesSearch =
        !searchTerm ||
        name.includes(searchTerm.toLowerCase()) ||
        car.brand?.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCat =
        selectedCategory === 'All' ||
        selectedCategory === 'All Categories' ||
        car.category?.toLowerCase() === selectedCategory.toLowerCase();

      const matchesBrand =
        selectedBrand === 'All' ||
        selectedBrand === 'All Brands' ||
        car.brand?.toLowerCase() === selectedBrand.toLowerCase();

      let matchesSeating = true;
      if (selectedSeating === '4 Seater') {
        matchesSeating = (car.seating_capacity || 4) <= 4;
      } else if (selectedSeating === '5-7 Seater') {
        const cap = car.seating_capacity || 4;
        matchesSeating = cap >= 5 && cap <= 7;
      } else if (selectedSeating === '8+ Seater') {
        matchesSeating = (car.seating_capacity || 4) >= 8;
      }

      return matchesSearch && matchesCat && matchesBrand && matchesSeating;
    });
  }, [cars, searchTerm, selectedCategory, selectedBrand, selectedSeating]);

  // Request authoritative fare calculation from backend whenever inputs change
  useEffect(() => {
    const fetchBackendFare = async () => {
      if (!selectedCar) return;
      setIsFareLoading(true);
      try {
        const payload = {
          carId: selectedCar._id,
          tripSubtype: airportTripType,
          airportName: selectedAirport,
          extraKm: Number(extraKmInput) || 0,
          addons: {
            carDecorated: carDecorated === 'Yes',
            petAccompanied: petAccompanied === 'Yes'
          },
          couponCode: couponApplied?.code || couponCode || ''
        };

        const res = await calculateAirportFare(payload);
        if (res && res.success) {
          setFareData(res);
        } else {
          // Fallback optimistic estimation
          const base = selectedCar.airport_base_price || 3870;
          const extraKmRate = selectedCar.extra_km_rate || 23;
          const extraAmount = (Number(extraKmInput) || 0) * extraKmRate;
          const total = base + 150 + 170 + extraAmount + (carDecorated === 'Yes' ? 500 : 0) + (petAccompanied === 'Yes' ? 300 : 0);
          setFareData({
            fareBreakdown: {
              baseFare: base,
              airportEntryFee: 150,
              airportToll: 170,
              extraKm: Number(extraKmInput) || 0,
              extraKmRate,
              extraKmAmount: extraAmount,
              addonAmount: (carDecorated === 'Yes' ? 500 : 0) + (petAccompanied === 'Yes' ? 300 : 0),
              subtotal: total,
              discount: 0,
              totalPayable: total
            },
            packageLimits: {
              includedKm: selectedCar.airport_included_km || 50,
              includedHours: selectedCar.airport_included_hours || 2
            },
            extraRates: {
              extraKmRate,
              extraHourRate: selectedCar.extra_hour_rate || 230,
              waitingPerHour: selectedCar.waiting_per_hour || 230
            }
          });
        }
      } catch (err) {
        console.error('Fare error:', err);
      } finally {
        setIsFareLoading(false);
      }
    };

    const timer = setTimeout(fetchBackendFare, 150);
    return () => clearTimeout(timer);
  }, [selectedCar, airportTripType, selectedAirport, extraKmInput, carDecorated, petAccompanied, couponApplied]);

  // Car multi-angle views
  const carImages = useMemo(() => getCarViewImages(selectedCar), [selectedCar]);

  const activeImageSrc =
    carImages[activeImageAngle] ||
    carImages.f3qv ||
    carImages.front ||
    selectedCar?.image ||
    'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=800';

  const handleProceedToPayment = () => {
    if (!selectedCar) { toast.error('Please select a vehicle'); return; }
    if (!streetAddress.trim()) { toast.error('Please provide the address'); return; }
    if (!travelDate) { toast.error('Please select travel date'); return; }
    setViewStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmitBooking = async (e) => {
    e.preventDefault();
    if (!token) { toast.error('Please login to proceed'); setShowLogin(true); return; }
    if (!customerName || !customerPhone || !customerEmail) { toast.error('Please fill all required billing details'); return; }

    setIsBookingSubmitting(true);
    try {
      const fullAddress = `${streetAddress}, ${addressCity}, ${addressState} - ${addressPinCode}`;
      const pickupLoc = airportTripType === 'airport_pickup' ? selectedAirport : fullAddress;
      const dropLoc   = airportTripType === 'airport_pickup' ? fullAddress : selectedAirport;

      const payload = {
        car: selectedCar._id,
        serviceType: 'airport_transfer',
        tripSubtype: airportTripType,
        airportName: selectedAirport,
        flightNumber: flightNumber || 'N/A',
        pickupLocation: pickupLoc,
        dropLocation: dropLoc,
        addressState, addressCity, addressPinCode,
        pickupDate: travelDate,
        returnDate: travelDate,
        pickupTime: travelTime,
        customerName, customerPhone, customerEmail,
        isTraveller,
        passengerDetails: isTraveller
          ? { name: customerName, phone: customerPhone, email: customerEmail }
          : { name: passengerName, phone: passengerPhone },
        addons: { carDecorated: carDecorated === 'Yes', petAccompanied: petAccompanied === 'Yes' },
        extraKm: Number(extraKmInput) || 0,
        distanceKm: selectedCar.airport_included_km || 50,
        packageHours: selectedCar.airport_included_hours || 2,
        couponCode: couponApplied?.code || '',
        paymentMethod
      };

      const { data } = await axios.post('/api/bookings/create', payload);
      if (data.success) {
        toast.success('Airport transfer booked successfully!');
        navigate(`/booking-confirmation/${data.bookingId}`);
      } else {
        toast.error(data.message || 'Failed to initiate booking');
      }
    } catch (err) {
      console.error('Booking error:', err);
      toast.error(err.response?.data?.message || err.message || 'Something went wrong');
    } finally {
      setIsBookingSubmitting(false);
    }
  };

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;
    try {
      const subtotal = fareData?.fareBreakdown?.subtotal || 3870;
      const res = await validateCoupon(couponCode, subtotal);
      if (res.success) { setCouponApplied(res.coupon); toast.success(res.message); }
      else { toast.error(res.message); }
    } catch { toast.error('Could not apply coupon'); }
  };

  return (
    <div className="min-h-screen bg-light/40 py-8 px-4 sm:px-6 lg:px-8">
      <SEO
        title="Airport Transfer Booking | GoRido"
        description="Book premium chauffeur-driven airport transfers with transparent fixed pricing, luggage tracking, and verified luxury fleet."
      />

      <div className="max-w-5xl mx-auto space-y-6">

        {/* Visual Booking Stepper */}
        <div className="bg-white rounded-2xl p-4 sm:p-5 border border-borderColor/80 shadow-xs flex items-center justify-between">
          <div
            onClick={() => setViewStep(1)}
            className={`flex items-center gap-3 cursor-pointer transition ${
              viewStep === 1 ? 'text-primary font-bold' : 'text-gray-500 hover:text-gray-800'
            }`}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
              viewStep === 1 ? 'bg-primary text-white shadow-xs' : 'bg-green-100 text-green-700'
            }`}>
              {viewStep === 2 ? '✓' : '1'}
            </div>
            <div>
              <span className="text-xs font-bold block sm:inline">Step 1:</span>{' '}
              <span className="text-xs sm:text-sm font-semibold">Select Fleet & Trip</span>
            </div>
          </div>

          <div className="flex-1 mx-4 sm:mx-8 h-0.5 bg-borderColor/60 relative">
            <div
              className={`h-full bg-primary transition-all duration-300 ${
                viewStep === 2 ? 'w-full' : 'w-0'
              }`}
            />
          </div>

          <div
            className={`flex items-center gap-3 transition ${
              viewStep === 2 ? 'text-primary font-bold' : 'text-gray-400'
            }`}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
              viewStep === 2 ? 'bg-primary text-white shadow-xs' : 'bg-gray-100 text-gray-400'
            }`}>
              2
            </div>
            <div>
              <span className="text-xs font-bold block sm:inline">Step 2:</span>{' '}
              <span className="text-xs sm:text-sm font-semibold">Passenger & Checkout</span>
            </div>
          </div>
        </div>

        {/* ================================================= */}
        {/* STEP 1 — Vehicle Showcase + Form + Cars List       */}
        {/* ================================================= */}
        {viewStep === 1 && (
          <>
            {/* --- Top Vehicle Showcase Card (Image 1 top) --- */}
            {selectedCar && (
              <MotionDiv
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-borderColor/70"
              >
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
                  {selectedCar.name || `${selectedCar.brand} ${selectedCar.model}`}
                </h1>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  {/* Left: Car Preview + Angle Thumbnails */}
                  <div className="lg:col-span-6 flex flex-col items-center">
                    <div className="relative w-full h-64 sm:h-72 bg-light rounded-xl border border-borderColor/60 p-4 flex items-center justify-center overflow-hidden group">
                      <img
                        src={activeImageSrc}
                        alt={selectedCar.name}
                        className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    {/* Multi-angle Thumbnails */}
                    <div className="flex flex-wrap gap-2 mt-4 justify-center">
                      {[
                        { key: 'f3qv', label: 'Front 3/4' },
                        { key: 'front', label: 'Front' },
                        { key: 'inside', label: 'Inside' },
                        { key: 'side', label: 'Side' },
                        { key: 'rear', label: 'Rear' }
                      ].map((item) => {
                        const imgUrl = carImages[item.key] || selectedCar.image;
                        const isActive = activeImageAngle === item.key;
                        return (
                          <button
                            key={item.key}
                            type="button"
                            onClick={() => setActiveImageAngle(item.key)}
                            className={`w-14 h-11 rounded-lg border p-1 bg-white overflow-hidden transition cursor-pointer ${
                              isActive
                                ? 'border-primary ring-2 ring-primary/20 scale-105'
                                : 'border-borderColor hover:border-gray-400 opacity-75 hover:opacity-100'
                            }`}
                          >
                            <img src={imgUrl} alt={item.label} className="w-full h-full object-contain" />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right: Specs & Guarantee Badges */}
                  <div className="lg:col-span-6 space-y-4">
                    <p className="text-sm text-gray-600 italic leading-relaxed">
                      {selectedCar.description ||
                        `Choose a chauffeur driven ${selectedCar.name || selectedCar.model} (Seating: ${selectedCar.seating || selectedCar.seating_capacity}) in India for airport transfers, corporate travel, and city rides. Enjoy spacious seating, smooth performance, and professional chauffeur service across major locations.`}
                    </p>

                    <div className="py-3 border-y border-borderColor/60 space-y-2.5">
                      <div className="flex items-center gap-3 text-gray-700">
                        <span className="text-primary font-bold w-5 text-center">₹</span>
                        <span className="text-sm">
                          Starting from{' '}
                          <strong className="text-gray-900 text-base">
                            {currency} {Number(selectedCar.starting_from || selectedCar.airport_base_price || 3799).toLocaleString('en-IN')}
                          </strong>
                        </span>
                      </div>

                      <div className="flex items-center gap-3 text-gray-700">
                        <span className="text-gray-400 w-5 text-center text-base">🧳</span>
                        <span className="text-sm">
                          Luggage:{' '}
                          <strong className="text-gray-900">
                            {selectedCar.luggage || `${selectedCar.baggage_capacity || 2} medium + 2 small`}
                          </strong>
                        </span>
                      </div>

                      <div className="flex items-center gap-3 text-gray-700">
                        <span className="text-gray-400 w-5 text-center text-base">🪑</span>
                        <span className="text-sm">
                          Seating:{' '}
                          <strong className="text-gray-900">
                            {selectedCar.seating || selectedCar.seating_capacity || 4}
                          </strong>
                        </span>
                      </div>
                    </div>

                    {/* 3 Guarantee Badges */}
                    <div className="grid grid-cols-3 gap-3 pt-1">
                      {[
                        { icon: '🏠', label: 'DOOR TO DOOR\nSERVICE' },
                        { icon: '🛡️', label: 'SAFE AND SECURE\nTRAVEL' },
                        { icon: '⭐', label: 'BEST LUXURY\nSERVICE' }
                      ].map((badge) => (
                        <div
                          key={badge.label}
                          className="bg-light border border-borderColor/70 rounded-xl p-3 text-center flex flex-col items-center justify-center gap-1.5"
                        >
                          <span className="text-xl">{badge.icon}</span>
                          <span className="text-[10px] font-bold tracking-wider text-gray-700 uppercase whitespace-pre-line leading-tight">
                            {badge.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </MotionDiv>
            )}

            {/* --- "Book Now!" Form Card (Images 1 & 2) --- */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-borderColor/70 space-y-5">
              <div className="text-center">
                <span className="text-primary text-xs font-bold uppercase tracking-wider">
                  Instant Booking
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-1">Book Now!</h2>
              </div>

              {/* Service Type Tabs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { key: 'airport_transfer', label: 'Airport Transfer' },
                  { key: 'city_service', label: 'City Service' },
                  { key: 'outstation_service', label: 'Outstation Service' }
                ].map((s) => {
                  const isActive = mainService === s.key;
                  return (
                    <button
                      key={s.key}
                      type="button"
                      onClick={() => setMainService(s.key)}
                      className={`py-3 px-4 rounded-xl font-semibold text-sm transition border cursor-pointer ${
                        isActive
                          ? 'bg-primary text-white border-primary shadow-xs'
                          : 'bg-light text-gray-600 border-borderColor hover:bg-gray-100'
                      }`}
                    >
                      {s.label}
                    </button>
                  );
                })}
              </div>

              {/* Airport Sub-Tabs */}
              {mainService === 'airport_transfer' && (
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { key: 'airport_pickup', label: 'Airport Pickup' },
                    { key: 'airport_drop', label: 'Airport Drop' }
                  ].map((t) => {
                    const isActive = airportTripType === t.key;
                    return (
                      <button
                        key={t.key}
                        type="button"
                        onClick={() => setAirportTripType(t.key)}
                        className={`py-3 px-4 rounded-xl font-semibold text-sm transition border cursor-pointer ${
                          isActive
                            ? 'bg-primary/10 text-primary border-primary ring-1 ring-primary'
                            : 'bg-light text-gray-600 border-borderColor hover:bg-gray-100'
                        }`}
                      >
                        {t.label}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Form Fields */}
              <div className="bg-light/60 rounded-2xl p-5 border border-borderColor/70 space-y-4">

                {/* Row 1: Airport + Address (swapped based on trip type) */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {airportTripType === 'airport_pickup' ? (
                    <>
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                          Select Pickup Airport <span className="text-red-500">*</span>
                        </label>
                        <select
                          value={selectedAirport}
                          onChange={(e) => setSelectedAirport(e.target.value)}
                          className="w-full bg-white border border-borderColor rounded-xl px-4 py-3 text-sm text-gray-700 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 cursor-pointer"
                        >
                          {richAirportList.map((apt) => (
                            <option key={apt} value={apt}>{apt}</option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                          Complete Drop Address <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={streetAddress}
                          onChange={(e) => setStreetAddress(e.target.value)}
                          placeholder="House no, Street, Landmark"
                          className="w-full bg-white border border-borderColor rounded-xl px-4 py-3 text-sm text-gray-700 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 placeholder:text-gray-400"
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                          Complete Pickup Address <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={streetAddress}
                          onChange={(e) => setStreetAddress(e.target.value)}
                          placeholder="House no, Street, Landmark"
                          className="w-full bg-white border border-borderColor rounded-xl px-4 py-3 text-sm text-gray-700 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 placeholder:text-gray-400"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                          Select Drop Airport <span className="text-red-500">*</span>
                        </label>
                        <select
                          value={selectedAirport}
                          onChange={(e) => setSelectedAirport(e.target.value)}
                          className="w-full bg-white border border-borderColor rounded-xl px-4 py-3 text-sm text-gray-700 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 cursor-pointer"
                        >
                          {richAirportList.map((apt) => (
                            <option key={apt} value={apt}>{apt}</option>
                          ))}
                        </select>
                      </div>
                    </>
                  )}
                </div>

                {/* Row 2: State, City, PIN */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { label: 'State', value: addressState, setter: setAddressState },
                    { label: 'City', value: addressCity, setter: setAddressCity },
                    { label: 'PIN Code', value: addressPinCode, setter: setAddressPinCode }
                  ].map((f) => (
                    <div key={f.label}>
                      <label className="block text-xs font-semibold text-gray-700 mb-1.5">{f.label}</label>
                      <input
                        type="text"
                        value={f.value}
                        onChange={(e) => f.setter(e.target.value)}
                        className="w-full bg-white border border-borderColor rounded-xl px-4 py-2.5 text-sm text-gray-700 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                      />
                    </div>
                  ))}
                </div>

                {/* Row 3: Date & Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Date <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="date"
                      value={travelDate}
                      min={todayStr}
                      onChange={(e) => setTravelDate(e.target.value)}
                      className="w-full bg-white border border-borderColor rounded-xl px-4 py-2.5 text-sm text-gray-700 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      Time <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="time"
                      value={travelTime}
                      onChange={(e) => setTravelTime(e.target.value)}
                      className="w-full bg-white border border-borderColor rounded-xl px-4 py-2.5 text-sm text-gray-700 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* --- Cars List + Package Details (Images 1 & 3) --- */}
            <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-borderColor/70 space-y-5">

              {/* Filter Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <input
                  type="text"
                  placeholder="Search cars..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full border border-borderColor rounded-xl px-4 py-2.5 text-sm text-gray-700 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 placeholder:text-gray-400"
                />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full border border-borderColor rounded-xl px-3.5 py-2.5 text-sm text-gray-700 bg-white outline-none focus:border-primary cursor-pointer"
                >
                  {availableCategories.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="w-full border border-borderColor rounded-xl px-3.5 py-2.5 text-sm text-gray-700 bg-white outline-none focus:border-primary cursor-pointer"
                >
                  {availableBrands.map((b) => <option key={b} value={b}>{b}</option>)}
                </select>
                <select
                  value={selectedSeating}
                  onChange={(e) => setSelectedSeating(e.target.value)}
                  className="w-full border border-borderColor rounded-xl px-3.5 py-2.5 text-sm text-gray-700 bg-white outline-none focus:border-primary cursor-pointer"
                >
                  <option value="All">All Seating</option>
                  <option value="4 Seater">1–4 Seater</option>
                  <option value="5-7 Seater">5–7 Seater</option>
                  <option value="8+ Seater">8+ Seater</option>
                </select>
              </div>

              {/* Cars Scrollable List */}
              <div className="space-y-3 max-h-[450px] overflow-y-auto pr-1">
                {filteredCars.map((car) => {
                  const isSelected = selectedCar?._id === car._id;
                  const carPrice = car.airport_base_price || car.pricePerDay || 3870;

                  return (
                    <div
                      key={car._id}
                      onClick={() => { setSelectedCar(car); setActiveImageAngle('f3qv'); }}
                      className={`cursor-pointer rounded-xl p-4 transition-all flex items-center justify-between border ${
                        isSelected
                          ? 'border-primary ring-2 ring-primary/15 bg-primary/5'
                          : 'border-borderColor/70 hover:border-gray-400 hover:bg-light/60'
                      }`}
                    >
                      <div className="flex items-center gap-4 sm:gap-5">
                        <div className="w-24 h-16 sm:w-28 flex-shrink-0 bg-light rounded-lg p-1.5 border border-borderColor/60 flex items-center justify-center">
                          <img
                            src={car.image}
                            alt={car.name || car.model}
                            className="max-h-full max-w-full object-contain"
                          />
                        </div>
                        <div>
                          <h3 className="text-base sm:text-lg font-bold text-gray-900">
                            {car.name || `${car.brand} ${car.model}`}
                          </h3>
                          <p className="text-xs text-gray-500 mt-0.5">
                            {car.category || 'Sedan'} • {car.seating || car.seating_capacity || 4} Seating • {car.luggage || `${car.baggage_capacity || 2} medium + 2 small`}
                          </p>
                        </div>
                      </div>

                      <div className="text-right flex-shrink-0">
                        <div className="text-lg sm:text-xl font-bold text-gray-900">
                          {currency}{Number(carPrice).toLocaleString('en-IN')}
                        </div>
                        <div className="text-[11px] text-gray-400 font-medium">Base Price</div>
                      </div>
                    </div>
                  );
                })}

                {filteredCars.length === 0 && (
                  <div className="text-center py-10 text-gray-400 text-sm">
                    No vehicles match the selected filter criteria.
                  </div>
                )}
              </div>

              {/* Trip Package Details Card (Image 3) */}
              {selectedCar && (
                <div className="bg-light/60 rounded-2xl p-6 border border-borderColor/70 space-y-5 mt-2">
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Trip Package Details</h3>
                    <p className="text-xs text-gray-500 mt-0.5">Fare calculated on included distance & time</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {/* Package Limits + Extra KM */}
                    <div className="bg-white p-4 rounded-xl border border-borderColor/70 space-y-3">
                      <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Package Limits</h4>
                      <ul className="space-y-2 text-xs text-gray-700">
                        <li className="flex items-center gap-2">
                          <span className="text-primary font-bold">✔</span>
                          Upto {selectedCar.airport_included_km || 50} kms one-way
                        </li>
                        <li className="flex items-center gap-2">
                          <span className="text-primary font-bold">✔</span>
                          Upto {selectedCar.airport_included_hours || 2} hrs duration
                        </li>
                      </ul>
                      <div className="pt-3 border-t border-borderColor/60 flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-gray-700">Add extra km</span>
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            min="0"
                            value={extraKmInput}
                            onChange={(e) => setExtraKmInput(e.target.value)}
                            className="w-14 border border-borderColor rounded-lg px-2 py-1 text-center text-xs font-semibold text-gray-800 outline-none focus:border-primary"
                          />
                          <span className="text-xs font-bold text-primary">
                            + {currency}{((Number(extraKmInput) || 0) * (selectedCar.extra_km_rate || 23)).toLocaleString('en-IN')} added
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Inclusions */}
                    <div className="bg-white p-4 rounded-xl border border-borderColor/70 space-y-3">
                      <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Inclusions</h4>
                      <ul className="space-y-2 text-xs text-gray-700">
                        {['30 mins waiting', 'Driver Charges', 'Fuel'].map((item) => (
                          <li key={item} className="flex items-center gap-2 text-green-700">
                            <span>✔</span> {item}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Exclusions */}
                    <div className="bg-white p-4 rounded-xl border border-borderColor/70 space-y-3">
                      <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Exclusions</h4>
                      <ul className="space-y-1.5 text-xs text-gray-600">
                        <li className="text-amber-700 font-medium">
                          + After limit: {currency}{selectedCar.extra_km_rate || 23}/km
                        </li>
                        <li className="text-amber-700 font-medium">
                          + Extra time: {currency}{selectedCar.extra_hour_rate || 230}/hr
                        </li>
                        <li className="text-amber-700 font-medium">
                          + Waiting: {currency}{selectedCar.waiting_per_hour || 230}/hr
                        </li>
                        {['Toll', 'Parking Charges', 'State Permit', 'Taxes'].map((ex) => (
                          <li key={ex} className="flex items-center gap-2 text-gray-500 pt-0.5">
                            <span className="text-red-400 font-bold">✖</span> {ex}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Proceed to Payment */}
                  <div className="flex justify-center pt-2">
                    <button
                      type="button"
                      onClick={handleProceedToPayment}
                      className="px-10 py-3.5 bg-primary hover:bg-primary-dull text-white font-semibold text-sm rounded-xl shadow-sm transition-all hover:shadow-md active:scale-95 cursor-pointer"
                    >
                      Proceed to Payment
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        )}

        {/* ================================================= */}
        {/* STEP 2 — Checkout & Billing (Image 4)              */}
        {/* ================================================= */}
        {viewStep === 2 && selectedCar && (
          <MotionDiv
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-5"
          >
            {/* Back Button */}
            <button
              type="button"
              onClick={() => { setViewStep(1); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="inline-flex items-center gap-2 text-xs font-semibold text-gray-600 hover:text-primary transition cursor-pointer"
            >
              ← Back to Edit Details
            </button>

            {/* Car Summary Header */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-borderColor/70 flex items-center justify-between gap-4">
              <div className="flex items-center gap-4 sm:gap-5">
                <div className="w-24 h-16 sm:w-28 flex-shrink-0 bg-light rounded-lg p-1 border border-borderColor/60 flex items-center justify-center">
                  <img
                    src={selectedCar.image}
                    alt={selectedCar.name || selectedCar.model}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div>
                  <h2 className="text-lg sm:text-xl font-bold text-gray-900">
                    {selectedCar.name || `${selectedCar.brand} ${selectedCar.model}`}
                  </h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {selectedCar.category} • {selectedCar.seating || selectedCar.seating_capacity} Seater • {selectedAirport}
                  </p>
                </div>
              </div>
              <div className="text-right flex-shrink-0">
                <div className="text-xl sm:text-2xl font-extrabold text-primary">
                  {currency}{Number(fareData?.fareBreakdown?.totalPayable || 4466).toLocaleString('en-IN')}
                </div>
                <div className="text-xs text-gray-400">estimated payable</div>
              </div>
            </div>

            {/* Fare Breakdown */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-borderColor/70 space-y-3">
              <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Fare Breakdown</h3>
              <div className="space-y-0">
                {[
                  { label: 'Base Car Fare', amount: Number(fareData?.fareBreakdown?.baseFare || selectedCar.airport_base_price || 3870) },
                  { label: `Airport Entry Fee (${selectedAirport?.split('–')[0]?.trim() || 'Airport'})`, amount: 150 },
                  { label: 'Airport Toll (Car)', amount: 170 },
                  ...(Number(extraKmInput) > 0 ? [{
                    label: `Pre-requested Extra KM (${extraKmInput} KM × ${currency}${selectedCar.extra_km_rate || 23})`,
                    amount: (Number(extraKmInput) || 0) * (selectedCar.extra_km_rate || 23)
                  }] : []),
                  ...(carDecorated === 'Yes' ? [{ label: 'Car Decoration Add-on', amount: 500 }] : []),
                  ...(petAccompanied === 'Yes' ? [{ label: 'Pet Accompanied Add-on', amount: 300 }] : []),
                ].map((row, i, arr) => (
                  <div
                    key={row.label}
                    className={`flex justify-between py-2.5 text-sm text-gray-700 ${i < arr.length - 1 ? 'border-b border-borderColor/60' : ''}`}
                  >
                    <span>{row.label}</span>
                    <span className="font-semibold text-gray-900">{currency}{Number(row.amount).toLocaleString('en-IN')}</span>
                  </div>
                ))}
                {couponApplied && (
                  <div className="flex justify-between py-2.5 text-sm font-semibold text-green-700">
                    <span>Coupon Discount ({couponApplied.code})</span>
                    <span>− {currency}{Number(couponApplied.discount).toLocaleString('en-IN')}</span>
                  </div>
                )}
                <div className="flex justify-between pt-3 mt-1 border-t border-borderColor text-sm font-bold text-gray-900">
                  <span>Total Estimated Payable</span>
                  <span className="text-primary text-base">
                    {currency}{Number(fareData?.fareBreakdown?.totalPayable || 4466).toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            </div>

            {/* Package Limits & Extra Charges */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-borderColor/70 space-y-3">
                <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Package Limits</h4>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-light p-3 rounded-xl border border-borderColor/60 text-center">
                    <span className="text-[11px] text-gray-500 block">Included Distance</span>
                    <strong className="text-sm text-gray-900">Upto {selectedCar.airport_included_km || 50} km</strong>
                  </div>
                  <div className="bg-light p-3 rounded-xl border border-borderColor/60 text-center">
                    <span className="text-[11px] text-gray-500 block">Included Duration</span>
                    <strong className="text-sm text-gray-900">Upto {selectedCar.airport_included_hours || 2} hrs</strong>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-5 shadow-sm border border-borderColor/70 space-y-3">
                <h4 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Extra Charges (if exceeded)</h4>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { label: 'Extra km', rate: `${currency}${selectedCar.extra_km_rate || 23}/km` },
                    { label: 'Extra hour', rate: `${currency}${selectedCar.extra_hour_rate || 230}/hr` },
                    { label: 'Waiting', rate: `${currency}${selectedCar.waiting_per_hour || 230}/hr` }
                  ].map((item) => (
                    <div key={item.label} className="bg-light p-2.5 rounded-xl border border-borderColor/60 text-center">
                      <span className="text-[10px] text-gray-500 block">{item.label}</span>
                      <strong className="text-xs text-gray-900">{item.rate}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="text-[11px] text-gray-500 italic bg-light/60 p-4 rounded-xl border border-borderColor/60 leading-relaxed">
              Disclaimer: This is an estimated fare. The final amount may increase if the trip exceeds included kilometers/time, due to waiting, tolls, route changes, night surcharges, or peak-season pricing. Contact customer care for hill station / holiday reservations.
            </div>

            {/* Add-ons */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-borderColor/70 space-y-4">
              <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Add-ons</h3>
              {[
                { label: 'Car would be decorated?', value: carDecorated, setter: setCarDecorated, yesLabel: 'Yes (+₹500)' },
                { label: 'Accompanied with a pet?', value: petAccompanied, setter: setPetAccompanied, yesLabel: 'Yes (+₹300)' }
              ].map((addon) => (
                <div
                  key={addon.label}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3 bg-light/60 rounded-xl border border-borderColor/60"
                >
                  <span className="text-sm font-medium text-gray-700">{addon.label}</span>
                  <select
                    value={addon.value}
                    onChange={(e) => addon.setter(e.target.value)}
                    className="bg-white border border-borderColor rounded-lg px-3 py-1.5 text-xs text-gray-700 outline-none focus:border-primary cursor-pointer"
                  >
                    <option value="No">No</option>
                    <option value="Yes">{addon.yesLabel}</option>
                  </select>
                </div>
              ))}
            </div>

            {/* Billing Details Form */}
            <form onSubmit={handleSubmitBooking} className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-borderColor/70 space-y-5">
              <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Billing Details</h3>

              <div className="space-y-4">
                {[
                  { label: 'Full Name', type: 'text', value: customerName, setter: setCustomerName, required: true },
                  { label: 'Billing Email Address', type: 'email', value: customerEmail, setter: setCustomerEmail, required: true },
                  { label: 'Phone', type: 'tel', value: customerPhone, setter: setCustomerPhone, required: true },
                  { label: 'Flight Number', type: 'text', value: flightNumber, setter: setFlightNumber, required: true, placeholder: 'e.g. AI 302 / 6E 2145' }
                ].map((field) => (
                  <div key={field.label}>
                    <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                      {field.label} {field.required && <span className="text-red-500">*</span>}
                    </label>
                    <input
                      type={field.type}
                      required={field.required}
                      value={field.value}
                      onChange={(e) => field.setter(e.target.value)}
                      placeholder={field.placeholder || ''}
                      className="w-full bg-light/60 border border-borderColor rounded-xl px-4 py-3 text-sm text-gray-700 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 placeholder:text-gray-400"
                    />
                  </div>
                ))}

                {/* Traveller Switcher */}
                <div className="pt-2">
                  <label className="block text-xs font-semibold text-gray-700 mb-2">
                    Are you the traveller? <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { value: true, label: 'Yes, I am the traveller' },
                      { value: false, label: 'No, booking for someone else' }
                    ].map((opt) => (
                      <button
                        key={String(opt.value)}
                        type="button"
                        onClick={() => setIsTraveller(opt.value)}
                        className={`py-3 px-4 rounded-xl text-xs font-semibold transition border cursor-pointer ${
                          isTraveller === opt.value
                            ? 'bg-primary/10 text-primary border-primary ring-1 ring-primary'
                            : 'bg-light text-gray-600 border-borderColor hover:bg-gray-100'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Passenger Details (if booking for someone else) */}
                {!isTraveller && (
                  <div className="p-4 bg-light/60 rounded-xl border border-borderColor/70 space-y-3">
                    <h4 className="text-xs font-bold text-gray-800">Passenger Details</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-semibold text-gray-600 mb-1">Passenger Full Name *</label>
                        <input
                          type="text"
                          required
                          value={passengerName}
                          onChange={(e) => setPassengerName(e.target.value)}
                          placeholder="Passenger Name"
                          className="w-full bg-white border border-borderColor rounded-lg px-3 py-2 text-xs text-gray-700 outline-none focus:border-primary"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-gray-600 mb-1">Passenger Phone *</label>
                        <input
                          type="tel"
                          required
                          value={passengerPhone}
                          onChange={(e) => setPassengerPhone(e.target.value)}
                          placeholder="Passenger Phone"
                          className="w-full bg-white border border-borderColor rounded-lg px-3 py-2 text-xs text-gray-700 outline-none focus:border-primary"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Promo Code */}
                <div className="pt-2 border-t border-borderColor/60">
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Have a promo coupon code?</label>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Enter promo code (e.g. WELCOME100)"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                      className="w-full bg-light/60 border border-borderColor rounded-xl px-4 py-2.5 text-xs text-gray-700 outline-none focus:border-primary uppercase placeholder:text-gray-400 placeholder:normal-case"
                    />
                    <button
                      type="button"
                      onClick={handleApplyCoupon}
                      className="px-5 py-2.5 bg-gray-900 hover:bg-gray-700 text-white rounded-xl text-xs font-semibold whitespace-nowrap cursor-pointer transition"
                    >
                      Apply
                    </button>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="pt-2 border-t border-borderColor/60 space-y-2">
                  <label className="block text-xs font-semibold text-gray-700">Payment Method</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { key: 'pay_on_pickup', label: 'Pay Chauffeur on Pickup' },
                      { key: 'razorpay', label: 'Online Payment (UPI/Cards)' }
                    ].map((pm) => (
                      <button
                        key={pm.key}
                        type="button"
                        onClick={() => setPaymentMethod(pm.key)}
                        className={`p-3 rounded-xl text-xs font-medium border text-left flex items-center gap-2 cursor-pointer transition ${
                          paymentMethod === pm.key
                            ? 'bg-primary/10 text-primary border-primary ring-1 ring-primary'
                            : 'bg-light text-gray-600 border-borderColor hover:bg-gray-100'
                        }`}
                      >
                        <div className={`w-3.5 h-3.5 rounded-full border-2 flex-shrink-0 ${
                          paymentMethod === pm.key ? 'border-primary bg-primary' : 'border-gray-400'
                        }`} />
                        {pm.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Submit */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isBookingSubmitting}
                  className="w-full py-4 bg-primary hover:bg-primary-dull text-white font-bold text-base rounded-xl shadow-sm transition-all active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isBookingSubmitting
                    ? 'Securing Your Booking...'
                    : `Confirm & Book Transfer • ${currency}${Number(fareData?.fareBreakdown?.totalPayable || 4466).toLocaleString('en-IN')}`}
                </button>
              </div>
            </form>
          </MotionDiv>
        )}

      </div>
    </div>
  );
};

export default Booking;
