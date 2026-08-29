import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { toast } from 'react-hot-toast';
import { useAppContext } from '../context/AppContext';
import SEO from '../components/SEO';

const MotionDiv = motion.div;

// ==========================================
// 🎨 Sleek Lightweight SVG Icons for Light Theme
// ==========================================
const Icons = {
  Plane: ({ className = "w-5 h-5 text-primary" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
    </svg>
  ),
  PlaneTakeoff: ({ className = "w-4 h-4 text-primary" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
    </svg>
  ),
  Road: ({ className = "w-5 h-5 text-emerald-600" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
    </svg>
  ),
  Refresh: ({ className = "w-5 h-5 text-indigo-600" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
    </svg>
  ),
  Clock: ({ className = "w-5 h-5 text-amber-600" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  ),
  Shield: ({ className = "w-4 h-4 text-emerald-600" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  ),
  WhatsApp: ({ className = "w-4 h-4 text-white" }) => (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24">
      <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.667-.699c.97.545 1.76.814 2.793.814 3.179 0 5.766-2.587 5.767-5.766.002-3.18-2.584-5.767-5.767-5.767zm3.385 8.167c-.145.407-.739.771-1.037.818-.285.045-.634.075-1.921-.456-1.647-.68-2.709-2.355-2.791-2.465-.083-.111-.667-.887-.667-1.691 0-.805.421-1.2.571-1.363.15-.162.33-.203.441-.203.111 0 .222.002.318.006.102.005.239-.039.373.283.141.341.482 1.176.524 1.261.042.086.07.186.012.3-.058.113-.087.184-.173.285-.086.1-.181.224-.258.301-.086.086-.176.18-.076.352.1.171.444.733.953 1.186.656.584 1.209.765 1.38.851.172.086.273.072.375-.044.102-.117.439-.511.557-.686.117-.174.234-.146.393-.088.16.059 1.012.477 1.186.564.174.087.291.13.334.204.043.073.043.424-.102.831z"/>
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 1.821.487 3.53 1.338 5.002L2 22l5.178-1.31A9.957 9.957 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18.2c-1.603 0-3.097-.47-4.354-1.284l-.312-.203-3.068.777.818-2.99-.208-.328A8.17 8.17 0 013.8 12c0-4.521 3.679-8.2 8.2-8.2 4.521 0 8.2 3.679 8.2 8.2 0 4.521-3.679 8.2-8.2 8.2z"/>
    </svg>
  ),
  Phone: ({ className = "w-3.5 h-3.5 text-gray-700" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
  ),
  Users: ({ className = "w-3.5 h-3.5 text-slate-500" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  ),
  Luggage: ({ className = "w-3.5 h-3.5 text-slate-500" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  ),
  AC: ({ className = "w-3.5 h-3.5 text-slate-500" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  ),
  Check: ({ className = "w-3.5 h-3.5 text-emerald-600" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  ),
  ArrowRight: ({ className = "w-4 h-4" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
  ),
  Tag: ({ className = "w-3.5 h-3.5 text-slate-400" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
    </svg>
  ),
  Lock: ({ className = "w-3 h-3 text-slate-400" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
  )
};

const commonAirports = [
  "Delhi IGI (DEL) - T1/T2/T3",
  "Dehradun Jolly Grant (DED)",
  "Mumbai CSMIA (BOM) - T1/T2",
  "Bengaluru Kempegowda (BLR)",
  "Hyderabad Rajiv Gandhi (HYD)",
  "Jaipur International (JAI)",
  "Chandigarh International (IXC)",
  "Lucknow CCS Airport (LKO)",
  "Goa Dabolim / Mopa (GOI/GOX)",
  "Kolkata NSCB Airport (CCU)",
  "Ahmedabad SVP Airport (AMD)",
  "Pune Airport (PNQ)"
];

const popularCities = [
  "Delhi NCR",
  "Dehradun",
  "Haridwar",
  "Rishikesh",
  "Mussoorie",
  "Chandigarh",
  "Jaipur",
  "Agra",
  "Mumbai",
  "Pune",
  "Bengaluru",
  "Hyderabad"
];

const hourlyPackages = [
  { id: '4hr40km', label: '4 Hours / 40 KM', hours: 4, km: 40, desc: 'Short city errands, shopping & meetings' },
  { id: '8hr80km', label: '8 Hours / 80 KM', hours: 8, km: 80, desc: 'Full-day city sightseeing & business travel' },
  { id: '12hr120km', label: '12 Hours / 120 KM', hours: 12, km: 120, desc: 'Extended city & nearby suburbs travel' }
];

const Booking = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const {
    cars,
    currency,
    user,
    validateCoupon,
    axios
  } = useAppContext();

  // Active Service Tab: airport_transfer | outstation_oneway | outstation_roundtrip | local_hourly
  const [serviceType, setServiceType] = useState(
    searchParams.get('serviceType') || 'airport_transfer'
  );

  // Airport transfer direction: airport_pickup | airport_drop
  const [airportTripType, setAirportTripType] = useState('airport_pickup');
  const [selectedAirport, setSelectedAirport] = useState(
    searchParams.get('airport') || commonAirports[0]
  );
  const [cityAddress, setCityAddress] = useState(
    searchParams.get('pickupLocation') || 'Dehradun City'
  );

  // Outstation fields
  const [fromCity, setFromCity] = useState(searchParams.get('pickupLocation') || 'Delhi NCR');
  const [toCity, setToCity] = useState(searchParams.get('dropLocation') || 'Dehradun');

  // Hourly fields
  const [hourlyCity, setHourlyCity] = useState(searchParams.get('pickupLocation') || 'Dehradun');
  const [selectedPackage, setSelectedPackage] = useState(hourlyPackages[0]);

  // Date and Time
  const todayStr = new Date().toISOString().split('T')[0];
  const [pickupDate, setPickupDate] = useState(searchParams.get('date') || todayStr);
  const [returnDate, setReturnDate] = useState(searchParams.get('returnDate') || todayStr);
  const [pickupTime, setPickupTime] = useState('10:00 AM');

  // Active Step: 1 = Choose Trip & Pick Cab, 2 = 30-Second Fast Checkout
  const [step, setStep] = useState(1);
  const [selectedCar, setSelectedCar] = useState(null);
  const [calculatedFare, setCalculatedFare] = useState(null);

  // Guest Billing Details
  const [customerName, setCustomerName] = useState(user?.name || '');
  const [customerPhone, setCustomerPhone] = useState(user?.phone || '');
  const [customerEmail, setCustomerEmail] = useState(user?.email || '');
  const [flightNumber, setFlightNumber] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('pay_on_pickup');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync user profile when available
  useEffect(() => {
    if (user) {
      setCustomerName((prev) => prev || user.name || '');
      setCustomerPhone((prev) => prev || user.phone || '');
      setCustomerEmail((prev) => prev || user.email || '');
    }
  }, [user]);

  // Update default selected car when cars load
  useEffect(() => {
    if (cars.length > 0 && !selectedCar) {
      const defaultEconomy =
        cars.find((c) => c.model?.toLowerCase().includes('dzire') || c.name?.toLowerCase().includes('dzire')) ||
        cars.find((c) => c.model?.toLowerCase().includes('etios') || c.name?.toLowerCase().includes('etios')) ||
        cars.find((c) => c.model?.toLowerCase().includes('aura') || c.name?.toLowerCase().includes('aura')) ||
        cars[0];
      setSelectedCar(defaultEconomy);
    }
  }, [cars, selectedCar]);

  // Categorize fleet into 4 clear economy-first tiers
  const vehicleTiers = useMemo(() => {
    const sorted = [...cars].sort(
      (a, b) => (a.airport_base_price || a.starting_from || a.pricePerDay || 0) - (b.airport_base_price || b.starting_from || b.pricePerDay || 0)
    );

    const sedan = sorted.find((c) => c.category?.toLowerCase() === 'sedan') || sorted[0];
    const suv = sorted.find((c) => c.category?.toLowerCase() === 'suv' || (c.seating_capacity || 4) === 6) || sorted[1] || sorted[0];
    const innova = sorted.find((c) => c.model?.toLowerCase().includes('innova') || c.name?.toLowerCase().includes('innova')) || sorted[2] || suv;
    const luxury = sorted.find((c) => c.category?.toLowerCase() === 'luxury' || (c.pricePerDay || 0) > 8000) || sorted[sorted.length - 1];

    return [
      {
        tierId: 'sedan',
        name: 'Prime Sedan',
        models: 'Dzire, Etios, Aura or equivalent',
        seats: '4 Seats',
        luggage: '2-3 Bags',
        ac: 'All-Weather AC',
        badge: 'Most Popular',
        badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        car: sedan,
        getPrice: () => {
          if (serviceType === 'airport_transfer') return 1299;
          if (serviceType === 'outstation_oneway') return 3499;
          if (serviceType === 'outstation_roundtrip') return 4999;
          if (serviceType === 'local_hourly') return selectedPackage.hours === 4 ? 1199 : selectedPackage.hours === 8 ? 2199 : 2999;
          return 7999;
        },
        inclusions: 'Tolls, Fuel & Driver Allowance Included'
      },
      {
        tierId: 'suv',
        name: 'Spacious SUV',
        models: 'Ertiga, Carens, Triber',
        seats: '6 Seats',
        luggage: '4 Bags',
        ac: 'Dual AC Vents',
        badge: 'Family Favorite',
        badgeColor: 'bg-blue-50 text-blue-700 border-blue-200',
        car: suv,
        getPrice: () => {
          if (serviceType === 'airport_transfer') return 1799;
          if (serviceType === 'outstation_oneway') return 4499;
          if (serviceType === 'outstation_roundtrip') return 6499;
          if (serviceType === 'local_hourly') return selectedPackage.hours === 4 ? 1699 : selectedPackage.hours === 8 ? 2899 : 3799;
          return 9999;
        },
        inclusions: 'Tolls, Fuel & Extra Luggage Boot'
      },
      {
        tierId: 'innova',
        name: 'Premium Innova Crysta',
        models: 'Toyota Innova Crysta / Hycross',
        seats: '7 Seats',
        luggage: '5 Bags',
        ac: 'Climate AC',
        badge: 'Highway Comfort',
        badgeColor: 'bg-amber-50 text-amber-700 border-amber-200',
        car: innova,
        getPrice: () => {
          if (serviceType === 'airport_transfer') return 2399;
          if (serviceType === 'outstation_oneway') return 5999;
          if (serviceType === 'outstation_roundtrip') return 8499;
          if (serviceType === 'local_hourly') return selectedPackage.hours === 4 ? 2299 : selectedPackage.hours === 8 ? 3999 : 5199;
          return 14999;
        },
        inclusions: 'Highway shock absorption & pushback seats'
      },
      {
        tierId: 'luxury',
        name: 'Executive Luxury',
        models: 'BMW, Mercedes, Audi, Fortuner',
        seats: '4 Seats',
        luggage: '3 Bags',
        ac: 'Multi-zone AC',
        badge: 'VIP Experience',
        badgeColor: 'bg-purple-50 text-purple-700 border-purple-200',
        car: luxury,
        getPrice: () => {
          if (serviceType === 'airport_transfer') return 4999;
          if (serviceType === 'outstation_oneway') return 11999;
          if (serviceType === 'outstation_roundtrip') return 16999;
          if (serviceType === 'local_hourly') return selectedPackage.hours === 4 ? 4999 : selectedPackage.hours === 8 ? 8999 : 11999;
          return 21999;
        },
        inclusions: 'Suit-clad chauffeur & premium interior'
      }
    ];
  }, [cars, serviceType, selectedPackage]);

  // Handle vehicle tier selection
  const handleSelectTier = (tier) => {
    const chosenCar = tier.car || cars[0];
    const price = tier.getPrice();
    setSelectedCar(chosenCar);
    setCalculatedFare(price);
    setStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Apply discount coupon
  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) return;
    try {
      const res = await validateCoupon(couponCode, calculatedFare || 1500);
      if (res && res.success) {
        setAppliedCoupon(res.coupon);
        toast.success(`Coupon applied! Saved ${currency}${res.coupon.discount}`);
      } else {
        toast.error(res?.message || 'Invalid or expired coupon');
      }
    } catch {
      toast.error('Could not apply coupon');
    }
  };

  // WhatsApp quick booking link generator
  const getWhatsAppBookingLink = () => {
    let tripDetails = '';
    if (serviceType === 'airport_transfer') {
      tripDetails = `Airport Transfer (${airportTripType === 'airport_pickup' ? 'Pickup from ' + selectedAirport : 'Drop to ' + selectedAirport}) to/from ${cityAddress} on ${pickupDate} at ${pickupTime}`;
    } else if (serviceType === 'outstation_oneway') {
      tripDetails = `Outstation One-Way from ${fromCity} to ${toCity} on ${pickupDate} at ${pickupTime}`;
    } else if (serviceType === 'outstation_roundtrip') {
      tripDetails = `Outstation Round-Trip ${fromCity} to ${toCity} (${pickupDate} to ${returnDate})`;
    } else {
      tripDetails = `Hourly City Cab in ${hourlyCity} (${selectedPackage.label}) on ${pickupDate}`;
    }

    const text = encodeURIComponent(
      `Hello GoRido!\nI want to book a cab:\n\nTrip: ${tripDetails}\n\nPlease share available drivers and confirm my booking.`
    );
    return `https://wa.me/919873041678?text=${text}`;
  };

  // Submit Fast Guest Booking
  const handleConfirmBooking = async (e) => {
    e.preventDefault();

    if (!customerName.trim() || !customerPhone.trim()) {
      toast.error('Please enter your Name and Mobile number');
      return;
    }

    if (customerPhone.replace(/\D/g, '').length < 10) {
      toast.error('Please enter a valid 10-digit mobile number');
      return;
    }

    setIsSubmitting(true);
    try {
      let pickupLoc = '';
      let dropLoc = '';

      if (serviceType === 'airport_transfer') {
        pickupLoc = airportTripType === 'airport_pickup' ? selectedAirport : cityAddress;
        dropLoc = airportTripType === 'airport_pickup' ? cityAddress : selectedAirport;
      } else if (serviceType === 'outstation_oneway' || serviceType === 'outstation_roundtrip') {
        pickupLoc = fromCity;
        dropLoc = toCity;
      } else {
        pickupLoc = hourlyCity;
        dropLoc = `${hourlyCity} City Limits (${selectedPackage.label})`;
      }

      const finalPrice = calculatedFare ? (appliedCoupon ? Math.max(0, calculatedFare - appliedCoupon.discount) : calculatedFare) : 1499;

      const payload = {
        car: selectedCar?._id || cars[0]?._id,
        serviceType,
        tripSubtype: airportTripType,
        airportName: selectedAirport,
        flightNumber: flightNumber || 'N/A',
        pickupLocation: pickupLoc,
        dropLocation: dropLoc,
        pickupDate,
        returnDate: serviceType === 'outstation_roundtrip' ? returnDate : pickupDate,
        pickupTime,
        customerName,
        customerPhone,
        customerEmail: customerEmail || 'guest@gorido.in',
        isTraveller: true,
        passengerDetails: { name: customerName, phone: customerPhone, email: customerEmail },
        paymentMethod,
        price: finalPrice,
        couponCode: appliedCoupon?.code || ''
      };

      const { data } = await axios.post('/api/bookings/create', payload);
      if (data.success) {
        toast.success('Cab booked successfully!');
        navigate(`/booking-confirmation/${data.bookingId}`);
      } else {
        toast.error(data.message || 'Failed to confirm booking');
      }
    } catch (err) {
      console.error('Booking submission error:', err);
      toast.error(err.response?.data?.message || err.message || 'Network error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#F8FAFC] py-6 sm:py-8 px-3 sm:px-6 lg:px-8">
      <SEO
        title="Book Cab Online | Transparent Fares - GoRido"
        description="Book airport cabs, outstation one-way cabs, and hourly rentals with transparent fixed fares. No login required. Fast 30-second confirmation."
      />

      <div className="max-w-4xl mx-auto space-y-5">

        {/* Top Trust & Assistance Banner */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-3.5 sm:p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm shadow-xs">
          <div className="flex items-center gap-2 text-slate-700 font-normal">
            <Icons.Shield className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>
              <span className="font-semibold text-slate-800">Guaranteed Fares:</span> Zero surge pricing • All inclusive of tolls and fuel
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={getWhatsAppBookingLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs rounded-xl shadow-xs transition"
            >
              <Icons.WhatsApp className="w-3.5 h-3.5 text-white" />
              <span>Book via WhatsApp</span>
            </a>
            <a
              href="tel:+919873041678"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 font-medium text-xs rounded-xl transition"
            >
              <Icons.Phone className="w-3.5 h-3.5 text-slate-600" />
              <span>9873041678</span>
            </a>
          </div>
        </div>

        {/* Stepper Indicator */}
        <div className="flex items-center justify-center gap-2 sm:gap-4 text-xs font-medium">
          <div
            onClick={() => setStep(1)}
            className={`flex items-center gap-2 cursor-pointer transition px-3.5 py-1.5 rounded-full ${
              step === 1 ? 'bg-primary text-white font-semibold' : 'bg-slate-100 text-slate-700'
            }`}
          >
            <span className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center text-[10px]">1</span>
            <span>Select Route & Cab</span>
          </div>
          <span className="text-slate-300">
            <Icons.ArrowRight className="w-3 h-3 text-slate-300" />
          </span>
          <div
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full ${
              step === 2 ? 'bg-primary text-white font-semibold' : 'bg-slate-100 text-slate-400'
            }`}
          >
            <span className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center text-[10px]">2</span>
            <span>Fast Confirmation</span>
          </div>
        </div>

        {/* ========================================================= */}
        {/* STEP 1: SERVICE SELECTOR + ROUTE INPUTS + PRICING CARDS  */}
        {/* ========================================================= */}
        {step === 1 && (
          <MotionDiv
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-5"
          >
            {/* 1. SERVICE TABS */}
            <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-xs border border-slate-200/80">
              <h1 className="text-lg sm:text-xl font-semibold text-slate-800 mb-3.5 text-center sm:text-left tracking-tight">
                Select Your Service
              </h1>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { id: 'airport_transfer', label: 'Airport Transfer', Icon: Icons.Plane, badge: 'Flat Fares' },
                  { id: 'outstation_oneway', label: 'Outstation 1-Way', Icon: Icons.Road, badge: 'Zero Return Fare' },
                  { id: 'outstation_roundtrip', label: 'Round Trip', Icon: Icons.Refresh, badge: 'Multi-City' },
                  { id: 'local_hourly', label: 'Hourly City Cab', Icon: Icons.Clock, badge: 'Flexible Stops' }
                ].map((tab) => {
                  const isSelected = serviceType === tab.id;
                  const IconComp = tab.Icon;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setServiceType(tab.id)}
                      className={`relative p-3.5 rounded-xl text-left border transition flex flex-col justify-between cursor-pointer ${
                        isSelected
                          ? 'border-primary bg-primary/5 shadow-xs ring-1 ring-primary/40'
                          : 'border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50/50'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className={`p-2 rounded-lg ${isSelected ? 'bg-primary/10' : 'bg-slate-100'}`}>
                          <IconComp className="w-4 h-4 text-primary" />
                        </div>
                        <span className="text-[10px] font-medium text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                          {tab.badge}
                        </span>
                      </div>
                      <div className="font-semibold text-xs sm:text-sm text-slate-800 leading-tight">
                        {tab.label}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* 2. DYNAMIC TRIP INPUT FORM */}
              <div className="mt-5 pt-4 border-t border-slate-100 space-y-3.5">

                {/* AIRPORT FORM */}
                {serviceType === 'airport_transfer' && (
                  <div className="space-y-3.5">
                    {/* Airport Pickup / Drop Toggle */}
                    <div className="flex items-center justify-center p-1 bg-slate-100 rounded-xl max-w-xs mx-auto">
                      <button
                        type="button"
                        onClick={() => setAirportTripType('airport_pickup')}
                        className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition cursor-pointer flex items-center justify-center gap-1.5 ${
                          airportTripType === 'airport_pickup' ? 'bg-white shadow-xs text-primary font-semibold' : 'text-slate-600'
                        }`}
                      >
                        <Icons.PlaneTakeoff className="w-3.5 h-3.5 text-primary rotate-180" />
                        <span>Pickup from Airport</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setAirportTripType('airport_drop')}
                        className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition cursor-pointer flex items-center justify-center gap-1.5 ${
                          airportTripType === 'airport_drop' ? 'bg-white shadow-xs text-primary font-semibold' : 'text-slate-600'
                        }`}
                      >
                        <Icons.PlaneTakeoff className="w-3.5 h-3.5 text-primary" />
                        <span>Drop to Airport</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">
                          {airportTripType === 'airport_pickup' ? 'Pickup Airport' : 'Drop Airport'}
                        </label>
                        <select
                          value={selectedAirport}
                          onChange={(e) => setSelectedAirport(e.target.value)}
                          className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 outline-none focus:border-primary cursor-pointer transition font-normal"
                        >
                          {commonAirports.map((a) => (
                            <option key={a} value={a}>{a}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">
                          {airportTripType === 'airport_pickup' ? 'Drop Location / City' : 'Pickup Location / City'}
                        </label>
                        <input
                          type="text"
                          value={cityAddress}
                          onChange={(e) => setCityAddress(e.target.value)}
                          placeholder="e.g. Rajpur Road, Dehradun or Sector 18"
                          className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 outline-none focus:border-primary placeholder:text-slate-400 transition font-normal"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* OUTSTATION FORM */}
                {(serviceType === 'outstation_oneway' || serviceType === 'outstation_roundtrip') && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">From City (Pickup)</label>
                      <input
                        type="text"
                        value={fromCity}
                        onChange={(e) => setFromCity(e.target.value)}
                        placeholder="e.g. Delhi NCR or Dehradun"
                        className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 outline-none focus:border-primary font-normal"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">To Destination (Drop)</label>
                      <input
                        type="text"
                        value={toCity}
                        onChange={(e) => setToCity(e.target.value)}
                        placeholder="e.g. Mussoorie, Haridwar, Jaipur"
                        className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 outline-none focus:border-primary font-normal"
                      />
                    </div>
                  </div>
                )}

                {/* HOURLY FORM */}
                {serviceType === 'local_hourly' && (
                  <div className="space-y-3">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">City for Rental</label>
                      <select
                        value={hourlyCity}
                        onChange={(e) => setHourlyCity(e.target.value)}
                        className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 outline-none focus:border-primary cursor-pointer font-normal"
                      >
                        {popularCities.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1.5">Select Duration Package</label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {hourlyPackages.map((pkg) => {
                          const isPkg = selectedPackage.id === pkg.id;
                          return (
                            <button
                              key={pkg.id}
                              type="button"
                              onClick={() => setSelectedPackage(pkg)}
                              className={`p-3 rounded-xl border text-left transition cursor-pointer ${
                                isPkg
                                  ? 'border-primary bg-primary/5 ring-1 ring-primary/40'
                                  : 'border-slate-200 bg-white hover:bg-slate-50'
                              }`}
                            >
                              <div className="font-semibold text-xs sm:text-sm text-slate-800">{pkg.label}</div>
                              <div className="text-[11px] text-slate-500 mt-0.5 font-normal">{pkg.desc}</div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {/* DATE & TIME ROW */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Pickup Date</label>
                    <input
                      type="date"
                      min={todayStr}
                      value={pickupDate}
                      onChange={(e) => setPickupDate(e.target.value)}
                      className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-slate-800 outline-none focus:border-primary font-normal"
                    />
                  </div>

                  {serviceType === 'outstation_roundtrip' && (
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Return Date</label>
                      <input
                        type="date"
                        min={pickupDate || todayStr}
                        value={returnDate}
                        onChange={(e) => setReturnDate(e.target.value)}
                        className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-slate-800 outline-none focus:border-primary font-normal"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Pickup Time</label>
                    <input
                      type="time"
                      value={pickupTime}
                      onChange={(e) => setPickupTime(e.target.value)}
                      className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-slate-800 outline-none focus:border-primary font-normal"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 3. TRANSPARENT CAB PRICE COMPARISON LIST */}
            <div className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <div>
                  <h2 className="text-base sm:text-lg font-semibold text-slate-800">
                    Available Cabs & Fixed Fares
                  </h2>
                  <p className="text-xs text-slate-500 font-normal">
                    Select a cab to confirm your ride. Zero advance deposit needed.
                  </p>
                </div>
                <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                  <Icons.Check className="w-3 h-3 text-emerald-600" />
                  <span>100% On-Time Guarantee</span>
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {vehicleTiers.map((tier) => {
                  const price = tier.getPrice();
                  return (
                    <div
                      key={tier.tierId}
                      className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-xs hover:border-primary/60 hover:shadow-sm transition flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                    >
                      {/* Left: Car Image & Info */}
                      <div className="flex items-center gap-4">
                        <div className="w-20 h-16 sm:w-24 sm:h-18 bg-slate-50 rounded-xl p-1.5 border border-slate-100 flex items-center justify-center shrink-0">
                          <img
                            src={tier.car?.image || 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=800'}
                            alt={tier.name}
                            className="max-h-full max-w-full object-contain"
                          />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-sm sm:text-base font-semibold text-slate-800">{tier.name}</h3>
                            <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${tier.badgeColor}`}>
                              {tier.badge}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 mt-0.5 font-normal">{tier.models}</p>
                          <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-600 mt-1.5">
                            <span className="flex items-center gap-1">
                              <Icons.Users className="w-3 h-3 text-slate-400" />
                              {tier.seats}
                            </span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <Icons.Luggage className="w-3 h-3 text-slate-400" />
                              {tier.luggage}
                            </span>
                            <span>•</span>
                            <span className="flex items-center gap-1">
                              <Icons.AC className="w-3 h-3 text-slate-400" />
                              {tier.ac}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Right: Price & Direct Book Button */}
                      <div className="w-full sm:w-auto flex sm:flex-col items-center sm:items-end justify-between border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100 gap-2 shrink-0">
                        <div className="text-left sm:text-right">
                          <div className="text-lg sm:text-xl font-bold text-slate-900">
                            {currency}{price.toLocaleString('en-IN')}
                          </div>
                          <span className="text-[10px] text-emerald-600 font-medium block">
                            All Inclusive Fixed Fare
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleSelectTier(tier)}
                          className="px-5 py-2 bg-primary hover:bg-primary-dull text-white text-xs font-medium rounded-xl shadow-xs transition active:scale-95 cursor-pointer flex items-center gap-1.5"
                        >
                          <span>Book Cab</span>
                          <Icons.ArrowRight className="w-3.5 h-3.5 text-white" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </MotionDiv>
        )}

        {/* ========================================================= */}
        {/* STEP 2: FAST 30-SECOND GUEST CONFIRMATION SHEET          */}
        {/* ========================================================= */}
        {step === 2 && selectedCar && (
          <MotionDiv
            initial={{ opacity: 0, scale: 0.99 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-5"
          >
            <button
              type="button"
              onClick={() => setStep(1)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-primary transition cursor-pointer"
            >
              <span>←</span>
              <span>Change Service or Cab</span>
            </button>

            {/* Ride Summary Card */}
            <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-xs border border-slate-200/80 space-y-3.5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
                <div className="flex items-center gap-3">
                  <div className="w-16 h-12 bg-slate-50 rounded-lg p-1 border border-slate-100 flex items-center justify-center">
                    <img
                      src={selectedCar.image}
                      alt={selectedCar.name}
                      className="max-h-full max-w-full object-contain"
                    />
                  </div>
                  <div>
                    <h2 className="text-sm sm:text-base font-semibold text-slate-800">
                      {selectedCar.name || `${selectedCar.brand} ${selectedCar.model}`}
                    </h2>
                    <span className="text-xs text-emerald-600 font-medium">
                      Chauffeur-Driven AC Cab
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <div className="text-xl font-bold text-primary">
                    {currency}
                    {appliedCoupon
                      ? Math.max(0, (calculatedFare || 1499) - appliedCoupon.discount).toLocaleString('en-IN')
                      : (calculatedFare || 1499).toLocaleString('en-IN')}
                  </div>
                  <span className="text-[10px] text-slate-400">Total Payable</span>
                </div>
              </div>

              {/* Trip Inclusions Recap */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
                <div className="bg-slate-50/80 p-2 rounded-xl border border-slate-100">
                  <span className="text-slate-400 block text-[10px]">Trip Type</span>
                  <span className="text-slate-700 capitalize font-medium">{serviceType.replace('_', ' ')}</span>
                </div>
                <div className="bg-slate-50/80 p-2 rounded-xl border border-slate-100">
                  <span className="text-slate-400 block text-[10px]">Pickup Date</span>
                  <span className="text-slate-700 font-medium">{pickupDate}</span>
                </div>
                <div className="bg-slate-50/80 p-2 rounded-xl border border-slate-100">
                  <span className="text-slate-400 block text-[10px]">Pickup Time</span>
                  <span className="text-slate-700 font-medium">{pickupTime}</span>
                </div>
                <div className="bg-slate-50/80 p-2 rounded-xl border border-slate-100">
                  <span className="text-slate-400 block text-[10px]">Inclusions</span>
                  <span className="text-emerald-700 font-medium">Tolls & Fuel Paid</span>
                </div>
              </div>
            </div>

            {/* Fast 3-Field Guest Form */}
            <form
              onSubmit={handleConfirmBooking}
              className="bg-white rounded-2xl p-5 sm:p-6 shadow-xs border border-slate-200/80 space-y-4"
            >
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-slate-800">
                  Passenger Contact Details
                </h3>
                <p className="text-xs text-slate-500 mt-0.5 font-normal">
                  Driver details and live trip updates will be sent via SMS & WhatsApp to this number.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Your Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 outline-none focus:border-primary font-normal"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Mobile Number (for SMS & Driver Call) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="e.g. 9876543210"
                    className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 outline-none focus:border-primary font-normal"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Email Address (for GST Receipt)
                  </label>
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="e.g. rahul@gmail.com"
                    className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 outline-none focus:border-primary font-normal"
                  />
                </div>

                {serviceType === 'airport_transfer' && (
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Flight Number (for Free Delay Tracking)
                    </label>
                    <input
                      type="text"
                      value={flightNumber}
                      onChange={(e) => setFlightNumber(e.target.value)}
                      placeholder="e.g. 6E 2134 / AI 302"
                      className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 outline-none focus:border-primary font-normal"
                    />
                  </div>
                )}
              </div>

              {/* Promo Coupon */}
              <div className="pt-2 border-t border-slate-100">
                <label className="block text-xs font-medium text-slate-700 mb-1">Have a Coupon Code?</label>
                <div className="flex gap-2 max-w-sm">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                      placeholder="WELCOME100 / GORIDO"
                      className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3 py-2 text-xs uppercase font-medium text-slate-800 outline-none focus:border-primary"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-medium cursor-pointer transition"
                  >
                    Apply
                  </button>
                </div>
              </div>

              {/* Payment Method */}
              <div className="pt-2 border-t border-slate-100 space-y-2">
                <label className="block text-xs font-medium text-slate-700">Choose Payment Method</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    { key: 'pay_on_pickup', label: 'Pay Cash/UPI to Driver on Pickup', desc: 'No advance deposit needed' },
                    { key: 'razorpay', label: 'Pay Online (UPI / Cards / NetBanking)', desc: 'Instant digital invoice' }
                  ].map((pm) => (
                    <button
                      key={pm.key}
                      type="button"
                      onClick={() => setPaymentMethod(pm.key)}
                      className={`p-3 rounded-xl border text-left flex flex-col cursor-pointer transition ${
                        paymentMethod === pm.key
                          ? 'border-primary bg-primary/5 ring-1 ring-primary/40'
                          : 'border-slate-200 bg-slate-50/50 hover:bg-slate-100/60'
                      }`}
                    >
                      <span className="text-xs font-medium text-slate-800">{pm.label}</span>
                      <span className="text-[11px] text-slate-500 mt-0.5 font-normal">{pm.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Big Confirm CTA */}
              <div className="pt-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-xl shadow-xs transition active:scale-[0.99] disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>
                    {isSubmitting
                      ? 'Securing Your Driver...'
                      : `Confirm Ride • ${currency}${
                          appliedCoupon
                            ? Math.max(0, (calculatedFare || 1499) - appliedCoupon.discount).toLocaleString('en-IN')
                            : (calculatedFare || 1499).toLocaleString('en-IN')
                        } (Pay on Pickup)`}
                  </span>
                  <Icons.ArrowRight className="w-4 h-4 text-white" />
                </button>
                <p className="text-center text-[11px] text-slate-400 mt-2 flex items-center justify-center gap-1 font-normal">
                  <Icons.Lock className="w-3 h-3 text-slate-400" />
                  <span>Instant Confirmation • Free Cancellation up to 2 hours before pickup</span>
                </p>
              </div>
            </form>
          </MotionDiv>
        )}

      </div>
    </main>
  );
};

export default Booking;
