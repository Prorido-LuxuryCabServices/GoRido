import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { toast } from 'react-hot-toast';
import { Search, LocateFixed, Plane as LucidePlane, ChevronDown } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { airportList } from '../assets/assets';
import SEO from '../components/SEO';
import PageFaqSection from '../components/PageFaqSection';
import { DispatchBookingPattern } from '../components/ContextualBgPatterns';

const MotionDiv = motion.div;

// ==========================================
// 🎨 SVG Icons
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
  ),
  Location: ({ className = "w-3.5 h-3.5 text-slate-400" }) => (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
};

const SERVICE_TOOLTIPS = {
  airport_transfer: 'We pick you up from home and drop you at the airport, or pick you up at arrivals and take you home. Fixed flat rates, no meter surprises.',
  outstation_oneway: 'Travel from one city to another, one way. You only pay for the distance you travel — no return-trip charges.',
  outstation_roundtrip: 'Go and come back to the same city. The driver stays with you for the entire trip duration.',
  local_hourly: 'Book a car + driver by the hour for shopping, meetings, or errands within your city. Driver stays on standby.',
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
  "Delhi NCR", "Dehradun", "Haridwar", "Rishikesh", "Mussoorie",
  "Chandigarh", "Jaipur", "Agra", "Mumbai", "Pune", "Bengaluru", "Hyderabad"
];

const hourlyPackages = [
  { id: '4hr40km', label: '4 Hours / 40 KM', hours: 4, km: 40, desc: 'Short city errands, shopping & meetings' },
  { id: '8hr80km', label: '8 Hours / 80 KM', hours: 8, km: 80, desc: 'Full-day city sightseeing & business travel' },
  { id: '12hr120km', label: '12 Hours / 120 KM', hours: 12, km: 120, desc: 'Extended city & nearby suburbs travel' }
];

const TIME_SLOTS = [
  '12:00 AM', '12:30 AM', '01:00 AM', '01:30 AM', '02:00 AM', '02:30 AM', '03:00 AM', '03:30 AM',
  '04:00 AM', '04:30 AM', '05:00 AM', '05:30 AM', '06:00 AM', '06:30 AM', '07:00 AM', '07:30 AM',
  '08:00 AM', '08:30 AM', '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '01:00 PM', '01:16 PM', '01:30 PM', '02:00 PM', '02:30 PM', '03:00 PM',
  '03:30 PM', '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM', '06:00 PM', '06:30 PM', '07:00 PM',
  '07:30 PM', '08:00 PM', '08:30 PM', '09:00 PM', '09:30 PM', '10:00 PM', '10:30 PM', '11:00 PM', '11:30 PM'
];

// Load Razorpay SDK dynamically
const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    if (window.Razorpay) { resolve(true); return; }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

const Booking = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { cars, currency, user, validateCoupon, axios, token, setShowLogin } = useAppContext();

  const incomingService = searchParams.get('serviceType');
  const [serviceType, setServiceType] = useState(incomingService || 'airport_transfer');
  const [activeTooltip, setActiveTooltip] = useState(null);

  const incomingAirportTripType = searchParams.get('airportTripType') || 'airport_drop';
  const [airportTripType, setAirportTripType] = useState(incomingAirportTripType);

  const incomingAirport = searchParams.get('airport') || (incomingAirportTripType === 'airport_drop' ? searchParams.get('dropLocation') : searchParams.get('pickupLocation'));
  const [selectedAirport, setSelectedAirport] = useState(incomingAirport || airportList[0] || commonAirports[0]);
  const [airportOpen, setAirportOpen] = useState(false);
  const [airportSearch, setAirportSearch] = useState('');
  const bookingAirportRef = useRef(null);

  // Close airport dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (bookingAirportRef.current && !bookingAirportRef.current.contains(e.target)) {
        setAirportOpen(false);
        setAirportSearch('');
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const filteredBookingAirports = airportSearch.trim()
    ? airportList.filter((a) => a.toLowerCase().includes(airportSearch.toLowerCase()))
    : airportList;

  const incomingAddress = searchParams.get('airportAddress') || (incomingAirportTripType === 'airport_drop' ? searchParams.get('pickupLocation') : searchParams.get('dropLocation')) || '';
  const [cityAddress, setCityAddress] = useState(incomingAddress || 'Pune, Maharashtra');
  const cityAddressInputRef = useRef(null);

  // Google Places Autocomplete for Airport City Address
  useEffect(() => {
    let autocomplete = null;
    const initBookingAutocomplete = () => {
      if (!cityAddressInputRef.current) return;
      if (!window.google || !window.google.maps || !window.google.maps.places) return;

      try {
        autocomplete = new window.google.maps.places.Autocomplete(cityAddressInputRef.current, {
          componentRestrictions: { country: 'in' },
          fields: ['formatted_address', 'geometry', 'name']
        });
        autocomplete.addListener('place_changed', () => {
          const place = autocomplete.getPlace();
          const address = place.formatted_address || place.name || cityAddressInputRef.current?.value;
          if (address) {
            setCityAddress(address);
          }
        });
      } catch (err) {
        console.warn('Booking Places Autocomplete init error:', err);
      }
    };

    if (window.google?.maps?.places) {
      initBookingAutocomplete();
    } else {
      let attempts = 0;
      const interval = setInterval(() => {
        attempts++;
        if (window.google?.maps?.places) {
          clearInterval(interval);
          initBookingAutocomplete();
        } else if (attempts > 20) {
          clearInterval(interval);
        }
      }, 300);
      return () => clearInterval(interval);
    }

    return () => {
      if (window.google?.maps?.event && autocomplete) {
        window.google.maps.event.clearInstanceListeners(autocomplete);
      }
    };
  }, [serviceType, airportTripType]);

  const [fromCity, setFromCity] = useState(searchParams.get('pickupLocation') || searchParams.get('from') || 'Delhi NCR');
  const [toCity, setToCity] = useState(searchParams.get('dropLocation') || searchParams.get('to') || 'Dehradun');
  const [pickupAddress, setPickupAddress] = useState(''); // exact address for outstation

  const [hourlyCity, setHourlyCity] = useState(searchParams.get('pickupLocation') || 'Dehradun');
  const [hourlyAddress, setHourlyAddress] = useState(''); // exact address for hourly
  const matchedPkg = hourlyPackages.find(p => p.id === searchParams.get('packageId')) || hourlyPackages[0];
  const [selectedPackage, setSelectedPackage] = useState(matchedPkg);

  const todayStr = new Date().toISOString().split('T')[0];
  const [pickupDate, setPickupDate] = useState(searchParams.get('pickupDate') || searchParams.get('date') || todayStr);
  const [returnDate, setReturnDate] = useState(searchParams.get('returnDate') || todayStr);
  const [pickupTime, setPickupTime] = useState(searchParams.get('pickupTime') || searchParams.get('time') || '10:00 AM');

  // Passenger count
  const [passengerCount, setPassengerCount] = useState(parseInt(searchParams.get('passengers') || '1', 10));

  const hasIncomingSearchParams = Boolean(
    searchParams.get('pickupLocation') || searchParams.get('dropLocation') ||
    searchParams.get('airport') || searchParams.get('packageId') ||
    searchParams.get('pickupDate') || searchParams.get('date')
  );

  const [selectedColor, setSelectedColor] = useState(searchParams.get('color') || 'White');

  const isPeakSeason = useMemo(() => {
    if (!pickupDate) return null;
    const pDate = new Date(pickupDate);
    const m = pDate.getMonth(); // 0-indexed (9 = Oct, 10 = Nov, 11 = Dec, 0 = Jan)
    const d = pDate.getDate();
    // Diwali rush: Oct 15 - Nov 15
    if ((m === 9 && d >= 15) || (m === 10 && d <= 15)) {
      return { name: "Diwali Festive Rush", label: "Festive Travel Period" };
    }
    // Christmas & New Year: Dec 20 - Jan 05
    if ((m === 11 && d >= 20) || (m === 0 && d <= 5)) {
      return { name: "Christmas & New Year Peak", label: "Holiday Peak Period" };
    }
    return null;
  }, [pickupDate]);

  const [isEditingRoute, setIsEditingRoute] = useState(!hasIncomingSearchParams);
  const [step, setStep] = useState(1);
  const [selectedCar, setSelectedCar] = useState(null);
  const [calculatedFare, setCalculatedFare] = useState(null);
  const [liveFares, setLiveFares] = useState({});
  const [liveFaresLoading, setLiveFaresLoading] = useState(false);
  const [selectedFareBreakdown, setSelectedFareBreakdown] = useState(null);
  const [extraKm, setExtraKm] = useState(0);

  const [customerName, setCustomerName] = useState(user?.name || '');
  const [customerPhone, setCustomerPhone] = useState(user?.phone || '');
  const [customerEmail, setCustomerEmail] = useState(user?.email || '');
  const [flightNumber, setFlightNumber] = useState('');
  const [driverNotes, setDriverNotes] = useState('');
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('pay_on_pickup');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (user) {
      setCustomerName((prev) => prev || user.name || '');
      setCustomerPhone((prev) => prev || user.phone || '');
      setCustomerEmail((prev) => prev || user.email || '');
    }
  }, [user]);

  const incomingTierParam = searchParams.get('tier');
  const incomingCarId = searchParams.get('carId');

  // Fetch real airport transfer fare breakdown from backend for all vehicle tiers
  const fetchLiveAirportFares = useCallback(async () => {
    if (serviceType !== 'airport_transfer' || !selectedAirport || cars.length === 0) {
      setLiveFares({});
      return;
    }
    setLiveFaresLoading(true);
    try {
      const sorted = [...cars].sort(
        (a, b) => (a.airport_base_price || a.starting_from || a.pricePerDay || 0) - (b.airport_base_price || b.starting_from || b.pricePerDay || 0)
      );
      const sedan = sorted.find((c) => c.category?.toLowerCase() === 'sedan') || sorted[0];
      const suv = sorted.find((c) => c.category?.toLowerCase() === 'suv' || (c.seating_capacity || 4) === 6) || sorted[1] || sorted[0];
      const innova = sorted.find((c) => c.model?.toLowerCase().includes('innova') || c.name?.toLowerCase().includes('innova')) || sorted[2] || suv;
      const luxury = sorted.find((c) => c.category?.toLowerCase() === 'luxury' || (c.pricePerDay || 0) > 8000) || sorted[sorted.length - 1];

      const tiers = [
        { id: 'sedan', car: sedan },
        { id: 'suv', car: suv },
        { id: 'innova', car: innova },
        { id: 'luxury', car: luxury }
      ];

      const results = await Promise.all(
        tiers.map(async ({ id, car }) => {
          if (!car?._id) return { id, data: null };
          try {
            const { data } = await axios.post('/api/pricing/calculate-airport', {
              carId: car._id,
              tripSubtype: airportTripType,
              airportName: selectedAirport,
              extraKm: Number(extraKm) || 0,
              couponCode: appliedCoupon?.code || couponCode || ''
            });
            return { id, data: data?.success ? data : null };
          } catch (err) {
            console.warn(`Airport fare calc failed for ${id}:`, err);
            return { id, data: null };
          }
        })
      );

      const fareMap = {};
      results.forEach(({ id, data }) => {
        if (data) fareMap[id] = data;
      });
      setLiveFares(fareMap);
    } catch (err) {
      console.error('Error fetching live airport fares:', err);
    } finally {
      setLiveFaresLoading(false);
    }
  }, [serviceType, selectedAirport, airportTripType, cars, extraKm, appliedCoupon?.code, couponCode, axios]);

  useEffect(() => {
    fetchLiveAirportFares();
  }, [fetchLiveAirportFares]);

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
          if (!sedan) return 2985;
          if (serviceType === 'airport_transfer') {
            if (liveFares['sedan']?.fareBreakdown?.totalPayable) {
              return liveFares['sedan'].fareBreakdown.totalPayable;
            }
            return sedan.airport_base_price || 2985;
          }
          if (serviceType === 'outstation_oneway') return sedan.outstation_base_price || 5400;
          if (serviceType === 'outstation_roundtrip') return (sedan.outstation_base_price || 5400) * 1.5;
          if (serviceType === 'local_hourly') {
            if (selectedPackage.hours === 4) return Math.round((sedan.city_base_price_1 || 2800) * 0.65);
            if (selectedPackage.hours === 8) return sedan.city_base_price_1 || 2800;
            if (selectedPackage.hours === 10) return sedan.city_base_price_2 || 3640;
            return sedan.city_base_price_3 || 4480;
          }
          return sedan.city_full_day_price || 5400;
        },
        inclusions: serviceType === 'airport_transfer' && liveFares['sedan']?.fareBreakdown ? 'Expressway Toll, Airport Fee & Fuel Included' : 'Tolls, Fuel & Driver Allowance Included'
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
          if (!suv) return 3485;
          if (serviceType === 'airport_transfer') {
            if (liveFares['suv']?.fareBreakdown?.totalPayable) {
              return liveFares['suv'].fareBreakdown.totalPayable;
            }
            return suv.airport_base_price || 3485;
          }
          if (serviceType === 'outstation_oneway') return suv.outstation_base_price || 7200;
          if (serviceType === 'outstation_roundtrip') return (suv.outstation_base_price || 7200) * 1.5;
          if (serviceType === 'local_hourly') {
            if (selectedPackage.hours === 4) return Math.round((suv.city_base_price_1 || 3300) * 0.65);
            if (selectedPackage.hours === 8) return suv.city_base_price_1 || 3300;
            if (selectedPackage.hours === 10) return suv.city_base_price_2 || 4380;
            return suv.city_base_price_3 || 5460;
          }
          return suv.city_full_day_price || 7200;
        },
        inclusions: serviceType === 'airport_transfer' && liveFares['suv']?.fareBreakdown ? 'Expressway Toll, Airport Fee & Large Boot Included' : 'Tolls, Fuel & Extra Luggage Boot'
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
          if (!innova) return 3685;
          if (serviceType === 'airport_transfer') {
            if (liveFares['innova']?.fareBreakdown?.totalPayable) {
              return liveFares['innova'].fareBreakdown.totalPayable;
            }
            return innova.airport_base_price || 3685;
          }
          if (serviceType === 'outstation_oneway') return innova.outstation_base_price || 7800;
          if (serviceType === 'outstation_roundtrip') return (innova.outstation_base_price || 7800) * 1.5;
          if (serviceType === 'local_hourly') {
            if (selectedPackage.hours === 4) return Math.round((innova.city_base_price_1 || 3500) * 0.65);
            if (selectedPackage.hours === 8) return innova.city_base_price_1 || 3500;
            if (selectedPackage.hours === 10) return innova.city_base_price_2 || 4660;
            return innova.city_base_price_3 || 5820;
          }
          return innova.city_full_day_price || 7800;
        },
        inclusions: serviceType === 'airport_transfer' && liveFares['innova']?.fareBreakdown ? 'All-Inclusive Tolls, Terminal Parking & Pushback Comfort' : 'Highway shock absorption & pushback seats'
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
          if (!luxury) return 13185;
          if (serviceType === 'airport_transfer') {
            if (liveFares['luxury']?.fareBreakdown?.totalPayable) {
              return liveFares['luxury'].fareBreakdown.totalPayable;
            }
            return luxury.airport_base_price || 13185;
          }
          if (serviceType === 'outstation_oneway') return luxury.outstation_base_price || 39000;
          if (serviceType === 'outstation_roundtrip') return (luxury.outstation_base_price || 39000) * 1.5;
          if (serviceType === 'local_hourly') {
            if (selectedPackage.hours === 4) return Math.round((luxury.city_base_price_1 || 13000) * 0.65);
            if (selectedPackage.hours === 8) return luxury.city_base_price_1 || 13000;
            if (selectedPackage.hours === 10) return luxury.city_base_price_2 || 18200;
            return luxury.city_base_price_3 || 23400;
          }
          return luxury.city_full_day_price || 39000;
        },
        inclusions: serviceType === 'airport_transfer' && liveFares['luxury']?.fareBreakdown ? 'VIP Terminal Meet & Greet, Tolls & Chauffeur Included' : 'Suit-clad chauffeur & premium interior'
      },
    ];
  }, [cars, serviceType, selectedPackage, liveFares]);

  useEffect(() => {
    if (cars.length > 0 && vehicleTiers.length > 0) {
      if (incomingTierParam) {
        const matchedTier = vehicleTiers.find((t) => t.tierId === incomingTierParam);
        if (matchedTier) {
          setSelectedCar(matchedTier.car || cars[0]);
          const live = liveFares[matchedTier.tierId];
          if (serviceType === 'airport_transfer' && live?.fareBreakdown) {
            setCalculatedFare(live.fareBreakdown.totalPayable);
            setSelectedFareBreakdown(live.fareBreakdown);
          } else {
            setCalculatedFare(matchedTier.getPrice());
          }
          setStep(2);
          return;
        }
      }
      if (incomingCarId) {
        const found = cars.find((c) => c._id === incomingCarId);
        if (found) {
          setSelectedCar(found);
          const matched = vehicleTiers.find((t) => t.car?._id === found._id);
          if (matched) {
            const live = liveFares[matched.tierId];
            if (serviceType === 'airport_transfer' && live?.fareBreakdown) {
              setCalculatedFare(live.fareBreakdown.totalPayable);
              setSelectedFareBreakdown(live.fareBreakdown);
            } else {
              setCalculatedFare(matched.getPrice());
            }
          }
          return;
        }
      }
      if (!selectedCar) {
        const defaultEconomy = cars.find((c) => c.model?.toLowerCase().includes('dzire') || c.name?.toLowerCase().includes('dzire')) || cars.find((c) => c.model?.toLowerCase().includes('etios')) || cars[0];
        setSelectedCar(defaultEconomy);
      }
    }
  }, [cars, incomingTierParam, incomingCarId, vehicleTiers]);

  // Keep selected fare breakdown synchronized when live fares or selectedCar changes
  useEffect(() => {
    if (serviceType === 'airport_transfer' && selectedCar && Object.keys(liveFares).length > 0) {
      const matchedTier = vehicleTiers.find((t) => t.car?._id === selectedCar._id) || vehicleTiers[0];
      const live = liveFares[matchedTier?.tierId];
      if (live?.fareBreakdown) {
        setSelectedFareBreakdown(live.fareBreakdown);
        setCalculatedFare(live.fareBreakdown.totalPayable);
      }
    }
  }, [liveFares, selectedCar, serviceType, vehicleTiers]);

  const handleSelectTier = (tier) => {
    setSelectedCar(tier.car || cars[0]);
    const live = liveFares[tier.tierId];
    if (serviceType === 'airport_transfer' && live?.fareBreakdown) {
      setCalculatedFare(live.fareBreakdown.totalPayable);
      setSelectedFareBreakdown(live.fareBreakdown);
    } else {
      setCalculatedFare(tier.getPrice());
      setSelectedFareBreakdown(null);
    }
    setStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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

  const getWhatsAppBookingLink = () => {
    let tripDetails = '';
    if (serviceType === 'airport_transfer') tripDetails = `Airport Transfer (${airportTripType === 'airport_pickup' ? 'Pickup from ' + selectedAirport : 'Drop to ' + selectedAirport}) on ${pickupDate} at ${pickupTime}`;
    else if (serviceType === 'outstation_oneway') tripDetails = `Outstation One-Way from ${fromCity} to ${toCity} on ${pickupDate} at ${pickupTime}`;
    else if (serviceType === 'outstation_roundtrip') tripDetails = `Outstation Round-Trip ${fromCity} to ${toCity} (${pickupDate} to ${returnDate})`;
    else tripDetails = `Hourly City Cab in ${hourlyCity} (${selectedPackage.label}) on ${pickupDate}`;
    const text = encodeURIComponent(`Hello GoRido!\nI want to book a cab:\n\nTrip: ${tripDetails}\n\nPlease share available drivers and confirm my booking.`);
    return `https://wa.me/919873041678?text=${text}`;
  };

  const getFinalPrice = () => {
    if (serviceType === 'airport_transfer' && selectedFareBreakdown) {
      if (selectedFareBreakdown.discount > 0) {
        return selectedFareBreakdown.totalPayable;
      }
      return appliedCoupon
        ? Math.max(0, selectedFareBreakdown.totalPayable - (appliedCoupon.discount || 0))
        : selectedFareBreakdown.totalPayable;
    }
    const base = calculatedFare || 1499;
    return appliedCoupon ? Math.max(0, base - appliedCoupon.discount) : base;
  };

  // Handle Razorpay online payment flow
  const handleRazorpayPayment = async (bookingId, amount) => {
    const loaded = await loadRazorpayScript();
    if (!loaded) {
      toast.error('Payment gateway failed to load. Please try again or choose Pay on Pickup.');
      return false;
    }

    try {
      const { data: orderData } = await axios.post('/api/payment/create-order', { bookingId, amount });
      if (!orderData.success) {
        toast.error(orderData.message || 'Could not create payment order');
        return false;
      }

      return new Promise((resolve) => {
        const options = {
          key: orderData.key,
          amount: orderData.amount,
          currency: orderData.currency || 'INR',
          name: 'GoRido Cab Booking',
          description: `Booking #${bookingId.slice(-6).toUpperCase()}`,
          order_id: orderData.orderId,
          handler: async (response) => {
            try {
              const { data: verifyData } = await axios.post('/api/payment/verify', {
                bookingId,
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature
              });
              if (verifyData.success) {
                toast.success('Payment successful! Booking confirmed 🎉');
                resolve(true);
              } else {
                toast.error('Payment verification failed. Contact support.');
                resolve(false);
              }
            } catch {
              toast.error('Verification error. Please contact support.');
              resolve(false);
            }
          },
          prefill: { name: customerName, email: customerEmail || 'guest@gorido.in', contact: customerPhone },
          theme: { color: '#2563eb' },
          modal: {
            ondismiss: () => {
              toast('Payment cancelled. Your booking is saved. You can pay later.', { icon: 'ℹ️' });
              resolve(false);
            }
          }
        };
        const rzp = new window.Razorpay(options);
        rzp.open();
      });
    } catch (err) {
      toast.error('Payment setup failed: ' + (err.message || 'Unknown error'));
      return false;
    }
  };

  const handleConfirmBooking = async (e) => {
    e.preventDefault();

    // Require login before confirming payment
    if (!token) {
      setShowLogin(true);
      return;
    }

    if (!customerName.trim() || !customerPhone.trim()) { toast.error('Please enter your Name and Mobile number'); return; }
    if (customerPhone.replace(/\D/g, '').length < 10) { toast.error('Please enter a valid 10-digit mobile number'); return; }

    setIsSubmitting(true);
    try {
      let pickupLoc = '', dropLoc = '';
      if (serviceType === 'airport_transfer') {
        pickupLoc = airportTripType === 'airport_pickup' ? selectedAirport : cityAddress;
        dropLoc = airportTripType === 'airport_pickup' ? cityAddress : selectedAirport;
      } else if (serviceType === 'outstation_oneway' || serviceType === 'outstation_roundtrip') {
        pickupLoc = pickupAddress ? `${fromCity} — ${pickupAddress}` : fromCity;
        dropLoc = toCity;
      } else {
        pickupLoc = hourlyAddress ? `${hourlyCity} — ${hourlyAddress}` : hourlyCity;
        dropLoc = `${hourlyCity} City Limits (${selectedPackage.label})`;
      }

      const finalPrice = getFinalPrice();
      const payload = {
        car: selectedCar?._id || cars[0]?._id,
        serviceType, tripSubtype: airportTripType, airportName: selectedAirport,
        flightNumber: flightNumber || 'N/A',
        pickupLocation: pickupLoc, dropLocation: dropLoc,
        pickupDate, returnDate: serviceType === 'outstation_roundtrip' ? returnDate : pickupDate,
        pickupTime, passengerCount,
        customerName, customerPhone, customerEmail: customerEmail || 'guest@gorido.in',
        isTraveller: true,
        selectedColor,
        passengerDetails: { name: customerName, phone: customerPhone, email: customerEmail },
        additionalRequirements: driverNotes,
        paymentMethod, price: finalPrice, couponCode: appliedCoupon?.code || '',
        extraKm: Number(extraKm) || 0
      };

      const { data } = await axios.post('/api/bookings/create', payload);
      if (!data.success) { toast.error(data.message || 'Failed to confirm booking'); setIsSubmitting(false); return; }

      const bookingId = data.bookingId;

      if (paymentMethod === 'razorpay') {
        const paid = await handleRazorpayPayment(bookingId, finalPrice);
        // Navigate regardless — booking is saved; payment status updated by verify
        navigate(`/booking-confirmation/${bookingId}`);
      } else {
        toast.success('Cab booked successfully!');
        navigate(`/booking-confirmation/${bookingId}`);
      }
    } catch (err) {
      console.error('Booking submission error:', err);
      toast.error(err.response?.data?.message || err.message || 'Network error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  const confirmBtnText = () => {
    if (isSubmitting) return paymentMethod === 'razorpay' ? 'Opening Payment...' : 'Securing Your Driver...';
    if (paymentMethod === 'razorpay') return `Pay Online • ${currency}${getFinalPrice().toLocaleString('en-IN')} → Confirm`;
    return `Confirm Ride • ${currency}${getFinalPrice().toLocaleString('en-IN')} (Pay on Pickup)`;
  };

  return (
    <main className="relative overflow-hidden min-h-screen bg-[#F8FAFC] py-6 sm:py-8 px-3 sm:px-6 lg:px-8">
      <DispatchBookingPattern />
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
            <a href={getWhatsAppBookingLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs rounded-xl shadow-xs transition">
              <Icons.WhatsApp className="w-3.5 h-3.5 text-white" />
              <span>Book via WhatsApp</span>
            </a>
            <a href="tel:+919873041678" className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 font-medium text-xs rounded-xl transition">
              <Icons.Phone className="w-3.5 h-3.5 text-slate-600" />
              <span>9873041678</span>
            </a>
          </div>
        </div>

        {/* Stepper Indicator */}
        <div className="flex items-center justify-center gap-2 sm:gap-4 text-xs font-medium">
          <div onClick={() => setStep(1)} className={`flex items-center gap-2 cursor-pointer transition px-3.5 py-1.5 rounded-full ${step === 1 ? 'bg-primary text-white font-semibold' : 'bg-slate-100 text-slate-700'}`}>
            <span className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center text-[10px]">1</span>
            <span>Select Route & Cab</span>
          </div>
          <span className="text-slate-300"><Icons.ArrowRight className="w-3 h-3 text-slate-300" /></span>
          <div className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full ${step === 2 ? 'bg-primary text-white font-semibold' : 'bg-slate-100 text-slate-400'}`}>
            <span className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center text-[10px]">2</span>
            <span>Fast Confirmation</span>
          </div>
        </div>

        {/* ======================== STEP 1 ======================== */}
        {step === 1 && (
          <MotionDiv initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">

            {/* Trip Summary or Route Modifier */}
            {!isEditingRoute ? (
              <div className="relative bg-gradient-to-b from-white/95 via-white/90 to-white/80 backdrop-blur-xl rounded-2xl p-4 sm:p-5 shadow-[0_12px_30px_rgba(15,23,42,0.06),inset_0_1px_1px_rgba(255,255,255,0.9)] border border-white/90 ring-1 ring-slate-200/60 flex flex-col md:flex-row md:items-center justify-between gap-4 overflow-hidden">
                <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent pointer-events-none" />
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="text-[11px] font-bold text-[#008ba3] bg-teal-50 border border-teal-200/60 px-2.5 py-0.5 rounded-full capitalize">
                      {serviceType === 'airport_transfer' ? 'Airport Transfer' : serviceType === 'outstation_oneway' ? 'Outstation One-Way' : serviceType === 'outstation_roundtrip' ? 'Outstation Round-Trip' : 'Hourly City Rental'}
                    </span>
                    <span className="text-xs text-emerald-600 font-medium flex items-center gap-1">
                      <Icons.Check className="w-3 h-3 text-emerald-600" /> Zero Hidden Charges
                    </span>
                  </div>
                  <div className="text-base sm:text-lg font-bold text-slate-800 flex items-center gap-2 flex-wrap">
                    {serviceType === 'airport_transfer' ? <span>{airportTripType === 'airport_pickup' ? `${selectedAirport} ➔ ${cityAddress}` : `${cityAddress} ➔ ${selectedAirport}`}</span>
                      : serviceType === 'local_hourly' ? <span>{hourlyCity} City Limits ({selectedPackage.label})</span>
                      : <span>{fromCity} ➔ {toCity}</span>}
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-500 mt-1.5 font-normal">
                    <span className="flex items-center gap-1"><Icons.Clock className="w-3.5 h-3.5 text-slate-400" />{pickupDate} at {pickupTime}</span>
                    {serviceType === 'outstation_roundtrip' && (<><span className="text-slate-300">•</span><span>Return: {returnDate}</span></>)}
                    <span className="text-slate-300">•</span>
                    <span className="flex items-center gap-1"><Icons.Users className="w-3 h-3" />{passengerCount} passenger{passengerCount > 1 ? 's' : ''}</span>
                  </div>
                </div>
                <button type="button" onClick={() => setIsEditingRoute(true)} className="px-4 py-2.5 bg-white/90 hover:bg-white text-slate-700 text-xs font-semibold rounded-xl border border-slate-200/80 shadow-xs hover:shadow-md transition flex items-center justify-center gap-1.5 self-start md:self-center cursor-pointer shrink-0">
                  <svg className="w-3.5 h-3.5 text-slate-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                  <span>Modify Trip</span>
                </button>
              </div>
            ) : (
              <div className="relative bg-gradient-to-b from-white/95 via-white/90 to-white/80 backdrop-blur-xl rounded-2xl p-4 sm:p-5 shadow-[0_16px_36px_rgba(15,23,42,0.08),inset_0_1px_1px_rgba(255,255,255,0.9)] border border-white/90 ring-1 ring-slate-200/60 overflow-hidden">
                <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white to-transparent pointer-events-none" />
                <div className="flex items-center justify-between mb-3.5">
                  <h1 className="text-base sm:text-lg font-bold text-slate-800 tracking-tight">Configure Trip Details</h1>
                  {hasIncomingSearchParams && (
                    <button type="button" onClick={() => setIsEditingRoute(false)} className="text-xs font-semibold text-primary hover:underline cursor-pointer">
                      Hide & Keep Current Fares ➔
                    </button>
                  )}
                </div>

                {/* Service Type Tabs */}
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
                      <div key={tab.id} className="relative">
                        <button
                          type="button"
                          onClick={() => setServiceType(tab.id)}
                          className={`relative w-full p-3.5 rounded-xl text-left border transition flex flex-col justify-between cursor-pointer ${isSelected ? 'border-[#008ba3] bg-teal-50/50 shadow-xs ring-1 ring-[#008ba3]/40' : 'border-slate-200 hover:border-slate-300 bg-white/80 hover:bg-white'}`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <div className={`p-2 rounded-lg ${isSelected ? 'bg-[#008ba3]/10 text-[#008ba3]' : 'bg-slate-100 text-slate-600'}`}>
                              <IconComp className="w-4 h-4" />
                            </div>
                            <span className="text-[10px] font-medium text-slate-700 bg-slate-100 px-2 py-0.5 rounded-full">{tab.badge}</span>
                          </div>
                          <div className="font-semibold text-xs sm:text-sm text-slate-800 leading-tight">{tab.label}</div>
                        </button>
                        {/* Info tooltip trigger */}
                        <button
                          type="button"
                          onClick={() => setActiveTooltip(activeTooltip === tab.id ? null : tab.id)}
                          className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-slate-200 hover:bg-slate-300 text-slate-500 text-[9px] font-bold flex items-center justify-center cursor-pointer z-10"
                        >?</button>
                        {activeTooltip === tab.id && (
                          <div className="absolute top-full mt-1.5 left-0 right-0 z-20 bg-slate-800 text-white text-[11px] leading-relaxed rounded-xl p-3 shadow-lg">
                            {SERVICE_TOOLTIPS[tab.id]}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Dynamic Trip Input Form */}
                <div className="mt-5 pt-4 border-t border-slate-100 space-y-3.5">

                  {/* AIRPORT FORM */}
                  {serviceType === 'airport_transfer' && (
                    <div className="space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                        {/* 1. TRIP */}
                        <div className="sm:col-span-3 bg-white/90 backdrop-blur-md rounded-xl p-2.5 border border-white ring-1 ring-slate-200 shadow-2xs focus-within:border-[#008ba3] focus-within:ring-2 focus-within:ring-[#008ba3]/20">
                          <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1">
                            TRIP
                          </label>
                          <div className="relative flex items-center">
                            <select
                              value={airportTripType}
                              onChange={(e) => setAirportTripType(e.target.value)}
                              className="w-full bg-transparent text-xs sm:text-sm font-bold text-slate-800 outline-none cursor-pointer pr-4 appearance-none"
                            >
                              <option value="airport_drop">Airport Drop</option>
                              <option value="airport_pickup">Airport Pickup</option>
                            </select>
                            <ChevronDown className="w-3.5 h-3.5 text-slate-500 absolute right-0 pointer-events-none" />
                          </div>
                        </div>

                        {/* 2. PICKUP / DROP ADDRESS */}
                        <div className="sm:col-span-5 bg-white/90 backdrop-blur-md rounded-xl p-2.5 border border-white ring-1 ring-slate-200 shadow-2xs focus-within:border-[#008ba3] focus-within:ring-2 focus-within:ring-[#008ba3]/20">
                          <div className="flex items-center justify-between mb-1">
                            <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
                              {airportTripType === 'airport_drop' ? 'PICKUP ADDRESS' : 'DROP ADDRESS'}
                            </label>
                            <span className="text-[10px] font-semibold text-[#008ba3]">Google Places</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Search className="w-4 h-4 text-[#008ba3] shrink-0" />
                            <input
                              ref={cityAddressInputRef}
                              type="text"
                              value={cityAddress}
                              onChange={(e) => setCityAddress(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') e.preventDefault();
                              }}
                              placeholder="Search hotel, area, city or landmark..."
                              autoComplete="off"
                              className="w-full bg-transparent text-xs sm:text-sm font-medium text-slate-800 outline-none placeholder:text-slate-400"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                if (navigator.geolocation) {
                                  toast.loading('Detecting GPS location...', { id: 'booking-gps' });
                                  navigator.geolocation.getCurrentPosition(
                                    (pos) => {
                                      const { latitude, longitude } = pos.coords;
                                      if (window.google?.maps?.Geocoder) {
                                        const geocoder = new window.google.maps.Geocoder();
                                        geocoder.geocode({ location: { lat: latitude, lng: longitude } }, (results, status) => {
                                          if (status === 'OK' && results?.[0]) {
                                            setCityAddress(results[0].formatted_address);
                                            toast.success('Location detected!', { id: 'booking-gps' });
                                          } else {
                                            setCityAddress('Current GPS Location');
                                            toast.success('Location coordinates saved!', { id: 'booking-gps' });
                                          }
                                        });
                                      } else {
                                        setCityAddress('Current GPS Location');
                                        toast.success('Location coordinates saved!', { id: 'booking-gps' });
                                      }
                                    },
                                    (err) => {
                                      console.warn('GPS error:', err.message);
                                      toast.error('Location permission denied or unavailable', { id: 'booking-gps' });
                                    },
                                    { timeout: 10000, enableHighAccuracy: true }
                                  );
                                } else {
                                  toast.error('Geolocation not supported by browser', { id: 'booking-gps' });
                                }
                              }}
                              title="Detect current location"
                              className="p-0.5 text-[#008ba3] hover:text-teal-800 cursor-pointer rounded transition"
                            >
                              <LocateFixed className="w-4 h-4 shrink-0" />
                            </button>
                          </div>
                        </div>

                        {/* 3. AIRPORT / TERMINAL – custom searchable dropdown */}
                        <div className="sm:col-span-4 relative" ref={bookingAirportRef}>
                          <label className="block text-[10px] font-extrabold tracking-wider uppercase text-slate-500 mb-1">
                            AIRPORT / TERMINAL
                          </label>
                          {/* Trigger */}
                          <div
                            className="bg-white/90 backdrop-blur-md rounded-xl p-2.5 border border-white ring-1 ring-slate-200 shadow-2xs flex items-center gap-2 cursor-pointer select-none"
                            style={airportOpen ? { borderColor: '#008ba3', boxShadow: '0 0 0 2px rgba(0,139,163,0.18)' } : {}}
                            onClick={() => { setAirportOpen((o) => !o); setAirportSearch(''); }}
                          >
                            <LucidePlane className="w-4 h-4 text-[#008ba3] shrink-0" />
                            <span className="flex-1 text-xs sm:text-sm font-medium text-slate-800 truncate">
                              {selectedAirport || 'Select airport / terminal'}
                            </span>
                            <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${airportOpen ? 'rotate-180' : ''}`} />
                          </div>

                          {/* Dropdown panel */}
                          {airportOpen && (
                            <div className="absolute top-full left-0 right-0 mt-1.5 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 overflow-hidden">
                              {/* Search */}
                              <div className="flex items-center gap-2 px-3 py-2.5 border-b border-slate-100">
                                <Search className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                                <input
                                  type="text"
                                  autoFocus
                                  value={airportSearch}
                                  onChange={(e) => setAirportSearch(e.target.value)}
                                  placeholder="Search airport or city..."
                                  className="flex-1 text-xs text-slate-700 outline-none bg-transparent placeholder:text-slate-400"
                                  onClick={(e) => e.stopPropagation()}
                                />
                              </div>
                              {/* List */}
                              <ul className="max-h-52 overflow-y-auto py-1">
                                {filteredBookingAirports.length > 0 ? filteredBookingAirports.map((apt) => (
                                  <li
                                    key={apt}
                                    className={`px-4 py-2.5 text-xs sm:text-sm cursor-pointer hover:bg-blue-50 hover:text-[#008ba3] transition-colors ${
                                      apt === selectedAirport ? 'bg-blue-50 text-[#008ba3] font-bold' : 'text-slate-700'
                                    }`}
                                    onClick={() => { setSelectedAirport(apt); setAirportOpen(false); setAirportSearch(''); }}
                                  >
                                    {apt}
                                  </li>
                                )) : (
                                  <li className="px-4 py-3 text-xs text-slate-400 text-center">No airports found</li>
                                )}
                              </ul>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* OUTSTATION FORM */}
                  {(serviceType === 'outstation_oneway' || serviceType === 'outstation_roundtrip') && (
                    <div className="space-y-3">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">From City (Pickup)</label>
                          <input type="text" value={fromCity} onChange={(e) => setFromCity(e.target.value)} placeholder="e.g. Delhi NCR or Dehradun" className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 outline-none focus:border-primary font-normal" />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-slate-700 mb-1">To Destination (Drop)</label>
                          <input type="text" value={toCity} onChange={(e) => setToCity(e.target.value)} placeholder="e.g. Mussoorie, Haridwar, Jaipur" className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 outline-none focus:border-primary font-normal" />
                        </div>
                      </div>
                      {/* Pickup address for outstation */}
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1 flex items-center gap-1.5">
                          <Icons.Location className="w-3 h-3 text-slate-400" />
                          Exact Pickup Address / Landmark <span className="text-slate-400 font-normal">(optional but helpful for driver)</span>
                        </label>
                        <input type="text" value={pickupAddress} onChange={(e) => setPickupAddress(e.target.value)} placeholder="e.g. Hotel Sunrise, Sector 14 or Near AIIMS Gate 2" className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 outline-none focus:border-primary placeholder:text-slate-400 font-normal" />
                      </div>
                    </div>
                  )}

                  {/* HOURLY FORM */}
                  {serviceType === 'local_hourly' && (
                    <div className="space-y-3">
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">City for Rental</label>
                        <select value={hourlyCity} onChange={(e) => setHourlyCity(e.target.value)} className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 outline-none focus:border-primary cursor-pointer font-normal">
                          {popularCities.map((c) => <option key={c} value={c}>{c}</option>)}
                        </select>
                      </div>
                      {/* Hourly pickup address */}
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1 flex items-center gap-1.5">
                          <Icons.Location className="w-3 h-3 text-slate-400" />
                          Pickup Address / Landmark <span className="text-red-400 font-normal">*</span>
                        </label>
                        <input type="text" value={hourlyAddress} onChange={(e) => setHourlyAddress(e.target.value)} placeholder="e.g. Paltan Bazar, Clock Tower or Home address" className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 outline-none focus:border-primary placeholder:text-slate-400 font-normal" required />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1.5">Select Duration Package</label>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                          {hourlyPackages.map((pkg) => {
                            const isPkg = selectedPackage.id === pkg.id;
                            return (
                              <button key={pkg.id} type="button" onClick={() => setSelectedPackage(pkg)} className={`p-3 rounded-xl border text-left transition cursor-pointer ${isPkg ? 'border-primary bg-primary/5 ring-1 ring-primary/40' : 'border-slate-200 bg-white hover:bg-slate-50'}`}>
                                <div className="font-semibold text-xs sm:text-sm text-slate-800">{pkg.label}</div>
                                <div className="text-[11px] text-slate-500 mt-0.5 font-normal">{pkg.desc}</div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* DATE, TIME, PASSENGERS ROW */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Pickup Date</label>
                      <input type="date" min={todayStr} value={pickupDate} onChange={(e) => setPickupDate(e.target.value)} className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-slate-800 outline-none focus:border-primary font-normal" />
                    </div>
                    {serviceType === 'outstation_roundtrip' && (
                      <div>
                        <label className="block text-xs font-medium text-slate-700 mb-1">Return Date</label>
                        <input type="date" min={pickupDate || todayStr} value={returnDate} onChange={(e) => setReturnDate(e.target.value)} className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-slate-800 outline-none focus:border-primary font-normal" />
                      </div>
                    )}
                    <div>
                      <label className="block text-xs font-medium text-slate-700 mb-1">Pickup Time</label>
                      <select value={pickupTime} onChange={(e) => setPickupTime(e.target.value)} className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-2 text-xs sm:text-sm text-slate-800 outline-none focus:border-primary font-normal">
                        {TIME_SLOTS.map((t) => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                  </div>

                  {/* Passenger Count */}
                  <div className="pt-1">
                    <label className="block text-xs font-medium text-slate-700 mb-2 flex items-center gap-1.5">
                      <Icons.Users className="w-3.5 h-3.5 text-slate-400" /> How many passengers?
                    </label>
                    <div className="flex items-center gap-2 flex-wrap">
                      {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                        <button key={n} type="button" onClick={() => setPassengerCount(n)} className={`w-9 h-9 rounded-xl text-sm font-semibold transition cursor-pointer border ${passengerCount === n ? 'bg-primary text-white border-primary shadow-xs' : 'bg-white text-slate-700 border-slate-200 hover:border-primary/50'}`}>
                          {n}
                        </button>
                      ))}
                      {passengerCount >= 5 && (
                        <span className="text-[11px] text-amber-700 font-medium bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-full">
                          💡 For {passengerCount}+ passengers: choose SUV or Innova Crysta below
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button type="button" onClick={() => setIsEditingRoute(false)} className="px-5 py-2 bg-primary hover:bg-primary-dull text-white text-xs font-semibold rounded-xl shadow-xs transition cursor-pointer">
                      Apply & See Updated Cabs ➔
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Airport Fallback Notice if airport couldn't be matched to custom municipal list */}
            {serviceType === 'airport_transfer' && !liveFaresLoading && liveFares['sedan'] && !liveFares['sedan'].airport && (
              <div className="bg-amber-50 border border-amber-200/90 rounded-2xl p-3.5 flex items-center gap-2.5 text-xs text-amber-900 shadow-2xs">
                <span className="text-base shrink-0">ℹ️</span>
                <div>
                  <span className="font-semibold">Standard Airport Allowance Applied: </span>
                  <span>Specific terminal rates for "{selectedAirport}" are based on standard national airport FastTag toll & parking allowances. No hidden extra charges.</span>
                </div>
              </div>
            )}

            {/* CAB PRICE COMPARISON LIST */}
            <div className="space-y-3">
              <div className="flex items-center justify-between px-1">
                <div>
                  <h2 className="text-base sm:text-lg font-semibold text-slate-800">Available Cabs & Fixed Fares</h2>
                  <p className="text-xs text-slate-500 font-normal">
                    {serviceType === 'airport_transfer'
                      ? 'Live real-time airport tariff including terminal parking and expressway toll.'
                      : 'Select a cab to confirm your ride. Zero advance deposit needed.'}
                  </p>
                </div>
                <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
                  <Icons.Check className="w-3 h-3 text-emerald-600" /><span>100% On-Time Guarantee</span>
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3">
                {vehicleTiers.map((tier) => {
                  const price = tier.getPrice();
                  const isRecommended = passengerCount >= 5 && (tier.tierId === 'suv' || tier.tierId === 'innova');
                  const tierFare = liveFares[tier.tierId]?.fareBreakdown;
                  return (
                    <div key={tier.tierId} className={`bg-white rounded-2xl p-4 sm:p-5 border shadow-xs hover:shadow-sm transition flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${isRecommended ? 'border-amber-300 ring-1 ring-amber-200' : 'border-slate-200/80 hover:border-primary/60'}`}>
                      <div className="flex items-center gap-4">
                        <div className="w-20 h-16 sm:w-24 sm:h-18 bg-slate-50 rounded-xl p-1.5 border border-slate-100 flex items-center justify-center shrink-0">
                          <img src={tier.car?.image || 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=800'} alt={tier.name} className="max-h-full max-w-full object-contain" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-sm sm:text-base font-semibold text-slate-800">{tier.name}</h3>
                            <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${tier.badgeColor}`}>{tier.badge}</span>
                            {isRecommended && <span className="text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">★ Recommended for you</span>}
                          </div>
                          <p className="text-xs text-slate-500 mt-0.5 font-normal">{tier.models}</p>
                          <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-600 mt-1.5">
                            <span className="flex items-center gap-1"><Icons.Users className="w-3 h-3 text-slate-400" />{tier.seats}</span>
                            <span>•</span>
                            <span className="flex items-center gap-1"><Icons.Luggage className="w-3 h-3 text-slate-400" />{tier.luggage}</span>
                            <span>•</span>
                            <span className="flex items-center gap-1"><Icons.AC className="w-3 h-3 text-slate-400" />{tier.ac}</span>
                          </div>
                          <p className="text-[10px] text-emerald-600 mt-1 font-medium">{tier.inclusions}</p>
                        </div>
                      </div>
                      <div className="w-full sm:w-auto flex sm:flex-col items-center sm:items-end justify-between border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100 gap-2 shrink-0">
                        <div className="text-left sm:text-right">
                          {liveFaresLoading && serviceType === 'airport_transfer' ? (
                            <div className="h-7 w-24 bg-slate-200 animate-pulse rounded-lg my-0.5 sm:ml-auto" />
                          ) : (
                            <div className="text-lg sm:text-xl font-bold text-slate-900">{currency}{price.toLocaleString('en-IN')}</div>
                          )}
                          <span className="text-[10px] text-emerald-600 font-medium block">
                            {serviceType === 'airport_transfer' && tierFare ? (
                              `All-Inclusive (Toll & Entry incl.)`
                            ) : (
                              'All Inclusive Fixed Fare'
                            )}
                          </span>
                        </div>
                        <button type="button" onClick={() => handleSelectTier(tier)} className="px-5 py-2 bg-primary hover:bg-primary-dull text-white text-xs font-medium rounded-xl shadow-xs transition active:scale-95 cursor-pointer flex items-center gap-1.5">
                          <span>Book Cab</span><Icons.ArrowRight className="w-3.5 h-3.5 text-white" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </MotionDiv>
        )}

        {/* ======================== STEP 2 ======================== */}
        {step === 2 && selectedCar && (
          <MotionDiv initial={{ opacity: 0, scale: 0.99 }} animate={{ opacity: 1, scale: 1 }} className="space-y-5">
            <button type="button" onClick={() => setStep(1)} className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-primary transition cursor-pointer">
              <span>←</span><span>Change Service or Cab</span>
            </button>

            {/* Ride Summary Card */}
            <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-xs border border-slate-200/80 space-y-3.5">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
                <div className="flex items-center gap-3">
                  <div className="w-16 h-12 bg-slate-50 rounded-lg p-1 border border-slate-100 flex items-center justify-center">
                    <img src={selectedCar.image} alt={selectedCar.name} className="max-h-full max-w-full object-contain" />
                  </div>
                  <div>
                    <h2 className="text-sm sm:text-base font-semibold text-slate-800">{selectedCar.name || `${selectedCar.brand} ${selectedCar.model}`}</h2>
                    <span className="text-xs text-emerald-600 font-medium">Chauffeur-Driven AC Cab • {selectedColor} Finish</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xl font-bold text-primary">{currency}{getFinalPrice().toLocaleString('en-IN')}</div>
                  <span className="text-[10px] text-slate-400">Total Payable</span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
                <div className="bg-slate-50/80 p-2 rounded-xl border border-slate-100">
                  <span className="text-slate-400 block text-[10px]">Trip Type</span>
                  <span className="text-slate-700 capitalize font-medium">{serviceType.replace(/_/g, ' ')}</span>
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
                  <span className="text-slate-400 block text-[10px]">Color Requested</span>
                  <span className="text-slate-700 font-medium">{selectedColor}</span>
                </div>
              </div>

              {/* Itemized Airport Fare Breakdown */}
              {serviceType === 'airport_transfer' && selectedFareBreakdown && (
                <div className="pt-3 border-t border-slate-100 space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                    <span>Itemized Fare Breakdown & Inclusions</span>
                    <span className="text-[11px] font-normal text-emerald-600 flex items-center gap-1">
                      <Icons.Check className="w-3 h-3 text-emerald-600" /> Transparent All-Inclusive Rate
                    </span>
                  </div>
                  <div className="bg-slate-50/70 rounded-xl p-3 border border-slate-100 space-y-2 text-xs">
                    <div className="flex justify-between items-center text-slate-600">
                      <span>Base Transfer Tariff (up to 50 KM)</span>
                      <span className="font-medium text-slate-800">{currency}{selectedFareBreakdown.baseFare.toLocaleString('en-IN')}</span>
                    </div>
                    <div className="flex justify-between items-center text-slate-600">
                      <span>Expressway Toll / FastTag</span>
                      <span className="font-medium text-slate-800">
                        {selectedFareBreakdown.airportToll > 0 ? `${currency}${selectedFareBreakdown.airportToll.toLocaleString('en-IN')}` : 'Included / ₹0'}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-slate-600">
                      <span>Airport Authority Entry & Parking</span>
                      <span className="font-medium text-slate-800">
                        {selectedFareBreakdown.airportEntryFee > 0 ? `${currency}${selectedFareBreakdown.airportEntryFee.toLocaleString('en-IN')}` : 'Included / ₹0'}
                      </span>
                    </div>
                    {selectedFareBreakdown.extraKm > 0 && selectedFareBreakdown.extraKmAmount > 0 && (
                      <div className="flex justify-between items-center text-slate-600">
                        <span>Extra Distance ({selectedFareBreakdown.extraKm} KM × {currency}{selectedFareBreakdown.extraKmRate}/km)</span>
                        <span className="font-medium text-slate-800">{currency}{selectedFareBreakdown.extraKmAmount.toLocaleString('en-IN')}</span>
                      </div>
                    )}
                    {selectedFareBreakdown.discount > 0 && (
                      <div className="flex justify-between items-center text-emerald-600 font-medium">
                        <span>Coupon Discount</span>
                        <span>-{currency}{selectedFareBreakdown.discount.toLocaleString('en-IN')}</span>
                      </div>
                    )}
                    <div className="border-t border-slate-200/80 pt-2 flex justify-between items-center text-xs font-bold text-slate-900">
                      <span>Total All-Inclusive Amount</span>
                      <span className="text-sm font-black text-primary">{currency}{getFinalPrice().toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Airport Privileges & Free Wait Guarantee */}
            {serviceType === 'airport_transfer' && (
              <div className="bg-emerald-50/70 border border-emerald-200/80 rounded-2xl p-3.5 sm:p-4 text-xs text-emerald-900 space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold flex items-center gap-1.5 text-emerald-800">
                    <Icons.Shield className="w-4 h-4 text-emerald-600" />
                    <span>Included Airport Privileges</span>
                  </span>
                  <span className="bg-emerald-100 text-emerald-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-emerald-300">
                    {liveFares[vehicleTiers.find(t => t.car?._id === selectedCar._id)?.tierId]?.airport?.free_wait || 45} Mins Complimentary Wait
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-emerald-800 font-medium">
                  <div className="flex items-center gap-1.5">
                    <Icons.Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Live flight delay tracking & auto time adjustment</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Icons.Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Terminal arrival meet & greet with nameboard</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Icons.Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Expressway FastTag toll charge covered</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Icons.Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>Curbside luggage loading & clean vehicle</span>
                  </div>
                </div>
              </div>
            )}

            {/* Optional Extra KM Request */}
            {serviceType === 'airport_transfer' && (
              <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-xs border border-slate-200/80 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-800">Traveling beyond 50 KM airport limit?</h3>
                    <p className="text-xs text-slate-500 mt-0.5">Standard flat rate includes 50 KM. Add optional extra distance if your drop location is far.</p>
                  </div>
                  <span className="text-xs font-bold text-slate-700 shrink-0">
                    {currency}{selectedFareBreakdown?.extraKmRate || 18} / extra km
                  </span>
                </div>
                <div className="flex items-center gap-3 pt-1">
                  <input
                    type="number"
                    min="0"
                    max="200"
                    value={extraKm || ''}
                    onChange={(e) => setExtraKm(Math.max(0, parseInt(e.target.value, 10) || 0))}
                    placeholder="0"
                    className="w-24 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 outline-none focus:border-primary text-center"
                  />
                  <span className="text-xs text-slate-600 font-medium">Extra KM requested</span>
                  {extraKm > 0 && selectedFareBreakdown?.extraKmAmount > 0 && (
                    <span className="text-xs font-bold text-primary ml-auto">
                      +{currency}{selectedFareBreakdown.extraKmAmount.toLocaleString('en-IN')} added to total
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Festive / Holiday Peak Season Notice */}
            {isPeakSeason && (
              <div className="bg-amber-50 border border-amber-200/90 rounded-2xl p-3.5 flex items-center justify-between gap-3 text-amber-900 text-xs">
                <div className="flex items-center gap-2.5">
                  <span className="text-base">🪔</span>
                  <div>
                    <strong className="font-semibold block">{isPeakSeason.label}: {isPeakSeason.name}</strong>
                    <span className="text-[11px] text-amber-800">Guaranteed timely chauffeur allocation & locked transparent pricing with zero pickup surge.</span>
                  </div>
                </div>
                <span className="font-semibold text-[11px] bg-amber-100 text-amber-900 px-2.5 py-1 rounded-lg shrink-0 border border-amber-300">
                  Fare Locked
                </span>
              </div>
            )}

            {/* Preferred Vehicle Color Finish (White, Silver, Black) */}
            <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-xs border border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                  <span>🎨</span> Vehicle Color Preference
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">Choose your preferred fleet color finish for this journey</p>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {[
                  { id: 'White', name: 'Pearl White', bg: 'bg-white', border: 'border-slate-300' },
                  { id: 'Silver', name: 'Metallic Silver', bg: 'bg-slate-300', border: 'border-slate-400' },
                  { id: 'Black', name: 'Midnight Black', bg: 'bg-slate-900', border: 'border-slate-700' }
                ].map((c) => {
                  const isSelected = selectedColor === c.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setSelectedColor(c.id)}
                      className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-medium border transition cursor-pointer ${
                        isSelected
                          ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                          : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                      }`}
                    >
                      <span className={`w-3 h-3 rounded-full ${c.bg} border ${c.border} inline-block`} />
                      <span>{c.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Fast Guest Form */}
            <form onSubmit={handleConfirmBooking} className="bg-white rounded-2xl p-5 sm:p-6 shadow-xs border border-slate-200/80 space-y-4">
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-slate-800">Passenger Contact Details</h3>
                <p className="text-xs text-slate-500 mt-0.5 font-normal">Driver details and live trip updates will be sent via SMS & WhatsApp to this number.</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Your Full Name <span className="text-red-500">*</span></label>
                  <input type="text" required value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="e.g. Rahul Sharma" className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 outline-none focus:border-primary font-normal" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Mobile Number (for SMS & Driver Call) <span className="text-red-500">*</span></label>
                  <input type="tel" required value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} placeholder="e.g. 9876543210" className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 outline-none focus:border-primary font-normal" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Email Address (for GST Receipt)</label>
                  <input type="email" value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)} placeholder="e.g. rahul@gmail.com" className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 outline-none focus:border-primary font-normal" />
                </div>
                {serviceType === 'airport_transfer' && (
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Flight Number (for Free Delay Tracking)</label>
                    <input type="text" value={flightNumber} onChange={(e) => setFlightNumber(e.target.value)} placeholder="e.g. 6E 2134 / AI 302" className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 outline-none focus:border-primary font-normal" />
                  </div>
                )}
              </div>

              {/* Notes for Driver */}
              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1 flex items-center gap-1.5">
                  Notes for Driver <span className="text-slate-400 font-normal">(optional)</span>
                </label>
                <textarea value={driverNotes} onChange={(e) => setDriverNotes(e.target.value)} rows={2} placeholder="e.g. Please call 10 min before arrival • Travelling with infant • Wheelchair required • Wait at departure gate" className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 outline-none focus:border-primary placeholder:text-slate-400 font-normal resize-none" />
              </div>

              {/* Promo Coupon */}
              <div className="pt-2 border-t border-slate-100">
                <label className="block text-xs font-medium text-slate-700 mb-1">Have a Coupon Code?</label>
                <div className="flex gap-2 max-w-sm">
                  <input type="text" value={couponCode} onChange={(e) => setCouponCode(e.target.value.toUpperCase())} placeholder="WELCOME100 / GORIDO" className="flex-1 bg-slate-50/70 border border-slate-200 rounded-xl px-3 py-2 text-xs uppercase font-medium text-slate-800 outline-none focus:border-primary" />
                  <button type="button" onClick={handleApplyCoupon} className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-medium cursor-pointer transition">Apply</button>
                </div>
                {appliedCoupon && (
                  <p className="text-xs text-emerald-600 font-medium mt-1.5">✓ Coupon applied — saved {currency}{appliedCoupon.discount}</p>
                )}
              </div>

              {/* Payment Method */}
              <div className="pt-2 border-t border-slate-100 space-y-2">
                <label className="block text-xs font-medium text-slate-700">Choose Payment Method</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {[
                    { key: 'pay_on_pickup', label: 'Pay Cash/UPI to Driver on Pickup', desc: 'No advance deposit needed' },
                    { key: 'razorpay', label: '💳 Pay Online Now (UPI / Cards / NetBanking)', desc: 'Instant digital invoice + Razorpay secured' }
                  ].map((pm) => (
                    <button key={pm.key} type="button" onClick={() => setPaymentMethod(pm.key)} className={`p-3 rounded-xl border text-left flex flex-col cursor-pointer transition ${paymentMethod === pm.key ? 'border-primary bg-primary/5 ring-1 ring-primary/40' : 'border-slate-200 bg-slate-50/50 hover:bg-slate-100/60'}`}>
                      <span className="text-xs font-medium text-slate-800">{pm.label}</span>
                      <span className="text-[11px] text-slate-500 mt-0.5 font-normal">{pm.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Confirm CTA */}
              <div className="pt-3">
                <button type="submit" disabled={isSubmitting} className={`w-full py-3.5 text-white text-sm font-semibold rounded-xl shadow-xs transition active:scale-[0.99] disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2 ${paymentMethod === 'razorpay' ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-emerald-600 hover:bg-emerald-700'}`}>
                  <span>{confirmBtnText()}</span>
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

      {/* Booking FAQs Section */}
      <PageFaqSection
        badge="Booking Help & Policies"
        title="Frequently Asked Questions About Booking"
        subtitle="Need clarification on driver details, payment options, or free cancellations? Here is everything you need to know."
        faqs={[
          {
            q: "How soon will I receive my driver and cab details after booking?",
            a: "Your chauffeur's name, mobile number, vehicle registration number, and a live GPS tracking link are sent directly to your registered phone number and WhatsApp 2 to 3 hours prior to your scheduled pickup time."
          },
          {
            q: "Can I pay cash or UPI directly to the driver on pickup?",
            a: "Yes! You can choose 'Pay Cash/UPI to Driver on Pickup' with zero advance deposit required. Alternatively, you can pay online securely via UPI, Credit/Debit cards, or NetBanking."
          },
          {
            q: "What is your cancellation and refund policy?",
            a: "We offer 100% free cancellation with zero cancellation charges up to 2 hours before your scheduled pickup time. Any prepaid amount will be refunded directly to your original payment method within 3 to 5 business days."
          },
          {
            q: "What happens if my flight is delayed for an airport booking?",
            a: "For airport transfers, our automated dispatch software tracks your flight number in real time. We automatically adjust your chauffeur's arrival time, and your 15-minute complimentary waiting time begins only from the actual wheel-touchdown time."
          },
          {
            q: "Are toll taxes, parking fees, and driver allowances included?",
            a: "Our pricing is 100% transparent. Toll taxes and parking charges can be paid at actual FastTag rates or bundled into all-inclusive packages. There are zero surprise surge fees or hidden additions."
          }
        ]}
      />
    </main>
  );
};

export default Booking;
