import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { assets } from '../assets/assets';
import Loader from '../components/Loader';
import SEO from '../components/SEO';
import RouteMap from '../components/RouteMap';
import { useAppContext } from '../context/AppContext';
import { DispatchBookingPattern } from '../components/ContextualBgPatterns';
import { getCarDisplayImage } from '../data/carViewImages';
import toast from 'react-hot-toast';
import { payBookingWithRazorpay } from '../utils/razorpayCheckout';
import { trackBookingSuccess } from '../utils/analytics';

// Registration and bank details come from build-time env; nothing is shown until they are set
const COMPANY = {
  gstin: import.meta.env.VITE_COMPANY_GSTIN || '',
  address: import.meta.env.VITE_COMPANY_ADDRESS || '',
  bankName: import.meta.env.VITE_COMPANY_BANK_NAME || '',
  bankAccount: import.meta.env.VITE_COMPANY_BANK_ACCOUNT || '',
  bankIfsc: import.meta.env.VITE_COMPANY_BANK_IFSC || '',
};

const formatDate = (date) =>
  new Intl.DateTimeFormat('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date(date));

const BookingConfirmation = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const { axios, currency, token, user, setShowLogin } = useAppContext();
  const [booking, setBooking] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const { data } = await axios.get(`/api/bookings/${bookingId}`);
        if (data.success && data.booking) {
          setBooking(data.booking);
          // Fire macro conversion for GA4 / GTM
          const b = data.booking;
          const carDisplayName = b.car?.name || `${b.car?.brand || ''} ${b.car?.model || ''}`.trim() || b.bookedTierName || 'Cab';
          trackBookingSuccess({
            bookingId: b.bookingId || b._id || bookingId,
            value: b.price || b.totalAmount || 0,
            currency: 'INR',
            serviceType: b.serviceType || 'cab_rental',
            carName: carDisplayName,
          });
        } else {
          setNotFound(true);
          toast.error(data.message || 'Booking not found');
        }
      } catch (error) {
        setNotFound(true);
        toast.error(error.message || 'Failed to fetch booking details');
      }
    };

    fetchBooking();
  }, [axios, bookingId]);

  const [downloadingInvoice, setDownloadingInvoice] = useState(false);
  const [paying, setPaying] = useState(false);

  // Unpaid bookings can be paid online from here (e.g. after a failed or cancelled attempt)
  const handlePayNow = async () => {
    if (!booking?._id || paying) return;
    setPaying(true);
    try {
      const result = await payBookingWithRazorpay({
        axios,
        bookingId: booking._id,
        customer: { name: booking.customerName, email: booking.customerEmail, phone: booking.customerPhone },
        onMessage: (kind, text) => (kind === 'success' ? toast.success(text) : kind === 'error' ? toast.error(text) : toast(text)),
      });
      if (result === 'paid') {
        const { data } = await axios.get(`/api/bookings/${booking._id}`);
        if (data.success) setBooking(data.booking);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setPaying(false);
    }
  };

  const handlePrintInvoice = () => {
    window.print();
  };

  const handleDownloadInvoice = async () => {
    if (!booking?._id) return;
    try {
      setDownloadingInvoice(true);
      const res = await axios.get(`/api/bookings/invoice/${booking._id}`, {
        responseType: 'blob'
      });
      const blob = new Blob([res.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `GoRido-Invoice-${booking._id.slice(-8).toUpperCase()}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      toast.success('Invoice downloaded successfully');
    } catch (err) {
      console.error('Invoice download failed:', err);
      toast.error('Failed to download invoice PDF. You can also click Print Receipt to save as PDF.');
    } finally {
      setDownloadingInvoice(false);
    }
  };

  if (!booking && !notFound) return <Loader />;

  if (notFound || !booking) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center px-6">
        <div className="max-w-md rounded-3xl border border-borderColor bg-white p-8 text-center shadow-lg">
          <span className="text-4xl">🔍</span>
          <h1 className="text-2xl font-bold text-gray-900 mt-3">Booking Not Found</h1>
          <p className="mt-2 text-sm text-gray-500">
            This confirmation is unavailable or belongs to a different session.
          </p>
          <Link
            to="/booking"
            className="mt-6 inline-flex rounded-xl bg-primary px-6 py-2.5 font-semibold text-white text-sm"
          >
            Book a Ride
          </Link>
        </div>
      </main>
    );
  }

  const car = (booking.car && typeof booking.car === 'object') ? booking.car : {
    brand: 'GoRido Verified',
    model: 'Economy Cab',
    category: booking.serviceType?.includes('suv') ? 'SUV' : 'Sedan',
    year: 2024,
    description: 'Clean, air-conditioned vehicle with verified polite driver.',
    seating_capacity: booking.passengerCount || 4,
    fuel_type: 'CNG / Petrol',
    transmission: 'Manual',
    location: booking.pickupLocation || 'India',
    pricePerDay: booking.price || 1499,
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=600&auto=format&fit=crop'
  };

  const rentalDays = Math.max(
    1,
    Math.ceil((new Date(booking.returnDate || booking.pickupDate) - new Date(booking.pickupDate)) / (1000 * 60 * 60 * 24))
  );
  const confirmationCode = (booking._id || 'GORIDO').slice(-8).toUpperCase();
  const isPaid = booking.paymentStatus === 'paid';
  const isPartiallyPaid = booking.paymentStatus === 'partially_paid';

  return (
    <main className="relative overflow-hidden bg-light/40 px-4 py-8 sm:px-8 sm:py-10 md:px-16 md:py-14 lg:px-24 xl:px-32 min-h-screen">
      <DispatchBookingPattern variant="confirmation" />
      <SEO
        title={`Booking Confirmed #${confirmationCode}`}
        description="Your GoRido journey reservation summary, route details, and printable invoice receipt."
      />

      <div className="mx-auto max-w-5xl">
        {/* Printable Tax Invoice Container */}
        <div className="rounded-2xl sm:rounded-3xl border border-borderColor/80 bg-white px-4 py-6 sm:px-10 sm:py-8 shadow-sm print:border-none print:shadow-none">
          {/* Top Actions (Hidden on Print) */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-borderColor/60 pb-5 print:hidden">
            <Link
              to="/cars"
              className="inline-flex items-center gap-2 text-xs font-semibold text-gray-600 transition hover:text-primary self-start sm:self-auto"
            >
              <img src={assets.arrow_icon} alt="" className="h-3 rotate-180 opacity-70" />
              Browse More Cars
            </Link>

            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <button
                onClick={handlePrintInvoice}
                className="px-3.5 py-2 rounded-xl border border-borderColor hover:border-primary text-gray-700 hover:text-primary text-xs font-semibold transition cursor-pointer flex items-center gap-1.5"
              >
                <span>🖨️</span>
                <span className="hidden sm:inline">Print Tax Invoice / Receipt</span>
                <span className="sm:hidden">Print Receipt</span>
              </button>
              <Link
                to="/my-bookings"
                className="px-3.5 py-2 rounded-xl bg-primary hover:bg-primary-dull text-white text-xs font-semibold transition"
              >
                My Bookings
              </Link>
            </div>
          </div>

          {/* Invoice / Confirmation Header */}
          <div className="mt-8 grid gap-8 border-b border-borderColor/70 pb-8 lg:grid-cols-[1fr_20rem] lg:items-center">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold text-green-700 bg-green-50 w-fit px-3 py-1 rounded-full border border-green-200">
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-green-600 text-[10px] text-white">✓</span>
                Reservation {booking.status.toUpperCase()}
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-gray-900">
                Thank you for choosing GoRido!
              </h1>
              <p className="mt-2 max-w-xl text-sm text-gray-600 leading-relaxed">
                Your reservation has been recorded in our dispatch system. We will send confirmation details to your registered mobile.
              </p>
            </div>

            {/* Route Timeline Box */}
            <div className="border-l-2 border-primary/40 pl-6 text-xs sm:text-sm space-y-4 bg-light/40 p-4 rounded-2xl">
              <div>
                <p className="font-bold text-gray-900 uppercase tracking-wider text-[11px] text-primary">
                  Pickup Location & Time
                </p>
                <p className="font-semibold text-gray-800 mt-0.5">{booking.pickupLocation}</p>
                <p className="text-gray-500">
                  {formatDate(booking.pickupDate)} at {booking.pickupTime || '10:00 AM'}
                </p>
              </div>

              <div>
                <p className="font-bold text-gray-900 uppercase tracking-wider text-[11px] text-primary">
                  Drop-off / Destination
                </p>
                <p className="font-semibold text-gray-800 mt-0.5">
                  {booking.dropLocation || booking.pickupLocation}
                </p>
                <p className="text-gray-500">{formatDate(booking.returnDate)}</p>
              </div>
            </div>
          </div>

          {/* Save Your Booking ID — guest-friendly prominent callout */}
          <div className="mt-6 bg-amber-50 border border-amber-200 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 print:hidden">
            <div>
              <p className="text-xs font-bold text-amber-800 uppercase tracking-wider mb-1">📋 Save Your Booking ID</p>
              <p className="font-mono text-2xl font-extrabold text-amber-900 tracking-widest">#{booking._id.slice(-8).toUpperCase()}</p>
              <p className="text-xs text-amber-700 mt-1 font-normal">Screenshot this or write it down — you'll need it to track your ride or contact support.</p>
            </div>
            <button
              type="button"
              onClick={() => { navigator.clipboard?.writeText(booking._id.slice(-8).toUpperCase()); toast.success('Booking ID copied!'); }}
              className="shrink-0 px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold rounded-xl transition cursor-pointer"
            >
              Copy ID
            </button>
          </div>

          {/* What Happens Next? */}
          <div className="mt-6 bg-white border border-borderColor/70 rounded-2xl p-5 sm:p-6 print:hidden">
            <h3 className="font-bold text-gray-900 text-base mb-4 flex items-center gap-2">
              <span className="text-lg">🗺️</span> What Happens Next?
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { step: '1', icon: '📱', title: 'Booking SMS Sent', desc: 'You will receive an SMS with your booking ID and trip summary within a few minutes.' },
                { step: '2', icon: '🚗', title: 'Driver Assigned', desc: 'A verified GoRido driver will be assigned to your trip 2 hours before your pickup time.' },
                { step: '3', icon: '📞', title: 'Driver Calls You', desc: 'Your driver will call you 30 minutes before arrival and share their live location.' },
              ].map((item) => (
                <div key={item.step} className="flex items-start gap-3 p-3 rounded-xl bg-light/60 border border-borderColor/60">
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm shrink-0">{item.step}</div>
                  <div>
                    <div className="text-sm font-bold text-gray-900">{item.icon} {item.title}</div>
                    <p className="text-xs text-gray-500 mt-1 leading-relaxed font-normal">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs text-slate-500 font-normal bg-slate-50 rounded-xl px-4 py-2.5 border border-slate-100">
              <span className="text-base">📞</span>
              <span>Need help? <a href="https://api.whatsapp.com/send?phone=919873041678&text=Hi%20GoRido%2C%20I%20need%20help%20with%20a%20cab%20booking." target="_blank" rel="noopener noreferrer" className="font-bold text-primary hover:underline">Message us on WhatsApp</a>, 24x7.</span>
            </div>
          </div>

          {/* Interactive Google Map Route Section (Hidden on Print) */}
          <div className="mt-8 print:hidden">
            <RouteMap
              pickupLocation={booking.pickupLocation}
              dropLocation={booking.dropLocation}
              distanceKm={booking.distanceKm || 150}
              serviceType={booking.serviceType || 'outstation_roundtrip'}
            />
          </div>

          {/* Booking & Payment Details Grid */}
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {/* Booking Details Card */}
            <section className="rounded-2xl border border-borderColor p-6 bg-light/20">
              <h3 className="font-bold text-gray-900 text-base">Booking Information</h3>
              <dl className="mt-4 space-y-3 text-xs sm:text-sm">
                <div className="flex justify-between">
                  <dt className="text-gray-500">Reservation ID:</dt>
                  <dd className="font-bold text-gray-900">#{booking._id.slice(-8).toUpperCase()}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-500">Confirmation Code:</dt>
                  <dd className="font-bold text-primary font-mono">{confirmationCode}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-500">Service Category:</dt>
                  <dd className="font-semibold text-gray-800 capitalize">
                    {booking.serviceType ? booking.serviceType.replace(/_/g, ' ') : 'Standard Rental'}
                  </dd>
                </div>
                {booking.airportName && (
                  <div className="flex justify-between">
                    <dt className="text-gray-500">Airport Hub:</dt>
                    <dd className="font-semibold text-gray-800">{booking.airportName}</dd>
                  </div>
                )}
                {booking.flightNumber && booking.flightNumber !== 'N/A' && (
                  <div className="flex justify-between">
                    <dt className="text-gray-500">Flight Number:</dt>
                    <dd className="font-bold text-primary">{booking.flightNumber}</dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt className="text-gray-500">Passenger Count:</dt>
                  <dd className="font-semibold text-gray-800">{booking.passengerCount || 1} Passenger(s)</dd>
                </div>
                <div className="flex justify-between items-center">
                  <dt className="text-gray-500">Booking Status:</dt>
                  <dd className={`px-2.5 py-0.5 rounded-full text-xs font-bold capitalize ${booking.status === 'confirmed'
                      ? 'bg-green-100 text-green-700'
                      : booking.status === 'completed'
                        ? 'bg-blue-100 text-blue-700'
                        : booking.status === 'cancelled'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-amber-100 text-amber-700'
                    }`}>
                    {booking.status}
                  </dd>
                </div>
              </dl>
            </section>

            {/* Payment & Invoice Summary Card */}
            <section className="rounded-2xl border border-borderColor p-6 bg-light/20">
              <div className="flex justify-between items-center">
                <h3 className="font-bold text-gray-900 text-base">Payment Summary</h3>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${
                  isPaid ? 'bg-green-600 text-white' :
                  isPartiallyPaid ? 'bg-blue-600 text-white' : 'bg-amber-500 text-white'
                }`}>
                  {isPaid ? 'PAID IN FULL' : isPartiallyPaid ? '20% ADVANCE PAID (CONFIRMED)' : 'PAYMENT PENDING'}
                </span>
              </div>

              <dl className="mt-4 space-y-3 text-xs sm:text-sm">
                <div className="flex justify-between">
                  <dt className="text-gray-500">
                    {booking.serviceType === 'airport_transfer' ? 'Base Airport Transfer Tariff:' : 'Base Fare / Daily Tariff:'}
                  </dt>
                  <dd className="font-medium text-gray-800">
                    {currency}{booking.fareBreakdown?.baseFare || booking.basePrice || car.pricePerDay}
                  </dd>
                </div>
                {(booking.airportToll > 0 || booking.fareBreakdown?.airportToll > 0) && (
                  <div className="flex justify-between">
                    <dt className="text-gray-500">Expressway Toll (FastTag):</dt>
                    <dd className="font-medium text-gray-800">
                      {currency}{booking.airportToll || booking.fareBreakdown?.airportToll}
                    </dd>
                  </div>
                )}
                {(booking.airportEntryFee > 0 || booking.fareBreakdown?.airportEntryFee > 0) && (
                  <div className="flex justify-between">
                    <dt className="text-gray-500">Airport Authority Entry / Parking:</dt>
                    <dd className="font-medium text-gray-800">
                      {currency}{booking.airportEntryFee || booking.fareBreakdown?.airportEntryFee}
                    </dd>
                  </div>
                )}
                {(booking.extraKmCharges > 0 || booking.fareBreakdown?.extraKmAmount > 0) && (
                  <div className="flex justify-between">
                    <dt className="text-gray-500">
                      Extra Distance ({booking.extraKm || booking.fareBreakdown?.extraKm} KM):
                    </dt>
                    <dd className="font-medium text-gray-800">
                      {currency}{booking.extraKmCharges || booking.fareBreakdown?.extraKmAmount}
                    </dd>
                  </div>
                )}
                {booking.driverAllowance > 0 && booking.serviceType !== 'airport_transfer' && (
                  <div className="flex justify-between">
                    <dt className="text-gray-500">Driver & Toll Allowance:</dt>
                    <dd className="font-medium text-gray-800">{currency}{booking.driverAllowance}</dd>
                  </div>
                )}
                {booking.taxAmount > 0 && (
                  <div className="flex justify-between">
                    <dt className="text-gray-500">GST Government Tax (5%):</dt>
                    <dd className="font-medium text-gray-800">{currency}{booking.taxAmount}</dd>
                  </div>
                )}
                {(booking.discountAmount > 0 || booking.fareBreakdown?.discount > 0) && (
                  <div className="flex justify-between text-green-600 font-medium">
                    <dt>Coupon Discount ({booking.couponCode || 'PROMO'}):</dt>
                    <dd>- {currency}{booking.discountAmount || booking.fareBreakdown?.discount}</dd>
                  </div>
                )}
                <div className="border-t border-borderColor pt-3 space-y-2">
                  <div className="flex justify-between items-baseline">
                    <dt className="font-bold text-gray-900 text-sm">Total Trip Fare:</dt>
                    <dd className="text-lg font-bold text-gray-900">{currency}{Number(booking.price || 0).toLocaleString('en-IN')}</dd>
                  </div>
                  {isPartiallyPaid ? (
                    <>
                      <div className="flex justify-between items-center text-emerald-700 bg-emerald-50 px-2.5 py-1.5 rounded-lg border border-emerald-200">
                        <dt className="text-xs font-bold flex items-center gap-1">
                          ✓ 20% Advance Paid Online:
                        </dt>
                        <dd className="text-sm font-extrabold">{currency}{Number(booking.amountPaid || booking.advanceAmount || Math.round((booking.price || 0) * 0.2)).toLocaleString('en-IN')}</dd>
                      </div>
                      <div className="flex justify-between items-center text-blue-900 bg-blue-50 px-2.5 py-1.5 rounded-lg border border-blue-200">
                        <dt className="text-xs font-bold flex items-center gap-1">
                          💵 Due to Driver on Pickup:
                        </dt>
                        <dd className="text-sm font-extrabold">{currency}{Number(booking.remainingAmount || Math.max(0, (booking.price || 0) - Math.round((booking.price || 0) * 0.2))).toLocaleString('en-IN')} (Cash/UPI)</dd>
                      </div>
                      <p className="text-[11px] text-gray-500 font-medium">
                        Your cab reservation is fully confirmed. Please pay the remaining balance directly to the driver upon vehicle arrival.
                      </p>
                    </>
                  ) : (
                    <div className="flex justify-between items-baseline">
                      <dt className="font-bold text-gray-900 text-sm">Total Paid:</dt>
                      <dd className="text-xl font-extrabold text-primary">{currency}{Number(booking.price || 0).toLocaleString('en-IN')}</dd>
                    </div>
                  )}
                  {booking.serviceType === 'airport_transfer' && (
                    <p className="text-[11px] text-emerald-600 font-medium mt-1">
                      ✓ Terminal pickup, toll, parking and wait time are listed in your fare breakup.
                    </p>
                  )}
                </div>
              </dl>
            </section>

            {/* Vehicle Details (Full Span) */}
            <section className="rounded-2xl border border-borderColor p-6 lg:col-span-2">
              <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                <h3 className="font-bold text-gray-900 text-base">
                  {booking.bookingMode === 'category' ? 'Category Tier Booking' : 'Assigned Vehicle Details'}
                </h3>
                {booking.bookingMode === 'category' && (
                  <span className="text-[11px] font-semibold text-teal-700 bg-teal-50 border border-teal-200 px-2.5 py-0.5 rounded-full">
                    ✓ Driver & Vehicle Registration Dispatched 2 Hours Before Pickup
                  </span>
                )}
              </div>
              <div className="grid gap-6 sm:grid-cols-[16rem_1fr] sm:items-center">
                <div className="aspect-video w-full rounded-2xl bg-gradient-to-b from-slate-50 to-slate-100/60 p-3.5 border border-borderColor flex items-center justify-center overflow-hidden">
                  <img
                    src={getCarDisplayImage(car)}
                    alt={`${car.brand} ${car.model}`}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-primary/10 text-primary">
                      {booking.bookingMode === 'category' ? (booking.bookedTierName || `${car.category} Tier`) : car.category}
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-slate-100 text-slate-800 border border-slate-200">
                      🎨 {booking.selectedColor || 'White'} Finish
                    </span>
                    <span className="text-xs text-gray-500">• Clean AC Cab</span>
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mt-1">
                    {booking.bookingMode === 'category'
                      ? (booking.bookedTierName || `${car.brand} ${car.model} or equivalent`)
                      : `${car.brand} ${car.model}`}
                  </h4>
                  <p className="text-xs text-gray-500 mt-1">
                    {booking.bookingMode === 'category' && booking.bookedModels
                      ? `Category tier includes: ${booking.bookedModels}`
                      : car.description}
                  </p>
                  <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs text-gray-700">
                    <div className="p-2.5 rounded-xl bg-light/60 font-semibold">👥 {car.seating_capacity} Seats</div>
                    <div className="p-2.5 rounded-xl bg-light/60 font-semibold">⛽ {car.fuel_type}</div>
                    <div className="p-2.5 rounded-xl bg-light/60 font-semibold">⚙️ {car.transmission}</div>
                    <div className="p-2.5 rounded-xl bg-light/60 font-semibold">📍 {car.location}</div>
                  </div>
                </div>
              </div>
            </section>

            {/* Optional Post-Booking Account Setup for Guests (Job Portal Style) */}
            {!user && (
              <div className="mt-8 p-5 bg-blue-50/60 border border-blue-200/80 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 print:hidden">
                <div>
                  <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                    <span>🔐</span> Want faster 1-click bookings next time?
                  </h4>
                  <p className="text-xs text-slate-600 mt-1">
                    Your trip is already confirmed. Create a password to save your ride history and invoice receipts.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowLogin(true)}
                  className="px-4 py-2 bg-primary hover:bg-primary-dull text-white text-xs font-semibold rounded-xl shadow-xs transition shrink-0 cursor-pointer"
                >
                  Create Account (Optional)
                </button>
              </div>
            )}
          </div>

          {/* Bottom Footer Actions */}
          <div className="mt-8 flex flex-wrap gap-3 border-t border-borderColor pt-6 sm:justify-end print:hidden">
            <Link
              to="/booking"
              className="rounded-xl border border-borderColor px-6 py-3 text-center text-xs font-semibold text-gray-700 transition hover:bg-light"
            >
              Book Another Journey
            </Link>
            <a
              href={`https://api.whatsapp.com/send?phone=919873041678&text=${encodeURIComponent(
                `Hello GoRido! I just booked reservation #${booking._id.slice(-8).toUpperCase()} for ${car.brand} ${car.model}. Pickup: ${booking.pickupLocation} on ${booking.pickupDate.split('T')[0]}.`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-emerald-600 hover:bg-emerald-700 px-6 py-3 text-center text-xs font-bold text-white transition shadow-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>WhatsApp Updates</span>
            </a>
            {!isPaid && !isPartiallyPaid && booking.status !== 'cancelled' && (
              <button
                type="button"
                onClick={handlePayNow}
                disabled={paying}
                className="rounded-xl bg-amber-500 hover:bg-amber-600 disabled:opacity-60 px-6 py-3 text-center text-xs font-bold text-white transition shadow-xs cursor-pointer"
              >
                {paying ? 'Opening payment…' : `Pay Advance ${currency}${Number(booking.advanceAmount || booking.price || 0).toLocaleString('en-IN')} (UPI / Card)`}
              </button>
            )}
            <button
              type="button"
              onClick={handleDownloadInvoice}
              disabled={downloadingInvoice}
              className="rounded-xl bg-primary hover:bg-primary-dull disabled:opacity-60 px-6 py-3 text-center text-xs font-bold text-white transition shadow-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>{downloadingInvoice ? 'Generating PDF...' : 'Download Official Invoice (PDF)'}</span>
            </button>
            <button
              type="button"
              onClick={handlePrintInvoice}
              className="rounded-xl bg-slate-900 hover:bg-slate-800 px-6 py-3 text-center text-xs font-bold text-white transition shadow-xs cursor-pointer"
            >
              Print Receipt
            </button>
          </div>
        </div>
      </div>

      {/* DEDICATED PRINT-ONLY INVOICE TEMPLATE (Visible ONLY when printing or saving as PDF) */}
      <div id="gorido-print-invoice" className="hidden print:block text-slate-900 bg-white">
        {/* Invoice Header Banner */}
        <div className="flex items-start justify-between border-b-2 border-primary pb-4 mb-5">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-3.5 h-3.5 rounded-full bg-primary inline-block"></span>
              <span className="text-2xl font-black tracking-tight text-primary">GoRido</span>
            </div>
            <p className="text-[10px] font-bold tracking-wider uppercase text-slate-500">Cab With Driver · Outstation · Airport · Hourly</p>
            <p className="text-xs text-slate-600 mt-0.5 font-medium">GoRido Premium Cabs</p>
            {COMPANY.address && <p className="text-[11px] text-slate-500">{COMPANY.address}</p>}
            <p className="text-[11px] text-slate-500">{COMPANY.gstin ? `GSTIN: ${COMPANY.gstin} • ` : ''}SAC: 9966</p>
          </div>

          <div className="text-right">
            <span className="inline-block px-3 py-1 rounded-md bg-blue-50 text-primary text-xs font-black tracking-wider uppercase border border-blue-200 mb-2">
              TAX INVOICE
            </span>
            <p className="text-xs font-bold text-slate-800">
              Invoice No: <span className="font-mono">INV-{booking._id.slice(-8).toUpperCase()}</span>
            </p>
            <p className="text-xs text-slate-600 mt-0.5">
              Booking Ref: <span className="font-mono">{booking._id}</span>
            </p>
            <p className="text-xs text-slate-600 mt-0.5">
              Date: {formatDate(booking.createdAt || booking.pickupDate)}
            </p>
            <div className="mt-2">
              <span className={`inline-block px-2.5 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider ${
                booking.paymentStatus === 'paid'
                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                  : booking.paymentStatus === 'partially_paid'
                  ? 'bg-blue-100 text-blue-800 border border-blue-300'
                  : 'bg-amber-100 text-amber-800 border border-amber-300'
              }`}>
                {booking.paymentStatus === 'paid'
                  ? '● PAID IN FULL'
                  : booking.paymentStatus === 'partially_paid'
                  ? '● 20% ADVANCE PAID (BALANCE ON PICKUP)'
                  : '○ PAYMENT PENDING'}
              </span>
            </div>
          </div>
        </div>

        {/* 2-Column Grid: Service Provider & Billed To */}
        <div className="grid grid-cols-2 gap-4 border border-slate-200 rounded-xl p-4 mb-5 bg-slate-50/50">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">SERVICE PROVIDER</p>
            <p className="text-xs font-bold text-slate-900">GoRido Premium Cabs Pvt. Ltd.</p>
            <p className="text-xs text-slate-600 mt-0.5">IGI Airport Zone, Aerocity, New Delhi - 110037</p>
            <p className="text-xs text-slate-600">Support: WhatsApp 24x7 • Email: cs@gorido.in</p>
            <p className="text-xs text-slate-600">Website: www.gorido.in</p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">BILLED TO (PASSENGER)</p>
            <p className="text-xs font-bold text-slate-900">{booking.customerName || user?.name || 'Valued Passenger'}</p>
            <p className="text-xs text-slate-600 mt-0.5">Phone: {booking.customerPhone || 'N/A'}</p>
            <p className="text-xs text-slate-600">Email: {booking.customerEmail || user?.email || 'N/A'}</p>
            {booking.customerGstin ? (
              <p className="text-xs font-semibold text-primary mt-0.5">GSTIN: {booking.customerGstin}</p>
            ) : (
              <p className="text-xs text-slate-500">Place of Supply: Inter-City / Airport Zone (Delhi-NCR)</p>
            )}
          </div>
        </div>

        {/* Journey Details Banner */}
        <div className="border border-slate-200 rounded-xl p-4 mb-5 bg-blue-50/30">
          <p className="text-[10px] font-bold uppercase tracking-wider text-primary mb-2">RESERVATION & ROUTE DETAILS</p>
          <div className="grid grid-cols-3 gap-3 text-xs">
            <div>
              <p className="text-slate-500 text-[11px]">Vehicle Assigned</p>
              <p className="font-bold text-slate-900 mt-0.5">{car ? `${car.brand} ${car.model}` : 'Driver Vehicle'}</p>
              <p className="text-[11px] text-slate-500 capitalize">{booking.serviceType ? booking.serviceType.replace(/_/g, ' ') : 'Outstation'} Transfer</p>
            </div>
            <div>
              <p className="text-slate-500 text-[11px]">Pickup Schedule</p>
              <p className="font-bold text-slate-900 mt-0.5">{formatDate(booking.pickupDate)}</p>
              <p className="text-[11px] text-slate-600">{booking.pickupTime || 'As per schedule'}</p>
            </div>
            <div>
              <p className="text-slate-500 text-[11px]">Driver & Status</p>
              <p className="font-bold text-emerald-700 mt-0.5">{booking.driverName || 'Commercial Driver Assigned'}</p>
              <p className="text-[11px] text-slate-500">Cab: DL Commercial Tourist Cab</p>
            </div>
          </div>

          <div className="mt-3 pt-3 border-t border-slate-200/80 grid grid-cols-2 gap-3 text-xs">
            <div>
              <span className="font-bold text-slate-700">Pickup: </span>
              <span className="text-slate-600">{booking.pickupLocation}</span>
            </div>
            {booking.dropLocation && (
              <div>
                <span className="font-bold text-slate-700">Drop-off: </span>
                <span className="text-slate-600">{booking.dropLocation}</span>
              </div>
            )}
          </div>
        </div>

        {/* Itemized Fare Breakdown Table */}
        <div className="border border-slate-200 rounded-xl overflow-hidden mb-5">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-slate-800 text-white font-semibold">
                <th className="py-2.5 px-3 w-10">#</th>
                <th className="py-2.5 px-3">Service Description</th>
                <th className="py-2.5 px-3 w-20">SAC</th>
                <th className="py-2.5 px-3 w-16 text-center">Qty</th>
                <th className="py-2.5 px-3 text-right w-28">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              <tr>
                <td className="py-2 px-3 text-slate-500">1</td>
                <td className="py-2 px-3 font-medium text-slate-800">
                  Driver Tariff ({car ? `${car.brand} ${car.model}` : 'Cab'} - {booking.serviceType ? booking.serviceType.replace(/_/g, ' ') : 'Trip'})
                </td>
                <td className="py-2 px-3 text-slate-600">9966</td>
                <td className="py-2 px-3 text-center text-slate-600">1</td>
                <td className="py-2 px-3 text-right font-semibold text-slate-800">
                  {currency} {Math.round(Number(booking.price) / 1.05).toLocaleString('en-IN')}
                </td>
              </tr>
              {booking.fareBreakdown?.extraKmAmount > 0 && (
                <tr>
                  <td className="py-2 px-3 text-slate-500">2</td>
                  <td className="py-2 px-3 text-slate-800">
                    Extra Distance Allowance ({booking.fareBreakdown.extraKm} km @ {currency}{booking.fareBreakdown.extraKmRate}/km)
                  </td>
                  <td className="py-2 px-3 text-slate-600">9966</td>
                  <td className="py-2 px-3 text-center text-slate-600">1</td>
                  <td className="py-2 px-3 text-right text-slate-800">
                    {currency} {Math.round(booking.fareBreakdown.extraKmAmount * 0.952).toLocaleString('en-IN')}
                  </td>
                </tr>
              )}
              {booking.fareBreakdown?.airportEntryFee > 0 && (
                <tr>
                  <td className="py-2 px-3 text-slate-500">3</td>
                  <td className="py-2 px-3 text-slate-800">Airport Authority Access & Parking Toll</td>
                  <td className="py-2 px-3 text-slate-600">9966</td>
                  <td className="py-2 px-3 text-center text-slate-600">1</td>
                  <td className="py-2 px-3 text-right text-slate-800">
                    {currency} {Math.round(booking.fareBreakdown.airportEntryFee * 0.952).toLocaleString('en-IN')}
                  </td>
                </tr>
              )}
              {booking.fareBreakdown?.addonAmount > 0 && (
                <tr>
                  <td className="py-2 px-3 text-slate-500">4</td>
                  <td className="py-2 px-3 text-slate-800">Amenities & Special Add-ons</td>
                  <td className="py-2 px-3 text-slate-600">9966</td>
                  <td className="py-2 px-3 text-center text-slate-600">1</td>
                  <td className="py-2 px-3 text-right text-slate-800">
                    {currency} {Math.round(booking.fareBreakdown.addonAmount * 0.952).toLocaleString('en-IN')}
                  </td>
                </tr>
              )}
              {(booking.fareBreakdown?.discount > 0 || booking.discountAmount > 0) && (
                <tr className="bg-emerald-50/60 text-emerald-800">
                  <td className="py-2 px-3">★</td>
                  <td className="py-2 px-3 font-semibold">Special Promotional Discount ({booking.couponCode || 'APPLIED'})</td>
                  <td className="py-2 px-3">9966</td>
                  <td className="py-2 px-3 text-center">1</td>
                  <td className="py-2 px-3 text-right font-bold">
                    - {currency} {Number(booking.fareBreakdown?.discount || booking.discountAmount).toLocaleString('en-IN')}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Totals & Tax Calculation Grid */}
        <div className="flex justify-between items-start mb-6">
          <div className="w-1/2 pr-4 text-xs">
            <p className="font-bold text-slate-700 uppercase tracking-wider text-[10px] mb-1">PAYMENT & BANK INFO</p>
            {COMPANY.bankAccount && COMPANY.bankIfsc ? (
              <>
                <p className="text-slate-600">Account: GoRido Premium Cabs</p>
                {COMPANY.bankName && <p className="text-slate-600">Bank: {COMPANY.bankName}</p>}
                <p className="text-slate-600">A/C: {COMPANY.bankAccount} • IFSC: {COMPANY.bankIfsc}</p>
              </>
            ) : (
              <p className="text-slate-600">Pay online from this page (card / UPI / NetBanking).</p>
            )}
            <p className="text-slate-500 text-[11px] mt-2">
              Payment Method: {booking.paymentMethod ? booking.paymentMethod === 'razorpay' ? 'ONLINE' : booking.paymentMethod.toUpperCase() : 'ONLINE'}
            </p>
          </div>

          <div className="w-1/2 border border-slate-200 rounded-xl p-3 bg-slate-50/80 text-xs">
            {(() => {
              const pickupLoc = ((booking.pickupLocation || "") + " " + (booking.fromCity || "")).toLowerCase();
              // Same rule as the server invoice: CGST+SGST only inside Uttarakhand, IGST everywhere else
              const isUttarakhand = booking.addressState
                ? booking.addressState.trim().toLowerCase() === 'uttarakhand'
                : /\b(uttarakhand|dehradun|haridwar|rishikesh|mussoorie|nainital|haldwani|kathgodam|roorkee|rudrapur|almora|ranikhet)\b/.test(pickupLoc);
              const taxableTotal = Math.round((Number(booking.price) / 1.05) * 100) / 100;
              const totalGst = Math.round((Number(booking.price) - taxableTotal) * 100) / 100;
              const halfGst = Math.round((totalGst / 2) * 100) / 100;
              return (
                <>
                  <div className="flex justify-between py-1 text-slate-600">
                    <span>Taxable Subtotal:</span>
                    <span className="font-semibold">{currency} {taxableTotal.toLocaleString('en-IN')}</span>
                  </div>
                  {isUttarakhand ? (
                    <>
                      <div className="flex justify-between py-1 text-slate-600">
                        <span>CGST @ 2.5%:</span>
                        <span>{currency} {halfGst.toLocaleString('en-IN')}</span>
                      </div>
                      <div className="flex justify-between py-1 text-slate-600">
                        <span>SGST @ 2.5%:</span>
                        <span>{currency} {halfGst.toLocaleString('en-IN')}</span>
                      </div>
                    </>
                  ) : (
                    <div className="flex justify-between py-1 text-slate-600">
                      <span>IGST @ 5.0% (Inter-State):</span>
                      <span>{currency} {totalGst.toLocaleString('en-IN')}</span>
                    </div>
                  )}
                </>
              );
            })()}
            <div className="flex justify-between py-2 border-t border-slate-300 font-black text-sm text-slate-900 mt-1">
              <span>TOTAL AMOUNT:</span>
              <span className="text-primary">{currency} {Number(booking.price).toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>

        {/* Terms & Conditions */}
        <div className="border-t border-slate-200 pt-3 text-[10px] text-slate-500 leading-relaxed">
          <p className="font-bold text-slate-700 mb-0.5">Terms & Instructions:</p>
          <p>1. All rides include clean commercial vehicles, verified drivers, passenger insurance, and fuel.</p>
          <p>2. Cancellations made more than 4 hours before scheduled departure receive a full refund; a sliding fee applies closer to departure.</p>
          <p>3. Parking beyond complimentary airport waiting and inter-state permit charges are payable as per actual receipts.</p>
          <div className="flex items-center justify-between mt-3 pt-2 border-t border-slate-100 text-slate-400">
            <span>Computer generated digital invoice in compliance with CGST Rules, 2017.</span>
            <span className="font-semibold text-slate-600">Authorized Signatory: GoRido Premium Cabs</span>
          </div>
        </div>
      </div>
    </main>
  );
};

export default BookingConfirmation;
