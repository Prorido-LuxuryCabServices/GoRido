import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'react-hot-toast';
import { useAppContext } from '../context/AppContext';
import SEO from '../components/SEO';
import RouteMap from '../components/RouteMap';
import { assets, cityList, airportList } from '../assets/assets';

const MotionDiv = motion.div;

const serviceOptions = [
  {
    type: 'airport_transfer',
    title: 'Airport Transfer',
    desc: 'Guaranteed on-time pickup & flight delay tracking.',
    badge: 'Fixed Package'
  },
  {
    type: 'outstation_oneway',
    title: 'Outstation One-Way',
    desc: 'Pay for one-way distance only. Zero return fare.',
    badge: 'Popular'
  },
  {
    type: 'outstation_roundtrip',
    title: 'Outstation Round-Trip',
    desc: 'Multi-day intercity travel with dedicated chauffeur.',
    badge: 'Best for Roadtrips'
  },
  {
    type: 'local_hourly',
    title: 'Local City Hourly',
    desc: 'Flexible rental by the hour with unlimited stops.',
    badge: 'Multiple Stops'
  }
];

const hourlyPackages = [
  { hours: 4, distance: 40, label: '4 Hours / 40 KM' },
  { hours: 8, distance: 80, label: '8 Hours / 80 KM' },
  { hours: 12, distance: 120, label: '12 Hours / 120 KM' }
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
    calculateFare,
    validateCoupon,
    bookingDraft,
    setBookingDraft,
    axios
  } = useAppContext();

  // Step state (1: Service, 2: Route, 3: Vehicle, 4: Price & Coupon, 5: Customer Details, 6: Payment)
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [fareCalculation, setFareCalculation] = useState(null);
  const [couponInput, setCouponInput] = useState('');
  const [couponApplied, setCouponApplied] = useState(null);
  const [couponLoading, setCouponLoading] = useState(false);

  // Form State
  const [serviceType, setServiceType] = useState(
    searchParams.get('serviceType') || bookingDraft.serviceType || 'airport_transfer'
  );
  const [pickupLocation, setPickupLocation] = useState(
    searchParams.get('pickupLocation') || bookingDraft.pickupLocation || 'Mumbai'
  );
  const [dropLocation, setDropLocation] = useState(
    searchParams.get('dropLocation') || bookingDraft.dropLocation || 'Mumbai CSMIA T1'
  );
  const [pickupDate, setPickupDate] = useState(
    searchParams.get('pickupDate') || bookingDraft.pickupDate || new Date().toISOString().split('T')[0]
  );
  const [returnDate, setReturnDate] = useState(
    searchParams.get('returnDate') || bookingDraft.returnDate || new Date(Date.now() + 86400000).toISOString().split('T')[0]
  );
  const [pickupTime, setPickupTime] = useState(bookingDraft.pickupTime || '10:00 AM');
  const [packageHours, setPackageHours] = useState(bookingDraft.packageHours || 8);
  const [distanceKm, setDistanceKm] = useState(bookingDraft.distanceKm || 180);
  const [selectedCar, setSelectedCar] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Dynamic Categories from Cars Fleet
  const categories = ['All', ...new Set(cars.map((c) => c.category).filter(Boolean))];
  const filteredCars = selectedCategory === 'All'
    ? cars
    : cars.filter((c) => c.category?.toLowerCase() === selectedCategory.toLowerCase());

  // Customer Details Form
  const [customerName, setCustomerName] = useState(user?.name || bookingDraft.customerName || '');
  const [customerPhone, setCustomerPhone] = useState(user?.phone || bookingDraft.customerPhone || '');
  const [customerEmail, setCustomerEmail] = useState(user?.email || bookingDraft.customerEmail || '');
  const [passengerCount, setPassengerCount] = useState(bookingDraft.passengerCount || 1);
  const [additionalRequirements, setAdditionalRequirements] = useState(bookingDraft.additionalRequirements || '');
  const [paymentMethod, setPaymentMethod] = useState('razorpay');

  // Pre-select car if carId param exists
  useEffect(() => {
    const carId = searchParams.get('carId');
    if (carId && cars.length > 0) {
      const match = cars.find(c => c._id === carId);
      if (match) {
        setSelectedCar(match);
      }
    }
  }, [searchParams, cars]);

  // Update customer fields when user logs in
  useEffect(() => {
    if (user) {
      if (!customerName) setCustomerName(user.name);
      if (!customerEmail) setCustomerEmail(user.email);
      if (!customerPhone && user.phone) setCustomerPhone(user.phone);
    }
  }, [user]);

  // Recalculate dynamic fare whenever parameters change
  useEffect(() => {
    const updateFare = async () => {
      if (!selectedCar) return;

      const calcParams = {
        serviceType,
        carId: selectedCar._id,
        distanceKm: Number(distanceKm) || 100,
        packageHours: Number(packageHours) || 8,
        pickupDate,
        returnDate: serviceType === 'outstation_roundtrip' || serviceType === 'daily_rental' ? returnDate : pickupDate,
        pickupTime,
        couponCode: couponApplied?.code || ''
      };

      const res = await calculateFare(calcParams);
      if (res && res.success) {
        setFareCalculation(res);
      }
    };

    updateFare();
  }, [serviceType, selectedCar, distanceKm, packageHours, pickupDate, returnDate, pickupTime, couponApplied]);

  // Handle Coupon Application
  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    if (!couponInput.trim()) {
      toast.error('Please enter a valid coupon code');
      return;
    }

    setCouponLoading(true);
    const amount = fareCalculation?.subtotal || (selectedCar ? selectedCar.pricePerDay : 1500);
    const res = await validateCoupon(couponInput, amount);
    setCouponLoading(false);

    if (res.success) {
      setCouponApplied(res.coupon);
      toast.success(res.message);
    } else {
      toast.error(res.message || 'Invalid coupon code');
    }
  };

  const handleRemoveCoupon = () => {
    setCouponApplied(null);
    setCouponInput('');
    toast.success('Coupon removed');
  };

  // Step Validation & Navigation
  const handleNextStep = () => {
    if (step === 1) {
      if (!serviceType) {
        toast.error('Please select a service type');
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!pickupLocation || !pickupDate) {
        toast.error('Please select pickup location and date');
        return;
      }
      if ((serviceType === 'outstation_oneway' || serviceType === 'outstation_roundtrip') && !dropLocation) {
        toast.error('Please enter destination / drop location');
        return;
      }
      setStep(3);
    } else if (step === 3) {
      if (!selectedCar) {
        toast.error('Please select a vehicle to proceed');
        return;
      }
      setStep(4);
    } else if (step === 4) {
      setStep(5);
    } else if (step === 5) {
      if (!customerName || !customerEmail || !customerPhone) {
        toast.error('Please fill in your name, email, and phone number');
        return;
      }
      if (!token) {
        setShowLogin(true);
        toast('Please login or create an account to finalize your booking');
        return;
      }
      setStep(6);
    }
    window.scrollTo({ top: 120, behavior: 'smooth' });
  };

  // Process Booking & Razorpay Payment
  const handleFinalizeBooking = async () => {
    if (!token) {
      setShowLogin(true);
      return;
    }

    setIsLoading(true);

    try {
      // 1. Create Booking in database
      const bookingPayload = {
        car: selectedCar._id,
        serviceType,
        pickupLocation,
        dropLocation: serviceType === 'local_hourly' ? 'Local City Area' : dropLocation,
        pickupDate,
        returnDate: serviceType === 'outstation_roundtrip' || serviceType === 'daily_rental' ? returnDate : pickupDate,
        pickupTime,
        passengerCount: Number(passengerCount) || 1,
        customerName,
        customerPhone,
        customerEmail,
        additionalRequirements,
        distanceKm: Number(distanceKm) || 0,
        packageHours: Number(packageHours) || 0,
        couponCode: couponApplied?.code || '',
        paymentMethod
      };

      const { data: bookingRes } = await axios.post('/api/bookings/create', bookingPayload);

      if (!bookingRes.success) {
        toast.error(bookingRes.message);
        setIsLoading(false);
        return;
      }

      const bookingId = bookingRes.bookingId;
      const totalAmount = fareCalculation?.totalPrice || bookingRes.booking.price;

      // 2. If Pay On Pickup / Cash
      if (paymentMethod === 'pay_on_pickup') {
        toast.success('Booking placed successfully! You can pay upon pickup.');
        navigate(`/booking-confirmation/${bookingId}`);
        return;
      }

      // 3. If Razorpay selected
      const { data: orderRes } = await axios.post('/api/payment/create-order', {
        bookingId,
        amount: totalAmount
      });

      if (!orderRes.success) {
        toast.error(orderRes.message || 'Payment initiation failed');
        navigate(`/booking-confirmation/${bookingId}`);
        return;
      }

      // Check if Razorpay SDK is available on window
      const loadRazorpayScript = () => {
        return new Promise((resolve) => {
          if (window.Razorpay) {
            resolve(true);
            return;
          }
          const script = document.createElement('script');
          script.src = 'https://checkout.razorpay.com/v1/checkout.js';
          script.onload = () => resolve(true);
          script.onerror = () => resolve(false);
          document.body.appendChild(script);
        });
      };

      const isScriptLoaded = await loadRazorpayScript();

      if (isScriptLoaded && orderRes.isLive && window.Razorpay) {
        // Open live Razorpay Checkout Modal
        const options = {
          key: orderRes.key,
          amount: orderRes.amount,
          currency: orderRes.currency || 'INR',
          name: 'GoRido Car Rental',
          description: `Booking #${bookingId.slice(-6).toUpperCase()}`,
          order_id: orderRes.orderId,
          prefill: {
            name: customerName,
            email: customerEmail,
            contact: customerPhone
          },
          theme: {
            color: '#2563EB'
          },
          handler: async (response) => {
            const verifyRes = await axios.post('/api/payment/verify', {
              bookingId,
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature
            });

            if (verifyRes.data.success) {
              toast.success('Payment verified! Booking confirmed.');
            } else {
              toast.error(verifyRes.data.message);
            }
            navigate(`/booking-confirmation/${bookingId}`);
          },
          modal: {
            ondismiss: () => {
              toast('Payment pending. You can complete payment from My Bookings.');
              navigate(`/booking-confirmation/${bookingId}`);
            }
          }
        };

        const razorpayInstance = new window.Razorpay(options);
        razorpayInstance.open();
      } else {
        // Test Simulation Mode verification (when live Razorpay keys are not yet configured)
        const simRes = await axios.post('/api/payment/verify', {
          bookingId,
          razorpayOrderId: orderRes.orderId,
          razorpayPaymentId: `pay_sim_${Date.now()}`,
          razorpaySignature: 'simulated_signature'
        });

        toast.success('Payment completed via GoRido Secure Checkout!');
        navigate(`/booking-confirmation/${bookingId}`);
      }
    } catch (error) {
      console.error('Booking submission error:', error);
      toast.error(error.message || 'Something went wrong processing your booking');
    } finally {
      setIsLoading(false);
    }
  };

  const stepsList = [
    { num: 1, title: 'Service' },
    { num: 2, title: 'Route' },
    { num: 3, title: 'Vehicle' },
    { num: 4, title: 'Pricing' },
    { num: 5, title: 'Details' },
    { num: 6, title: 'Payment' }
  ];

  return (
    <div className="min-h-screen bg-light/30 pb-20">
      <SEO
        title="Instant Multi-Step Car Booking"
        description="Book outstation cabs, airport transfers, and hourly city rentals with real-time dynamic pricing calculation and secure Razorpay payment."
      />

      {/* Header Banner */}
      <div className="bg-white border-b border-borderColor/70 py-8 px-6 md:px-16 lg:px-24">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <span className="text-primary text-xs font-bold uppercase tracking-wider">
              GoRido Booking System
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-1">
              Customize & Reserve Your Journey
            </h1>
          </div>
          <div className="text-right">
            <span className="text-xs text-gray-500">Need help? 24/7 Helpline</span>
            <p className="text-sm font-semibold text-primary">+1 (800) 555-RIDO</p>
          </div>
        </div>
      </div>

      {/* Stepper Progress Bar */}
      <div className="bg-white border-b border-borderColor/60 sticky top-0 z-30 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex items-center justify-between">
            {stepsList.map((st) => {
              const isCompleted = step > st.num;
              const isCurrent = step === st.num;
              return (
                <button
                  key={st.num}
                  onClick={() => st.num < step && setStep(st.num)}
                  disabled={st.num > step}
                  className={`flex items-center gap-2 text-xs sm:text-sm font-medium transition ${
                    isCurrent
                      ? 'text-primary font-bold'
                      : isCompleted
                      ? 'text-gray-800 hover:text-primary cursor-pointer'
                      : 'text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <span
                    className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-xs font-bold transition ${
                      isCurrent
                        ? 'bg-primary text-white shadow-sm ring-4 ring-primary/15'
                        : isCompleted
                        ? 'bg-green-500 text-white'
                        : 'bg-gray-100 text-gray-400'
                    }`}
                  >
                    {isCompleted ? '✓' : st.num}
                  </span>
                  <span className="hidden md:inline">{st.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Main Booking Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left / Main Wizard Flow (Col 8) */}
          <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-borderColor/70 shadow-sm">
            <AnimatePresence mode="wait">
              {/* STEP 1: Select Service */}
              {step === 1 && (
                <MotionDiv
                  key="step1"
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 15 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                    Step 1: Choose Your Service
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Select how you wish to travel with GoRido today.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
                    {serviceOptions.map((opt) => {
                      const isSelected = serviceType === opt.type;
                      return (
                        <div
                          key={opt.type}
                          onClick={() => setServiceType(opt.type)}
                          className={`p-5 rounded-2xl border-2 transition cursor-pointer flex flex-col justify-between ${
                            isSelected
                              ? 'border-primary bg-primary/5 shadow-md'
                              : 'border-borderColor hover:border-gray-300 bg-white'
                          }`}
                        >
                          <div>
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-light text-primary">
                                {opt.badge}
                              </span>
                              <div
                                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                                  isSelected ? 'border-primary bg-primary' : 'border-gray-300'
                                }`}
                              >
                                {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                              </div>
                            </div>
                            <h3 className="font-bold text-gray-900 mt-3 text-base">{opt.title}</h3>
                            <p className="text-xs text-gray-500 mt-1 leading-relaxed">{opt.desc}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </MotionDiv>
              )}

              {/* STEP 2: Route & Schedule */}
              {step === 2 && (
                <MotionDiv
                  key="step2"
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 15 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                    Step 2: Route & Schedule
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Provide your pickup, destination, and travel timings.
                  </p>

                  <div className="space-y-4 mt-6">
                    {/* Pickup Location */}
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                        Pickup City / Location *
                      </label>
                      <select
                        value={pickupLocation}
                        onChange={(e) => setPickupLocation(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-borderColor bg-white text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                      >
                        {cityList.map((city) => (
                          <option key={city} value={city}>{city}</option>
                        ))}
                      </select>
                    </div>

                    {/* Destination / Drop Location (If Outstation or Airport) */}
                    {serviceType === 'airport_transfer' ? (
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                          Select Airport / Terminal Name *
                        </label>
                        <select
                          value={dropLocation}
                          onChange={(e) => setDropLocation(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-borderColor bg-white text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                          required
                        >
                          {airportList.map((apt) => (
                            <option key={apt} value={apt}>{apt}</option>
                          ))}
                        </select>
                      </div>
                    ) : serviceType !== 'local_hourly' ? (
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                          Drop-off City / Destination *
                        </label>
                        <select
                          value={dropLocation}
                          onChange={(e) => setDropLocation(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-borderColor bg-white text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                          required
                        >
                          {cityList.filter(c => c !== pickupLocation).map((city) => (
                            <option key={city} value={city}>{city}</option>
                          ))}
                        </select>
                      </div>
                    ) : null}

                    {/* Hourly Package Selection (If Local Hourly) */}
                    {serviceType === 'local_hourly' && (
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                          Select Hourly Package *
                        </label>
                        <div className="grid grid-cols-3 gap-3">
                          {hourlyPackages.map((pkg) => (
                            <button
                              key={pkg.hours}
                              type="button"
                              onClick={() => {
                                setPackageHours(pkg.hours);
                                setDistanceKm(pkg.distance);
                              }}
                              className={`p-3 rounded-xl border text-center transition cursor-pointer ${
                                packageHours === pkg.hours
                                  ? 'border-primary bg-primary/5 text-primary font-bold shadow-xs'
                                  : 'border-borderColor text-gray-700 hover:border-gray-300'
                              }`}
                            >
                              <div className="text-sm font-bold">{pkg.hours} Hours</div>
                              <div className="text-xs text-gray-500 mt-0.5">{pkg.distance} KM included</div>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Estimated Distance & Google Maps Route (If Outstation or Airport) */}
                    {serviceType !== 'local_hourly' && (
                      <div className="pt-2">
                        <RouteMap
                          pickupLocation={pickupLocation}
                          dropLocation={dropLocation}
                          distanceKm={distanceKm}
                          serviceType={serviceType}
                          onDistanceChange={(newDist) => setDistanceKm(newDist)}
                        />
                      </div>
                    )}

                    {(serviceType === 'outstation_oneway' || serviceType === 'outstation_roundtrip') && (
                      <div>
                        <div className="flex justify-between items-center mb-1.5">
                          <label className="text-xs font-semibold uppercase tracking-wider text-gray-700">
                            Fine-tune Highway Distance: <span className="text-primary font-bold">{distanceKm} KM</span>
                          </label>
                          <span className="text-xs text-gray-400">Slide to adjust</span>
                        </div>
                        <input
                          type="range"
                          min="50"
                          max="1000"
                          step="10"
                          value={distanceKm}
                          onChange={(e) => setDistanceKm(Number(e.target.value))}
                          className="w-full accent-primary h-2 bg-gray-200 rounded-lg cursor-pointer"
                        />
                      </div>
                    )}

                    {/* Dates & Times */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                          Pickup Date *
                        </label>
                        <input
                          type="date"
                          min={new Date().toISOString().split('T')[0]}
                          value={pickupDate}
                          onChange={(e) => setPickupDate(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-borderColor bg-white text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                          Pickup Time *
                        </label>
                        <select
                          value={pickupTime}
                          onChange={(e) => setPickupTime(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-borderColor bg-white text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                        >
                          {['06:00 AM', '08:00 AM', '10:00 AM', '12:00 PM', '02:00 PM', '04:00 PM', '06:00 PM', '08:00 PM', '10:00 PM', '11:30 PM'].map((t) => (
                            <option key={t} value={t}>{t}</option>
                          ))}
                        </select>
                      </div>

                      {(serviceType === 'outstation_roundtrip' || serviceType === 'daily_rental') && (
                        <div className="sm:col-span-2">
                          <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                            Return Date *
                          </label>
                          <input
                            type="date"
                            min={pickupDate}
                            value={returnDate}
                            onChange={(e) => setReturnDate(e.target.value)}
                            className="w-full px-4 py-3 rounded-xl border border-borderColor bg-white text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                            required
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </MotionDiv>
              )}

              {/* STEP 3: Vehicle Selection */}
              {step === 3 && (
                <MotionDiv
                  key="step3"
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 15 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-borderColor/60">
                    <div>
                      <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                        Step 3: Select Your Vehicle
                      </h2>
                      <p className="text-sm text-gray-500 mt-1">
                        Choose from our fleet of verified and sanitized cars ({filteredCars.length} available).
                      </p>
                    </div>

                    {/* Category Filter on Right Side */}
                    <div className="flex items-center gap-2 self-start sm:self-center bg-light/80 px-3.5 py-1.5 rounded-2xl border border-borderColor shadow-2xs">
                      <span className="text-xs font-bold uppercase tracking-wider text-gray-600">Category:</span>
                      <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="px-3 py-1.5 rounded-xl border border-borderColor bg-white text-xs font-bold text-gray-800 outline-none focus:border-primary cursor-pointer"
                      >
                        {categories.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat === 'All' ? `All (${cars.length})` : `${cat} (${cars.filter((c) => c.category === cat).length})`}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-4 mt-6">
                    {filteredCars.length === 0 ? (
                      <div className="p-8 text-center bg-gray-50 rounded-2xl border border-borderColor text-gray-500 text-sm">
                        No vehicles found in category <span className="font-bold text-gray-700">"{selectedCategory}"</span>.
                        <button
                          type="button"
                          onClick={() => setSelectedCategory('All')}
                          className="ml-2 text-primary font-bold hover:underline cursor-pointer"
                        >
                          View all
                        </button>
                      </div>
                    ) : (
                      filteredCars.map((car) => {
                      const isSelected = selectedCar?._id === car._id;
                      return (
                        <div
                          key={car._id}
                          onClick={() => setSelectedCar(car)}
                          className={`p-4 sm:p-5 rounded-2xl border-2 transition cursor-pointer flex flex-col sm:flex-row items-center gap-5 ${
                            isSelected
                              ? 'border-primary bg-primary/5 shadow-md'
                              : 'border-borderColor hover:border-gray-300 bg-white'
                          }`}
                        >
                          <img
                            src={car.image}
                            alt={`${car.brand} ${car.model}`}
                            className="w-full sm:w-44 h-28 object-cover rounded-xl bg-light"
                          />
                          <div className="flex-1 w-full">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-light text-primary">
                                {car.category}
                              </span>
                              <div
                                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                                  isSelected ? 'border-primary bg-primary' : 'border-gray-300'
                                }`}
                              >
                                {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                              </div>
                            </div>
                            <h3 className="text-lg font-bold text-gray-900 mt-1">
                              {car.brand} {car.model}
                            </h3>
                            <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 mt-2">
                              <span>👥 {car.seating_capacity} Seats</span>
                              <span>🧳 {car.baggage_capacity || 2} Bags</span>
                              <span>⛽ {car.fuel_type}</span>
                              <span>⚙️ {car.transmission}</span>
                            </div>
                          </div>
                          <div className="text-right shrink-0">
                            <div className="text-lg font-bold text-primary">
                              {currency}{car.pricePerDay}
                            </div>
                            <span className="text-xs text-gray-400">
                              or {currency}{car.pricePerKm || 13}/km
                            </span>
                          </div>
                        </div>
                      );
                    }))}
                  </div>
                </MotionDiv>
              )}

              {/* STEP 4: Price Breakdown & Coupon */}
              {step === 4 && (
                <MotionDiv
                  key="step4"
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 15 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                    Step 4: Fare Breakdown & Offers
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Transparent pricing calculated by the GoRido Dynamic Pricing Engine.
                  </p>

                  {/* Promo Coupon Applicator */}
                  <div className="mt-6 p-4 rounded-2xl bg-light/50 border border-borderColor">
                    <form onSubmit={handleApplyCoupon} className="flex gap-2">
                      <input
                        type="text"
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                        placeholder="Enter Promo Code (e.g. GORIDO10)"
                        className="flex-1 px-4 py-2.5 rounded-xl border border-borderColor bg-white text-sm uppercase font-semibold outline-none focus:border-primary"
                      />
                      <button
                        type="submit"
                        disabled={couponLoading}
                        className="px-5 py-2.5 bg-primary hover:bg-primary-dull text-white text-sm font-semibold rounded-xl transition cursor-pointer"
                      >
                        {couponLoading ? 'Applying...' : 'Apply'}
                      </button>
                    </form>

                    {couponApplied && (
                      <div className="flex items-center justify-between mt-3 text-xs bg-green-50 text-green-700 px-3 py-2 rounded-lg border border-green-200">
                        <span>Coupon <strong>{couponApplied.code}</strong> applied ({couponApplied.discountPercentage}% off)</span>
                        <button
                          type="button"
                          onClick={handleRemoveCoupon}
                          className="text-red-500 font-bold hover:underline cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Itemized Table */}
                  {fareCalculation && (
                    <div className="mt-6 space-y-3 text-sm">
                      <div className="flex justify-between py-2 border-b border-borderColor/60">
                        <span className="text-gray-600">Base Fare / Package</span>
                        <span className="font-semibold text-gray-900">{currency}{fareCalculation.basePrice}</span>
                      </div>
                      {fareCalculation.extraKmCharges > 0 && (
                        <div className="flex justify-between py-2 border-b border-borderColor/60">
                          <span className="text-gray-600">Distance Tariff ({distanceKm} KM @ {currency}{fareCalculation.perKmRate}/km)</span>
                          <span className="font-semibold text-gray-900">{currency}{fareCalculation.extraKmCharges}</span>
                        </div>
                      )}
                      {fareCalculation.driverAllowance > 0 && (
                        <div className="flex justify-between py-2 border-b border-borderColor/60">
                          <span className="text-gray-600">Driver Allowance & Toll Allowance</span>
                          <span className="font-semibold text-gray-900">{currency}{fareCalculation.driverAllowance}</span>
                        </div>
                      )}
                      {fareCalculation.nightCharges > 0 && (
                        <div className="flex justify-between py-2 border-b border-borderColor/60">
                          <span className="text-gray-600">Night Drive Allowance</span>
                          <span className="font-semibold text-gray-900">{currency}{fareCalculation.nightCharges}</span>
                        </div>
                      )}
                      {fareCalculation.discountAmount > 0 && (
                        <div className="flex justify-between py-2 border-b border-borderColor/60 text-green-600 font-medium">
                          <span>Promo Discount</span>
                          <span>- {currency}{fareCalculation.discountAmount}</span>
                        </div>
                      )}
                      <div className="flex justify-between py-2 border-b border-borderColor/60">
                        <span className="text-gray-600">GST Government Tax ({fareCalculation.gstPercentage}%)</span>
                        <span className="font-semibold text-gray-900">{currency}{fareCalculation.taxAmount}</span>
                      </div>
                      <div className="flex justify-between py-3 text-lg font-bold text-gray-900">
                        <span>Total Estimated Fare</span>
                        <span className="text-primary">{currency}{fareCalculation.totalPrice}</span>
                      </div>
                    </div>
                  )}
                </MotionDiv>
              )}

              {/* STEP 5: Customer Details */}
              {step === 5 && (
                <MotionDiv
                  key="step5"
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 15 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                    Step 5: Passenger & Contact Details
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Enter the passenger details for driver dispatch and SMS updates.
                  </p>

                  <div className="space-y-4 mt-6">
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl border border-borderColor bg-white text-sm outline-none focus:border-primary"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                          Mobile Number *
                        </label>
                        <input
                          type="tel"
                          value={customerPhone}
                          onChange={(e) => setCustomerPhone(e.target.value)}
                          placeholder="+1 (555) 019-2834"
                          className="w-full px-4 py-3 rounded-xl border border-borderColor bg-white text-sm outline-none focus:border-primary"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          value={customerEmail}
                          onChange={(e) => setCustomerEmail(e.target.value)}
                          placeholder="john@example.com"
                          className="w-full px-4 py-3 rounded-xl border border-borderColor bg-white text-sm outline-none focus:border-primary"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                        Passenger Count
                      </label>
                      <select
                        value={passengerCount}
                        onChange={(e) => setPassengerCount(Number(e.target.value))}
                        className="w-full px-4 py-3 rounded-xl border border-borderColor bg-white text-sm outline-none focus:border-primary"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12].map((num) => (
                          <option key={num} value={num}>{num} Passenger{num > 1 ? 's' : ''}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-700 mb-1.5">
                        Special Instructions / Additional Requirements (Optional)
                      </label>
                      <textarea
                        value={additionalRequirements}
                        onChange={(e) => setAdditionalRequirements(e.target.value)}
                        placeholder="Need child safety seat, pet-friendly vehicle, extra luggage space, flight number..."
                        rows="3"
                        className="w-full px-4 py-3 rounded-xl border border-borderColor bg-white text-sm outline-none focus:border-primary resize-y"
                      />
                    </div>
                  </div>
                </MotionDiv>
              )}

              {/* STEP 6: Payment Method & Confirmation */}
              {step === 6 && (
                <MotionDiv
                  key="step6"
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 15 }}
                  transition={{ duration: 0.3 }}
                >
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900">
                    Step 6: Payment & Confirmation
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Select your preferred payment method to complete the reservation.
                  </p>

                  <div className="space-y-4 mt-6">
                    {/* Razorpay Option */}
                    <div
                      onClick={() => setPaymentMethod('razorpay')}
                      className={`p-5 rounded-2xl border-2 transition cursor-pointer flex items-center justify-between ${
                        paymentMethod === 'razorpay'
                          ? 'border-primary bg-primary/5 shadow-sm'
                          : 'border-borderColor hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                          💳
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900 text-base">Razorpay Online Payment</h4>
                          <p className="text-xs text-gray-500">Credit/Debit Cards, UPI, Netbanking & Wallets (Instant Confirmation)</p>
                        </div>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'razorpay' ? 'border-primary bg-primary' : 'border-gray-300'}`}>
                        {paymentMethod === 'razorpay' && <div className="w-2 h-2 rounded-full bg-white" />}
                      </div>
                    </div>

                    {/* Pay on Pickup Option */}
                    <div
                      onClick={() => setPaymentMethod('pay_on_pickup')}
                      className={`p-5 rounded-2xl border-2 transition cursor-pointer flex items-center justify-between ${
                        paymentMethod === 'pay_on_pickup'
                          ? 'border-primary bg-primary/5 shadow-sm'
                          : 'border-borderColor hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-sm">
                          💵
                        </div>
                        <div>
                          <h4 className="font-bold text-gray-900 text-base">Pay On Pickup / Handover</h4>
                          <p className="text-xs text-gray-500">Pay cash or UPI directly to chauffeur upon car arrival</p>
                        </div>
                      </div>
                      <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'pay_on_pickup' ? 'border-primary bg-primary' : 'border-gray-300'}`}>
                        {paymentMethod === 'pay_on_pickup' && <div className="w-2 h-2 rounded-full bg-white" />}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 p-4 rounded-xl bg-gray-50 text-xs text-gray-600 border border-borderColor/60">
                    🔒 All transactions are encrypted with 256-bit SSL security. By continuing, you agree to the GoRido Terms of Service and Cancellation Policy.
                  </div>
                </MotionDiv>
              )}
            </AnimatePresence>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-borderColor/70">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="px-6 py-3 border border-borderColor hover:border-gray-400 text-gray-700 text-sm font-semibold rounded-xl transition cursor-pointer"
                >
                  ← Back
                </button>
              ) : (
                <div />
              )}

              {step < 6 ? (
                <button
                  type="button"
                  onClick={handleNextStep}
                  className="px-8 py-3 bg-primary hover:bg-primary-dull text-white text-sm font-semibold rounded-xl transition shadow-md hover:shadow-lg cursor-pointer"
                >
                  Continue →
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleFinalizeBooking}
                  disabled={isLoading}
                  className="px-8 py-3.5 bg-green-600 hover:bg-green-700 text-white text-sm font-bold rounded-xl transition shadow-lg cursor-pointer flex items-center gap-2"
                >
                  {isLoading ? 'Processing Reservation...' : `Confirm & Pay ${currency}${fareCalculation?.totalPrice || ''}`}
                </button>
              )}
            </div>
          </div>

          {/* Right Summary Card (Col 4) */}
          <div className="lg:col-span-4 sticky top-24 space-y-6">
            <div className="bg-white rounded-3xl p-6 border border-borderColor/70 shadow-sm">
              <h3 className="font-bold text-gray-900 text-lg border-b border-borderColor/60 pb-3">
                Booking Summary
              </h3>

              <div className="mt-4 space-y-3 text-sm">
                <div>
                  <span className="text-xs text-gray-400 block uppercase">Service</span>
                  <span className="font-semibold text-gray-800 capitalize">
                    {serviceType.replace('_', ' ')}
                  </span>
                </div>

                <div>
                  <span className="text-xs text-gray-400 block uppercase">Trip Route</span>
                  <span className="font-semibold text-gray-800">
                    {pickupLocation} {dropLocation && `➔ ${dropLocation}`}
                  </span>
                </div>

                <div>
                  <span className="text-xs text-gray-400 block uppercase">Date & Time</span>
                  <span className="font-semibold text-gray-800">
                    {pickupDate} at {pickupTime}
                  </span>
                </div>

                {selectedCar && (
                  <div className="pt-3 border-t border-borderColor/60">
                    <span className="text-xs text-gray-400 block uppercase">Selected Vehicle</span>
                    <div className="flex items-center gap-3 mt-1.5">
                      <img
                        src={selectedCar.image}
                        alt=""
                        className="w-14 h-10 object-cover rounded-lg bg-light"
                      />
                      <div>
                        <p className="font-bold text-gray-900 text-sm">
                          {selectedCar.brand} {selectedCar.model}
                        </p>
                        <p className="text-xs text-gray-500">{selectedCar.category}</p>
                      </div>
                    </div>
                  </div>
                )}

                {fareCalculation && (
                  <div className="pt-3 border-t border-borderColor/60">
                    <div className="flex justify-between items-baseline">
                      <span className="font-bold text-gray-900">Total Price</span>
                      <span className="text-2xl font-bold text-primary">
                        {currency}{fareCalculation.totalPrice}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">Includes GST tax & driver allowance</p>
                  </div>
                )}

                {/* Quick Continue Button in Sidebar */}
                <div className="pt-4 mt-2 border-t border-borderColor/60">
                  {step < 6 ? (
                    <button
                      type="button"
                      onClick={handleNextStep}
                      disabled={step === 3 && !selectedCar}
                      className={`w-full py-3.5 px-4 text-sm font-bold rounded-xl transition shadow-md flex items-center justify-center gap-2 cursor-pointer ${
                        step === 3 && !selectedCar
                          ? 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none'
                          : 'bg-primary hover:bg-primary-dull text-white shadow-primary/25 hover:shadow-lg active:scale-[0.98]'
                      }`}
                    >
                      <span>{step === 3 ? 'Continue with Selected Car' : 'Continue'}</span>
                      <span>→</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={handleFinalizeBooking}
                      disabled={isLoading}
                      className="w-full py-3.5 px-4 bg-green-600 hover:bg-green-700 text-white text-sm font-bold rounded-xl transition shadow-lg cursor-pointer flex items-center justify-center gap-2 active:scale-[0.98]"
                    >
                      {isLoading ? 'Processing Reservation...' : `Confirm & Pay ${currency}${fareCalculation?.totalPrice || ''}`}
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Quick Guarantees Card */}
            <div className="bg-primary/5 rounded-2xl p-5 border border-primary/20 text-xs space-y-2 text-gray-700">
              <div className="flex items-center gap-2 font-bold text-primary">
                <span>🛡️</span> GoRido Travel Assurance
              </div>
              <p>• Verified, polite, background-checked chauffeurs.</p>
              <p>• Free cancellation up to 4 hours before pickup.</p>
              <p>• Clean, sanitized vehicles with 24/7 roadside assist.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;
