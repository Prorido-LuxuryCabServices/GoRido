import React, { useEffect, useState } from 'react';
import Title from '../../components/owner/Title';
import { useAppContext } from '../../context/AppContext';
import { getCarDisplayImage } from '../../data/carViewImages';
import toast from 'react-hot-toast';

const ManageBookings = () => {
  const { currency, axios } = useAppContext();

  const [bookings, setBookings] = useState([]);
  const [filteredBookings, setFilteredBookings] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  // Driver Assignment Modal State
  const [assignModalBooking, setAssignModalBooking] = useState(null);
  const [driverName, setDriverName] = useState('');
  const [driverPhone, setDriverPhone] = useState('');
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [driverETA, setDriverETA] = useState('');
  const [isAssigning, setIsAssigning] = useState(false);

  const fetchOwnerBookings = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get('/api/bookings/owner');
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

  const handleOpenAssignModal = (booking) => {
    setAssignModalBooking(booking);
    setDriverName(booking.driverName || '');
    setDriverPhone(booking.driverPhone || '');
    setVehicleNumber(booking.vehicleNumber || '');
    setDriverETA(booking.driverETA || '15 mins before pickup');
  };

  const handleAssignDriverSubmit = async (e) => {
    e.preventDefault();
    if (!driverName.trim() || !driverPhone.trim()) {
      toast.error('Driver name and phone number are required');
      return;
    }

    try {
      setIsAssigning(true);
      const { data } = await axios.post('/api/bookings/assign-driver', {
        bookingId: assignModalBooking._id,
        driverName,
        driverPhone,
        vehicleNumber,
        driverETA
      });

      if (data.success) {
        toast.success(data.message);
        setAssignModalBooking(null);
        fetchOwnerBookings();
        if (selectedBooking && selectedBooking._id === assignModalBooking._id) {
          setSelectedBooking((prev) => ({
            ...prev,
            driverName,
            driverPhone,
            vehicleNumber,
            driverETA,
            status: 'confirmed'
          }));
        }
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsAssigning(false);
    }
  };

  const changeBookingStatus = async (bookingId, status, paymentStatus) => {
    try {
      const payload = { bookingId };
      if (status) payload.status = status;
      if (paymentStatus) payload.paymentStatus = paymentStatus;

      const { data } = await axios.post('/api/bookings/change-status', payload);
      if (data.success) {
        toast.success(data.message);
        fetchOwnerBookings();
        if (selectedBooking && selectedBooking._id === bookingId) {
          setSelectedBooking((prev) => ({ ...prev, ...payload }));
        }
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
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
      toast.success('GST Tax Invoice downloaded successfully!', { id: 'invoice-toast' });
    } catch (error) {
      console.error('Invoice error:', error);
      toast.error('Failed to generate invoice', { id: 'invoice-toast' });
    }
  };

  useEffect(() => {
    fetchOwnerBookings();
  }, []);

  useEffect(() => {
    let result = [...bookings];

    if (statusFilter !== 'all') {
      result = result.filter((b) => b.status === statusFilter);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (b) =>
          (b.customerName && b.customerName.toLowerCase().includes(q)) ||
          (b.customerPhone && b.customerPhone.includes(q)) ||
          (b.driverName && b.driverName.toLowerCase().includes(q)) ||
          (b.vehicleNumber && b.vehicleNumber.toLowerCase().includes(q)) ||
          (b.car && `${b.car.brand} ${b.car.model}`.toLowerCase().includes(q)) ||
          (b.pickupLocation && b.pickupLocation.toLowerCase().includes(q))
      );
    }

    setFilteredBookings(result);
  }, [statusFilter, searchQuery, bookings]);

  return (
    <div className="px-4 py-8 md:px-10 w-full min-h-screen bg-light/20">
      <Title
        title="Manage Reservations"
        subTitle="Track and modify all customer bookings, change trip statuses (Pending ➔ Confirmed ➔ Completed ➔ Cancelled), and audit payment statuses."
      />

      {/* Filter & Search Bar */}
      <div className="bg-white rounded-2xl p-4 border border-borderColor shadow-xs my-6 flex flex-wrap items-center justify-between gap-4">
        {/* Status Tabs */}
        <div className="flex flex-wrap gap-2">
          {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold uppercase transition cursor-pointer ${
                statusFilter === st
                  ? 'bg-primary text-white shadow-xs'
                  : 'bg-light text-gray-600 hover:bg-gray-200'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        {/* Search */}
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by customer, phone, car, city..."
          className="px-4 py-2 rounded-xl border border-borderColor text-xs outline-none focus:border-primary w-full sm:w-64 bg-white"
        />
      </div>

      {/* Bookings Table */}
      <div className="bg-white rounded-3xl overflow-hidden border border-borderColor shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs sm:text-sm text-gray-600">
            <thead className="bg-light/60 text-gray-500 font-bold uppercase text-[11px] border-b border-borderColor">
              <tr>
                <th className="p-4">Car & Service</th>
                <th className="p-4">Customer</th>
                <th className="p-4 max-md:hidden">Route & Schedule</th>
                <th className="p-4">Total Fare</th>
                <th className="p-4">Payment</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-borderColor/60">
              {filteredBookings.map((booking) => (
                <tr key={booking._id} className="hover:bg-light/30 transition">
                  {/* Car & Service */}
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-12 rounded-lg bg-gradient-to-b from-slate-50 to-slate-100/60 p-1 border border-borderColor flex items-center justify-center shrink-0 overflow-hidden">
                        <img
                          src={getCarDisplayImage(booking.car)}
                          alt=""
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">
                          {booking.car ? `${booking.car.brand} ${booking.car.model}` : 'Vehicle'}
                        </p>
                        <span className="text-[10px] font-semibold text-primary uppercase">
                          {booking.serviceType ? booking.serviceType.replace('_', ' ') : 'Rental'}
                        </span>
                      </div>
                    </div>
                  </td>

                  {/* Customer */}
                  <td className="p-4">
                    <p className="font-semibold text-gray-900">{booking.customerName || booking.user?.name || 'Customer'}</p>
                    <p className="text-[11px] text-gray-400">{booking.customerPhone || booking.user?.email || ''}</p>
                  </td>

                  {/* Route */}
                  <td className="p-4 max-md:hidden text-xs">
                    <p className="font-semibold text-gray-800">{booking.pickupLocation} {booking.dropLocation && `➔ ${booking.dropLocation}`}</p>
                    <p className="text-gray-400 mt-0.5">
                      {booking.pickupDate?.split('T')[0]} ({booking.pickupTime || '10:00 AM'})
                    </p>
                  </td>

                  {/* Fare */}
                  <td className="p-4 font-extrabold text-primary">
                    {currency}{booking.price}
                  </td>

                  {/* Payment Status Dropdown */}
                  <td className="p-4">
                    <select
                      value={booking.paymentStatus || 'pending'}
                      onChange={(e) => changeBookingStatus(booking._id, null, e.target.value)}
                      className={`px-2 py-1 rounded-lg text-xs font-bold uppercase outline-none border cursor-pointer ${
                        booking.paymentStatus === 'paid'
                          ? 'bg-green-50 text-green-700 border-green-200'
                          : booking.paymentStatus === 'failed'
                          ? 'bg-red-50 text-red-700 border-red-200'
                          : 'bg-amber-50 text-amber-700 border-amber-200'
                      }`}
                    >
                      <option value="pending">Pending</option>
                      <option value="paid">Paid</option>
                      <option value="failed">Failed</option>
                      <option value="refunded">Refunded</option>
                    </select>
                  </td>

                  {/* Trip Status Dropdown */}
                  <td className="p-4">
                    <select
                      value={booking.status || 'pending'}
                      onChange={(e) => changeBookingStatus(booking._id, e.target.value, null)}
                      className={`px-2 py-1 rounded-lg text-xs font-bold uppercase outline-none border cursor-pointer ${
                        booking.status === 'confirmed'
                          ? 'bg-green-50 text-green-700 border-green-200'
                          : booking.status === 'completed'
                          ? 'bg-blue-50 text-blue-700 border-blue-200'
                          : booking.status === 'cancelled'
                          ? 'bg-red-50 text-red-700 border-red-200'
                          : 'bg-amber-50 text-amber-700 border-amber-200'
                      }`}
                    >
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </td>

                  {/* Actions */}
                  <td className="p-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleOpenAssignModal(booking)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer flex items-center gap-1 ${
                          booking.driverName
                            ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
                            : 'bg-primary/10 text-primary hover:bg-primary hover:text-white'
                        }`}
                      >
                        <span>{booking.driverName ? '👤 Driver Assigned' : '➕ Assign Driver'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDownloadInvoice(booking._id)}
                        className="px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200 text-xs font-bold transition cursor-pointer flex items-center gap-1"
                        title="Download GST Tax Invoice (PDF)"
                      >
                        <span>📄 Invoice</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setSelectedBooking(booking)}
                        className="px-3 py-1.5 rounded-lg bg-light hover:bg-slate-200 text-gray-700 text-xs font-bold transition cursor-pointer"
                      >
                        Details
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredBookings.length === 0 && !loading && (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-gray-400">
                    No reservations matching current criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Driver Assignment Modal */}
      {assignModalBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-borderColor">
            <div className="flex items-center justify-between border-b border-borderColor/60 pb-3">
              <div>
                <span className="text-xs font-bold text-emerald-600 uppercase">
                  Booking #{assignModalBooking._id.slice(-8).toUpperCase()}
                </span>
                <h3 className="text-xl font-bold text-gray-900">Assign Chauffeur & Vehicle</h3>
              </div>
              <button
                type="button"
                onClick={() => setAssignModalBooking(null)}
                className="w-8 h-8 rounded-full bg-light text-gray-500 font-bold flex items-center justify-center cursor-pointer hover:bg-gray-200"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleAssignDriverSubmit} className="mt-5 space-y-4 text-xs sm:text-sm">
              <div className="p-3.5 rounded-2xl bg-light/50 border border-borderColor/60 space-y-1">
                <p className="text-xs font-semibold text-gray-800">
                  📍 {assignModalBooking.pickupLocation} {assignModalBooking.dropLocation && `➔ ${assignModalBooking.dropLocation}`}
                </p>
                <p className="text-[11px] text-gray-500">
                  Customer: <strong>{assignModalBooking.customerName}</strong> ({assignModalBooking.customerPhone})
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Chauffeur / Driver Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={driverName}
                  onChange={(e) => setDriverName(e.target.value)}
                  placeholder="e.g. Rajesh Kumar"
                  className="w-full border border-borderColor rounded-xl px-3.5 py-2.5 text-sm text-gray-800 outline-none focus:border-primary bg-slate-50/50"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Chauffeur Mobile Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={driverPhone}
                  onChange={(e) => setDriverPhone(e.target.value)}
                  placeholder="e.g. +91 9876543210"
                  className="w-full border border-borderColor rounded-xl px-3.5 py-2.5 text-sm text-gray-800 outline-none focus:border-primary bg-slate-50/50"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Vehicle Number Plate
                  </label>
                  <input
                    type="text"
                    value={vehicleNumber}
                    onChange={(e) => setVehicleNumber(e.target.value.toUpperCase())}
                    placeholder="e.g. UK07-TB-4819"
                    className="w-full border border-borderColor rounded-xl px-3.5 py-2.5 text-sm text-gray-800 outline-none focus:border-primary bg-slate-50/50 uppercase"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    ETA / Reporting Time
                  </label>
                  <input
                    type="text"
                    value={driverETA}
                    onChange={(e) => setDriverETA(e.target.value)}
                    placeholder="e.g. 15 mins before"
                    className="w-full border border-borderColor rounded-xl px-3.5 py-2.5 text-sm text-gray-800 outline-none focus:border-primary bg-slate-50/50"
                  />
                </div>
              </div>

              <p className="text-[11px] text-emerald-700 bg-emerald-50 p-2.5 rounded-xl border border-emerald-200">
                ✉️ An automated email notification with driver details & contact info will be dispatched to <strong>{assignModalBooking.customerEmail || 'the customer'}</strong> upon saving.
              </p>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-borderColor">
                <button
                  type="button"
                  onClick={() => setAssignModalBooking(null)}
                  className="px-4 py-2.5 rounded-xl border border-borderColor text-xs font-semibold text-gray-600 hover:bg-light cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isAssigning}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition shadow-sm cursor-pointer"
                >
                  {isAssigning ? 'Assigning & Notifying...' : 'Save & Notify Customer →'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Booking Details Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-borderColor max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-borderColor/60 pb-3">
              <div>
                <span className="text-xs font-bold text-primary uppercase">
                  Booking #{selectedBooking._id.slice(-8).toUpperCase()}
                </span>
                <h3 className="text-xl font-bold text-gray-900">Reservation Details</h3>
              </div>
              <button
                onClick={() => setSelectedBooking(null)}
                className="w-8 h-8 rounded-full bg-light text-gray-500 font-bold flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 space-y-4 text-xs sm:text-sm">
              <div className="grid grid-cols-2 gap-3 p-4 rounded-2xl bg-light/50">
                <div>
                  <span className="text-gray-400 text-[11px] block uppercase">Customer</span>
                  <p className="font-bold text-gray-900">{selectedBooking.customerName || selectedBooking.user?.name}</p>
                  <p className="text-gray-500">{selectedBooking.customerPhone || selectedBooking.user?.email}</p>
                </div>
                <div>
                  <span className="text-gray-400 text-[11px] block uppercase">Assigned Car</span>
                  <p className="font-bold text-gray-900">{selectedBooking.car?.brand} {selectedBooking.car?.model}</p>
                  <p className="text-gray-500">{selectedBooking.car?.category} • {selectedBooking.car?.location}</p>
                </div>
              </div>

              {/* Driver Card in Details */}
              <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11px] font-bold uppercase text-emerald-800">
                    Chauffeur & Dispatch Details
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedBooking(null);
                      handleOpenAssignModal(selectedBooking);
                    }}
                    className="text-xs font-bold text-emerald-700 hover:underline cursor-pointer"
                  >
                    {selectedBooking.driverName ? 'Edit Driver ➔' : '+ Assign Driver ➔'}
                  </button>
                </div>
                {selectedBooking.driverName ? (
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <p><strong>Name:</strong> {selectedBooking.driverName}</p>
                    <p><strong>Phone:</strong> {selectedBooking.driverPhone}</p>
                    <p><strong>Vehicle:</strong> {selectedBooking.vehicleNumber || 'N/A'}</p>
                    <p><strong>ETA:</strong> {selectedBooking.driverETA || 'On Schedule'}</p>
                  </div>
                ) : (
                  <p className="text-xs text-emerald-700">No driver assigned yet. Click "+ Assign Driver" to dispatch.</p>
                )}
              </div>

              <div>
                <span className="text-gray-400 text-[11px] block uppercase">Trip Route & Timings</span>
                <p className="font-semibold text-gray-800">
                  {selectedBooking.pickupLocation} {selectedBooking.dropLocation && `➔ ${selectedBooking.dropLocation}`}
                </p>
                <p className="text-gray-500 text-xs">
                  {selectedBooking.pickupDate?.split('T')[0]} ({selectedBooking.pickupTime || '10:00 AM'}) to {selectedBooking.returnDate?.split('T')[0]}
                </p>
              </div>

              {selectedBooking.additionalRequirements && (
                <div className="p-3 rounded-xl bg-amber-50 text-amber-800 border border-amber-200 text-xs">
                  <strong>Special Instructions:</strong> {selectedBooking.additionalRequirements}
                </div>
              )}

              {/* Price Breakdown */}
              <div className="p-4 rounded-2xl border border-borderColor space-y-2 text-xs">
                <div className="flex justify-between">
                  <span>Base Price:</span>
                  <span className="font-semibold">{currency}{selectedBooking.basePrice || selectedBooking.price}</span>
                </div>
                {selectedBooking.driverAllowance > 0 && (
                  <div className="flex justify-between">
                    <span>Driver Allowance:</span>
                    <span className="font-semibold">{currency}{selectedBooking.driverAllowance}</span>
                  </div>
                )}
                {selectedBooking.taxAmount > 0 && (
                  <div className="flex justify-between">
                    <span>GST Tax (5%):</span>
                    <span className="font-semibold">{currency}{selectedBooking.taxAmount}</span>
                  </div>
                )}
                {selectedBooking.discountAmount > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span>Discount ({selectedBooking.couponCode}):</span>
                    <span>- {currency}{selectedBooking.discountAmount}</span>
                  </div>
                )}
                <div className="border-t border-borderColor pt-2 flex justify-between text-sm font-bold">
                  <span>Total Amount:</span>
                  <span className="text-primary">{currency}{selectedBooking.price}</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-borderColor flex flex-wrap items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => handleDownloadInvoice(selectedBooking._id)}
                className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-sm cursor-pointer"
              >
                <span>📄 Download GST Tax Invoice (PDF)</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedBooking(null)}
                className="px-5 py-2.5 rounded-xl bg-light hover:bg-gray-200 text-gray-700 text-xs font-bold cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageBookings;
