import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  Lock,
  Car,
  MapPin,
  Calendar,
  User,
  Phone,
  Clock,
  ArrowRight,
  Star,
  Download,
  Edit2,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
  Sparkles,
  ChevronRight,
  Search,
  FileText,
  ShieldCheck
} from 'lucide-react';
import { assets } from '../assets/assets';
import Title from '../components/Title';
import SEO from '../components/SEO';
import { TravelLogPattern } from '../components/ContextualBgPatterns';
import { getCarDisplayImage } from '../data/carViewImages';
import { useAppContext } from '../context/AppContext';
import toast from 'react-hot-toast';

const MyBookings = () => {
  const { axios, user, currency, setShowLogin } = useAppContext();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  // Cancellation State
  const [cancelModalBooking, setCancelModalBooking] = useState(null);
  const [cancelReason, setCancelReason] = useState('');
  const [isCancelling, setIsCancelling] = useState(false);

  // Review Modal State
  const [reviewModalBooking, setReviewModalBooking] = useState(null);
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);

  // Modify Booking Modal State
  const [modifyModalBooking, setModifyModalBooking] = useState(null);
  const [modifyPickupDate, setModifyPickupDate] = useState('');
  const [modifyReturnDate, setModifyReturnDate] = useState('');
  const [modifyPickupTime, setModifyPickupTime] = useState('10:00 AM');
  const [isModifying, setIsModifying] = useState(false);

  // Guest Booking Tracker State
  const navigate = useNavigate();
  const [guestTab, setGuestTab] = useState('track');
  const [trackBookingId, setTrackBookingId] = useState('');
  const [trackIdentifier, setTrackIdentifier] = useState('');
  const [isTrackLoading, setIsTrackLoading] = useState(false);

  const handleTrackBooking = async (e) => {
    e.preventDefault();
    const cleanId = trackBookingId.trim();
    const cleanIden = trackIdentifier.trim();

    if (!cleanId || !cleanIden) {
      toast.error('Please enter both your Booking ID and registered Mobile or Email');
      return;
    }

    try {
      setIsTrackLoading(true);
      const { data } = await axios.post('/api/bookings/track', {
        bookingId: cleanId,
        identifier: cleanIden
      });

      if (data.success && data.booking) {
        toast.success('Booking verified! Loading your trip details & invoice...');
        navigate(`/booking-confirmation/${data.booking._id}`);
      } else {
        toast.error(data.message || 'No booking found with these details');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || 'Verification failed. Please check your Booking ID.');
    } finally {
      setIsTrackLoading(false);
    }
  };

  const fetchMyBookings = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get('/api/bookings/user');
      if (data.success) {
        setBookings(data.bookings);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCancelBooking = async () => {
    if (!cancelModalBooking) return;
    try {
      setIsCancelling(true);
      const { data } = await axios.post('/api/bookings/cancel', {
        bookingId: cancelModalBooking._id,
        reason: cancelReason || 'Change of travel plans'
      });

      if (data.success) {
        toast.success(data.message);
        setCancelModalBooking(null);
        setCancelReason('');
        fetchMyBookings();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsCancelling(false);
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!reviewModalBooking) return;

    try {
      setIsSubmittingReview(true);
      const { data } = await axios.post('/api/bookings/review', {
        bookingId: reviewModalBooking._id,
        rating,
        review: reviewText
      });

      if (data.success) {
        toast.success(data.message || 'Review recorded successfully! +50 Points');
        setReviewModalBooking(null);
        setReviewText('');
        fetchMyBookings();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setIsSubmittingReview(false);
    }
  };

  const handleDownloadInvoice = async (bookingId) => {
    try {
      toast.loading('Generating Indian GST Tax Invoice...', { id: 'invoice-toast' });
      const res = await axios.get(`/api/bookings/invoice/${bookingId}`, {
        responseType: 'blob'
      });
      const blob = new Blob([res.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `GoRido-GST-Invoice-${bookingId.slice(-6).toUpperCase()}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
      toast.success('GST Invoice downloaded successfully!', { id: 'invoice-toast' });
    } catch (err) {
      console.error('Invoice error:', err);
      toast.error('Failed to download invoice', { id: 'invoice-toast' });
    }
  };

  const handleOpenModify = (booking) => {
    setModifyModalBooking(booking);
    setModifyPickupDate(booking.pickupDate ? booking.pickupDate.split('T')[0] : '');
    setModifyReturnDate(booking.returnDate ? booking.returnDate.split('T')[0] : '');
    setModifyPickupTime(booking.pickupTime || '10:00 AM');
  };

  const handleSubmitModify = async (e) => {
    e.preventDefault();
    if (!modifyModalBooking) return;

    try {
      setIsModifying(true);
      const { data } = await axios.post('/api/bookings/modify', {
        bookingId: modifyModalBooking._id,
        pickupDate: modifyPickupDate,
        returnDate: modifyReturnDate,
        pickupTime: modifyPickupTime
      });

      if (data.success) {
        toast.success(data.message);
        setModifyModalBooking(null);
        fetchMyBookings();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setIsModifying(false);
    }
  };

  useEffect(() => {
    if (user) {
      fetchMyBookings();
    } else {
      setLoading(false);
    }
  }, [user]);

  // Helper to determine status step in live timeline
  const getTimelineStep = (booking) => {
    if (booking.status === 'cancelled') return -1;
    if (booking.status === 'completed') return 4;
    if (booking.driverName) return 3;
    if (booking.status === 'confirmed' || booking.paymentStatus === 'paid' || booking.paymentStatus === 'partially_paid') return 2;
    return 1;
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-[#F3F6FF]/60 via-light/20 to-white min-h-screen pt-8 sm:pt-12 pb-24 sm:pb-16 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32">
      <TravelLogPattern />
      <SEO
        title="My Bookings & Travel History - GoRido"
        description="View your active and past GoRido car rental bookings, download receipts, track driver dispatch, rate your trips, or manage cancellations."
      />

      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <Title
            title="My Bookings & Trips"
            subTitle="View and manage all your active reservations, past trips, and tax invoices"
            align="left"
          />
          <Link
            to="/profile"
            className="self-start sm:self-center px-4 py-2 rounded-xl bg-white border border-slate-200 hover:border-primary text-slate-700 text-xs font-bold transition flex items-center gap-1.5 shadow-2xs"
          >
            <User size={13} className="text-primary" />
            <span>My Profile & Rewards</span>
          </Link>
        </div>

        {!user ? (
          <div className="mt-10 bg-white rounded-3xl border border-slate-200/80 shadow-md max-w-xl mx-auto overflow-hidden">
            {/* Header Tabs */}
            <div className="grid grid-cols-2 p-1.5 bg-slate-100/90 border-b border-slate-200 text-xs font-bold">
              <button
                type="button"
                onClick={() => setGuestTab('track')}
                className={`py-2.5 px-3 rounded-2xl flex items-center justify-center gap-2 transition cursor-pointer ${
                  guestTab === 'track'
                    ? 'bg-white text-primary shadow-xs font-extrabold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Search size={14} className="shrink-0" />
                <span>Track Guest Booking</span>
              </button>
              <button
                type="button"
                onClick={() => setGuestTab('login')}
                className={`py-2.5 px-3 rounded-2xl flex items-center justify-center gap-2 transition cursor-pointer ${
                  guestTab === 'login'
                    ? 'bg-white text-primary shadow-xs font-extrabold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <User size={14} className="shrink-0" />
                <span>GoRido Account</span>
              </button>
            </div>

            {/* Tab 1: Track Guest Booking */}
            {guestTab === 'track' ? (
              <div className="p-6 sm:p-8">
                <div className="text-center mb-6">
                  <div className="w-12 h-12 mx-auto rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-3">
                    <FileText size={24} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900">Track Ride or Download Invoice</h3>
                  <p className="text-xs text-slate-500 mt-1 max-w-md mx-auto leading-relaxed">
                    Booked without signing in? Enter your Booking ID and registered phone number or email to view live driver dispatch and download your tax receipt.
                  </p>
                </div>

                <form onSubmit={handleTrackBooking} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Booking ID <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={trackBookingId}
                        onChange={(e) => setTrackBookingId(e.target.value)}
                        placeholder="e.g. 67ad183f0694e9..."
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-primary focus:bg-white transition"
                        required
                      />
                    </div>
                    <p className="text-[11px] text-slate-400 mt-1">Found on your booking confirmation screen or SMS/email</p>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Registered Mobile Number or Email <span className="text-rose-500">*</span>
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        value={trackIdentifier}
                        onChange={(e) => setTrackIdentifier(e.target.value)}
                        placeholder="e.g. 9876543210 or name@example.com"
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-primary focus:bg-white transition"
                        required
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isTrackLoading}
                    className="w-full py-3 bg-primary hover:bg-primary-dull text-white text-xs font-bold rounded-xl transition shadow-sm cursor-pointer flex items-center justify-center gap-2 active:scale-[0.99] disabled:opacity-50 mt-2"
                  >
                    {isTrackLoading ? (
                      <span>Searching Booking...</span>
                    ) : (
                      <>
                        <Search size={14} />
                        <span>Find Booking &amp; Invoice</span>
                        <ArrowRight size={14} />
                      </>
                    )}
                  </button>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                    <span className="flex items-center gap-1">
                      <ShieldCheck size={13} className="text-emerald-600" />
                      Encrypted verification
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowLogin(true)}
                      className="text-primary hover:underline font-bold"
                    >
                      Have an account? Sign In →
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              /* Tab 2: Account Sign In */
              <div className="p-8 sm:p-12 text-center">
                <Lock size={44} className="mx-auto text-primary mb-2" />
                <h3 className="text-xl font-bold text-gray-900 mt-4">Sign In with Your Account</h3>
                <p className="text-gray-500 text-xs mt-2 leading-relaxed max-w-sm mx-auto">
                  Login to unlock your complete ride history, earn loyalty reward credits, and store multiple passenger profiles.
                </p>
                <button
                  type="button"
                  onClick={() => setShowLogin(true)}
                  className="mt-6 px-8 py-3 bg-primary hover:bg-primary-dull text-white text-xs font-bold rounded-xl transition shadow-md cursor-pointer inline-flex items-center gap-1.5 active:scale-95"
                >
                  <span>Sign In / Register</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            )}
          </div>
        ) : loading ? (
          <div className="text-center py-20 text-gray-500 font-medium">Loading your reservations...</div>
        ) : bookings.length === 0 ? (
          <div className="mt-10 space-y-10">
            <div className="bg-white rounded-3xl p-10 sm:p-12 text-center border border-borderColor shadow-sm">
              <Car size={44} className="mx-auto text-slate-300 mb-2" />
              <h3 className="text-xl font-bold text-gray-900 mt-4">No Bookings Found</h3>
              <p className="text-gray-500 text-sm mt-2 max-w-md mx-auto leading-relaxed">
                You haven’t booked any journeys yet. Book verified cabs for airport transfers, city rides, and outstation trips!
              </p>
              <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
                <Link
                  to="/booking"
                  className="px-6 py-2.5 bg-primary hover:bg-primary-dull text-white text-xs font-bold rounded-xl transition shadow-md inline-flex items-center gap-1"
                >
                  <span>Book Airport Transfer</span>
                  <ArrowRight size={13} />
                </Link>
                <Link
                  to="/cars"
                  className="px-6 py-2.5 border border-borderColor hover:bg-light text-gray-700 text-xs font-bold rounded-xl transition"
                >
                  Explore Fleet Catalog
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6 mt-8">
            {bookings.map((booking, index) => {
              const isPaid = booking.paymentStatus === 'paid';
              const canCancel = booking.status === 'pending' || booking.status === 'confirmed';
              const canModify = booking.status === 'pending' || booking.status === 'confirmed';
              const isCompleted = booking.status === 'completed';
              const step = getTimelineStep(booking);

              return (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06, duration: 0.35 }}
                  key={booking._id}
                  className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-200/90 shadow-sm hover:shadow-md transition space-y-5"
                >
                  {/* Card Top Row: Image & Car, Service, Status */}
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    {/* Car Image + Details (Col 4) */}
                    <div className="md:col-span-4 flex items-center gap-4">
                      <div className="w-24 h-20 sm:w-28 sm:h-24 aspect-video rounded-2xl bg-gradient-to-b from-slate-50 to-slate-100/60 p-2 border border-borderColor flex items-center justify-center shrink-0 overflow-hidden">
                        <img
                          src={getCarDisplayImage(booking.car)}
                          alt=""
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-light text-primary">
                            {booking.serviceType ? booking.serviceType.replace('_', ' ') : 'Rental'}
                          </span>
                        </div>
                        <h4 className="text-base font-bold text-gray-900 mt-1">
                          {booking.car ? `${booking.car.brand} ${booking.car.model}` : 'Vehicle'}
                        </h4>
                        <p className="text-xs text-gray-400 mt-0.5 font-mono">
                          Booking ID: #{booking._id.slice(-6).toUpperCase()}
                        </p>
                      </div>
                    </div>

                    {/* Trip Details (Col 5) */}
                    <div className="md:col-span-5 text-xs text-gray-600 space-y-2 border-t md:border-t-0 md:border-l border-borderColor/60 pt-4 md:pt-0 md:pl-6">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold capitalize ${
                          booking.status === 'confirmed'
                            ? 'bg-emerald-100 text-emerald-800'
                            : booking.status === 'completed'
                            ? 'bg-blue-100 text-blue-800'
                            : booking.status === 'cancelled'
                            ? 'bg-rose-100 text-rose-800'
                            : 'bg-amber-100 text-amber-800'
                        }`}>
                          Status: {booking.status}
                        </span>
                        <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase ${
                          isPaid
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : booking.paymentStatus === 'partially_paid'
                            ? 'bg-blue-50 text-blue-700 border border-blue-200'
                            : 'bg-gray-100 text-gray-600'
                        }`}>
                          {isPaid ? 'Paid in Full' : booking.paymentStatus === 'partially_paid' ? '20% Advance Paid' : 'Payment pending'}
                        </span>
                        {booking.flightNumber && booking.flightNumber !== 'N/A' && (
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-blue-700 border border-blue-200">
                            ✈️ {booking.flightNumber}
                          </span>
                        )}
                      </div>

                      <div className="flex items-start gap-2 text-gray-800 font-medium">
                        <MapPin size={14} className="text-primary shrink-0 mt-0.5" />
                        <span>{booking.pickupLocation} {booking.dropLocation && `➔ ${booking.dropLocation}`}</span>
                      </div>

                      <div className="flex items-center gap-2 text-gray-500">
                        <Calendar size={14} className="text-slate-400 shrink-0" />
                        <span>
                          {booking.pickupDate.split('T')[0]} ({booking.pickupTime || '10:00 AM'}) to {booking.returnDate.split('T')[0]}
                        </span>
                      </div>

                      {/* Driver Details */}
                      {booking.driverName ? (
                        <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200/80 text-emerald-900 space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-xs flex items-center gap-1.5 text-emerald-800">
                              <User size={13} className="text-emerald-700" />
                              <span>{booking.driverName}</span>
                              {booking.vehicleNumber && (
                                <span className="px-1.5 py-0.2 bg-white text-emerald-700 rounded border border-emerald-300 text-[10px] uppercase font-mono">
                                  {booking.vehicleNumber}
                                </span>
                              )}
                            </span>
                            <a
                              href={`tel:${booking.driverPhone}`}
                              className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-[11px] font-bold transition inline-flex items-center gap-1"
                            >
                              <Phone size={11} />
                              <span>Call</span>
                            </a>
                          </div>
                          {booking.driverETA && (
                            <p className="text-[11px] text-emerald-700 flex items-center gap-1">
                              <Clock size={11} /> ETA: {booking.driverETA}
                            </p>
                          )}
                        </div>
                      ) : booking.status !== 'cancelled' ? (
                        <p className="text-[11px] text-gray-400 italic flex items-center gap-1">
                          <Car size={13} className="text-slate-400 shrink-0" />
                          <span>Driver details are sent via WhatsApp 1 hour before the trip.</span>
                        </p>
                      ) : null}
                    </div>

                    {/* Price & Primary Actions (Col 3) */}
                    <div className="md:col-span-3 flex flex-row md:flex-col justify-between items-center md:items-end gap-3 border-t md:border-t-0 md:border-l border-borderColor/60 pt-4 md:pt-0 md:pl-6">
                      <div className="text-left md:text-right">
                        <span className="text-[11px] text-gray-400 block uppercase font-medium">Total Fare</span>
                        <span className="text-2xl font-black text-primary">
                          {currency}{booking.price?.toLocaleString('en-IN')}
                        </span>
                        {booking.serviceType === 'airport_transfer' && (booking.airportToll > 0 || booking.airportEntryFee > 0 || booking.fareBreakdown) && (
                          <span className="text-[10px] text-emerald-600 font-semibold block mt-0.5">
                            Incl. {booking.airportToll > 0 ? `₹${booking.airportToll} Toll` : ''}
                            {booking.airportToll > 0 && booking.airportEntryFee > 0 ? ' & ' : ''}
                            {booking.airportEntryFee > 0 ? `₹${booking.airportEntryFee} Airport Fee` : ''}
                            {!booking.airportToll && !booking.airportEntryFee ? 'Tolls & Parking Included' : ''}
                          </span>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center justify-end gap-2">
                        {/* PDF Invoice Download */}
                        <button
                          type="button"
                          onClick={() => handleDownloadInvoice(booking._id)}
                          className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition inline-flex items-center gap-1 cursor-pointer"
                          title="Download GST Tax Invoice"
                        >
                          <Download size={13} />
                          <span>Invoice PDF</span>
                        </button>

                        {/* WhatsApp Support Button */}
                        <a
                          href={`https://api.whatsapp.com/send?phone=919873041678&text=${encodeURIComponent(
                            `Hello GoRido Support, I have a question regarding my booking #${booking._id.slice(-6).toUpperCase()} for ${booking.car?.brand || 'Cab'}.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold transition inline-flex items-center gap-1 border border-emerald-200 cursor-pointer"
                        >
                          <MessageCircle size={13} />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Visual Status Progress Tracker Timeline */}
                  {booking.status !== 'cancelled' && (
                    <div className="pt-3 border-t border-slate-100">
                      <div className="flex items-center justify-between max-w-2xl mx-auto px-2 relative">
                        {/* Connecting Line */}
                        <div className="absolute top-3.5 left-6 right-6 h-0.5 bg-slate-200 -z-0" />
                        <div
                          className="absolute top-3.5 left-6 h-0.5 bg-primary transition-all duration-500 -z-0"
                          style={{
                            width:
                              step === 1 ? '10%' : step === 2 ? '40%' : step === 3 ? '75%' : '95%'
                          }}
                        />

                        {/* Step 1 */}
                        <div className="flex flex-col items-center relative z-10">
                          <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                            step >= 1 ? 'bg-primary text-white ring-4 ring-blue-50' : 'bg-slate-200 text-slate-500'
                          }`}>
                            1
                          </div>
                          <span className="text-[10px] font-bold text-slate-700 mt-1">Requested</span>
                        </div>

                        {/* Step 2 */}
                        <div className="flex flex-col items-center relative z-10">
                          <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                            step >= 2 ? 'bg-primary text-white ring-4 ring-blue-50' : 'bg-slate-200 text-slate-500'
                          }`}>
                            2
                          </div>
                          <span className="text-[10px] font-bold text-slate-700 mt-1">Confirmed</span>
                        </div>

                        {/* Step 3 */}
                        <div className="flex flex-col items-center relative z-10">
                          <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                            step >= 3 ? 'bg-primary text-white ring-4 ring-blue-50' : 'bg-slate-200 text-slate-500'
                          }`}>
                            3
                          </div>
                          <span className="text-[10px] font-bold text-slate-700 mt-1">Driver Ready</span>
                        </div>

                        {/* Step 4 */}
                        <div className="flex flex-col items-center relative z-10">
                          <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                            step >= 4 ? 'bg-emerald-500 text-white ring-4 ring-emerald-50' : 'bg-slate-200 text-slate-500'
                          }`}>
                            ✓
                          </div>
                          <span className="text-[10px] font-bold text-slate-700 mt-1">Completed</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Card Bottom Row: Action Controls (Review, Modify, Cancel, Rebook) */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100">
                    {/* Left: Review Feedback Display */}
                    <div>
                      {booking.rating ? (
                        <div className="flex items-center gap-1.5 text-xs text-slate-700 bg-amber-50 border border-amber-200/80 px-3 py-1 rounded-xl">
                          <div className="flex text-amber-500">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                size={13}
                                className={i < booking.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}
                              />
                            ))}
                          </div>
                          <span className="font-bold text-amber-900">{booking.rating}/5</span>
                          {booking.review && <span className="italic text-slate-600 truncate max-w-xs">"{booking.review}"</span>}
                        </div>
                      ) : isCompleted ? (
                        <button
                          type="button"
                          onClick={() => {
                            setReviewModalBooking(booking);
                            setRating(5);
                            setReviewText('');
                          }}
                          className="px-3.5 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
                        >
                          <Star size={13} className="text-amber-500 fill-amber-400" />
                          <span>Rate This Journey (+50 Points)</span>
                        </button>
                      ) : null}
                    </div>

                    {/* Right: Modification & Cancellation Buttons */}
                    <div className="flex flex-wrap items-center gap-2">
                      {canModify && (
                        <button
                          type="button"
                          onClick={() => handleOpenModify(booking)}
                          className="px-3.5 py-1.5 rounded-xl border border-slate-200 hover:border-primary text-slate-700 text-xs font-semibold transition flex items-center gap-1 cursor-pointer"
                        >
                          <Edit2 size={12} />
                          <span>Modify Dates</span>
                        </button>
                      )}

                      {canCancel && (
                        <button
                          type="button"
                          onClick={() => setCancelModalBooking(booking)}
                          className="px-3.5 py-1.5 rounded-xl border border-rose-200 hover:bg-rose-50 text-rose-600 text-xs font-semibold transition cursor-pointer"
                        >
                          Cancel
                        </button>
                      )}

                      {/* 1-Tap Rebook for Past/Completed Bookings */}
                      {(booking.status === 'completed' || booking.status === 'confirmed') && (
                        <Link
                          to={`/booking?serviceType=${booking.serviceType || 'airport_transfer'}&pickupLocation=${encodeURIComponent(
                            booking.pickupLocation || ''
                          )}&dropLocation=${encodeURIComponent(booking.dropLocation || '')}&passengers=${
                            booking.passengerCount || 1
                          }`}
                          className="px-3.5 py-1.5 rounded-xl bg-primary/10 hover:bg-primary hover:text-white text-primary text-xs font-bold transition cursor-pointer inline-flex items-center gap-1"
                        >
                          <span>Rebook Trip</span>
                          <ArrowRight size={12} />
                        </Link>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Review Modal */}
      {reviewModalBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-borderColor animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <Sparkles size={18} className="text-amber-500" />
                <span>Rate Your Ride</span>
              </h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700">
                +50 Reward Pts
              </span>
            </div>
            <p className="text-xs text-gray-500 mb-4">
              How was your trip with {reviewModalBooking.car ? `${reviewModalBooking.car.brand} ${reviewModalBooking.car.model}` : 'our cab'}? Your feedback helps us maintain 5-star service.
            </p>

            <form onSubmit={handleSubmitReview} className="space-y-4">
              {/* Star Rating selector */}
              <div className="flex items-center justify-center gap-2 py-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="p-1 cursor-pointer transition transform hover:scale-115"
                  >
                    <Star
                      size={28}
                      className={
                        (hoverRating || rating) >= star
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-slate-300'
                      }
                    />
                  </button>
                ))}
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Share Your Experience (Optional)
                </label>
                <textarea
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="The driver was punctual, car was clean and comfortable..."
                  rows="3"
                  className="w-full rounded-xl border border-slate-200 p-3 text-xs outline-none focus:border-primary focus:bg-white bg-slate-50 transition"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setReviewModalBooking(null)}
                  className="px-4 py-2 rounded-xl border border-borderColor text-xs font-semibold text-gray-600 hover:bg-light cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmittingReview}
                  className="px-5 py-2 rounded-xl bg-primary hover:bg-primary-dull text-white text-xs font-bold transition shadow-sm cursor-pointer"
                >
                  {isSubmittingReview ? 'Submitting...' : 'Submit Review'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modify Booking Dates Modal */}
      {modifyModalBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-borderColor animate-in fade-in zoom-in-95 duration-150">
            <h3 className="text-lg font-bold text-gray-900 mb-1">Modify Trip Dates</h3>
            <p className="text-xs text-gray-500 mb-4">
              Reschedule your booking #{modifyModalBooking._id.slice(-6).toUpperCase()} (subject to vehicle schedule availability).
            </p>

            <form onSubmit={handleSubmitModify} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">New Pickup Date</label>
                <input
                  type="date"
                  value={modifyPickupDate}
                  onChange={(e) => setModifyPickupDate(e.target.value)}
                  required
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-xs text-slate-800 bg-slate-50 focus:bg-white focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">New Return Date</label>
                <input
                  type="date"
                  value={modifyReturnDate}
                  onChange={(e) => setModifyReturnDate(e.target.value)}
                  required
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-xs text-slate-800 bg-slate-50 focus:bg-white focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Pickup Time</label>
                <input
                  type="text"
                  value={modifyPickupTime}
                  onChange={(e) => setModifyPickupTime(e.target.value)}
                  placeholder="e.g. 10:00 AM"
                  className="w-full px-3.5 py-2 border border-slate-200 rounded-xl text-xs text-slate-800 bg-slate-50 focus:bg-white focus:border-primary"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setModifyModalBooking(null)}
                  className="px-4 py-2 rounded-xl border border-borderColor text-xs font-semibold text-gray-600 hover:bg-light cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={isModifying}
                  className="px-5 py-2 rounded-xl bg-primary hover:bg-primary-dull text-white text-xs font-bold transition shadow-sm cursor-pointer"
                >
                  {isModifying ? 'Updating...' : 'Save New Dates'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Cancellation Modal */}
      {cancelModalBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-borderColor">
            <h3 className="text-xl font-bold text-gray-900">Cancel Reservation?</h3>
            <p className="text-sm text-gray-500 mt-2">
              Are you sure you want to cancel booking #{cancelModalBooking._id.slice(-6).toUpperCase()}?
              Refunds are processed per GoRido cancellation policy (&gt;72 hrs: full refund, 48–72 hrs: 75% refund, 24–48 hrs: 50% refund, &lt;24 hrs: non-refundable).
            </p>

            <div className="mt-4">
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                Reason for cancellation
              </label>
              <textarea
                value={cancelReason}
                onChange={(e) => setCancelReason(e.target.value)}
                placeholder="Change in schedule, flight delayed, found alternative..."
                rows="3"
                className="w-full rounded-xl border border-borderColor p-3 text-sm outline-none focus:border-primary"
              />
            </div>

            <div className="flex items-center justify-end gap-3 mt-6">
              <button
                type="button"
                onClick={() => setCancelModalBooking(null)}
                className="px-5 py-2.5 rounded-xl border border-borderColor text-xs font-semibold text-gray-600 hover:bg-light"
              >
                Keep Booking
              </button>
              <button
                type="button"
                onClick={handleCancelBooking}
                disabled={isCancelling}
                className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition shadow-sm cursor-pointer"
              >
                {isCancelling ? 'Cancelling...' : 'Confirm Cancellation'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyBookings;
