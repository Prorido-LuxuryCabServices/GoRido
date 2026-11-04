import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'motion/react';
import { toast } from 'react-hot-toast';
import { Search, LocateFixed, Plane as LucidePlane, ChevronDown, ArrowLeftRight, X, CreditCard, ShieldCheck, CheckCircle, Car, MapPin, Calendar, Clock, Users, Headphones, Navigation, ArrowRight, Check, Building2 } from 'lucide-react';
import PaymentLogosStrip from '../components/PaymentLogos';
import { lookupFlightTimes } from '../utils/flightLookup';
import LiveOfferStrip from '../components/LiveOfferStrip';
import { useAppContext } from '../context/AppContext';
import { allAirportsData } from '../data/airportsData';
import SEO from '../components/SEO';
import PageFaqSection from '../components/PageFaqSection';
import { DispatchBookingPattern } from '../components/ContextualBgPatterns';
import DatePicker from '../components/DatePicker';
import { getEstimatedDistance } from '../data/cityDistances';
import { FLEET_SEGMENTS } from '../data/fleetSegmentsData';
import { getCarDisplayImage } from '../data/carViewImages';
import { payBookingWithRazorpay } from '../utils/razorpayCheckout';
import { loadGoogleMaps } from '../utils/googleMapsLoader';

// Totals include 5% GST exactly like the server (tax rounded, then added)
const withGst = (subtotal) => Math.round(subtotal) + Math.round(Math.round(subtotal) * 0.05);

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
 Edit: ({ className = "w-3.5 h-3.5 text-slate-400" }) => (
 <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.75}>
 <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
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
  outstation_roundtrip: 'Round-trip intercity cab travel with fixed daily km allowances, doorstep pickup, and verified driver.',
  airport_transfer: 'Airport pickups and drops at one flat fare up to 50 km or 2 hours, planned around your flight, with no surge.',
  local_hourly: 'Book a car + driver by the hour for shopping, meetings, or errands within your city. Driver stays on standby.',
};

const airportList = allAirportsData.map((a) => `${a.city} (${a.code}) — ${a.name}`);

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

// City packages: up to 8 hours, up to 12 hours, or the full day
const hourlyPackages = [
 { id: '8hr80km', label: 'Up to 8 Hours / 80 KM', hours: 8, km: 80, desc: 'A working day in the city' },
 { id: '12hr120km', label: 'Up to 12 Hours / 120 KM', hours: 12, km: 120, desc: 'Weddings, events and late evenings' },
 { id: 'fullday300km', label: 'Full Day / 300 KM', hours: 24, km: 300, desc: 'The whole day, with room for more stops' }
];

const TIME_SLOTS = [
 '12:00 AM', '12:30 AM', '01:00 AM', '01:30 AM', '02:00 AM', '02:30 AM', '03:00 AM', '03:30 AM',
 '04:00 AM', '04:30 AM', '05:00 AM', '05:30 AM', '06:00 AM', '06:30 AM', '07:00 AM', '07:30 AM',
 '08:00 AM', '08:30 AM', '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
 '12:00 PM', '12:30 PM', '01:00 PM', '01:16 PM', '01:30 PM', '02:00 PM', '02:30 PM', '03:00 PM',
 '03:30 PM', '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM', '06:00 PM', '06:30 PM', '07:00 PM',
 '07:30 PM', '08:00 PM', '08:30 PM', '09:00 PM', '09:30 PM', '10:00 PM', '10:30 PM', '11:00 PM', '11:30 PM'
];


const Booking = () => {
 const [searchParams] = useSearchParams();
 const navigate = useNavigate();
 const { cars, currency, user, validateCoupon, axios, token, setShowLogin } = useAppContext();

  const incomingService = searchParams.get('serviceType');
  const resolvedService = (incomingService === 'outstation_oneway' || incomingService === 'outstation_roundtrip')
    ? 'outstation_roundtrip'
    : (incomingService || 'outstation_roundtrip');
  const [serviceType, setServiceType] = useState(resolvedService);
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

 const [fromCity, setFromCity] = useState(searchParams.get('pickupLocation') || searchParams.get('from') || 'Delhi NCR');
 const [toCity, setToCity] = useState(searchParams.get('dropLocation') || searchParams.get('to') || 'Dehradun');
 const [pickupAddress, setPickupAddress] = useState(''); // exact doorstep address for outstation
 const fromCityInputRef = useRef(null);
 const toCityInputRef = useRef(null);
 const pickupAddressInputRef = useRef(null);

 const [hourlyCity, setHourlyCity] = useState(searchParams.get('pickupLocation') || 'Dehradun');
 const [hourlyAddress, setHourlyAddress] = useState(''); // exact address for hourly
 const hourlyAddressInputRef = useRef(null);

 // Synchronize state when URL search parameters change
 useEffect(() => {
   const pickup = searchParams.get('pickupLocation') || searchParams.get('from');
   if (pickup) {
     setFromCity(pickup);
     setHourlyCity(pickup);
   }
   const drop = searchParams.get('dropLocation') || searchParams.get('to');
   if (drop) {
     setToCity(drop);
   }
   const incomingService = searchParams.get('serviceType');
   if (incomingService) {
     const resolved = (incomingService === 'outstation_oneway' || incomingService === 'outstation_roundtrip')
       ? 'outstation_roundtrip'
       : incomingService;
     setServiceType(resolved);
   }
   const pDate = searchParams.get('pickupDate') || searchParams.get('date');
   if (pDate) setPickupDate(pDate);
   const rDate = searchParams.get('returnDate');
   if (rDate) setReturnDate(rDate);
   const pTime = searchParams.get('pickupTime');
   if (pTime) setPickupTime(pTime);
 }, [searchParams]);

  // Step 2 Quick Edit Address & Passenger Form Google Maps input refs
  const step2FromCityRef = useRef(null);
  const step2ToCityRef = useRef(null);
  const step2PickupAddressRef = useRef(null);
  const step2CityAddressRef = useRef(null);
  const step2HourlyCityRef = useRef(null);
  const step2HourlyAddressRef = useRef(null);
  const step2ContactPickupRef = useRef(null);

 const hasIncomingSearchParams = Boolean(
 searchParams.get('pickupLocation') || searchParams.get('dropLocation') ||
 searchParams.get('airport') || searchParams.get('packageId') ||
 searchParams.get('pickupDate') || searchParams.get('date')
 );
 const [isEditingRoute, setIsEditingRoute] = useState(!hasIncomingSearchParams);
  const handleSwapCities = () => {
    const prevFrom = fromCity;
    const prevTo = toCity;
    setFromCity(prevTo);
    setToCity(prevFrom);
    if (prevTo && prevFrom) {
      calculateGoogleRoadDistance(prevTo, prevFrom);
    }
  };


 // Real-time Google Distance Matrix road distance in KM
 const [googleDistanceKm, setGoogleDistanceKm] = useState(null);

 // Calculate driving distance via Google Maps Distance Matrix API
 const calculateGoogleRoadDistance = useCallback((origin, destination) => {
 if (!origin || !destination) return;
 if (!window.google?.maps?.DistanceMatrixService) return;

 try {
 const service = new window.google.maps.DistanceMatrixService();
 service.getDistanceMatrix(
 {
 origins: [origin],
 destinations: [destination],
 travelMode: window.google.maps.TravelMode.DRIVING,
 unitSystem: window.google.maps.UnitSystem.METRIC,
 },
 (response, status) => {
 if (status === 'OK' && response?.rows?.[0]?.elements?.[0]?.status === 'OK') {
 const distanceMeters = response.rows[0].elements[0].distance.value;
 const km = Math.round(distanceMeters / 1000);
 if (km > 0) {
 setGoogleDistanceKm(km);
 }
 }
 }
 );
 } catch (err) {
 console.warn('Google Distance Matrix error:', err);
 }
 }, []);

 // Quick GPS Geolocation helper using Google Maps Geocoder
 const handleDetectGps = (setterCallback, inputRef, id = 'booking-gps') => {
 if (navigator.geolocation) {
 toast.loading('Detecting GPS location...', { id });
 navigator.geolocation.getCurrentPosition(
 (pos) => {
 const { latitude, longitude } = pos.coords;
 if (window.google?.maps?.Geocoder) {
 const geocoder = new window.google.maps.Geocoder();
 geocoder.geocode({ location: { lat: latitude, lng: longitude } }, (results, status) => {
 if (status === 'OK' && results?.[0]?.formatted_address) {
 const addr = results[0].formatted_address;
 setterCallback(addr);
 if (inputRef?.current) inputRef.current.value = addr;
 toast.success('Location detected via Google Maps!', { id });
 } else {
 setterCallback('Current GPS Location');
 toast.success('GPS coordinates saved!', { id });
 }
 });
 } else {
 setterCallback('Current GPS Location');
 toast.success('GPS coordinates saved!', { id });
 }
 },
 (err) => {
 console.warn('GPS error:', err.message);
 toast.error('Location permission denied or unavailable', { id });
 },
 { timeout: 10000, enableHighAccuracy: true }
 );
 } else {
 toast.error('Geolocation not supported by browser', { id });
 }
 };

 // Google Places Autocomplete for ALL pickup and drop inputs
 useEffect(() => {
 const instances = [];

 const attachAutocomplete = (ref, onPlaceSelected) => {
 if (!ref.current || !window.google?.maps?.places) return;
 try {
 const auto = new window.google.maps.places.Autocomplete(ref.current, {
 componentRestrictions: { country: 'in' },
 fields: ['formatted_address', 'geometry', 'name', 'address_components']
 });
 auto.addListener('place_changed', () => {
 const place = auto.getPlace();
 const address = place.formatted_address || place.name || ref.current?.value;
 if (address) {
 onPlaceSelected(address, place);
 }
 });
 instances.push(auto);
 } catch (err) {
 console.warn('Places autocomplete attach error:', err);
 }
 };

 const initAllAutocomplete = () => {
    // 1. Airport address
    attachAutocomplete(cityAddressInputRef, (addr) => setCityAddress(addr));

    // 2. Outstation from city / pickup
    attachAutocomplete(fromCityInputRef, (addr) => {
      setFromCity(addr);
      if (toCity) calculateGoogleRoadDistance(addr, toCity);
    });

    // 3. Outstation to destination / drop
    attachAutocomplete(toCityInputRef, (addr) => {
      setToCity(addr);
      if (fromCity) calculateGoogleRoadDistance(fromCity, addr);
    });

    // 4. Exact doorstep pickup address: No Google Places attached! Free-text input for house/flat numbers.

    // 5. Hourly pickup address
    attachAutocomplete(hourlyAddressInputRef, (addr) => setHourlyAddress(addr));

    // 6. Step 2 Quick Edit Pickup City
    attachAutocomplete(step2FromCityRef, (addr) => {
      setFromCity(addr);
      if (toCity) calculateGoogleRoadDistance(addr, toCity);
    });

    // 7. Step 2 Quick Edit Destination City
    attachAutocomplete(step2ToCityRef, (addr) => {
      setToCity(addr);
      if (fromCity) calculateGoogleRoadDistance(fromCity, addr);
    });

    // 8. Step 2 Quick Edit Doorstep Pickup Address
    attachAutocomplete(step2PickupAddressRef, (addr) => {
      setPickupAddress(addr);
    });

    // 9. Step 2 Quick Edit Airport Address
    attachAutocomplete(step2CityAddressRef, (addr) => {
      setCityAddress(addr);
    });

    // 10. Step 2 Quick Edit Hourly Address
    attachAutocomplete(step2HourlyAddressRef, (addr) => {
      setHourlyAddress(addr);
    });

    // 11. Step 2 Passenger Contact Form Doorstep Address
    attachAutocomplete(step2ContactPickupRef, (addr) => {
      setPickupAddress(addr);
    });
  };

  if (window.google?.maps?.places) {
    initAllAutocomplete();
  } else {
    loadGoogleMaps().then(() => initAllAutocomplete()).catch(() => {});
    let count = 0;
 const interval = setInterval(() => {
 count++;
 if (window.google?.maps?.places) {
 clearInterval(interval);
 initAllAutocomplete();
 } else if (count > 20) {
 clearInterval(interval);
 }
 }, 300);
 return () => clearInterval(interval);
 }

 return () => {
 instances.forEach((inst) => {
 if (window.google?.maps?.event) {
 window.google.maps.event.clearInstanceListeners(inst);
 }
 });
 };
 }, [serviceType, airportTripType, isEditingRoute, fromCity, toCity, calculateGoogleRoadDistance]);

 // Try calculating Google Distance Matrix on initial load or change of route
 useEffect(() => {
 if (fromCity && toCity && (serviceType === 'outstation_oneway' || serviceType === 'outstation_roundtrip')) {
 calculateGoogleRoadDistance(fromCity, toCity);
 }
 }, [fromCity, toCity, serviceType, calculateGoogleRoadDistance]);

 const matchedPkg = hourlyPackages.find(p => p.id === searchParams.get('packageId')) || hourlyPackages[0];
  const [selectedPackage, setSelectedPackage] = useState(matchedPkg);

  const todayStr = new Date().toISOString().split('T')[0];
  const tomorrowStr = new Date(Date.now() + 86400000).toISOString().split('T')[0];
  const [pickupDate, setPickupDate] = useState(searchParams.get('pickupDate') || searchParams.get('date') || todayStr);
  const [returnDate, setReturnDate] = useState(
    searchParams.get('returnDate') ||
    (serviceType === 'outstation_roundtrip' ? tomorrowStr : todayStr)
  );
  const [pickupTime, setPickupTime] = useState(searchParams.get('pickupTime') || searchParams.get('time') || '10:00 AM');
  const [dropTime, setDropTime] = useState(searchParams.get('dropTime') || '08:00 PM');
  const hasConsumedInitialTierRef = useRef(false);

  // Passenger count
  const [passengerCount, setPassengerCount] = useState(parseInt(searchParams.get('passengers') || '1', 10));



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

 const totalTripDays = useMemo(() => {
  if (pickupDate && returnDate) {
    const pStr = String(pickupDate).split('T')[0];
    const rStr = String(returnDate).split('T')[0];
    if (pStr === rStr) return 1;
    const p = new Date(pStr);
    const r = new Date(rStr);
    const diff = Math.round((r.getTime() - p.getTime()) / (1000 * 60 * 60 * 24)) + 1;
    return Math.max(1, diff);
  }
  return 1;
 }, [pickupDate, returnDate]);

 const initialStep = searchParams.get('step') === '2' ? 2 : 1;
 const [step, setStep] = useState(initialStep);
 const [isEditingAddressInStep2, setIsEditingAddressInStep2] = useState(false);

 // History-synchronized step navigation so browser Back button does not leave the page
 const goToStep = useCallback((newStep, replace = false) => {
   setStep(newStep);
   try {
     const url = new URL(window.location.href);
     if (newStep === 2) {
       url.searchParams.set('step', '2');
       if (replace) {
         window.history.replaceState({ step: 2 }, '', url.toString());
       } else {
         window.history.pushState({ step: 2 }, '', url.toString());
       }
     } else {
       url.searchParams.delete('step');
       if (replace) {
         window.history.replaceState({ step: 1 }, '', url.toString());
       } else {
         window.history.pushState({ step: 1 }, '', url.toString());
       }
     }
   } catch (e) {
     // Fallback if browser history API is unavailable
   }
 }, []);

 // Listen for browser/phone Back & Forward buttons
 useEffect(() => {
   const handlePopState = () => {
     const params = new URLSearchParams(window.location.search);
     const stepInUrl = params.get('step');
     if (stepInUrl === '2') {
       setStep(2);
     } else {
       setStep(1);
     }
   };
   window.addEventListener('popstate', handlePopState);
   return () => window.removeEventListener('popstate', handlePopState);
 }, []);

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
 const [flightNote, setFlightNote] = useState('');
 const [driverNotes, setDriverNotes] = useState('');
 const [couponCode, setCouponCode] = useState('');
 const [appliedCoupon, setAppliedCoupon] = useState(null);
 const [paymentPlan, setPaymentPlan] = useState('partial'); // 'partial' (20% advance token) or 'full' (100% online)
 const [selectedGateway, setSelectedGateway] = useState('razorpay');
 const [isSubmitting, setIsSubmitting] = useState(false);

 useEffect(() => {
 if (user) {
 setCustomerName((prev) => prev || user.name || '');
 setCustomerPhone((prev) => prev || user.phone || '');
 setCustomerEmail((prev) => prev || user.email || '');
 }
 }, [user]);

  const incomingTierParam = searchParams.get('tier') || searchParams.get('segment');
 const incomingCarId = searchParams.get('carId');
 const incomingMode = searchParams.get('mode');

 // Booking Mode: 'category' (8 guaranteed segments) vs 'individual' (exact fleet model)
 const [bookingMode, setBookingMode] = useState(incomingMode || (incomingCarId ? 'individual' : 'category'));
 const [selectedSegmentFilter, setSelectedSegmentFilter] = useState('all');
 const [carSearchQuery, setCarSearchQuery] = useState('');
 const [selectedTier, setSelectedTier] = useState(null);

 // Dynamic road distance calculation using Google Distance Matrix with fallback matrix
 const estimatedDistance = useMemo(() => {
    if (serviceType.startsWith('outstation')) {
      if (googleDistanceKm && googleDistanceKm > 0) {
        return googleDistanceKm;
      }
      return getEstimatedDistance(fromCity, toCity);
    }
    return 40;
  }, [serviceType, fromCity, toCity, googleDistanceKm]);

  // Helper to parse date and time strings accurately
  const parseDateTime = (dateStr, timeStr) => {
    if (!dateStr) return new Date();
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return new Date();
    if (!timeStr) return d;

    const match = timeStr.trim().match(/^(\d{1,2}):(\d{2})(?:\s*(AM|PM))?$/i);
    if (match) {
      let hours = parseInt(match[1], 10);
      const minutes = parseInt(match[2], 10);
      const meridiem = match[3]?.toUpperCase();

      if (meridiem === 'PM' && hours < 12) hours += 12;
      if (meridiem === 'AM' && hours === 12) hours = 0;

      d.setHours(hours, minutes, 0, 0);
    }
    return d;
  };

  // Unified price calculator for any vehicle across all service types
  const calculateCarPrice = useCallback((car) => {
    if (!car) return 2985;
    if (serviceType === 'airport_transfer') {
      return car.airport_base_price || 2985;
    }
    if (serviceType.startsWith('outstation')) {
      const rawOneWayKm = estimatedDistance || 0;
      const roadTripKm = rawOneWayKm * 2;
      const totalKmWithGarage = roadTripKm + 30; // Standard 30 km operational garage-to-garage travel
      const days = totalTripDays;
      const dailyIncludedKm = car.outstation_included_km || 300;
      const minChargedKm = days * dailyIncludedKm;
      const billableKm = Math.max(totalKmWithGarage, minChargedKm);
      const rate = car.extra_km_rate || car.pricePerKm || 18;
      const da = (car.driver_allowance_day || 500) * days;
      const base = (car.outstation_base_price || 5400) * days;
      const extraKmFare = billableKm > minChargedKm ? (billableKm - minChargedKm) * rate : 0;

      // 2-Hour Garage Buffer Duration Logic:
      // Standard duty allowance is (days * 12) + 2 hours garage buffer (1 hr pickup + 1 hr drop)
      let extraHourCharges = 0;
      if (pickupDate && pickupTime) {
        try {
          const startDt = parseDateTime(pickupDate, pickupTime);
          const endDt = parseDateTime(returnDate || pickupDate, dropTime || '08:00 PM');
          const tripHours = Math.max(0, (endDt.getTime() - startDt.getTime()) / (1000 * 60 * 60));
          const allowedHours = (days * 12) + 2;
          if (tripHours > allowedHours) {
            const extraHrs = Math.ceil(tripHours - allowedHours);
            extraHourCharges = extraHrs * (car.extra_hour_rate || 240);
          }
        } catch (e) {
          // ignore parse errors
        }
      }

      return withGst(base + extraKmFare + da + extraHourCharges);
    }
    if (serviceType === 'local_hourly') {
      const h = selectedPackage?.hours || 8;
      if (h <= 4) return withGst(Math.round((car.city_base_price_1 || 2800) * 0.65));
      if (h <= 8) return withGst(car.city_base_price_1 || 2800);
      if (h <= 10) return withGst(car.city_base_price_2 || 3640);
      if (h <= 12) return withGst(car.city_base_price_3 || 4480);
      return withGst(car.city_full_day_price || 5400);
    }
    return car.pricePerDay || car.city_full_day_price || 4999;
  }, [serviceType, estimatedDistance, totalTripDays, pickupDate, returnDate, todayStr, pickupTime, dropTime, selectedPackage?.hours]);

  // Canonical 8 GoRido Segments Definition with Dynamic Lowest-Price Resolution
  const vehicleTiers = useMemo(() => {
    const list = [...cars];

    // Find the car with the lowest price for a given segment across the entire active fleet
    const resolveSegmentCars = (segId, fallbackMatch) => {
      let matched = list.filter((c) => c.segment === segId);
      if (matched.length === 0 && fallbackMatch) {
        matched = list.filter(fallbackMatch);
      }
      if (matched.length === 0) matched = [list[0]].filter(Boolean);

      let bestCar = matched[0] || null;
      let minPrice = Infinity;
      matched.forEach((c) => {
        const p = calculateCarPrice(c);
        if (p < minPrice) {
          minPrice = p;
          bestCar = c;
        }
      });
      return {
        car: bestCar,
        minPrice: isFinite(minPrice) ? minPrice : 2985,
        availableFleetCount: matched.length
      };
    };

    const std = resolveSegmentCars('standard', (c) => c.category?.toLowerCase() === 'sedan' || c.model?.toLowerCase().includes('dzire'));
    const prem = resolveSegmentCars('premium', (c) => c.category?.toLowerCase() === 'suv' || c.name?.toLowerCase().includes('innova') || c.name?.toLowerCase().includes('fortuner'));
    const exec = resolveSegmentCars('executive-luxury', (c) => c.category?.toLowerCase() === 'luxury' || c.name?.toLowerCase().includes('mercedes') || c.name?.toLowerCase().includes('bmw'));
    const midLux = resolveSegmentCars('mid-luxury', (c) => c.name?.toLowerCase().includes('defender') || c.name?.toLowerCase().includes('range rover'));
    const ultraLux = resolveSegmentCars('ultra-luxury', (c) => c.name?.toLowerCase().includes('rolls royce') || c.name?.toLowerCase().includes('bentley') || c.name?.toLowerCase().includes('lexus'));
    const van = resolveSegmentCars('luxury-van', (c) => c.name?.toLowerCase().includes('vellfire') || c.name?.toLowerCase().includes('v class') || c.name?.toLowerCase().includes('urbania'));
    const coach = resolveSegmentCars('luxury-coach', (c) => c.name?.toLowerCase().includes('volvo') || c.name?.toLowerCase().includes('scania') || c.category?.toLowerCase().includes('bus'));
    const ev = resolveSegmentCars('electric-ev', (c) => c.name?.toLowerCase().includes('byd') || c.name?.toLowerCase().includes('eqs') || c.name?.toLowerCase().includes('i7'));

    const tiers = [
      {
        tierId: 'standard',
        name: 'Sedan',
        models: 'Amaze, City, Ciaz, Dzire or equivalent',
        seats: '4+1 seats',
        maxSeats: 4,
        luggage: '2-3 bags',
        ac: 'AC',
        badge: 'Economy · Best Value',
        badgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200 ',
        car: std.car,
        getPrice: () => std.minPrice,
        inclusions: 'Most booked: upto 4 Passengers and luggage',
        availableFleetCount: std.availableFleetCount
      },
      {
        tierId: 'premium',
        name: 'SUV / MUV',
        models: 'Fortuner, Camry, Kia Carnival, Hycross or equivalent',
        seats: '6+1 / 7+1 seats',
        maxSeats: 7,
        luggage: '4-5 bags',
        ac: 'AC with rear vents',
        badge: 'Spacious',
        badgeColor: 'bg-blue-50 text-blue-700 border-blue-200 ',
        car: prem.car,
        getPrice: () => prem.minPrice,
        inclusions: 'Extra legroom and boot space for family road trips',
        availableFleetCount: prem.availableFleetCount
      },
      {
        tierId: 'electric-ev',
        name: 'Electric Car',
        models: 'BYD EV, BMW i4 / i7 / iX, Mercedes EQS S or equivalent',
        seats: '4+1 seats',
        maxSeats: 5,
        luggage: '3 bags',
        ac: 'AC',
        badge: 'Electric',
        badgeColor: 'bg-green-50 text-green-700 border-green-200 ',
        car: ev.car,
        getPrice: () => ev.minPrice,
        inclusions: 'Quiet, zero-emission rides within city range',
        availableFleetCount: ev.availableFleetCount
      },
      {
        tierId: 'luxury-van',
        name: 'Van / Tempo Traveller',
        models: 'Mercedes V Class, Toyota Vellfire, MG M9 or equivalent',
        seats: '7-15 passengers',
        maxSeats: 15,
        luggage: '6-10 bags',
        ac: 'Roof AC',
        badge: 'Group Travel',
        badgeColor: 'bg-teal-50 text-teal-800 border-teal-200 ',
        car: van.car,
        getPrice: () => van.minPrice,
        inclusions: 'One vehicle for the whole group',
        availableFleetCount: van.availableFleetCount
      },
      {
        tierId: 'luxury-coach',
        name: 'Bus / Coach',
        models: 'Mercedes, Scania, Volvo Coaches or equivalent',
        seats: '20-55 passengers',
        maxSeats: 55,
        luggage: '25+ bags',
        ac: 'AC',
        badge: 'Big Groups',
        badgeColor: 'bg-sky-50 text-sky-800 border-sky-200 ',
        car: coach.car,
        getPrice: () => coach.minPrice,
        inclusions: 'Weddings, tours and company outings',
        availableFleetCount: coach.availableFleetCount
      },
      {
        tierId: 'executive-luxury',
        name: 'Premium Sedan / SUV',
        models: 'Mercedes S/E Class, GLE/GLS, BMW X7/X5 or equivalent',
        seats: '4+1 seats',
        maxSeats: 5,
        luggage: '3 bags',
        ac: 'Climate control',
        badge: 'Premium',
        badgeColor: 'bg-purple-50 text-purple-700 border-purple-200 ',
        car: exec.car,
        getPrice: () => exec.minPrice,
        inclusions: 'Business trips and special occasions',
        availableFleetCount: exec.availableFleetCount
      },
      {
        tierId: 'mid-luxury',
        name: 'Luxury Sedan / SUV',
        models: 'Maybach, Range Rovers, G Wagon, Defender or equivalent',
        seats: '4+1 seats',
        maxSeats: 5,
        luggage: '4 bags',
        ac: 'Climate control',
        badge: 'Luxury',
        badgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200 ',
        car: midLux.car,
        getPrice: () => midLux.minPrice,
        inclusions: 'Weddings and events',
        availableFleetCount: midLux.availableFleetCount
      },
      {
        tierId: 'ultra-luxury',
        name: 'Ultra Luxury Sedan / SUV',
        models: 'Rolls Royce, Lexus LX570, Bentley or equivalent',
        seats: '4+1 seats',
        maxSeats: 4,
        luggage: '3-4 bags',
        ac: 'Climate control',
        badge: 'Ultra Luxury',
        badgeColor: 'bg-amber-50 text-amber-800 border-amber-300 ',
        car: ultraLux.car,
        getPrice: () => ultraLux.minPrice,
        inclusions: 'On request, subject to availability',
        availableFleetCount: ultraLux.availableFleetCount
      }
    ];

    return tiers;
  }, [cars, calculateCarPrice]);

  // Sort and prioritize vehicle tiers dynamically based on passenger count so fitting cars appear first
  const sortedVehicleTiers = useMemo(() => {
    return [...vehicleTiers].sort((a, b) => {
      const aSeats = a.maxSeats || 4;
      const bSeats = b.maxSeats || 4;
      const aFits = passengerCount <= aSeats;
      const bFits = passengerCount <= bSeats;

      // Prioritize tiers that fit the requested passenger count
      if (aFits && !bFits) return -1;
      if (!aFits && bFits) return 1;

      // When passengerCount >= 5, prioritize tiers matching group size
      if (aFits && bFits && passengerCount >= 5) {
        if (passengerCount >= 16) {
          if (a.tierId === 'luxury-coach') return -1;
          if (b.tierId === 'luxury-coach') return 1;
        } else if (passengerCount >= 8) {
          if (a.tierId === 'luxury-van') return -1;
          if (b.tierId === 'luxury-van') return 1;
        } else {
          if (a.tierId === 'premium') return -1;
          if (b.tierId === 'premium') return 1;
        }
      }

      return 0;
    });
  }, [vehicleTiers, passengerCount]);

  // Auto-switch selectedTier if customer increases passenger count beyond current tier capacity
  useEffect(() => {
    if (bookingMode === 'category' && selectedTier) {
      if (passengerCount > (selectedTier.maxSeats || 4)) {
        const fittingTier = sortedVehicleTiers.find((t) => passengerCount <= (t.maxSeats || 4));
        if (fittingTier) {
          setSelectedTier(fittingTier);
          setSelectedCar(fittingTier.car || cars[0]);
          const live = liveFares[fittingTier.tierId];
          if (serviceType === 'airport_transfer' && live?.fareBreakdown) {
            setCalculatedFare(live.fareBreakdown.totalPayable);
            setSelectedFareBreakdown(live.fareBreakdown);
          } else {
            setCalculatedFare(fittingTier.getPrice());
          }
          toast.info(`Updated to "${fittingTier.name}" to comfortably seat ${passengerCount} passengers.`, { id: 'passenger-auto-switch' });
        }
      }
    }
  }, [passengerCount, sortedVehicleTiers, bookingMode, selectedTier, cars, liveFares, serviceType]);

 // Fetch real airport transfer fare breakdown from backend for all vehicle tiers
 const fetchLiveAirportFares = useCallback(async () => {
 if (serviceType !== 'airport_transfer' || !selectedAirport || cars.length === 0) {
 setLiveFares({});
 return;
 }
 setLiveFaresLoading(true);
 try {
 const results = await Promise.all(
 vehicleTiers.map(async ({ tierId, car }) => {
 if (!car?._id) return { id: tierId, data: null };
 try {
 const { data } = await axios.post('/api/pricing/calculate-airport', {
 carId: car._id,
 tripSubtype: airportTripType,
 airportName: selectedAirport,
 extraKm: Number(extraKm) || 0,
 couponCode: appliedCoupon?.code || couponCode || ''
 });
 return { id: tierId, data: data?.success ? data : null };
 } catch (err) {
 console.warn(`Airport fare calc failed for ${tierId}:`, err);
 return { id: tierId, data: null };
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
 }, [serviceType, selectedAirport, airportTripType, cars, vehicleTiers, extraKm, appliedCoupon?.code, couponCode, axios]);

 useEffect(() => {
 fetchLiveAirportFares();
 }, [fetchLiveAirportFares]);

 // Resolve incoming search params & pre-selection
  useEffect(() => {
    if (cars.length > 0 && vehicleTiers.length > 0 && !hasConsumedInitialTierRef.current) {
      hasConsumedInitialTierRef.current = true;
 // 1. Check for incoming tier
 if (incomingTierParam) {
 // Handle legacy alias mappings
 let mappedTierId = incomingTierParam;
 if (mappedTierId === 'sedan') mappedTierId = 'standard';
 else if (mappedTierId === 'suv' || mappedTierId === 'innova') mappedTierId = 'premium';
 else if (mappedTierId === 'luxury') mappedTierId = 'executive-luxury';

 const matchedTier = vehicleTiers.find((t) => t.tierId === mappedTierId || t.tierId === incomingTierParam);
 if (matchedTier) {
 setSelectedTier(matchedTier);
 setSelectedCar(matchedTier.car || cars[0]);
 setBookingMode('category');
 const live = liveFares[matchedTier.tierId];
 if (serviceType === 'airport_transfer' && live?.fareBreakdown) {
 setCalculatedFare(live.fareBreakdown.totalPayable);
 setSelectedFareBreakdown(live.fareBreakdown);
 } else {
 setCalculatedFare(matchedTier.getPrice());
 }
 goToStep(2, true);
 return;
 }
 }

  // 2. Check for incoming specific car
  if (incomingCarId) {
    const found = cars.find((c) => c._id === incomingCarId);
    if (found) {
      setSelectedCar(found);
      setBookingMode('individual');
      setSelectedTier(null);
      setCalculatedFare(calculateCarPrice(found));
      goToStep(2, true);
      return;
    }
  }

  // 3. Fallback default
  if (!selectedCar) {
    const defaultEconomy = (passengerCount >= 8 ? cars.find((c) => (c.seating_capacity || 4) >= 8) : passengerCount >= 5 ? cars.find((c) => (c.seating_capacity || 4) >= 6) : null) || cars.find((c) => c.segment === 'standard') || cars.find((c) => c.model?.toLowerCase().includes('dzire')) || cars[0];
    setSelectedCar(defaultEconomy);
  }
}
}, [cars, incomingTierParam, incomingCarId, vehicleTiers, calculateCarPrice, liveFares, serviceType, passengerCount]);

  // Keep category tier fare breakdown synchronized when live fares changes
  useEffect(() => {
    if (bookingMode === 'category' && serviceType === 'airport_transfer' && selectedTier && Object.keys(liveFares).length > 0) {
      const live = liveFares[selectedTier.tierId];
      if (live?.fareBreakdown) {
        setSelectedFareBreakdown(live.fareBreakdown);
        setCalculatedFare(live.fareBreakdown.totalPayable);
      }
    }
  }, [liveFares, selectedTier, bookingMode, serviceType]);

  // Keep individual car fare & itemized breakdown synchronized with backend calculation
  useEffect(() => {
    if (bookingMode !== 'individual' || !selectedCar?._id) return;

    let isMounted = true;
    const fetchIndividualBreakdown = async () => {
      try {
        if (serviceType === 'airport_transfer') {
          if (!selectedAirport) {
            setCalculatedFare(selectedCar.airport_base_price || 2985);
            return;
          }
          const { data } = await axios.post('/api/pricing/calculate-airport', {
            carId: selectedCar._id,
            tripSubtype: airportTripType,
            airportName: selectedAirport,
            extraKm: Number(extraKm) || 0,
            couponCode: appliedCoupon?.code || couponCode || ''
          });
          if (isMounted && data?.success && data.fareBreakdown) {
            setSelectedFareBreakdown(data.fareBreakdown);
            setCalculatedFare(data.fareBreakdown.totalPayable);
          }
        } else {
          const { data } = await axios.post('/api/pricing/calculate', {
            carId: selectedCar._id,
            serviceType,
            distanceKm: estimatedDistance,
            packageHours: selectedPackage?.hours || 8,
            pickupDate,
            returnDate,
            pickupTime,
            dropTime,
            couponCode: appliedCoupon?.code || couponCode || ''
          });
          if (isMounted && data?.success) {
            setSelectedFareBreakdown({
              baseFare: data.basePrice,
              extraKmCharges: data.extraKmCharges,
              perKmRate: data.perKmRate,
              includedKm: data.includedKm,
              includedHours: data.includedHours,
              durationCharges: data.durationCharges,
              driverAllowance: data.driverAllowance,
              nightCharges: data.nightCharges,
              tollCharges: data.tollCharges,
              parkingCharges: data.parkingCharges,
              permitCharges: data.permitCharges,
              taxAmount: data.taxAmount,
              subtotal: data.subtotal,
              discount: data.discountAmount,
              totalPayable: data.totalPrice,
              inclusions: data.inclusions,
              exclusions: data.exclusions
            });
            setCalculatedFare(data.totalPrice);
          }
        }
      } catch (err) {
        console.warn('Error syncing individual car breakdown:', err);
        if (isMounted) {
          setCalculatedFare(calculateCarPrice(selectedCar));
        }
      }
    };

    fetchIndividualBreakdown();
    return () => { isMounted = false; };
  }, [
    bookingMode,
    selectedCar?._id,
    serviceType,
    selectedAirport,
    airportTripType,
    extraKm,
    selectedPackage?.hours,
    estimatedDistance,
    pickupDate,
    returnDate,
    pickupTime,
    dropTime,
    appliedCoupon?.code,
    couponCode,
    calculateCarPrice,
    axios
  ]);

  const validateAddressesFilled = () => {
    if (serviceType === 'airport_transfer') {
      if (!cityAddress || !cityAddress.trim()) {
        toast.error('Please enter your pickup or drop address using Google Maps');
        setIsEditingRoute(true);
        setTimeout(() => cityAddressInputRef.current?.focus(), 150);
        return false;
      }
    } else if (serviceType === 'outstation_oneway' || serviceType === 'outstation_roundtrip') {
      if (!fromCity || !fromCity.trim()) {
        toast.error('Please enter your pickup city or address using Google Maps');
        setIsEditingRoute(true);
        setTimeout(() => fromCityInputRef.current?.focus(), 150);
        return false;
      }
      if (!toCity || !toCity.trim()) {
        toast.error('Please enter your destination drop city using Google Maps');
        setIsEditingRoute(true);
        setTimeout(() => toCityInputRef.current?.focus(), 150);
        return false;
      }
    } else if (serviceType === 'local_hourly') {
      if (!hourlyAddress || !hourlyAddress.trim()) {
        toast.error('Please enter your pickup address / landmark using Google Maps');
        setIsEditingRoute(true);
        setTimeout(() => hourlyAddressInputRef.current?.focus(), 150);
        return false;
      }
    }
    return true;
  };

  const handleSelectTier = (tier) => {
    if (!validateAddressesFilled()) return;

    if (passengerCount > (tier.maxSeats || 4)) {
      toast.error(`"${tier.name}" accommodates up to ${tier.maxSeats || 4} passengers. Please select a tier suitable for ${passengerCount} passengers like ${passengerCount <= 7 ? 'SUV / MUV' : 'Luxury Van or Coach'}.`);
      return;
    }
    setSelectedTier(tier);
    setSelectedCar(tier.car || cars[0]);
    setBookingMode('category');
    const live = liveFares[tier.tierId];
    if (serviceType === 'airport_transfer' && live?.fareBreakdown) {
      setCalculatedFare(live.fareBreakdown.totalPayable);
      setSelectedFareBreakdown(live.fareBreakdown);
    } else {
      setCalculatedFare(tier.getPrice());
      setSelectedFareBreakdown(null);
    }
    goToStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Persist selected car and booking draft in sessionStorage so user never loses state on refresh
  useEffect(() => {
    try {
      if (selectedCar) {
        const draft = {
          selectedCarId: selectedCar._id,
          selectedCar,
          selectedTierId: selectedTier?.tierId || null,
          bookingMode,
          serviceType,
          fromCity,
          toCity,
          pickupAddress,
          cityAddress,
          hourlyCity,
          hourlyAddress,
          pickupDate,
          pickupTime,
        };
        sessionStorage.setItem('gorido_booking_draft', JSON.stringify(draft));
      }
    } catch {
      // ignore storage errors
    }
  }, [selectedCar, selectedTier, bookingMode, serviceType, fromCity, toCity, pickupAddress, cityAddress, hourlyCity, hourlyAddress, pickupDate, pickupTime]);

  // Restore draft if user refreshes without query params
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem('gorido_booking_draft');
      if (raw && !selectedCar && !searchParams.get('carId') && !searchParams.get('tier')) {
        const draft = JSON.parse(raw);
        if (draft.selectedCar) {
          setSelectedCar(draft.selectedCar);
          if (draft.bookingMode) setBookingMode(draft.bookingMode);
          if (draft.fromCity && !searchParams.get('from') && !searchParams.get('pickupLocation')) setFromCity(draft.fromCity);
          if (draft.toCity && !searchParams.get('to') && !searchParams.get('dropLocation')) setToCity(draft.toCity);
          if (draft.pickupAddress) setPickupAddress(draft.pickupAddress);
          if (draft.cityAddress) setCityAddress(draft.cityAddress);
          if (draft.hourlyCity) setHourlyCity(draft.hourlyCity);
          if (draft.hourlyAddress) setHourlyAddress(draft.hourlyAddress);
        }
      }
    } catch {
      // ignore
    }
  }, []);


  const handleSelectIndividualCar = (car) => {
    if (!validateAddressesFilled()) return;

    const seats = car.seating_capacity || 4;
    if (passengerCount > seats) {
      toast.error(`"${car.name || `${car.brand} ${car.model}`}" seats up to ${seats} passengers. Please choose an SUV, Van or Coach for ${passengerCount} passengers.`);
      return;
    }

    setSelectedCar(car);
    setSelectedTier(null);
    setBookingMode('individual');
    setCalculatedFare(calculateCarPrice(car));
    setSelectedFareBreakdown(null);
    goToStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 1-Click Resume: Continue to Step 2 with currently chosen car without having to scroll and pick again
  const handleContinueWithSelectedCar = () => {
    if (!selectedCar) return;
    if (!validateAddressesFilled()) return;

    if (bookingMode === 'category' && selectedTier) {
      if (passengerCount > (selectedTier.maxSeats || 4)) {
        toast.error(`"${selectedTier.name}" accommodates up to ${selectedTier.maxSeats || 4} passengers. Please select a larger vehicle.`);
        return;
      }
      const live = liveFares[selectedTier.tierId];
      if (serviceType === 'airport_transfer' && live?.fareBreakdown) {
        setCalculatedFare(live.fareBreakdown.totalPayable);
        setSelectedFareBreakdown(live.fareBreakdown);
      } else {
        setCalculatedFare(selectedTier.getPrice());
        setSelectedFareBreakdown(null);
      }
    } else if (selectedCar) {
      const seats = selectedCar.seating_capacity || 4;
      if (passengerCount > seats) {
        toast.error(`"${selectedCar.name || selectedCar.model}" accommodates up to ${seats} passengers. Please select a larger vehicle for ${passengerCount} passengers.`);
        return;
      }
      setCalculatedFare(calculateCarPrice(selectedCar));
      setSelectedFareBreakdown(null);
    }
    goToStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredFleetCars = useMemo(() => {
    const list = cars.filter((c) => {
      const matchSegment = selectedSegmentFilter === 'all' || c.segment === selectedSegmentFilter;
      const q = carSearchQuery.toLowerCase().trim();
      const matchSearch = !q || (c.name || '').toLowerCase().includes(q) || (c.brand || '').toLowerCase().includes(q) || (c.model || '').toLowerCase().includes(q) || (c.category || '').toLowerCase().includes(q);
      return matchSegment && matchSearch;
    });

    if (passengerCount > 4) {
      return [...list].sort((a, b) => {
        const aSeats = a.seating_capacity || 4;
        const bSeats = b.seating_capacity || 4;
        const aFits = passengerCount <= aSeats;
        const bFits = passengerCount <= bSeats;
        if (aFits && !bFits) return -1;
        if (!aFits && bFits) return 1;
        return 0;
      });
    }

    return list;
  }, [cars, selectedSegmentFilter, carSearchQuery, passengerCount]);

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
    else if (serviceType === 'outstation_roundtrip' || serviceType === 'outstation_oneway') tripDetails = `Outstation Round Trip ${fromCity} to ${toCity} (${pickupDate} ${pickupTime} to ${returnDate} ${dropTime})`;
    else tripDetails = `Hourly City Cab in ${hourlyCity} (${selectedPackage.label}) on ${pickupDate}`;
    const text = encodeURIComponent(`Hello GoRido!\nI want to book a cab:\n\nTrip: ${tripDetails}\nPassengers: ${passengerCount} guest(s)\n\nPlease share available drivers and confirm my booking.`);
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

  // Online payment via Razorpay checkout (UPI incl. GPay/PhonePe, cards, NetBanking)
  const handleOnlinePayment = async (bookingId) =>
    payBookingWithRazorpay({
      axios,
      bookingId,
      customer: { name: customerName, email: customerEmail, phone: customerPhone },
      onMessage: (kind, text) => (kind === 'success' ? toast.success(text) : kind === 'error' ? toast.error(text) : toast(text, { icon: 'ℹ️' })),
    });

  const handleConfirmBooking = async (e) => {
    e.preventDefault();

    if (!validateAddressesFilled()) return;

    if ((serviceType === 'outstation_oneway' || serviceType === 'outstation_roundtrip') && (!pickupAddress || !pickupAddress.trim())) {
      toast.error('Please enter your exact pickup address / landmark for driver pickup');
      if (step === 2) {
        setTimeout(() => step2ContactPickupRef.current?.focus(), 150);
      } else {
        setIsEditingRoute(true);
        setTimeout(() => pickupAddressInputRef.current?.focus(), 150);
      }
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
      const chosenMethod = selectedGateway;
      const chosenGateway = selectedGateway;

      const payload = {
        car: selectedCar?._id || cars[0]?._id,
        bookingMode,
        bookedSegment: selectedTier?.tierId || selectedCar?.segment || 'standard',
        bookedTierName: selectedTier?.name || (bookingMode === 'category' ? 'Standard Sedan / SUV' : `${selectedCar?.brand} ${selectedCar?.model}`),
        bookedModels: selectedTier?.models || '',
        serviceType, tripSubtype: airportTripType, airportName: selectedAirport,
        flightNumber: flightNumber || 'N/A',
        pickupLocation: pickupLoc, dropLocation: dropLoc,
        pickupDate, returnDate: serviceType === 'outstation_roundtrip' ? returnDate : pickupDate,
        pickupTime, dropTime, passengerCount,
        distanceKm: serviceType.startsWith('outstation') ? (Number(estimatedDistance) || 0) : undefined,
        packageHours: serviceType === 'local_hourly' ? (selectedPackage?.hours || 8) : undefined,
        customerName, customerPhone, customerEmail: customerEmail || 'guest@gorido.in',
        isTraveller: true,
        passengerDetails: { name: customerName, phone: customerPhone, email: customerEmail },
        additionalRequirements: driverNotes,
        paymentMethod: chosenMethod,
        paymentGateway: chosenGateway,
        paymentOption: paymentPlan,
        price: finalPrice, couponCode: appliedCoupon?.code || '',
        extraKm: Number(extraKm) || 0
      };

      const { data } = await axios.post('/api/bookings/create', payload);
      if (!data.success) { toast.error(data.message || 'Failed to confirm booking'); setIsSubmitting(false); return; }

      const bookingId = data.bookingId;

      await handleOnlinePayment(bookingId);
      navigate(`/booking-confirmation/${bookingId}`);
    } catch (err) {
      console.error('Booking submission error:', err);
      toast.error(err.response?.data?.message || err.message || 'Network error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Flight number -> date and time (works when the server has a flight-data key; otherwise stays manual)
  const handleFlightLookup = async () => {
    if (!flightNumber.trim()) return;
    const hit = await lookupFlightTimes(axios, flightNumber, pickupDate, airportTripType === 'airport_drop' ? 'drop' : 'pickup');
    if (!hit) return;
    // Round up to the next half hour slot the form offers (never past 11:30 PM)
    const [hh, mm] = hit.time.split(':').map(Number);
    const mins = Math.min(23 * 60 + 30, Math.ceil((hh * 60 + mm) / 30) * 30);
    const h24 = Math.floor(mins / 60);
    const slot = `${String(h24 % 12 || 12).padStart(2, '0')}:${mins % 60 === 0 ? '00' : '30'} ${h24 >= 12 ? 'PM' : 'AM'}`;
    setPickupDate(hit.date);
    setPickupTime(slot);
    setFlightNote(`${hit.label}. Date and time filled in.`);
  };

  const confirmBtnText = () => {
    if (isSubmitting) return 'Opening secure payment...';
    const total = getFinalPrice();
    if (paymentPlan === 'partial') {
      const advance = total > 500 ? Math.max(500, Math.round(total * 0.20)) : total;
      return `Pay 20% Advance (${currency}${advance.toLocaleString('en-IN')}) • Confirm Cab →`;
    }
    return `Pay Full Online (${currency}${total.toLocaleString('en-IN')}) • Confirm Cab →`;
  };

 return (
 <main className="relative overflow-hidden min-h-screen bg-[#F8FAFC] pt-6 sm:pt-8 pb-24 sm:pb-12 px-3 sm:px-6 lg:px-8 transition-colors duration-200">
 <DispatchBookingPattern />
 <SEO
 title="Book a Cab Online: Outstation, Airport Taxi & Hourly | GoRido Premium Cabs"
 description="Book airport cabs, outstation round-trip cabs, and hourly rentals with a transparent fare that is locked once you confirm your reservation."
 />

 <div className="max-w-6xl mx-auto space-y-5">

 {/* Real offer countdown and booking count (hidden when there is nothing real to show) */}
 <LiveOfferStrip className="rounded-2xl overflow-hidden" />

 {/* Top Trust & Assistance Banner */}
 <div className="bg-white border border-slate-200/80 rounded-2xl p-3.5 sm:p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm shadow-xs transition-colors">
 <div className="flex items-center gap-2 text-slate-700 font-normal">
 <Icons.Shield className="w-4 h-4 text-emerald-600 shrink-0" />
 <span>
 <span className="font-semibold text-slate-800 ">Clear fares:</span> per-km rate + driver allowance, tolls at actuals
 </span>
 </div>
 <div className="flex items-center gap-2 shrink-0">
 <a href={getWhatsAppBookingLink()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl shadow-xs transition">
 <Icons.WhatsApp className="w-3.5 h-3.5 text-white" />
 <span>Instant WhatsApp Support</span>
 </a>
 </div>
 </div>

        {/* Stepper Indicator */}
        <div className="flex items-center justify-center gap-2 sm:gap-4 text-xs font-medium">
          <div onClick={() => goToStep(1)} className={`flex items-center gap-2 cursor-pointer transition px-3.5 py-1.5 rounded-full ${step === 1 ? 'bg-primary text-white font-semibold' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
            <span className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center text-[10px]">1</span>
            <span>Select Route & Cab</span>
          </div>
          <span className="text-slate-300 "><Icons.ArrowRight className="w-3 h-3 text-slate-300 " /></span>
          <div
            onClick={() => {
              if (selectedCar) {
                handleContinueWithSelectedCar();
              }
            }}
            className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full transition ${step === 2 ? 'bg-primary text-white font-semibold' : selectedCar ? 'bg-slate-100 hover:bg-teal-50 text-slate-700 cursor-pointer border border-teal-200/60' : 'bg-slate-100 text-slate-400 opacity-60'}`}
          >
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
                      {serviceType === 'airport_transfer' ? 'Airport Transfer' : serviceType === 'local_hourly' ? 'Hourly City Rental' : 'Outstation (Round-Trip)'}
                    </span>
                    <span className="text-xs text-emerald-600 font-medium flex items-center gap-1">
                      <Icons.Check className="w-3 h-3 text-emerald-600" /> Transparent Per-KM Breakup
                    </span>
                  </div>
                  <div className="text-base sm:text-lg font-bold text-slate-800 flex items-center gap-2 flex-wrap">
                    {serviceType === 'airport_transfer' ? <span>{airportTripType === 'airport_pickup' ? `${selectedAirport} ➔ ${cityAddress}` : `${cityAddress} ➔ ${selectedAirport}`}</span>
                    : serviceType === 'local_hourly' ? <span>{hourlyCity} City Limits ({selectedPackage.label})</span>
                    : <span>{fromCity} ➔ {toCity} (Round-Trip)</span>}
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
              <div className="relative bg-white rounded-3xl p-5 sm:p-7 shadow-[0_12px_40px_rgba(30,58,138,0.06)] border border-slate-200/90 overflow-hidden">
                {/* Background decorative silhouette gradient */}
                <div className="absolute right-0 top-0 w-80 h-32 bg-gradient-to-l from-blue-100/40 via-sky-50/20 to-transparent pointer-events-none rounded-tr-3xl overflow-hidden" />

                {/* Top Header Row */}
                <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => navigate(-1)}
                      className="w-10 h-10 rounded-full bg-slate-100/90 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition border border-slate-200/80 shadow-2xs cursor-pointer shrink-0"
                      title="Go back"
                    >
                      <svg className="w-5 h-5 text-slate-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.25}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                      </svg>
                    </button>
                    <div className="w-10 h-10 rounded-2xl bg-blue-600/10 text-blue-600 flex items-center justify-center shrink-0">
                      <Car className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-none">
                        Configure Trip Details
                      </h1>
                      <p className="text-xs sm:text-sm text-slate-500 font-normal mt-1">
                        Set your journey details and choose your preferences
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 self-start sm:self-auto">
                    <div className="bg-emerald-50/90 border border-emerald-200/90 px-3.5 py-1.5 rounded-full flex items-center gap-2 shadow-2xs">
                      <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                      <div>
                        <div className="text-[11px] font-bold text-slate-900 leading-none">Trusted & Secure</div>
                        <div className="text-[9px] text-slate-500 font-medium">Your ride, our priority</div>
                      </div>
                    </div>
                    {hasIncomingSearchParams && (
                      <button
                        type="button"
                        onClick={() => setIsEditingRoute(false)}
                        className="px-3 py-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-xl transition cursor-pointer"
                      >
                        Hide & Keep Current Fares ➔
                      </button>
                    )}
                  </div>
                </div>

                {/* Service Type Selection Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 sm:gap-3 mb-4">
                  {[
                    { id: 'outstation_roundtrip', label: 'Outstation (Round-Trip)', subtitle: 'Chauffeur stays with you', badge: 'Most Popular' },
                    { id: 'airport_transfer', label: 'Airport Transfer', subtitle: '50 km & 2 hrs included', badge: 'Convenient' },
                    { id: 'local_hourly', label: 'Hourly City Cab', subtitle: 'Flexible multiple stops', badge: 'Flexible' }
                  ].map((tab) => {
                    const isSelected = serviceType === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setServiceType(tab.id)}
                        className={`relative w-full px-3.5 py-2.5 rounded-xl text-left border transition-all cursor-pointer ${
                          isSelected
                            ? 'border-blue-600 bg-blue-50/40 shadow-xs ring-1 ring-blue-600/30'
                            : 'border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50/50'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="font-bold text-xs sm:text-sm text-slate-900 leading-tight">
                            {tab.label}
                          </div>
                          <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0 ${
                            isSelected ? 'bg-blue-600 text-white shadow-2xs' : 'bg-slate-100 text-slate-600'
                          }`}>
                            {tab.badge}
                          </span>
                        </div>
                        <div className="text-[11px] text-slate-500 font-normal mt-0.5">
                          {tab.subtitle}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Dynamic Trip Input Forms */}
                <div className="space-y-4 pt-1">

                  {/* AIRPORT FORM */}
                  {serviceType === 'airport_transfer' && (
                    <div className="space-y-3.5">
                      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4">
                        {/* 1. TRIP TYPE */}
                        <div className="sm:col-span-3 bg-white rounded-2xl p-3.5 sm:p-4 border border-slate-200/90 shadow-2xs focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-600/15 transition">
                          <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-500 mb-1">
                            TRIP TYPE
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
                        <div className="sm:col-span-5 bg-white rounded-2xl p-3.5 sm:p-4 border border-slate-200/90 shadow-2xs focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-600/15 transition">
                          <div className="flex items-center justify-between mb-1.5">
                            <div className="flex items-center gap-1.5">
                              <MapPin className="w-3.5 h-3.5 text-blue-600" />
                              <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-600">
                                {airportTripType === 'airport_drop' ? 'PICKUP ADDRESS' : 'DROP ADDRESS'} <span className="text-red-500">*</span>
                              </label>
                            </div>
                            <span className="text-[10px] font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">Google Places</span>
                          </div>
                          <div className="relative flex items-center">
                            <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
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
                              className="w-full bg-slate-50/70 border border-slate-200 rounded-xl pl-9 pr-14 py-2 text-xs sm:text-sm font-semibold text-slate-800 outline-none focus:bg-white focus:border-blue-500 transition placeholder:text-slate-400 placeholder:font-normal"
                            />
                            <div className="absolute right-2 flex items-center gap-1">
                              {cityAddress && (
                                <button
                                  type="button"
                                  onClick={() => setCityAddress('')}
                                  className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                                  title="Clear address"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              )}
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
                                className="p-1 text-blue-600 hover:text-blue-700 cursor-pointer"
                              >
                                <LocateFixed className="w-4 h-4 shrink-0" />
                              </button>
                            </div>
                          </div>
                        </div>

                        {/* 3. AIRPORT / TERMINAL */}
                        <div className="sm:col-span-4 bg-white rounded-2xl p-3.5 sm:p-4 border border-slate-200/90 shadow-2xs focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-600/15 transition relative" ref={bookingAirportRef}>
                          <label className="block text-[10px] font-extrabold tracking-wider uppercase text-slate-600 mb-1.5 flex items-center gap-1.5">
                            <LucidePlane className="w-3.5 h-3.5 text-blue-600" />
                            <span>AIRPORT / TERMINAL <span className="text-red-500">*</span></span>
                          </label>
                          <div
                            className="bg-slate-50/70 border border-slate-200 rounded-xl px-3 py-2 flex items-center justify-between cursor-pointer select-none"
                            style={airportOpen ? { borderColor: '#2563eb', backgroundColor: '#ffffff', boxShadow: '0 0 0 2px rgba(37,99,235,0.15)' } : {}}
                            onClick={() => { setAirportOpen((o) => !o); setAirportSearch(''); }}
                          >
                            <span className="text-xs sm:text-sm font-semibold text-slate-800 truncate mr-2">
                              {selectedAirport || 'Select airport / terminal'}
                            </span>
                            <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-200 ${airportOpen ? 'rotate-180' : ''}`} />
                          </div>

                          {airportOpen && (
                            <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-2xl shadow-xl z-50 overflow-hidden">
                              <div className="flex items-center gap-2 px-3.5 py-2.5 border-b border-slate-100">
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
                              <ul className="max-h-52 overflow-y-auto py-1">
                                {filteredBookingAirports.length > 0 ? filteredBookingAirports.map((apt) => (
                                  <li
                                    key={apt}
                                    className={`px-4 py-2.5 text-xs sm:text-sm cursor-pointer hover:bg-blue-50 hover:text-blue-600 transition-colors ${
                                      apt === selectedAirport ? 'bg-blue-50 text-blue-600 font-bold' : 'text-slate-700'
                                    }`}
                                    onClick={() => { setSelectedAirport(apt); setAirportOpen(false); setAirportSearch(''); }}
                                  >
                                    {apt}
                                  </li>
                                )) : (
                                  <li className="px-4 py-3 text-xs text-slate-500 text-center">No airports found</li>
                                )}
                              </ul>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* OUTSTATION / INTERCITY FORM */}
                  {(serviceType === 'outstation_oneway' || serviceType === 'outstation_roundtrip') && (
                    <div className="space-y-4">
                      {/* Dual Pickup & Drop Destination Cards with Central Swap */}
                      <div className="relative grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                        {/* 1. PICKUP CITY / LOCATION */}
                        <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-slate-200/90 shadow-2xs hover:border-blue-400 focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-600/15 transition">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <div className="w-7 h-7 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                                <MapPin className="w-4 h-4 text-blue-600" />
                              </div>
                              <label className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600">
                                PICKUP CITY / LOCATION <span className="text-red-500">*</span>
                              </label>
                            </div>
                            <span className="text-[10px] font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">Google Places</span>
                          </div>
                          
                          <div className="relative flex items-center">
                            <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
                            <input
                              ref={fromCityInputRef}
                              type="text"
                              value={fromCity}
                              onChange={(e) => setFromCity(e.target.value)}
                              placeholder="Enter pickup city, airport, or locality..."
                              autoComplete="off"
                              className="w-full bg-slate-50/70 border border-slate-200 rounded-xl pl-9 pr-14 py-2 text-xs sm:text-sm font-semibold text-slate-800 outline-none focus:bg-white focus:border-blue-500 transition placeholder:text-slate-400 placeholder:font-normal"
                              required
                            />
                            <div className="absolute right-2 flex items-center gap-1">
                              {fromCity && (
                                <button
                                  type="button"
                                  onClick={() => setFromCity('')}
                                  className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                                  title="Clear pickup"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => handleDetectGps(setFromCity, fromCityInputRef, 'from-gps')}
                                title="Detect current location"
                                className="p-1 text-blue-600 hover:text-blue-700 cursor-pointer"
                              >
                                <LocateFixed className="w-4 h-4 shrink-0" />
                              </button>
                            </div>
                          </div>

                          <div className="mt-2 flex items-center gap-1.5 text-[11px] text-blue-600 font-medium">
                            <MapPin className="w-3 h-3 text-blue-500 shrink-0" />
                            <span>Selected: <strong className="text-slate-800">{fromCity || 'None'}</strong></span>
                          </div>
                        </div>

                        {/* Swap Button (Desktop Centered) */}
                        <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                          <button
                            type="button"
                            onClick={handleSwapCities}
                            title="Swap Pickup & Destination Cities"
                            className="w-10 h-10 rounded-full bg-white border border-slate-200/90 shadow-md hover:shadow-lg hover:border-blue-500 text-slate-600 hover:text-blue-600 flex items-center justify-center transition-all duration-200 active:rotate-180 cursor-pointer"
                          >
                            <ArrowLeftRight className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Mobile Swap Button */}
                        <div className="flex md:hidden justify-center -my-1 z-10">
                          <button
                            type="button"
                            onClick={handleSwapCities}
                            title="Swap Pickup & Destination Cities"
                            className="inline-flex items-center gap-1.5 px-3 py-1 bg-white border border-slate-200 rounded-full shadow-xs text-xs font-semibold text-slate-600 active:scale-95 cursor-pointer"
                          >
                            <ArrowLeftRight className="w-3.5 h-3.5 text-blue-600" />
                            <span>Swap Cities</span>
                          </button>
                        </div>

                        {/* 2. DROP DESTINATION CITY */}
                        <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-slate-200/90 shadow-2xs hover:border-blue-400 focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-600/15 transition">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <div className="w-7 h-7 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                                <MapPin className="w-4 h-4 text-blue-600" />
                              </div>
                              <label className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600">
                                DROP DESTINATION CITY <span className="text-red-500">*</span>
                              </label>
                            </div>
                            <span className="text-[10px] font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">Google Places</span>
                          </div>
                          
                          <div className="relative flex items-center">
                            <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
                            <input
                              ref={toCityInputRef}
                              type="text"
                              value={toCity}
                              onChange={(e) => setToCity(e.target.value)}
                              placeholder="Enter destination city, hill station, hotel..."
                              autoComplete="off"
                              className="w-full bg-slate-50/70 border border-slate-200 rounded-xl pl-9 pr-10 py-2 text-xs sm:text-sm font-semibold text-slate-800 outline-none focus:bg-white focus:border-blue-500 transition placeholder:text-slate-400 placeholder:font-normal"
                              required
                            />
                            {toCity && (
                              <button
                                type="button"
                                onClick={() => setToCity('')}
                                className="absolute right-3 p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                                title="Clear destination"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>

                          <div className="mt-2 flex items-center gap-1.5 text-[11px] text-blue-600 font-medium">
                            <MapPin className="w-3 h-3 text-blue-500 shrink-0" />
                            <span>Selected: <strong className="text-slate-800">{toCity || 'None'}</strong></span>
                          </div>
                        </div>
                      </div>

                      {/* 3. EXACT PICKUP ADDRESS / DOORSTEP LANDMARK */}
                      <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-slate-200/90 shadow-2xs hover:border-blue-400 focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-600/15 transition">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                          <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                              <MapPin className="w-4 h-4 text-blue-600" />
                            </div>
                            <label className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600">
                              EXACT PICKUP ADDRESS / DOORSTEP LANDMARK <span className="text-red-500">*</span>
                            </label>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleDetectGps(setPickupAddress, pickupAddressInputRef, 'exact-pickup-gps')}
                              className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1 cursor-pointer transition hover:underline"
                            >
                              <LocateFixed className="w-3.5 h-3.5" />
                              <span>Use Current Location</span>
                            </button>
                            <span className="text-[10px] font-semibold text-blue-700 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-md">
                              Doorstep / Flat No.
                            </span>
                          </div>
                        </div>

                        <div className="relative flex items-center">
                          <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
                          <input
                            ref={pickupAddressInputRef}
                            type="text"
                            value={pickupAddress}
                            onChange={(e) => setPickupAddress(e.target.value)}
                            placeholder="e.g. Flat 402 Tower B, Near Metro Pillar 54, House No. 12"
                            autoComplete="off"
                            className="w-full bg-slate-50/70 border border-slate-200 rounded-xl pl-9 pr-10 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 outline-none focus:bg-white focus:border-blue-500 transition placeholder:text-slate-400 placeholder:font-normal"
                            required
                          />
                          {pickupAddress && (
                            <button
                              type="button"
                              onClick={() => setPickupAddress('')}
                              className="absolute right-3 p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                              title="Clear address"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>

                      {/* 4. ESTIMATED ROAD ROUTE STRIP */}
                      {estimatedDistance > 0 && (
                        <div className="bg-sky-50/90 border border-sky-100 rounded-xl px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-2xs">
                          <div className="flex items-center gap-2.5 text-xs text-slate-700 font-medium">
                            <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center shrink-0">
                              <Navigation className="w-3.5 h-3.5 text-white" />
                            </div>
                            <span>
                              Estimated Road Route: <strong className="text-slate-900 font-bold">{fromCity}</strong> ➔ <strong className="text-slate-900 font-bold">{toCity}</strong>
                            </span>
                          </div>
                          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 bg-white/90 border border-blue-200/70 px-3 py-1 rounded-lg self-start sm:self-auto shadow-2xs">
                            <svg className="w-3.5 h-3.5 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                            </svg>
                            <span>{estimatedDistance} KM {googleDistanceKm ? '(Google Maps Verified)' : '(Highway Matrix)'}</span>
                            <ArrowRight className="w-3 h-3 text-blue-600" />
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* HOURLY FORM */}
                  {serviceType === 'local_hourly' && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                        <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-slate-200/90 shadow-2xs focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-600/15 transition">
                          <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-600 mb-1.5 flex items-center gap-1.5">
                            <Building2 className="w-3.5 h-3.5 text-blue-600" />
                            <span>CITY FOR RENTAL <span className="text-red-500">*</span></span>
                          </label>
                          <div className="relative">
                            <select
                              value={hourlyCity}
                              onChange={(e) => setHourlyCity(e.target.value)}
                              className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold text-slate-800 outline-none focus:bg-white focus:border-blue-500 cursor-pointer appearance-none pr-7"
                            >
                              {popularCities.map((c) => <option key={c} value={c}>{c}</option>)}
                            </select>
                            <ChevronDown className="w-3.5 h-3.5 text-slate-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          </div>
                        </div>

                        <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-slate-200/90 shadow-2xs focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-600/15 transition">
                          <div className="flex items-center justify-between mb-1.5">
                            <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
                              <MapPin className="w-3.5 h-3.5 text-blue-600" />
                              <span>PICKUP ADDRESS / LANDMARK <span className="text-red-500">*</span></span>
                            </label>
                            <span className="text-[10px] font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">Google Places</span>
                          </div>
                          <div className="relative flex items-center">
                            <Search className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
                            <input
                              ref={hourlyAddressInputRef}
                              type="text"
                              value={hourlyAddress}
                              onChange={(e) => setHourlyAddress(e.target.value)}
                              placeholder="Search hotel, office, home address or landmark..."
                              autoComplete="off"
                              className="w-full bg-slate-50/70 border border-slate-200 rounded-xl pl-9 pr-14 py-2 text-xs sm:text-sm font-semibold text-slate-800 outline-none focus:bg-white focus:border-blue-500 transition placeholder:text-slate-400 placeholder:font-normal"
                              required
                            />
                            <div className="absolute right-2 flex items-center gap-1">
                              {hourlyAddress && (
                                <button
                                  type="button"
                                  onClick={() => setHourlyAddress('')}
                                  className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                                  title="Clear address"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => handleDetectGps(setHourlyAddress, hourlyAddressInputRef, 'hourly-gps')}
                                title="Detect current location"
                                className="p-1 text-blue-600 hover:text-blue-700 cursor-pointer"
                              >
                                <LocateFixed className="w-4 h-4 shrink-0" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Duration Packages */}
                      <div className="space-y-1.5">
                        <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-600">Select Duration Package</label>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          {hourlyPackages.map((pkg) => {
                            const isPkg = selectedPackage.id === pkg.id;
                            return (
                              <button
                                key={pkg.id}
                                type="button"
                                onClick={() => setSelectedPackage(pkg)}
                                className={`p-3.5 rounded-2xl border-2 text-left transition cursor-pointer flex flex-col justify-between ${
                                  isPkg
                                    ? 'border-blue-600 bg-blue-50/30 ring-4 ring-blue-600/10 shadow-xs'
                                    : 'border-slate-200/90 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                                }`}
                              >
                                <div className="font-bold text-xs sm:text-sm text-slate-900">{pkg.label}</div>
                                <div className="text-[11px] text-slate-500 mt-1 font-normal">{pkg.desc}</div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* 5. DATES & TIMES (4-COLUMN RESPONSIVE GRID) */}
                  {serviceType === 'outstation_roundtrip' ? (
                    <div className="space-y-3 pt-1">
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        {/* 1. PICKUP DATE */}
                        <div className="bg-white rounded-2xl p-3 border border-slate-200/90 shadow-2xs focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-600/15">
                          <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-600 mb-1 flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-blue-600" />
                            <span>PICKUP DATE <span className="text-red-500">*</span></span>
                          </label>
                          <div className="bg-slate-50/70 border border-slate-200 rounded-xl px-2.5 py-1.5 focus-within:bg-white focus-within:border-blue-500 transition">
                            <DatePicker value={pickupDate} onChange={setPickupDate} min={todayStr} />
                          </div>
                        </div>

                        {/* 2. RETURN DATE */}
                        <div className="bg-white rounded-2xl p-3 border border-slate-200/90 shadow-2xs focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-600/15">
                          <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-600 mb-1 flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-blue-600" />
                            <span>RETURN DATE <span className="text-red-500">*</span></span>
                          </label>
                          <div className="bg-slate-50/70 border border-slate-200 rounded-xl px-2.5 py-1.5 focus-within:bg-white focus-within:border-blue-500 transition">
                            <DatePicker value={returnDate} onChange={setReturnDate} min={pickupDate || todayStr} />
                          </div>
                        </div>

                        {/* 3. PICKUP TIME */}
                        <div className="bg-white rounded-2xl p-3 border border-slate-200/90 shadow-2xs focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-600/15">
                          <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-600 mb-1 flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-blue-600" />
                            <span>PICKUP TIME</span>
                          </label>
                          <div className="relative">
                            <select
                              value={pickupTime}
                              onChange={(e) => setPickupTime(e.target.value)}
                              className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-2.5 py-2 text-xs font-bold text-slate-800 outline-none focus:bg-white focus:border-blue-500 cursor-pointer appearance-none pr-7"
                            >
                              {TIME_SLOTS.map((t) => <option key={t} value={t}>{t}</option>)}
                            </select>
                            <ChevronDown className="w-3.5 h-3.5 text-slate-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          </div>
                        </div>

                        {/* 4. RETURN / DROP TIME */}
                        <div className="bg-white rounded-2xl p-3 border border-slate-200/90 shadow-2xs focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-600/15">
                          <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-600 mb-1 flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5 text-blue-600" />
                            <span>RETURN / DROP TIME</span>
                          </label>
                          <div className="relative">
                            <select
                              value={dropTime}
                              onChange={(e) => setDropTime(e.target.value)}
                              className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-2.5 py-2 text-xs font-bold text-slate-800 outline-none focus:bg-white focus:border-blue-500 cursor-pointer appearance-none pr-7"
                            >
                              {TIME_SLOTS.map((t) => <option key={t} value={t}>{t}</option>)}
                            </select>
                            <ChevronDown className="w-3.5 h-3.5 text-slate-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          </div>
                        </div>
                      </div>

                      {/* Quick Duration Presets */}
                      <div className="flex items-center gap-2 flex-wrap pt-1 text-xs">
                        <div className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-500 mr-1">
                          <Clock className="w-3.5 h-3.5 text-blue-600" />
                          <span>QUICK DURATION:</span>
                        </div>
                        {[
                          { label: "Same Day", days: 1 },
                          { label: "2 Days (Weekend)", days: 2 },
                          { label: "3 Days", days: 3 },
                          { label: "4 Days", days: 4 },
                          { label: "5 Days", days: 5 },
                        ].map((preset) => {
                          const isActive = totalTripDays === preset.days;
                          return (
                            <button
                              key={preset.days}
                              type="button"
                              onClick={() => {
                                const p = new Date(pickupDate || todayStr);
                                p.setDate(p.getDate() + preset.days - 1);
                                setReturnDate(p.toISOString().split("T")[0]);
                              }}
                              className={`px-3 py-1.5 rounded-full text-xs font-bold transition border cursor-pointer ${
                                isActive
                                  ? "bg-blue-600 text-white border-blue-600 shadow-sm shadow-blue-600/20"
                                  : "bg-white text-slate-700 border-slate-200 hover:border-blue-400 hover:bg-blue-50/40"
                              }`}
                            >
                              {preset.label}
                            </button>
                          );
                        })}
                      </div>

                      {/* Smart Multi-day Route Notice */}
                      {((estimatedDistance * 2) > 300 || estimatedDistance > 150) && (!returnDate || returnDate === pickupDate) && (
                        <div className="p-3 bg-amber-50 border border-amber-200/90 rounded-2xl text-xs text-amber-900 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-2xs">
                          <div className="flex items-center gap-2">
                            <span className="text-sm">🗓️</span>
                            <span>
                              <strong>Multi-Day Route Notice:</strong> For a ~{estimatedDistance * 2} KM round-trip, typical commercial regulations suggest at least <strong>{Math.ceil((estimatedDistance * 2) / 300)} days</strong>. Please update your Return Date.
                            </span>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              const p = new Date(pickupDate || todayStr);
                              const daysNeeded = Math.ceil((estimatedDistance * 2) / 300);
                              p.setDate(p.getDate() + daysNeeded - 1);
                              setReturnDate(p.toISOString().split('T')[0]);
                            }}
                            className="px-3.5 py-1.5 bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xs rounded-xl shrink-0 cursor-pointer self-start sm:self-center shadow-xs"
                          >
                            Set {Math.ceil((estimatedDistance * 2) / 300)} Days
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                      <div className="bg-white rounded-2xl p-3 border border-slate-200/90 shadow-2xs focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-600/15">
                        <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-600 mb-1 flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-blue-600" />
                          <span>PICKUP DATE <span className="text-red-500">*</span></span>
                        </label>
                        <div className="bg-slate-50/70 border border-slate-200 rounded-xl px-2.5 py-1.5 focus-within:bg-white focus-within:border-blue-500 transition">
                          <DatePicker value={pickupDate} onChange={setPickupDate} min={todayStr} />
                        </div>
                      </div>
                      <div className="bg-white rounded-2xl p-3 border border-slate-200/90 shadow-2xs focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-600/15">
                        <label className="block text-[10px] font-extrabold uppercase tracking-wider text-slate-600 mb-1 flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-blue-600" />
                          <span>PICKUP TIME <span className="text-red-500">*</span></span>
                        </label>
                        <div className="relative">
                          <select
                            value={pickupTime}
                            onChange={(e) => setPickupTime(e.target.value)}
                            className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-2.5 py-2 text-xs font-bold text-slate-800 outline-none focus:bg-white focus:border-blue-500 cursor-pointer appearance-none pr-7"
                          >
                            {TIME_SLOTS.map((t) => <option key={t} value={t}>{t}</option>)}
                          </select>
                          <ChevronDown className="w-3.5 h-3.5 text-slate-500 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* 6. PASSENGER COUNT SELECTOR */}
                  <div className="pt-2 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Users className="w-4 h-4 text-blue-600" />
                        <span className="text-xs font-bold text-slate-800">How many passengers?</span>
                      </div>
                      <span className="text-[11px] font-bold text-blue-600 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-100">
                        {passengerCount} {passengerCount === 1 ? 'Passenger' : 'Passengers'}
                      </span>
                    </div>

                    {/* Standard passenger counts (1 to 7) */}
                    <div className="flex items-center gap-2 flex-wrap">
                      {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                        <button
                          key={n}
                          type="button"
                          onClick={() => setPassengerCount(n)}
                          className={`w-9 h-9 rounded-full text-xs font-bold transition cursor-pointer border flex items-center justify-center ${
                            passengerCount === n
                              ? 'bg-blue-600 text-white border-blue-600 shadow-sm shadow-blue-600/25 ring-2 ring-blue-600/20'
                              : 'bg-white text-slate-700 border-slate-200 hover:border-blue-400 hover:bg-slate-50'
                          }`}
                        >
                          {n}
                        </button>
                      ))}

                      {/* Group Travel Chips for larger parties (8+) */}
                      {[
                        { label: '8–12 (Tempo)', count: 10, min: 8, max: 12 },
                        { label: '13–17 (Urbania)', count: 15, min: 13, max: 17 },
                        { label: '18–26 (Mini Coach)', count: 22, min: 18, max: 26 },
                        { label: '27+ (Luxury Bus)', count: 35, min: 27, max: 55 }
                      ].map((grp) => {
                        const isSelected = passengerCount >= grp.min && passengerCount <= grp.max;
                        return (
                          <button
                            key={grp.label}
                            type="button"
                            onClick={() => setPassengerCount(grp.count)}
                            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer border ${
                              isSelected
                                ? 'bg-blue-600 text-white border-blue-600 shadow-sm shadow-blue-600/25'
                                : 'bg-white text-slate-700 border-slate-200 hover:border-blue-400 hover:bg-blue-50/40'
                            }`}
                          >
                            {grp.label}
                          </button>
                        );
                      })}

                      {/* Precise Stepper for custom counts */}
                      <div className="inline-flex items-center bg-slate-100 rounded-full p-0.5 border border-slate-200 ml-auto">
                        <button
                          type="button"
                          onClick={() => setPassengerCount((p) => Math.max(1, p - 1))}
                          disabled={passengerCount <= 1}
                          className="w-7 h-7 rounded-full bg-white text-slate-700 font-bold text-xs flex items-center justify-center disabled:opacity-40 hover:bg-slate-50 shadow-2xs cursor-pointer"
                          title="Decrease passengers"
                        >
                          -
                        </button>
                        <span className="px-2 text-xs font-bold text-slate-800 min-w-8 text-center">
                          {passengerCount}
                        </span>
                        <button
                          type="button"
                          onClick={() => setPassengerCount((p) => Math.min(55, p + 1))}
                          disabled={passengerCount >= 55}
                          className="w-7 h-7 rounded-full bg-white text-slate-700 font-bold text-xs flex items-center justify-center disabled:opacity-40 hover:bg-slate-50 shadow-2xs cursor-pointer"
                          title="Increase passengers"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Dynamic vehicle match and luggage guidance */}
                    <div className="rounded-2xl p-3 bg-blue-50/50 border border-blue-100/80 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-2xs">
                      <div className="flex items-center gap-2">
                        <span className="text-base shrink-0">
                          {passengerCount <= 4 ? '🚗' : passengerCount <= 7 ? '🚙' : passengerCount <= 15 ? '🚐' : '🚌'}
                        </span>
                        <span className="text-slate-700">
                          {passengerCount <= 4 && (
                            <><strong>Best Match: Sedan / EV</strong> (4 guests + 2-3 bags). Compact & comfortable.</>
                          )}
                          {passengerCount >= 5 && passengerCount <= 7 && (
                            <><strong className="text-blue-900">Best Match: SUV / MUV</strong> (Innova Crysta, Ertiga, Hycross, Fortuner · 6-7 guests + 4-5 bags).</>
                          )}
                          {passengerCount >= 8 && passengerCount <= 15 && (
                            <><strong className="text-teal-900">Best Match: Luxury Van / Tempo Traveller</strong> (Force Urbania, Vellfire · 8-15 guests + 8-10 bags).</>
                          )}
                          {passengerCount >= 16 && (
                            <><strong className="text-indigo-900">Best Match: Luxury Coach / Volvo Bus</strong> (20-55 guests + massive luggage bay).</>
                          )}
                        </span>
                      </div>
                      {passengerCount <= 4 && (
                        <span className="text-[10px] text-slate-500 italic shrink-0">
                          💡 4 adults with heavy luggage? Choose SUV for extra boot space.
                        </span>
                      )}
                    </div>
                  </div>

                  {/* 7. BOTTOM ROW: TRUST BADGES & PRIMARY ACTION BUTTON */}
                  <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    {/* Left Trust Badges */}
                    <div className="flex items-center gap-4 sm:gap-6 text-xs text-slate-700 font-medium">
                      <div className="flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-blue-600" />
                        <span>Safe Rides</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-blue-600" />
                        <span>Verified Drivers</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Headphones className="w-4 h-4 text-blue-600" />
                        <span>24/7 Support</span>
                      </div>
                    </div>

                    {/* Right Primary Action Button */}
                    <button
                      type="button"
                      onClick={() => {
                        if (!fromCity?.trim()) {
                          toast.error('Please enter pickup city');
                          fromCityInputRef.current?.focus();
                          return;
                        }
                        if (serviceType.startsWith('outstation') && !toCity?.trim()) {
                          toast.error('Please enter destination city');
                          toCityInputRef.current?.focus();
                          return;
                        }
                        setIsEditingRoute(false);
                      }}
                      className="px-7 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-lg shadow-blue-600/25 hover:shadow-xl hover:shadow-blue-600/35 transition cursor-pointer flex items-center justify-center gap-2 self-stretch sm:self-auto active:scale-98"
                    >
                      <span>Apply & See Updated Cabs</span>
                      <ArrowRight className="w-4 h-4 text-white" />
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

 {/* STICKY SELECTED VEHICLE RESUME BAR (Never lose your chosen car when editing address) */}
 {selectedCar && (
   <div className="sticky top-16 sm:top-20 z-20 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white rounded-2xl p-3.5 sm:p-4 shadow-xl border border-slate-700/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
     <div className="flex items-center gap-3 min-w-0">
       <div className="w-14 h-11 bg-white/10 rounded-xl p-1 border border-white/10 flex items-center justify-center shrink-0">
         <img src={getCarDisplayImage(selectedCar)} alt={selectedCar.name} className="max-h-full max-w-full object-contain" />
       </div>
       <div className="min-w-0">
         <div className="flex items-center gap-2 flex-wrap">
           <span className="text-[10px] font-bold uppercase tracking-wider text-teal-300 bg-teal-950/90 px-2 py-0.5 rounded-full border border-teal-500/40">
             Your Selected Cab
           </span>
           <h3 className="text-sm font-bold text-white truncate">
             {bookingMode === 'category' ? (selectedTier?.name || selectedCar?.segment_name || 'Category Tier Cab') : (selectedCar.name || `${selectedCar.brand} ${selectedCar.model}`)}
           </h3>
         </div>
         <div className="text-xs text-slate-300 mt-0.5 flex items-center gap-2 flex-wrap">
           <span>Fare for current route: <strong className="text-emerald-400 font-bold">{currency}{getFinalPrice().toLocaleString('en-IN')}</strong></span>
           <span className="text-slate-500 hidden sm:inline">•</span>
           <span className="text-slate-400 text-[11px] truncate hidden sm:inline">{bookingMode === 'category' ? selectedTier?.models : `${selectedCar.brand} ${selectedCar.model}`}</span>
         </div>
       </div>
     </div>
     <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
       <button
         type="button"
         onClick={() => {
           setSelectedCar(null);
           setSelectedTier(null);
           setSelectedFareBreakdown(null);
           toast.success('Cleared vehicle selection. Please choose a cab below.');
         }}
         className="px-3 py-1.5 rounded-xl text-xs font-medium text-slate-400 hover:text-white hover:bg-white/10 transition cursor-pointer"
       >
         Change Cab
       </button>
       <button
         type="button"
         onClick={handleContinueWithSelectedCar}
         className="px-4 py-2 bg-gradient-to-r from-teal-500 to-[#008ba3] hover:brightness-110 text-white rounded-xl text-xs font-bold shadow-md hover:shadow-lg transition flex items-center gap-1.5 cursor-pointer active:scale-95"
       >
         <span>Continue with this Cab ➔</span>
       </button>
     </div>
   </div>
 )}

 {/* CAB PRICE COMPARISON & SELECTION SECTION */}
 <div className="space-y-4">
 {/* Header & Booking Mode Selector */}
 <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-xs space-y-3.5">
 <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
 <div>
 <h2 className="text-base sm:text-lg font-bold text-slate-800 ">Choose Your Cab</h2>
 <p className="text-xs text-slate-500 font-normal">
 {serviceType === 'airport_transfer'
 ? 'One flat fare up to 50 km or 2 hours. Airport parking and tolls are added at actuals.'
 : serviceType.startsWith('outstation')
 ? `Estimated highway distance: ~${estimatedDistance} km. Tolls calculated transparently for the actual route.`
 : 'Transparent package fare, shown before you pay.'}
 </p>
 </div>
 <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full shrink-0 self-start sm:self-auto">
 <Icons.Check className="w-3.5 h-3.5 text-emerald-600 " /><span>Driver details 1 hr prior to the trip</span>
 </span>
 </div>

 {/* Dual Mode Switcher */}
 <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
 <div>
 <span className="text-xs font-bold text-slate-800 block">Select Booking Mode:</span>
 <span className="text-[11px] text-slate-500 ">Choose a category tier or select a specific individual fleet car</span>
 </div>
 <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200/80 ">
 <button
 type="button"
 onClick={() => setBookingMode('category')}
 className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
 bookingMode === 'category'
 ? 'bg-primary text-white shadow-xs'
 : 'text-slate-600 hover:text-slate-900 '
 }`}
 >
 By Car Type
 </button>
 <button
 type="button"
 onClick={() => setBookingMode('individual')}
 className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
 bookingMode === 'individual'
 ? 'bg-primary text-white shadow-xs'
 : 'text-slate-600 hover:text-slate-900 '
 }`}
 >
 By Car Model ({cars.length})
 </button>
 </div>
 </div>
 </div>

 {/* MODE 1: CATEGORY WISE BOOKING (8 SEGMENTS) */}
 {bookingMode === 'category' && (
 <div className="grid grid-cols-1 gap-3">
 {sortedVehicleTiers.map((tier, idx) => {
 const price = tier.getPrice();
 const isCapacityExceeded = passengerCount > (tier.maxSeats || 4);
 const isRecommended = !isCapacityExceeded && (
   (passengerCount <= 4 && tier.tierId === 'standard') ||
   (passengerCount >= 5 && passengerCount <= 7 && tier.tierId === 'premium') ||
   (passengerCount >= 8 && passengerCount <= 15 && tier.tierId === 'luxury-van') ||
   (passengerCount >= 16 && tier.tierId === 'luxury-coach')
 );
 const tierFare = liveFares[tier.tierId]?.fareBreakdown;
 const isTierSelected = selectedTier?.tierId === tier.tierId;
 return (
 <div
 key={tier.tierId}
 className={`bg-white rounded-2xl p-4 sm:p-5 border shadow-xs hover:shadow-md transition flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
 isTierSelected
 ? 'border-[#008ba3] ring-2 ring-[#008ba3]/40 bg-teal-50/20 shadow-md'
 : isCapacityExceeded
 ? 'border-slate-200 bg-slate-50/40 opacity-80'
 : isRecommended
 ? 'border-teal-400 ring-2 ring-teal-200 bg-teal-50/10'
 : 'border-slate-200/80 hover:border-primary/60 '
 }`}
 >
 <div className="flex items-center gap-4">
 <div className="w-20 h-16 sm:w-24 sm:h-18 bg-gradient-to-b from-slate-50 to-slate-100/60 rounded-xl p-1.5 border border-slate-100 flex items-center justify-center shrink-0">
 <img
 src={getCarDisplayImage(tier.car)}
 alt={tier.name}
 className="max-h-full max-w-full object-contain"
 />
 </div>
 <div>
 <div className="flex items-center gap-2 flex-wrap">
 <span className="text-[11px] font-mono font-bold text-slate-400 ">#{idx + 1}</span>
 <h3 className="text-sm sm:text-base font-bold text-slate-800 ">{tier.name}</h3>
 <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full border ${tier.badgeColor}`}>
 {tier.badge}
 </span>
 {isTierSelected && (
   <span className="text-[10px] font-bold text-teal-800 bg-teal-100 border border-teal-300 px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-2xs">
     <Icons.Check className="w-3 h-3 text-[#008ba3]" />
     Currently Selected
   </span>
 )}
 {isCapacityExceeded ? (
 <span className="text-[10px] font-bold text-rose-700 bg-rose-50 border border-rose-200 px-2.5 py-0.5 rounded-full flex items-center gap-1">
 ⚠️ Exceeds capacity (Max {tier.maxSeats || 4} guests)
 </span>
 ) : isRecommended ? (
 <span className="text-[10px] font-bold text-teal-800 bg-teal-50 border border-teal-300 px-2.5 py-0.5 rounded-full shadow-2xs">
 ★ Best Match for {passengerCount} {passengerCount === 1 ? 'Guest' : 'Guests'}
 </span>
 ) : null}
 </div>
 <p className="text-xs text-slate-500 mt-0.5 font-normal">
 Models: <span className="text-slate-700 font-medium">{tier.models}</span>
 </p>
 <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-600 mt-1.5">
 <span className="flex items-center gap-1"><Icons.Users className="w-3 h-3 text-slate-400" />{tier.seats}</span>
 <span>•</span>
 <span className="flex items-center gap-1"><Icons.Luggage className="w-3 h-3 text-slate-400" />{tier.luggage}</span>
 <span>•</span>
 <span className="flex items-center gap-1"><Icons.AC className="w-3 h-3 text-slate-400" />{tier.ac}</span>
 {tier.availableFleetCount > 0 && (
 <>
 <span>•</span>
 <span className="text-slate-400 font-normal">{tier.availableFleetCount} fleet vehicles</span>
 </>
 )}
 </div>
 <p className="text-[10px] text-emerald-600 mt-1 font-medium">{tier.inclusions}</p>
 {serviceType !== 'airport_transfer' && (
 <p className="mt-2 inline-flex items-baseline gap-1 rounded-lg bg-blue-50 border border-blue-100 px-2 py-1">
 <span className="text-sm font-extrabold text-primary">{currency}{tier.car?.extra_km_rate || tier.car?.pricePerKm || 18}/km</span>
 <span className="text-[10px] text-slate-500">{serviceType === 'local_hourly' ? 'beyond package' : '+ driver allowance'}</span>
 </p>
 )}
 </div>
 </div>

 <div className="w-full sm:w-auto flex sm:flex-col items-center sm:items-end justify-between border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100 gap-2 shrink-0">
 <div className="text-left sm:text-right">
 <span className="text-[10px] text-slate-400 font-normal uppercase tracking-wider block">
 {serviceType === 'airport_transfer' ? 'Airport fare' : serviceType === 'local_hourly' ? 'Package fare' : 'Est. total for this trip'}
 </span>
 {liveFaresLoading && serviceType === 'airport_transfer' ? (
 <div className="h-7 w-24 bg-slate-200 animate-pulse rounded-lg my-0.5 sm:ml-auto" />
 ) : (
 <div className="text-lg sm:text-xl font-bold text-slate-900 ">
 {currency}{price.toLocaleString('en-IN')}
 </div>
 )}
 <span className="text-[10px] text-emerald-600 font-medium block">
 {serviceType === 'airport_transfer' && tierFare
 ? 'Incl. GST · toll & parking itemised'
 : serviceType === 'airport_transfer' ? 'Incl. GST' : 'Incl. GST · tolls at actuals'}
 </span>
 </div>
 <button
 type="button"
 onClick={() => handleSelectTier(tier)}
 className={`px-5 py-2 text-xs font-semibold rounded-xl shadow-xs transition active:scale-95 cursor-pointer flex items-center gap-1.5 ${
 isCapacityExceeded
 ? 'bg-slate-200 hover:bg-slate-300 text-slate-600'
 : isTierSelected
 ? 'bg-emerald-600 hover:bg-emerald-700 text-white ring-2 ring-emerald-300 shadow-sm'
 : 'bg-primary hover:bg-primary-dull text-white'
 }`}
 >
 <span>{isCapacityExceeded ? `Exceeds Capacity (Max ${tier.maxSeats || 4})` : isTierSelected ? '✓ Selected (Continue ➔)' : 'Book Now'}</span>
 <Icons.ArrowRight className={`w-3.5 h-3.5 ${isCapacityExceeded ? 'text-slate-500' : 'text-white'}`} />
 </button>
 </div>
 </div>
 );
 })}
 </div>
 )}

 {/* MODE 2: INDIVIDUAL CAR BOOKING (ALL FLEET VEHICLES) */}
 {bookingMode === 'individual' && (
 <div className="space-y-3">
 {/* Segment Filter Pills & Search */}
 <div className="bg-white p-3 rounded-2xl border border-slate-200/80 shadow-xs space-y-2.5">
 <div className="flex flex-col sm:flex-row gap-2 items-center justify-between">
 <div className="relative w-full sm:w-72">
 <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
 <input
 type="text"
 value={carSearchQuery}
 onChange={(e) => setCarSearchQuery(e.target.value)}
 placeholder="Search model (e.g. Fortuner, Maybach, BMW)..."
 className="w-full bg-slate-50 border border-slate-200 text-slate-800 rounded-xl pl-8 pr-3 py-1.5 text-xs outline-none focus:border-primary placeholder:text-slate-400"
 />
 </div>
 <span className="text-[11px] text-slate-500 self-end sm:self-auto font-medium">
 Showing <strong className="text-slate-800 ">{filteredFleetCars.length}</strong> available fleet models
 </span>
 </div>

 <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs">
 {[
 { id: 'all', label: 'All Fleet' },
 { id: 'ultra-luxury', label: '1. Ultra Luxury' },
 { id: 'mid-luxury', label: '2. Mid Luxury' },
 { id: 'luxury-van', label: '3. Luxury Vans' },
 { id: 'luxury-coach', label: '4. Coaches' },
 { id: 'executive-luxury', label: '5. Executive' },
 { id: 'premium', label: '6. Premium' },
 { id: 'standard', label: '7. Standard' },
 { id: 'electric-ev', label: '8. Electric EV' }
 ].map((seg) => {
 const isSel = selectedSegmentFilter === seg.id;
 return (
 <button
 key={seg.id}
 type="button"
 onClick={() => setSelectedSegmentFilter(seg.id)}
 className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap transition cursor-pointer border ${
 isSel
 ? 'bg-primary text-white border-primary shadow-xs'
 : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300 '
 }`}
 >
 {seg.label}
 </button>
 );
 })}
 </div>
 </div>

 {/* Individual Car Cards Grid */}
 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-4">
 {filteredFleetCars.map((car) => {
 const carPrice = calculateCarPrice(car);
 const isCarSelected = bookingMode === 'individual' && selectedCar?._id === car._id;
 const seats = car.seating_capacity || 4;
 const isCapacityExceeded = passengerCount > seats;
 const isRecommended = !isCapacityExceeded && passengerCount >= 5 && seats >= passengerCount;
 return (
 <div
 key={car._id}
 className={`rounded-2xl p-4 transition flex flex-col justify-between gap-3 ${
   isCarSelected
     ? 'bg-teal-50/20 border-2 border-[#008ba3] shadow-md ring-2 ring-teal-200'
     : isCapacityExceeded
     ? 'bg-slate-50/50 border-slate-200 opacity-75'
     : isRecommended
     ? 'bg-white border-amber-300 ring-1 ring-amber-200 hover:border-amber-400 shadow-xs hover:shadow-md'
     : 'bg-white border border-slate-200/80 hover:border-primary/60 shadow-xs hover:shadow-md'
 }`}
 >
 <div>
 <div className="w-full h-36 bg-gradient-to-b from-slate-50 to-slate-100/60 rounded-2xl p-3 border border-slate-100 flex items-center justify-center overflow-hidden mb-3">
 <img
 src={getCarDisplayImage(car)}
 alt={car.name}
 className="max-h-full max-w-full object-contain hover:scale-105 transition duration-300"
 />
 </div>
 <div className="flex items-center justify-between gap-2">
 <div className="flex items-center gap-1.5 flex-wrap">
   <span className="text-[10px] font-bold uppercase tracking-wider text-primary bg-primary/10 px-2 py-0.5 rounded-md">
     {car.segment_name || car.category || 'Luxury'}
   </span>
   {isCarSelected && (
     <span className="text-[10px] font-bold text-teal-800 bg-teal-100 border border-teal-300 px-2 py-0.5 rounded-md flex items-center gap-1">
       <Icons.Check className="w-3 h-3 text-[#008ba3]" />
       Selected
     </span>
   )}
   {isCapacityExceeded ? (
     <span className="text-[10px] font-bold text-rose-700 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded-md">
       ⚠️ Max {seats} seats
     </span>
   ) : isRecommended ? (
     <span className="text-[10px] font-bold text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md">
       ★ Fits {passengerCount} guests
     </span>
   ) : null}
 </div>
 <span className="text-[10px] text-slate-400 font-mono">
 {car.brand}
 </span>
 </div>
 <h3 className="text-sm font-bold text-slate-800 mt-1 line-clamp-1">
 {car.name || `${car.brand} ${car.model}`}
 </h3>
 <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500 mt-2">
 <span className="flex items-center gap-1">
 <Icons.Users className="w-3 h-3 text-slate-400" />
 {car.seating_capacity || 4} Seats
 </span>
 <span>•</span>
 <span>{car.fuel_type || 'Petrol/Diesel'}</span>
 <span>•</span>
 <span>{car.transmission || 'Automatic'}</span>
 </div>
 </div>

 <div className="border-t border-slate-100 pt-3 flex items-center justify-between gap-2">
 <div className="min-w-0">
 <div className="text-base sm:text-lg font-bold text-slate-900 leading-tight">
 {currency}{carPrice.toLocaleString('en-IN')}
 </div>
 <span className="text-[10px] text-emerald-600 font-medium block truncate">
 {serviceType === 'airport_transfer' ? 'Toll & Parking Incl.' : 'Fixed Estimated Fare'}
 </span>
 </div>
 <button
 type="button"
 onClick={() => handleSelectIndividualCar(car)}
 className={`px-3 sm:px-3.5 py-1.5 text-xs font-semibold rounded-xl shadow-xs transition active:scale-95 cursor-pointer flex items-center gap-1 shrink-0 ${
   isCarSelected
     ? 'bg-[#008ba3] hover:bg-[#00738a] text-white ring-2 ring-teal-200'
     : isCapacityExceeded
     ? 'bg-slate-200 hover:bg-slate-300 text-slate-600'
     : 'bg-primary hover:bg-primary-dull text-white'
 }`}
 >
 <span>{isCarSelected ? '✓ Selected (Continue)' : isCapacityExceeded ? `Exceeds Capacity (Max ${seats})` : 'Book Car'}</span>
 <Icons.ArrowRight className={`w-3 h-3 ${isCapacityExceeded ? 'text-slate-500' : 'text-white'}`} />
 </button>
 </div>
 </div>
 );
 })}
 </div>
 </div>
 )}
 </div>
 </MotionDiv>
 )}

 {/* ======================== STEP 2 ======================== */}
 {/* Fallback loader if on Step 2 while vehicle resolves */}
 {step === 2 && !selectedCar && (
 <div className="bg-white rounded-2xl p-8 border border-slate-200/80 text-center space-y-3">
 <div className="w-8 h-8 border-3 border-primary border-t-transparent rounded-full animate-spin mx-auto" />
 <p className="text-sm font-semibold text-slate-700">Loading your selected vehicle...</p>
 <button
 type="button"
 onClick={() => goToStep(1)}
 className="text-xs text-primary font-semibold hover:underline cursor-pointer"
 >
 Or browse cabs in Step 1
 </button>
 </div>
 )}

 {step === 2 && selectedCar && (
 <MotionDiv initial={{ opacity: 0, scale: 0.99 }} animate={{ opacity: 1, scale: 1 }} className="space-y-5">
 <button type="button" onClick={() => goToStep(1)} className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-primary transition cursor-pointer">
 <span>←</span><span>Change Service or Cab</span>
 </button>

 {/* Ride Summary Card */}
 <div className="bg-white rounded-2xl p-4 sm:p-5 shadow-xs border border-slate-200/80 space-y-3.5 transition-colors">
 <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
 <div className="flex items-center gap-3">
 <div className="w-16 h-12 bg-gradient-to-b from-slate-50 to-slate-100/60 rounded-xl p-1 border border-slate-100 flex items-center justify-center">
 <img src={getCarDisplayImage(selectedCar)} alt={selectedCar.name} className="max-h-full max-w-full object-contain" />
 </div>
 <div>
 <div className="flex items-center gap-2 flex-wrap">
 <h2 className="text-sm sm:text-base font-bold text-slate-800 ">
 {bookingMode === 'category'
 ? (selectedTier?.name || selectedCar?.segment_name || 'Category Tier Cab')
 : (selectedCar.name || `${selectedCar.brand} ${selectedCar.model}`)}
 </h2>
 <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20">
 {bookingMode === 'category' ? 'Category Tier' : 'Exact Model'}
 </span>
 </div>
 <span className="text-xs text-emerald-600 font-medium block mt-0.5">
 {bookingMode === 'category'
 ? `Driver-Driven AC Cab • ${selectedTier?.models || 'Equivalent class'} • Commercial Yellow Plate`
 : `Driver-Driven AC Cab • ${selectedCar.brand} ${selectedCar.model} • Commercial Yellow Plate`}
 </span>
 </div>
 </div>
 <div className="text-right">
 <div className="text-xl font-bold text-primary">{currency}{getFinalPrice().toLocaleString('en-IN')}</div>
 <span className="text-[10px] text-slate-400 ">Total Payable</span>
 </div>
 </div>

 
          {/* Confirmed Route & Destination Card with Quick Inline Editor */}
          <div className="bg-slate-50/90 rounded-xl p-3 sm:p-3.5 border border-slate-200/80 text-xs space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="flex items-start sm:items-center gap-2.5 min-w-0">
                <div className="w-7 h-7 rounded-lg bg-teal-50 border border-teal-200/80 flex items-center justify-center shrink-0 text-[#008ba3]">
                  <Icons.Location className="w-3.5 h-3.5 text-[#008ba3]" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Confirmed Route:</span>
                    {serviceType === 'airport_transfer' ? (
                      <span className="font-bold text-slate-800 text-xs sm:text-sm">
                        {airportTripType === 'airport_pickup' ? `${selectedAirport} ➔ ${cityAddress || 'City Drop'}` : `${cityAddress || 'City Pickup'} ➔ ${selectedAirport}`}
                      </span>
                    ) : serviceType === 'local_hourly' ? (
                      <span className="font-bold text-slate-800 text-xs sm:text-sm">
                        {hourlyCity} City Limits ({selectedPackage?.label || 'Hourly Rental'})
                      </span>
                    ) : (
                      <div className="flex items-center gap-1.5 flex-wrap font-bold text-slate-800 text-xs sm:text-sm">
                        <span>{fromCity || 'Pickup City'}</span>
                        <span className="text-[#008ba3]">➔</span>
                        <span>{toCity || 'Destination'}</span>
                        <span className="text-[10px] font-bold text-teal-800 bg-teal-100/70 px-2 py-0.5 rounded-md border border-teal-200">
                          {serviceType === 'outstation_oneway' ? 'One-Way' : 'Round-Trip'}
                        </span>
                      </div>
                    )}
                  </div>
                  {serviceType.startsWith('outstation') && pickupAddress && (
                    <p className="text-[11px] text-slate-500 mt-0.5 truncate">
                      <span className="font-medium text-slate-600">Doorstep Pickup:</span> {pickupAddress}
                    </p>
                  )}
                  {serviceType === 'local_hourly' && hourlyAddress && (
                    <p className="text-[11px] text-slate-500 mt-0.5 truncate">
                      <span className="font-medium text-slate-600">Pickup Address:</span> {hourlyAddress}
                    </p>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
                <button
                  type="button"
                  onClick={() => setIsEditingAddressInStep2(!isEditingAddressInStep2)}
                  className="px-2.5 py-1 bg-white border border-teal-200 hover:border-teal-400 text-[#008ba3] rounded-lg text-xs font-semibold cursor-pointer transition shadow-2xs flex items-center gap-1"
                >
                  <Icons.Edit className="w-3 h-3 text-[#008ba3]" />
                  <span>{isEditingAddressInStep2 ? 'Close Editor' : 'Quick Edit Address'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => { goToStep(1); setIsEditingRoute(true); }}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-primary hover:underline cursor-pointer"
                  title="Return to Step 1 to change routes or cabs without losing your details"
                >
                  <span>Full Route Options</span>
                  <Icons.ArrowRight className="w-3 h-3 text-slate-400" />
                </button>
              </div>
            </div>

            {/* Expandable Quick Inline Address Editor right in Step 2 */}
            {isEditingAddressInStep2 && (
              <div className="pt-3 border-t border-slate-200/80 bg-white rounded-xl p-3 border space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800">Quick Edit Address / Pickup Point</span>
                  <span className="text-[11px] text-emerald-600 font-medium">✓ Your selected vehicle remains preserved</span>
                </div>

                {serviceType.startsWith('outstation') && (
                  <div className="space-y-2.5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label className="text-[11px] font-semibold text-slate-700 flex items-center gap-1">
                            <Icons.Location className="w-3 h-3 text-[#008ba3]" />
                            <span>Pickup City / Area</span>
                          </label>
                          <span className="text-[10px] text-teal-700 bg-teal-50 px-1.5 py-0.2 rounded font-medium border border-teal-200/50">Google Maps</span>
                        </div>
                        <div className="flex items-center bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 focus-within:border-primary focus-within:bg-white focus-within:ring-2 focus-within:ring-primary/20 transition">
                          <input
                            ref={step2FromCityRef}
                            type="text"
                            value={fromCity}
                            onChange={(e) => setFromCity(e.target.value)}
                            className="w-full bg-transparent text-xs text-slate-800 outline-none placeholder:text-slate-400 font-medium"
                            placeholder="e.g. Delhi NCR, Jaipur, Chandigarh"
                          />
                          <button
                            type="button"
                            onClick={() => handleDetectGps(setFromCity, step2FromCityRef, 'step2-from-gps')}
                            title="Auto-detect current location"
                            className="p-0.5 text-[#008ba3] hover:text-teal-800 cursor-pointer rounded transition ml-1 shrink-0"
                          >
                            <LocateFixed className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <label className="text-[11px] font-semibold text-slate-700 flex items-center gap-1">
                            <Icons.Location className="w-3 h-3 text-[#008ba3]" />
                            <span>Destination City / Drop</span>
                          </label>
                          <span className="text-[10px] text-teal-700 bg-teal-50 px-1.5 py-0.2 rounded font-medium border border-teal-200/50">Google Maps</span>
                        </div>
                        <div className="flex items-center bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 focus-within:border-primary focus-within:bg-white focus-within:ring-2 focus-within:ring-primary/20 transition">
                          <input
                            ref={step2ToCityRef}
                            type="text"
                            value={toCity}
                            onChange={(e) => setToCity(e.target.value)}
                            className="w-full bg-transparent text-xs text-slate-800 outline-none placeholder:text-slate-400 font-medium"
                            placeholder="Type destination (e.g. Dehradun, Agra, Manali)"
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="text-[11px] font-semibold text-slate-700 flex items-center gap-1">
                          <Icons.Location className="w-3 h-3 text-emerald-600" />
                          <span>Doorstep Pickup Address / Society / Landmark</span>
                        </label>
                        <span className="text-[10px] text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded font-medium border border-emerald-200/50">Google Maps Autocomplete</span>
                      </div>
                      <div className="flex items-center bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 focus-within:border-primary focus-within:bg-white focus-within:ring-2 focus-within:ring-primary/20 transition">
                        <input
                          ref={step2PickupAddressRef}
                          type="text"
                          value={pickupAddress}
                          onChange={(e) => setPickupAddress(e.target.value)}
                          className="w-full bg-transparent text-xs text-slate-800 outline-none placeholder:text-slate-400 font-medium"
                          placeholder="House/Flat no., Building name, Society, Landmark"
                        />
                        <button
                          type="button"
                          onClick={() => handleDetectGps(setPickupAddress, step2PickupAddressRef, 'step2-pickup-gps')}
                          title="Auto-detect current doorstep address"
                          className="p-0.5 text-emerald-600 hover:text-emerald-800 cursor-pointer rounded transition ml-1 shrink-0"
                        >
                          <LocateFixed className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {serviceType === 'airport_transfer' && (
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-[11px] font-semibold text-slate-700 flex items-center gap-1">
                        <Icons.Location className="w-3 h-3 text-[#008ba3]" />
                        <span>{airportTripType === 'airport_pickup' ? 'City Drop Address' : 'City Pickup Address'}</span>
                      </label>
                      <span className="text-[10px] text-teal-700 bg-teal-50 px-1.5 py-0.2 rounded font-medium border border-teal-200/50">Google Maps</span>
                    </div>
                    <div className="flex items-center bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 focus-within:border-primary focus-within:bg-white focus-within:ring-2 focus-within:ring-primary/20 transition">
                      <input
                        ref={step2CityAddressRef}
                        type="text"
                        value={cityAddress}
                        onChange={(e) => setCityAddress(e.target.value)}
                        className="w-full bg-transparent text-xs text-slate-800 outline-none placeholder:text-slate-400 font-medium"
                        placeholder="Hotel, Building, Landmark, Apartment"
                      />
                      <button
                        type="button"
                        onClick={() => handleDetectGps(setCityAddress, step2CityAddressRef, 'step2-city-gps')}
                        title="Auto-detect location"
                        className="p-0.5 text-[#008ba3] hover:text-teal-800 cursor-pointer rounded transition ml-1 shrink-0"
                      >
                        <LocateFixed className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                {serviceType === 'local_hourly' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <div>
                      <label className="text-[11px] font-medium text-slate-600 block mb-1">City</label>
                      <input
                        type="text"
                        value={hourlyCity}
                        onChange={(e) => setHourlyCity(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 outline-none focus:border-primary"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-medium text-slate-600 block mb-1">Exact Pickup Address</label>
                      <input
                        type="text"
                        value={hourlyAddress}
                        onChange={(e) => setHourlyAddress(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 text-xs text-slate-800 outline-none focus:border-primary"
                        placeholder="Hotel, Society, Landmark"
                      />
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      if (serviceType.startsWith('outstation') && fromCity && toCity) {
                        calculateGoogleRoadDistance(fromCity, toCity);
                      }
                      setIsEditingAddressInStep2(false);
                      toast.success('Address updated! Retaining your selected vehicle.');
                    }}
                    className="px-3.5 py-1.5 bg-[#008ba3] hover:bg-[#00738a] text-white rounded-lg text-xs font-semibold cursor-pointer transition shadow-2xs"
                  >
                    ✓ Done & Keep Selected Cab
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs">
 <div className="bg-slate-50/80 p-2 rounded-xl border border-slate-100 ">
 <span className="text-slate-400 block text-[10px]">Trip Type</span>
 <span className="text-slate-700 capitalize font-medium">{serviceType.replace(/_/g, ' ')}</span>
 </div>
 <div className="bg-slate-50/80 p-2 rounded-xl border border-slate-100 ">
 <span className="text-slate-400 block text-[10px]">Pickup Date</span>
 <span className="text-slate-700 font-medium">{pickupDate}</span>
 </div>
 <div className="bg-slate-50/80 p-2 rounded-xl border border-slate-100 ">
 <span className="text-slate-400 block text-[10px]">Pickup Time</span>
 <span className="text-slate-700 font-medium">{pickupTime}</span>
 </div>
 <div className="bg-slate-50/80 p-2 rounded-xl border border-slate-100 ">
 <span className="text-slate-400 block text-[10px]">Passengers</span>
 <span className="text-slate-700 font-semibold">{passengerCount} {passengerCount === 1 ? 'Guest' : 'Guests'}</span>
 </div>
 <div className="bg-slate-50/80 p-2 rounded-xl border border-slate-100 col-span-2 sm:col-span-1">
 <span className="text-slate-400 block text-[10px]">Driver Service</span>
 <span className="text-slate-700 font-medium">Verified Chauffeur</span>
 </div>
 </div>

 {/* Itemized Airport Fare Breakdown */}
 {serviceType === 'airport_transfer' && selectedFareBreakdown && (
 <div className="pt-3 border-t border-slate-100 space-y-2">
 <div className="flex items-center justify-between text-xs font-semibold text-slate-700 ">
 <span>Itemized Fare Breakdown & Inclusions</span>
 <span className="text-[11px] font-normal text-emerald-600 flex items-center gap-1">
 <Icons.Check className="w-3 h-3 text-emerald-600 " /> Every charge listed
 </span>
 </div>
 <div className="bg-slate-50/70 rounded-xl p-3 border border-slate-100 space-y-2 text-xs">
 <div className="flex justify-between items-center text-slate-600 ">
 <span>Base Transfer Tariff (up to 50 KM)</span>
 <span className="font-medium text-slate-800 ">{currency}{selectedFareBreakdown.baseFare.toLocaleString('en-IN')}</span>
 </div>
 <div className="flex justify-between items-center text-slate-600 ">
 <span>Expressway Toll / FastTag</span>
 <span className="font-medium text-slate-800 ">
 {selectedFareBreakdown.airportToll > 0 ? `${currency}${selectedFareBreakdown.airportToll.toLocaleString('en-IN')}` : 'Included / ₹0'}
 </span>
 </div>
 <div className="flex justify-between items-center text-slate-600 ">
 <span>Airport Authority Entry & Parking</span>
 <span className="font-medium text-slate-800 ">
 {selectedFareBreakdown.airportEntryFee > 0 ? `${currency}${selectedFareBreakdown.airportEntryFee.toLocaleString('en-IN')}` : 'Included / ₹0'}
 </span>
 </div>
 {selectedFareBreakdown.extraKm > 0 && selectedFareBreakdown.extraKmAmount > 0 && (
 <div className="flex justify-between items-center text-slate-600 ">
 <span>Extra Distance ({selectedFareBreakdown.extraKm} KM × {currency}{selectedFareBreakdown.extraKmRate}/km)</span>
 <span className="font-medium text-slate-800 ">{currency}{selectedFareBreakdown.extraKmAmount.toLocaleString('en-IN')}</span>
 </div>
 )}
 {selectedFareBreakdown.discount > 0 && (
 <div className="flex justify-between items-center text-emerald-600 font-medium">
 <span>Coupon Discount</span>
 <span>-{currency}{selectedFareBreakdown.discount.toLocaleString('en-IN')}</span>
 </div>
 )}
 <div className="border-t border-slate-200/80 pt-2 flex justify-between items-center text-xs font-bold text-slate-900 ">
 <span>Total Amount</span>
 <span className="text-sm font-black text-primary">{currency}{getFinalPrice().toLocaleString('en-IN')}</span>
 </div>
 </div>
 </div>
 )}

 {/* Itemized Non-Airport Fare Breakdown */}
 {serviceType !== 'airport_transfer' && (
 <div className="pt-3 border-t border-slate-100 space-y-2">
 <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
 <span>Itemized Fleet Tariff & Package Details</span>
 <span className="text-[11px] font-normal text-emerald-600 flex items-center gap-1">
 <Icons.Check className="w-3 h-3 text-emerald-600" /> Full fare breakup
 </span>
 </div>
 <div className="bg-slate-50/70 rounded-xl p-3 border border-slate-100 space-y-2 text-xs">
 {serviceType === 'local_hourly' && (
 <>
 <div className="flex justify-between items-center text-slate-600">
 <span>City Package Base Tariff ({selectedPackage.label})</span>
 <span className="font-medium text-slate-800">
 {currency}{(selectedFareBreakdown?.baseFare || calculateCarPrice(selectedCar)).toLocaleString('en-IN')}
 </span>
 </div>
 <div className="flex justify-between items-center text-slate-600">
 <span>Included Package Allowances</span>
 <span className="font-medium text-slate-800">
 {selectedPackage.hours <= 4 ? '40 KM • 4 Hours' : selectedPackage.hours <= 8 ? `${selectedCar?.city_included_km_1 || 80} KM • 8 Hours` : selectedPackage.hours <= 12 ? `${selectedCar?.city_included_km_3 || 120} KM • 12 Hours` : `${selectedCar?.city_full_day_km || 300} KM • 24 Hours`}
 </span>
 </div>
 <div className="flex justify-between items-center text-slate-600">
 <span>Extra Distance Rate</span>
 <span className="font-medium text-slate-800">
 {currency}{selectedCar?.extra_km_rate || selectedFareBreakdown?.perKmRate || 18} / km beyond package
 </span>
 </div>
 <div className="flex justify-between items-center text-slate-600">
 <span>Extra Duration Rate</span>
 <span className="font-medium text-slate-800">
 {currency}{selectedCar?.extra_hour_rate || 240} / hr beyond package
 </span>
 </div>
 </>
 )}

 {serviceType.startsWith('outstation') && (() => {
   // Same rules as the server fare: round trip, minimum km per day, per-km beyond it, driver allowance per day
   const rate = selectedCar?.extra_km_rate || selectedFareBreakdown?.perKmRate || 18;
   const minKm = (selectedCar?.outstation_included_km || 300) * totalTripDays;
   const tripKm = (estimatedDistance * 2) + 30;
   const billedKm = Math.max(tripKm, minKm);
   const da = (selectedCar?.driver_allowance_day || 500) * totalTripDays;
   const allowedHours = (totalTripDays * 12) + 2;
   let extraHours = 0;
   if (pickupDate && pickupTime) {
     try {
       const startDt = parseDateTime(pickupDate, pickupTime);
       const endDt = parseDateTime(returnDate || pickupDate, dropTime || '08:00 PM');
       const diff = Math.max(0, (endDt.getTime() - startDt.getTime()) / (1000 * 60 * 60));
       if (diff > allowedHours) extraHours = Math.ceil(diff - allowedHours);
     } catch {
       // ignore parse errors
     }
   }
   const hourRate = selectedCar?.extra_hour_rate || 240;
   const extraCharges = [
     ['Toll charges', selectedFareBreakdown?.tollCharges],
     ['Parking charges', selectedFareBreakdown?.parkingCharges],
     ['Inter-state permit', selectedFareBreakdown?.permitCharges],
   ].filter(([, v]) => v > 0);
   const row = 'flex justify-between items-center text-slate-600';
   return (
     <>
       <div className={row}>
         <span>Per-km rate</span>
         <span className="font-semibold text-slate-800">{currency}{rate}/km</span>
       </div>
       <div className={row}>
         <span>Round-trip distance ({fromCity} ⇄ {toCity})</span>
         <span className="font-medium text-slate-800">~{tripKm.toLocaleString('en-IN')} km</span>
       </div>
       {billedKm > tripKm && (
         <div className={row}>
           <span>Minimum billing ({selectedCar?.outstation_included_km || 300} km/day × {totalTripDays} day{totalTripDays > 1 ? 's' : ''})</span>
           <span className="font-medium text-slate-800">{minKm.toLocaleString('en-IN')} km</span>
         </div>
       )}
       <div className={row}>
         <span>Distance fare ({billedKm.toLocaleString('en-IN')} km × {currency}{rate})</span>
         <span className="font-semibold text-slate-800">{currency}{(billedKm * rate).toLocaleString('en-IN')}</span>
       </div>
       <div className={row}>
         <span>Driver allowance ({currency}{selectedCar?.driver_allowance_day || 500}/day × {totalTripDays})</span>
         <span className="font-semibold text-slate-800">{currency}{da.toLocaleString('en-IN')}</span>
       </div>
       {extraHours > 0 && (
         <div className={row}>
           <span>Extra hours ({extraHours} hr × {currency}{hourRate})</span>
           <span className="font-semibold text-slate-800">{currency}{(extraHours * hourRate).toLocaleString('en-IN')}</span>
         </div>
       )}
       {extraCharges.map(([label, v]) => (
         <div key={label} className={row}>
           <span>{label}</span>
           <span className="font-semibold text-slate-800">{currency}{v.toLocaleString('en-IN')}</span>
         </div>
       ))}
       {selectedFareBreakdown?.taxAmount > 0 && (
         <div className={row}>
           <span>GST (5%)</span>
           <span className="font-medium text-slate-800">{currency}{selectedFareBreakdown.taxAmount.toLocaleString('en-IN')}</span>
         </div>
       )}
       <div className="p-2.5 bg-blue-50/60 rounded-xl border border-blue-200/60 text-[11px] text-blue-900 space-y-1 mt-1">
         <p>• Night driving (10 PM to 6 AM) adds {currency}{selectedCar?.driver_allowance_night || 500} per night.</p>
         {extraCharges.length === 0 && <p>• Tolls, state permits and parking are paid as per actual receipts.</p>}
         <p>• How distance and time are counted: see our <Link to="/terms-of-service" className="underline font-semibold">Terms</Link>.</p>
       </div>
     </>
   );
 })()}

 <div className="flex justify-between items-center text-slate-600">
 <span>Fuel & driver</span>
 <span className="font-medium text-emerald-600">Included</span>
 </div>

 {selectedFareBreakdown?.discount > 0 && (
 <div className="flex justify-between items-center text-emerald-600 font-medium">
 <span>Coupon Discount</span>
 <span>-{currency}{selectedFareBreakdown.discount.toLocaleString('en-IN')}</span>
 </div>
 )}

 <div className="border-t border-slate-200/80 pt-2 flex justify-between items-center text-xs font-bold text-slate-900">
 <span>Estimated Total Fare</span>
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
 <span className="font-bold flex items-center gap-1.5 text-emerald-800 ">
 <Icons.Shield className="w-4 h-4 text-emerald-600 " />
 <span>Included Airport Privileges</span>
 </span>
 <span className="bg-emerald-100 text-emerald-800 text-[11px] font-bold px-2.5 py-0.5 rounded-full border border-emerald-300 ">
 {liveFares[vehicleTiers.find(t => t.car?._id === selectedCar._id)?.tierId]?.airport?.free_wait || 30} Mins Complimentary Wait
 </span>
 </div>
 <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-emerald-800 font-medium">
 <div className="flex items-center gap-1.5">
 <Icons.Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
 <span>Pickup planned around your flight time</span>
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
 <h3 className="text-sm font-semibold text-slate-800 ">Traveling beyond 50 KM airport limit?</h3>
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
 <span className="text-[11px] text-amber-800 ">Priority driver allocation & locked transparent pricing with zero pickup surge.</span>
 </div>
 </div>
 <span className="font-semibold text-[11px] bg-amber-100 text-amber-900 px-2.5 py-1 rounded-lg shrink-0 border border-amber-300 ">
 Fare Locked
 </span>
 </div>
 )}


 {/* Fast Guest Form */}
 <form onSubmit={handleConfirmBooking} className="bg-white rounded-2xl p-5 sm:p-6 shadow-xs border border-slate-200/80 space-y-4 transition-colors">
 <div>
 <h3 className="text-sm sm:text-base font-semibold text-slate-800 ">Passenger Contact Details</h3>
 <p className="text-xs text-slate-500 mt-0.5 font-normal">Driver details and live trip updates will be sent via SMS & WhatsApp to this number.</p>
 </div>

 <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
 <div>
 <label className="block text-xs font-medium text-slate-700 mb-1">Your Full Name <span className="text-red-500">*</span></label>
 <input type="text" required value={customerName} onChange={(e) => setCustomerName(e.target.value)} placeholder="e.g. Rahul Sharma" className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 outline-none focus:border-primary font-normal" />
 </div>
 <div>
 <label className="block text-xs font-medium text-slate-700 mb-1">Mobile Number (for SMS & Driver Call) <span className="text-red-500">*</span></label>
 <div className="flex items-stretch">
 <span className="flex items-center px-3 rounded-l-xl border border-r-0 border-slate-200 bg-slate-100 text-xs sm:text-sm text-slate-600 font-medium select-none">+91</span>
 <input type="tel" required value={customerPhone} onChange={(e) => setCustomerPhone(e.target.value)} placeholder="9876543210" maxLength={10} className="w-full bg-slate-50/70 border border-slate-200 rounded-r-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 outline-none focus:border-primary font-normal" />
 </div>
 </div>
 <div>
 <label className="block text-xs font-medium text-slate-700 mb-1">Email Address (for GST Receipt)</label>
 <input type="email" value={customerEmail} onChange={(e) => setCustomerEmail(e.target.value)} placeholder="e.g. rahul@gmail.com" className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 outline-none focus:border-primary font-normal" />
 </div>
 {serviceType.startsWith('outstation') && (
   <div className="sm:col-span-2">
     <label className="block text-xs font-medium text-slate-700 mb-1 flex items-center justify-between">
       <span>Doorstep Pickup Address in {fromCity} <span className="text-red-500">*</span></span>
       <span className="text-[11px] text-slate-400 font-normal">House / Flat no., Society, Landmark</span>
     </label>
     <div className="flex items-center bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-1.5 focus-within:border-primary focus-within:bg-white focus-within:ring-2 focus-within:ring-primary/20 transition">
       <input
         ref={step2ContactPickupRef}
         type="text"
         required
         value={pickupAddress}
         onChange={(e) => setPickupAddress(e.target.value)}
         placeholder="e.g. Flat 402, Sunshine Heights, MG Road, near Metro station"
         className="w-full bg-transparent py-1 text-xs sm:text-sm text-slate-800 outline-none font-normal placeholder:text-slate-400"
       />
       <button
         type="button"
         onClick={() => handleDetectGps(setPickupAddress, step2ContactPickupRef, 'step2-contact-gps')}
         title="Auto-detect current location"
         className="p-1 text-[#008ba3] hover:text-teal-800 cursor-pointer rounded transition shrink-0 ml-1"
       >
         <LocateFixed className="w-4 h-4" />
       </button>
     </div>
   </div>
 )}
 {serviceType === 'airport_transfer' && (
   <div className="sm:col-span-2">
     <label className="block text-xs font-medium text-slate-700 mb-1 flex items-center justify-between">
       <span>{airportTripType === 'airport_pickup' ? 'City Drop Address' : 'City Pickup Address'} <span className="text-red-500">*</span></span>
       <span className="text-[11px] text-slate-400 font-normal">Hotel, Apartment, Office or Landmark</span>
     </label>
     <input
       type="text"
       required
       value={cityAddress}
       onChange={(e) => setCityAddress(e.target.value)}
       placeholder="e.g. JW Marriott Hotel, Senapati Bapat Road"
       className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 outline-none focus:border-primary font-normal"
     />
   </div>
 )}
 {serviceType === 'local_hourly' && (
   <div className="sm:col-span-2">
     <label className="block text-xs font-medium text-slate-700 mb-1 flex items-center justify-between">
       <span>Exact Pickup Address in {hourlyCity} <span className="text-red-500">*</span></span>
       <span className="text-[11px] text-slate-400 font-normal">House / Hotel / Office address</span>
     </label>
     <input
       type="text"
       required
       value={hourlyAddress}
       onChange={(e) => setHourlyAddress(e.target.value)}
       placeholder="e.g. Rajpur Road, Near Clock Tower"
       className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 outline-none focus:border-primary font-normal"
     />
   </div>
 )}
 {serviceType === 'airport_transfer' && (
 <div>
 <label className="block text-xs font-medium text-slate-700 mb-1">Flight Number</label>
 <input type="text" value={flightNumber} onChange={(e) => { setFlightNumber(e.target.value); setFlightNote(''); }} onBlur={handleFlightLookup} placeholder="e.g. 6E 2134 / AI 302" className="w-full bg-slate-50/70 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-slate-800 outline-none focus:border-primary font-normal" />
 {flightNote && <p className="mt-1 text-[11px] font-medium text-emerald-700" role="status">{flightNote}</p>}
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
 <div className="pt-2 border-t border-slate-100 ">
 <label className="block text-xs font-medium text-slate-700 mb-1">Have a Coupon Code?</label>
 <div className="flex gap-2 max-w-sm">
 <input type="text" value={couponCode} onChange={(e) => setCouponCode(e.target.value.toUpperCase())} placeholder="WELCOME100 / GORIDO" className="flex-1 bg-slate-50/70 border border-slate-200 rounded-xl px-3 py-2 text-xs uppercase font-medium text-slate-800 outline-none focus:border-primary" />
 <button type="button" onClick={handleApplyCoupon} className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-medium cursor-pointer transition">Apply</button>
 </div>
 {appliedCoupon && (
 <p className="text-xs text-emerald-600 font-medium mt-1.5">✓ Coupon applied — saved {currency}{appliedCoupon.discount}</p>
 )}
 </div>

                {/* Payment Option Selector (Option 2: 20% Token Advance vs 100% Full Payment) */}
                <div className="pt-2 border-t border-slate-100 space-y-3">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-semibold text-slate-800">Select How You Wish to Pay</label>
                    <span className="text-[11px] text-emerald-600 font-medium flex items-center gap-1">
                      <Icons.Shield className="w-3 h-3" /> 100% Safe & Secure
                    </span>
                  </div>

                  {(() => {
                    const currentTotal = getFinalPrice();
                    const advanceAmt = currentTotal > 500 ? Math.max(500, Math.round(currentTotal * 0.20)) : currentTotal;
                    const remainAmt = Math.max(0, currentTotal - advanceAmt);

                    return (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {/* Choice 1: 20% Advance Online */}
                        <div
                          onClick={() => setPaymentPlan('partial')}
                          className={`p-3.5 rounded-xl border-2 cursor-pointer transition flex flex-col justify-between relative ${
                            paymentPlan === 'partial'
                              ? 'border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-500/20 shadow-xs'
                              : 'border-slate-200 bg-white hover:border-slate-300'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="text-xs font-bold text-slate-900">Pay 20% Advance Online</span>
                                <span className="text-[10px] font-extrabold text-indigo-700 bg-indigo-100 px-1.5 py-0.5 rounded">
                                  ⭐ Recommended
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-600 mt-1 font-medium">
                                Lock and confirm your cab now. Pay remaining to the driver on pickup.
                              </p>
                            </div>
                            <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                              paymentPlan === 'partial' ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-300'
                            }`}>
                              {paymentPlan === 'partial' && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                            </div>
                          </div>

                          <div className="mt-3 pt-2.5 border-t border-slate-200/80 space-y-1">
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-slate-600">Pay Now (Razorpay):</span>
                              <span className="font-extrabold text-indigo-700 text-sm">
                                {currency}{advanceAmt.toLocaleString('en-IN')}
                              </span>
                            </div>
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="text-slate-500">Pay Driver on Pickup:</span>
                              <span className="font-semibold text-slate-700">
                                {currency}{remainAmt.toLocaleString('en-IN')} (Cash/UPI)
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Choice 2: 100% Full Payment Online */}
                        <div
                          onClick={() => setPaymentPlan('full')}
                          className={`p-3.5 rounded-xl border-2 cursor-pointer transition flex flex-col justify-between relative ${
                            paymentPlan === 'full'
                              ? 'border-indigo-600 bg-indigo-50/50 ring-2 ring-indigo-500/20 shadow-xs'
                              : 'border-slate-200 bg-white hover:border-slate-300'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="text-xs font-bold text-slate-900">Pay 100% Full Online</span>
                                <span className="text-[10px] font-bold text-slate-700 bg-slate-100 px-1.5 py-0.5 rounded">
                                  100% Prepaid
                                </span>
                              </div>
                              <p className="text-[11px] text-slate-600 mt-1 font-medium">
                                Complete trip paid upfront. Zero exchange of money during pickup or drop.
                              </p>
                            </div>
                            <div className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                              paymentPlan === 'full' ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-300'
                            }`}>
                              {paymentPlan === 'full' && <div className="w-1.5 h-1.5 rounded-full bg-white" />}
                            </div>
                          </div>

                          <div className="mt-3 pt-2.5 border-t border-slate-200/80 space-y-1">
                            <div className="flex items-center justify-between text-xs">
                              <span className="text-slate-600">Pay Now (Razorpay):</span>
                              <span className="font-extrabold text-slate-900 text-sm">
                                {currency}{currentTotal.toLocaleString('en-IN')}
                              </span>
                            </div>
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="text-slate-500">Pay Driver on Pickup:</span>
                              <span className="font-semibold text-emerald-600">
                                {currency}0 (Fully Settled)
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Trust Banner with Accepted Methods */}
                  <div className="p-3 bg-slate-50/90 rounded-xl border border-slate-200/80 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-slate-600 font-semibold flex items-center gap-1.5">
                        <Icons.Shield className="w-3.5 h-3.5 text-emerald-600" />
                        Razorpay Secure Checkout (UPI, Cards & NetBanking)
                      </span>
                      <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                        Zero Gateway Surcharge
                      </span>
                    </div>
                    <div className="pt-1.5 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-2">
                      <span className="text-[10px] text-slate-500 font-medium">Accepted Payment Modes:</span>
                      <PaymentLogosStrip className="scale-90 origin-center sm:origin-right" />
                    </div>
                  </div>
                </div>

                                {/* Trust & Guarantee Badges */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1 pb-1">
                  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200/70 text-slate-700 text-[11px] font-medium">
                    <Icons.Shield className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span><strong>No Surge Guarantee:</strong> Rate locked upfront</span>
                  </div>
                  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200/70 text-slate-700 text-[11px] font-medium">
                    <Icons.Clock className="w-4 h-4 text-blue-600 shrink-0" />
                    <span><strong>Free Reschedule:</strong> Up to 12h before pickup</span>
                  </div>
                  <div className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200/70 text-slate-700 text-[11px] font-medium">
                    <Icons.WhatsApp className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span><strong>Chauffeur Dispatch:</strong> Sent 1h prior on WhatsApp</span>
                  </div>
                </div>

                {/* Confirm CTA */}
                <div className="pt-2 space-y-2.5">
                  {/* ⚠️ Razorpay ₹5L limit warning for full payment on high-value trips */}
                  {paymentPlan === 'full' && getFinalPrice() > 500000 && (
                    <div className="p-3 rounded-xl bg-amber-50 border border-amber-300 flex items-start gap-2.5">
                      <span className="text-amber-600 text-base shrink-0 mt-0.5">⚠️</span>
                      <div>
                        <p className="text-xs font-bold text-amber-800">
                          Online payment limit exceeded
                        </p>
                        <p className="text-[11px] text-amber-700 mt-0.5 leading-relaxed">
                          Razorpay's single-transaction limit is <strong>₹5,00,000</strong>. This trip's full fare of <strong>{currency}{getFinalPrice().toLocaleString('en-IN')}</strong> exceeds that. Please switch to{' '}
                          <button
                            type="button"
                            onClick={() => setPaymentPlan('partial')}
                            className="font-bold text-indigo-700 underline cursor-pointer"
                          >
                            Pay 20% Advance
                          </button>{' '}
                          (₹{(getFinalPrice() > 500 ? Math.max(500, Math.round(getFinalPrice() * 0.20)) : getFinalPrice()).toLocaleString('en-IN')} now) and pay the rest to the driver.
                        </p>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting || (paymentPlan === 'full' && getFinalPrice() > 500000)}
                    className="w-full py-3.5 text-white text-sm font-semibold rounded-xl shadow-xs transition active:scale-[0.99] disabled:opacity-50 cursor-pointer flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:cursor-not-allowed"
                  >
                    <span>{confirmBtnText()}</span>
                    <Icons.ArrowRight className="w-4 h-4 text-white" />
                  </button>
                  <p className="text-center text-[11px] text-slate-400 mt-2 flex items-center justify-center gap-1 font-normal">
                    <Icons.Lock className="w-3 h-3 text-slate-400" />
                    <span>Secure online payment • Commercial cab • Verified driver</span>
                  </p>
                </div>
 </form>
 </MotionDiv>
 )}

 </div>

 {/* Booking FAQs Section */}
 <PageFaqSection
 patternContext="booking"
 badge="Booking Help & Policies"
 title="Frequently Asked Questions About Booking"
 subtitle="Need clarification on driver details, payment options, or tariff terms? Here is everything you need to know."
 faqs={[
 {
 q: "How soon will I receive my driver and cab details after booking?",
 a: "Once a driver is assigned, you get their name, mobile number and the car number on WhatsApp 1 hour before the trip."
 },
 {
 q: "How do I pay?",
 a: "Payment is online. Pay securely by credit or debit card (Visa, Mastercard, Amex, Diners, RuPay), UPI or NetBanking while confirming your booking."
 },
 {
 q: "What is your trip modification and cancellation policy?",
 a: "You can modify your travel dates or cancel your booking easily by contacting our 24x7 support desk or via WhatsApp. Refund and reschedule terms apply as per our transparent policy."
 },
 {
 q: "What happens if my flight is delayed for an airport booking?",
 a: "Share your flight number when you book and the pickup is planned around your landing time. If the flight is late, message us on WhatsApp and we will tell the driver. Free waiting time after landing is included; after that, waiting is charged at the rate shown in your booking."
 },
 {
 q: "Are toll taxes, parking fees, and driver allowances included?",
 a: "Every fare has a clear itemised breakup. Driver day allowances are included in your tariff. Highway expressway tolls, state permits, and airport parking fees are payable as per actual government slips and FastTag records with zero markup."
 }
 ]}
 />
    </main>
 );
};

export default Booking;
