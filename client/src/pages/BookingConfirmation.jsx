import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { assets } from '../assets/assets';
import Loader from '../components/Loader';
import SEO from '../components/SEO';
import RouteMap from '../components/RouteMap';
import { useAppContext } from '../context/AppContext';
import { DispatchBookingPattern } from '../components/ContextualBgPatterns';
import toast from 'react-hot-toast';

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
        if (data.success) {
          setBooking(data.booking);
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

  const handlePrintInvoice = () => {
    window.print();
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
    description: 'Clean, sanitized air-conditioned vehicle with verified polite chauffeur.',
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

  return (
    <main className="relative overflow-hidden bg-light/40 px-6 py-10 md:px-16 md:py-14 lg:px-24 xl:px-32 min-h-screen">
      <DispatchBookingPattern variant="confirmation" />
      <SEO
        title={`Booking Confirmed #${confirmationCode}`}
        description="Your GoRido journey reservation summary, route details, and printable invoice receipt."
      />

      <div className="mx-auto max-w-5xl">
        {/* Printable Tax Invoice Container */}
        <div className="rounded-3xl border border-borderColor/80 bg-white px-6 py-8 shadow-sm sm:px-10 print:border-none print:shadow-none">
          {/* Top Actions (Hidden on Print) */}
          <div className="flex items-center justify-between border-b border-borderColor/60 pb-6 print:hidden">
            <Link
              to="/cars"
              className="inline-flex items-center gap-2 text-xs font-semibold text-gray-600 transition hover:text-primary"
            >
              <img src={assets.arrow_icon} alt="" className="h-3 rotate-180 opacity-70" />
              Browse More Cars
            </Link>

            <div className="flex items-center gap-3">
              <button
                onClick={handlePrintInvoice}
                className="px-4 py-2 rounded-xl border border-borderColor hover:border-primary text-gray-700 hover:text-primary text-xs font-semibold transition cursor-pointer flex items-center gap-1.5"
              >
                <span>🖨️</span> Print Tax Invoice / Receipt
              </button>
              <Link
                to="/my-bookings"
                className="px-4 py-2 rounded-xl bg-primary hover:bg-primary-dull text-white text-xs font-semibold transition"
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
              <span>Need help? Call us anytime at <a href="tel:+919873041678" className="font-bold text-primary hover:underline">+91 9873041678</a> or WhatsApp us.</span>
            </div>
          </div>

          {/* Interactive Google Map Route Section (Hidden on Print) */}
          <div className="mt-8 print:hidden">
            <RouteMap
              pickupLocation={booking.pickupLocation}
              dropLocation={booking.dropLocation}
              distanceKm={booking.distanceKm || 150}
              serviceType={booking.serviceType || 'outstation_oneway'}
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
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${isPaid ? 'bg-green-600 text-white' : 'bg-amber-500 text-white'
                  }`}>
                  {isPaid ? 'PAID (Razorpay)' : 'PAY ON PICKUP'}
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
                <div className="border-t border-borderColor pt-3">
                  <div className="flex justify-between items-baseline">
                    <dt className="font-bold text-gray-900 text-sm">Total Paid / Due:</dt>
                    <dd className="text-xl font-extrabold text-primary">{currency}{booking.price}</dd>
                  </div>
                  {booking.serviceType === 'airport_transfer' && (
                    <p className="text-[11px] text-emerald-600 font-medium mt-1">
                      ✓ All-inclusive: Terminal pickup, FastTag toll, parking & wait buffer included.
                    </p>
                  )}
                </div>
              </dl>
            </section>

            {/* Vehicle Details (Full Span) */}
            <section className="rounded-2xl border border-borderColor p-6 lg:col-span-2">
              <h3 className="font-bold text-gray-900 text-base mb-4">Assigned Vehicle Details</h3>
              <div className="grid gap-6 sm:grid-cols-[14rem_1fr] sm:items-center">
                <img
                  src={car.image}
                  alt={`${car.brand} ${car.model}`}
                  className="aspect-video w-full rounded-2xl object-cover bg-light border border-borderColor"
                />
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-primary/10 text-primary">
                      {car.category}
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-slate-100 text-slate-800 border border-slate-200">
                      🎨 {booking.selectedColor || 'White'} Finish
                    </span>
                    <span className="text-xs text-gray-500">• Model Year {car.year}</span>
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 mt-1">
                    {car.brand} {car.model}
                  </h4>
                  <p className="text-xs text-gray-500 mt-1">{car.description}</p>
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
            <a
              href={`/api/bookings/invoice/${booking._id}`}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="rounded-xl bg-primary hover:bg-primary-dull px-6 py-3 text-center text-xs font-bold text-white transition shadow-xs inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Download Official Invoice (PDF)</span>
            </a>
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
    </main>
  );
};

export default BookingConfirmation;
