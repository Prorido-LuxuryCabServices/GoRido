import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Lock,
  Car,
  MapPin,
  Calendar,
  User,
  Phone,
  Clock,
  ArrowRight,
} from 'lucide-react';
import { assets } from '../assets/assets';
import Title from '../components/Title';
import SEO from '../components/SEO';
import { useAppContext } from '../context/AppContext';
import toast from 'react-hot-toast';

const MyBookings = () => {
  const { axios, user, currency, setShowLogin, cars } = useAppContext();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancelModalBooking, setCancelModalBooking] = useState(null);
  const [cancelReason, setCancelReason] = useState('');
  const [isCancelling, setIsCancelling] = useState(false);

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

  useEffect(() => {
    if (user) {
      fetchMyBookings();
    } else {
      setLoading(false);
    }
  }, [user]);

  return (
    <div className="bg-light/30 min-h-screen py-8 sm:py-12 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32">
      <SEO
        title="My Bookings & Travel History"
        description="View your active and past GoRido car rental bookings, download receipts, track driver dispatch, or manage cancellations."
      />

      <div className="max-w-6xl mx-auto">
        <Title
          title="My Bookings"
          subTitle="View and manage all your active reservations, past trips, and tax invoices"
          align="left"
        />

        {!user ? (
          <div className="mt-12 bg-white rounded-3xl p-10 sm:p-14 text-center border border-borderColor shadow-sm max-w-lg mx-auto">
            <Lock size={44} className="mx-auto text-primary mb-2" />
            <h3 className="text-xl font-bold text-gray-900 mt-4">Sign In to View Bookings</h3>
            <p className="text-gray-500 text-sm mt-2 leading-relaxed">
              Please login with your account to access your upcoming rides, travel receipts, and trip history.
            </p>
            <button
              onClick={() => setShowLogin(true)}
              className="mt-6 px-8 py-3 bg-primary hover:bg-primary-dull text-white text-xs font-bold rounded-xl transition shadow-md cursor-pointer inline-flex items-center gap-1.5"
            >
              <span>Sign In / Register</span>
              <ArrowRight size={13} />
            </button>
          </div>
        ) : loading ? (
          <div className="text-center py-20 text-gray-500">Loading your reservations...</div>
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

              return (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08, duration: 0.4 }}
                  key={booking._id}
                  className="bg-white rounded-3xl p-6 sm:p-7 border border-borderColor/80 shadow-sm hover:shadow-md transition grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
                >
                  {/* Car Image + Details (Col 4) */}
                  <div className="md:col-span-4 flex items-center gap-4">
                    <img
                      src={booking.car?.image || "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=800"}
                      alt=""
                      className="w-24 h-20 sm:w-28 sm:h-24 aspect-video rounded-2xl object-cover bg-light border border-borderColor shrink-0"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-light text-primary">
                          {booking.serviceType ? booking.serviceType.replace('_', ' ') : 'Rental'}
                        </span>
                      </div>
                      <h4 className="text-base font-bold text-gray-900 mt-1">
                        {booking.car ? `${booking.car.brand} ${booking.car.model}` : 'Vehicle'}
                      </h4>
                      <p className="text-xs text-gray-400 mt-0.5">
                        Booking ID: #{booking._id.slice(-6).toUpperCase()}
                      </p>
                    </div>
                  </div>

                  {/* Trip Details (Col 5) */}
                  <div className="md:col-span-5 text-xs text-gray-600 space-y-2.5 border-t md:border-t-0 md:border-l border-borderColor/60 pt-4 md:pt-0 md:pl-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold capitalize ${
                        booking.status === 'confirmed'
                          ? 'bg-green-100 text-green-700'
                          : booking.status === 'completed'
                          ? 'bg-blue-100 text-blue-700'
                          : booking.status === 'cancelled'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}>
                        Status: {booking.status}
                      </span>
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase ${
                        isPaid ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-gray-100 text-gray-600'
                      }`}>
                        {isPaid ? 'Paid' : 'Pay on Pickup'}
                      </span>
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

                    {/* Driver Card / Dispatch Notice */}
                    {booking.driverName ? (
                      <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-200/80 text-emerald-900 space-y-1">
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-xs flex items-center gap-1.5 text-emerald-800">
                            <User size={13} className="text-emerald-700" />
                            <span>{booking.driverName}</span>
                            {booking.vehicleNumber && <span className="px-1.5 py-0.2 bg-white text-emerald-700 rounded border border-emerald-300 text-[10px] uppercase font-mono">{booking.vehicleNumber}</span>}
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
                        <span>Chauffeur details will be assigned & sent via SMS/Email before pickup.</span>
                      </p>
                    ) : null}
                  </div>

                  {/* Price & Actions (Col 3) */}
                  <div className="md:col-span-3 text-right flex flex-col justify-between items-end gap-3 border-t md:border-t-0 md:border-l border-borderColor/60 pt-4 md:pt-0 md:pl-6">
                    <div>
                      <span className="text-[11px] text-gray-400 block uppercase">Total Fare</span>
                      <span className="text-2xl font-extrabold text-primary">
                        {currency}{booking.price}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-end gap-2">
                      <Link
                        to={`/booking-confirmation/${booking._id}`}
                        className="px-3.5 py-2 rounded-xl bg-light hover:bg-gray-200 text-gray-800 text-xs font-semibold transition cursor-pointer inline-flex items-center gap-1"
                      >
                        <span>Receipt / Invoice</span>
                        <ArrowRight size={12} />
                      </Link>

                      {/* 1-Tap Rebook for Past/Completed Bookings */}
                      {(booking.status === 'completed' || booking.status === 'confirmed') && (
                        <Link
                          to={`/booking?serviceType=${booking.serviceType || 'airport_transfer'}&pickupLocation=${encodeURIComponent(booking.pickupLocation || '')}&dropLocation=${encodeURIComponent(booking.dropLocation || '')}&passengers=${booking.passengerCount || 1}`}
                          className="px-3.5 py-2 rounded-xl bg-primary/10 hover:bg-primary hover:text-white text-primary text-xs font-bold transition cursor-pointer inline-flex items-center gap-1"
                        >
                          <span>Rebook Trip</span>
                          <ArrowRight size={12} />
                        </Link>
                      )}

                      {canCancel && (
                        <button
                          type="button"
                          onClick={() => setCancelModalBooking(booking)}
                          className="px-3.5 py-2 rounded-xl border border-red-200 hover:bg-red-50 text-red-600 text-xs font-semibold transition cursor-pointer"
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* Cancellation Modal */}
      {cancelModalBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-borderColor">
            <h3 className="text-xl font-bold text-gray-900">Cancel Reservation?</h3>
            <p className="text-sm text-gray-500 mt-2">
              Are you sure you want to cancel booking #{cancelModalBooking._id.slice(-6).toUpperCase()}?
              According to GoRido policy, cancellations up to 2 hours before pickup receive a full refund.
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
                className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition shadow-sm"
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
