import React, { useEffect, useState } from 'react';
import Title from '../../components/owner/Title';
import { useAppContext } from '../../context/AppContext';
import { getCarDisplayImage } from '../../data/carViewImages';
import toast from 'react-hot-toast';

const ManageBookings = () => {
  const { currency, axios, cars } = useAppContext();

  const [bookings, setBookings] = useState([]);
  const [filteredBookings, setFilteredBookings] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  // Whitelisted Vendors State
  const [vendors, setVendors] = useState([]);

  // Driver / Vendor Assignment Modal State
  const [assignModalBooking, setAssignModalBooking] = useState(null);
  const [driverName, setDriverName] = useState('');
  const [driverPhone, setDriverPhone] = useState('');
  const [vehicleNumber, setVehicleNumber] = useState('');
  const [driverETA, setDriverETA] = useState('');
  const [selectedVendorId, setSelectedVendorId] = useState('');
  const [isAssigning, setIsAssigning] = useState(false);

  // Manual Booking Modal State (ADM-03)
  const [showManualModal, setShowManualModal] = useState(false);
  const [isCreatingManual, setIsCreatingManual] = useState(false);
  const [manualForm, setManualForm] = useState({
    serviceType: 'outstation_roundtrip',
    carId: '',
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    pickupLocation: 'Delhi NCR',
    dropLocation: 'Agra',
    pickupDate: new Date().toISOString().split('T')[0],
    returnDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    pickupTime: '10:00 AM',
    dropTime: '08:00 PM',
    distanceKm: 240,
    vendorId: '',
    paymentStatus: 'pending',
    paymentMethod: 'pay_on_pickup',
    notes: ''
  });

  // Whitelisted customers, so a phone/WhatsApp booking can be filled in with one pick
  const [savedCustomers, setSavedCustomers] = useState([]);
  const fetchSavedCustomers = async () => {
    try {
      const { data } = await axios.get('/api/owner/customers');
      if (data.success) setSavedCustomers((data.customers || []).filter((c) => c.isWhitelisted));
    } catch (err) {
      console.error('Fetch customers error:', err);
    }
  };

  const fetchVendors = async () => {
    try {
      const { data } = await axios.get('/api/owner/vendors?whitelistedOnly=true');
      if (data.success) {
        setVendors(data.vendors || []);
      }
    } catch (err) {
      console.error('Fetch vendors error:', err);
    }
  };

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
    setSelectedVendorId(booking.vendor || '');
  };

  const handleAssignDriverSubmit = async (e) => {
    e.preventDefault();

    try {
      setIsAssigning(true);

      // If driver details are provided, save driver info
      if (driverName.trim() && driverPhone.trim()) {
        const { data } = await axios.post('/api/bookings/assign-driver', {
          bookingId: assignModalBooking._id,
          driverName,
          driverPhone,
          vehicleNumber,
          driverETA
        });
        if (!data.success) {
          toast.error(data.message);
          setIsAssigning(false);
          return;
        }
      }

      // If vendor is selected, assign vendor
      if (selectedVendorId) {
        const { data: vData } = await axios.post('/api/owner/vendors/assign', {
          bookingId: assignModalBooking._id,
          vendorId: selectedVendorId
        });
        if (!vData.success) {
          toast.error(vData.message);
        }
      }

      toast.success('Driver & Vendor dispatch details updated successfully!');
      setAssignModalBooking(null);
      fetchOwnerBookings();
      if (selectedBooking && selectedBooking._id === assignModalBooking._id) {
        setSelectedBooking((prev) => ({
          ...prev,
          driverName,
          driverPhone,
          vehicleNumber,
          driverETA,
          vendor: selectedVendorId,
          status: 'confirmed'
        }));
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsAssigning(false);
    }
  };

  const handleCreateManualBooking = async (e) => {
    e.preventDefault();
    if (!manualForm.carId) {
      toast.error('Please select a vehicle');
      return;
    }
    if (!manualForm.customerName || !manualForm.customerPhone) {
      toast.error('Customer name and phone are required');
      return;
    }

    try {
      setIsCreatingManual(true);
      const { data } = await axios.post('/api/bookings/manual-create', manualForm);
      if (data.success) {
        toast.success(data.message || 'Manual booking created successfully!');
        setShowManualModal(false);
        fetchOwnerBookings();
      } else {
        toast.error(data.message || 'Failed to create booking');
      }
    } catch (err) {
      toast.error(err.response?.data?.message || err.message);
    } finally {
      setIsCreatingManual(false);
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
    fetchVendors();
    fetchSavedCustomers();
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
          (b.vendorCompany && b.vendorCompany.toLowerCase().includes(q)) ||
          (b.vendorName && b.vendorName.toLowerCase().includes(q)) ||
          (b.vehicleNumber && b.vehicleNumber.toLowerCase().includes(q)) ||
          (b.car && `${b.car.brand} ${b.car.model}`.toLowerCase().includes(q)) ||
          (b.pickupLocation && b.pickupLocation.toLowerCase().includes(q))
      );
    }

    setFilteredBookings(result);
  }, [statusFilter, searchQuery, bookings]);

  return (
    <div className="px-4 py-8 md:px-10 w-full min-h-screen bg-light/20">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <Title
          title="Manage Reservations"
          subTitle="Track customer bookings, dispatch whitelisted vendors/drivers, and create manual reservations."
        />
        <button
          type="button"
          onClick={() => setShowManualModal(true)}
          className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-primary to-indigo-600 hover:from-primary/90 hover:to-indigo-700 text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition cursor-pointer flex items-center justify-center gap-2 shrink-0 self-start sm:self-auto"
        >
          <span className="text-base leading-none">＋</span> Create Manual Booking
        </button>
      </div>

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
          placeholder="Search customer, phone, vendor, car..."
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
                <th className="p-4">Vendor / Driver</th>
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
                          {booking.serviceType ? booking.serviceType.replace(/_/g, ' ').replace('roundtrip', '(round trip)') : 'Rental'}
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

                  {/* Vendor / Driver */}
                  <td className="p-4 text-xs">
                    {booking.vendorCompany || booking.vendorName ? (
                      <div className="space-y-0.5">
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-purple-50 text-purple-700 font-bold text-[10px] border border-purple-200">
                          🏢 {booking.vendorCompany || booking.vendorName}
                        </span>
                        {booking.driverName && (
                          <p className="text-gray-600 text-[11px]">👤 {booking.driverName}</p>
                        )}
                      </div>
                    ) : booking.driverName ? (
                      <div>
                        <p className="font-semibold text-gray-800">👤 {booking.driverName}</p>
                        <p className="text-gray-400 text-[10px]">{booking.vehicleNumber || 'No plate'}</p>
                      </div>
                    ) : (
                      <span className="text-[11px] text-amber-600 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                        Unassigned
                      </span>
                    )}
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
                          : booking.paymentStatus === 'partially_paid'
                          ? 'bg-blue-50 text-blue-700 border-blue-200'
                          : booking.paymentStatus === 'failed'
                          ? 'bg-red-50 text-red-700 border-red-200'
                          : 'bg-amber-50 text-amber-700 border-amber-200'
                      }`}
                    >
                      <option value="pending">Pending</option>
                      <option value="partially_paid">Partially Paid (20%)</option>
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
                          booking.driverName || booking.vendor
                            ? 'bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200'
                            : 'bg-primary/10 text-primary hover:bg-primary hover:text-white'
                        }`}
                      >
                        <span>{booking.driverName || booking.vendor ? '👤 Dispatch Set' : '➕ Assign'}</span>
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
                  <td colSpan="8" className="p-8 text-center text-gray-400">
                    No reservations matching current criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Driver & Vendor Assignment Modal */}
      {assignModalBooking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-borderColor max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-borderColor/60 pb-3">
              <div>
                <span className="text-xs font-bold text-emerald-600 uppercase">
                  Booking #{assignModalBooking._id.slice(-8).toUpperCase()}
                </span>
                <h3 className="text-xl font-bold text-gray-900">Assign Driver & Vendor</h3>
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

              {/* Vendor Partner Selection */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Assign Whitelisted Vendor Partner (Optional)
                </label>
                <select
                  value={selectedVendorId}
                  onChange={(e) => setSelectedVendorId(e.target.value)}
                  className="w-full border border-borderColor rounded-xl px-3.5 py-2.5 text-xs text-gray-800 outline-none focus:border-primary bg-slate-50/50"
                >
                  <option value="">-- No Vendor Partner (Internal Fleet / Direct Driver) --</option>
                  {vendors.map((v) => (
                    <option key={v._id} value={v._id}>
                      {v.companyName || v.name} ({v.city || 'All India'}) - {v.phone}
                    </option>
                  ))}
                </select>
                <p className="text-[10px] text-gray-400 mt-1">
                  Assigns this booking to a vetted taxi operator in our vendor network.
                </p>
              </div>

              <div className="pt-2 border-t border-borderColor/60">
                <p className="text-xs font-bold text-gray-800 mb-2">Driver & Vehicle Dispatch</p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Driver Name
                </label>
                <input
                  type="text"
                  value={driverName}
                  onChange={(e) => setDriverName(e.target.value)}
                  placeholder="e.g. Rajesh Kumar"
                  className="w-full border border-borderColor rounded-xl px-3.5 py-2.5 text-sm text-gray-800 outline-none focus:border-primary bg-slate-50/50"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Driver Mobile Number
                </label>
                <input
                  type="tel"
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
                    Driver & Dispatch Details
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

      {/* Manual Agent / Staff Booking Creation Modal (ADM-03) */}
      {showManualModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-borderColor my-8 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-borderColor/60 pb-3">
              <div>
                <span className="text-xs font-bold text-primary uppercase">Staff & Agent Dispatch</span>
                <h3 className="text-xl font-bold text-gray-900">Create Manual Booking</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowManualModal(false)}
                className="w-8 h-8 rounded-full bg-light text-gray-500 font-bold flex items-center justify-center cursor-pointer hover:bg-gray-200"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateManualBooking} className="mt-5 space-y-4 text-xs sm:text-sm">
              {/* Trip Service Type */}
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'outstation_roundtrip', label: 'Outstation (Round Trip)' },
                  { id: 'airport_transfer', label: 'Airport Transfer' },
                  { id: 'local_hourly', label: 'Hourly Rental' }
                ].map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setManualForm({ ...manualForm, serviceType: s.id })}
                    className={`py-2 px-2.5 rounded-xl font-bold text-xs text-center border cursor-pointer transition ${
                      manualForm.serviceType === s.id
                        ? 'bg-primary text-white border-primary shadow-xs'
                        : 'bg-light/60 text-gray-700 border-borderColor hover:bg-light'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              {/* Customer Details */}
              <div className="p-4 rounded-2xl bg-light/30 border border-borderColor/60 space-y-3">
                <p className="font-bold text-xs text-gray-700 uppercase tracking-wider">1. Customer Information</p>
                {savedCustomers.length > 0 && (
                  <select
                    defaultValue=""
                    onChange={(e) => {
                      const c = savedCustomers.find((x) => x._id === e.target.value);
                      if (c) {
                        setManualForm({
                          ...manualForm,
                          userId: c._id,
                          customerName: c.name,
                          customerPhone: c.phone || '',
                          customerEmail: c.email?.endsWith('@noemail.gorido.in') ? '' : c.email,
                        });
                      }
                    }}
                    className="w-full px-3 py-2 rounded-xl border border-borderColor text-xs bg-white"
                  >
                    <option value="" disabled>Pick a whitelisted customer (or type details below)</option>
                    {savedCustomers.map((c) => (
                      <option key={c._id} value={c._id}>
                        {c.name} · {c.phone || c.email}
                      </option>
                    ))}
                  </select>
                )}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Customer Name *</label>
                    <input
                      type="text"
                      required
                      value={manualForm.customerName}
                      onChange={(e) => setManualForm({ ...manualForm, customerName: e.target.value })}
                      placeholder="e.g. Aditi Roy"
                      className="w-full border border-borderColor rounded-xl px-3 py-2 text-xs bg-white focus:border-primary outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Phone Number *</label>
                    <input
                      type="tel"
                      required
                      value={manualForm.customerPhone}
                      onChange={(e) => setManualForm({ ...manualForm, customerPhone: e.target.value })}
                      placeholder="e.g. +91 9876543210"
                      className="w-full border border-borderColor rounded-xl px-3 py-2 text-xs bg-white focus:border-primary outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Email (Optional)</label>
                    <input
                      type="email"
                      value={manualForm.customerEmail}
                      onChange={(e) => setManualForm({ ...manualForm, customerEmail: e.target.value })}
                      placeholder="e.g. guest@corporate.com"
                      className="w-full border border-borderColor rounded-xl px-3 py-2 text-xs bg-white focus:border-primary outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Vehicle Selection */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Assign Fleet Vehicle *</label>
                <select
                  required
                  value={manualForm.carId}
                  onChange={(e) => setManualForm({ ...manualForm, carId: e.target.value })}
                  className="w-full border border-borderColor rounded-xl px-3.5 py-2.5 text-xs text-gray-800 outline-none focus:border-primary bg-white"
                >
                  <option value="">-- Select a Vehicle from Active Fleet --</option>
                  {cars.map((c) => (
                    <option key={c._id} value={c._id}>
                      {c.brand} {c.model} ({c.category}) • {c.location} • ₹{c.pricePerKm || c.pricePerDay}/km
                    </option>
                  ))}
                </select>
              </div>

              {/* Route & Schedule */}
              <div className="p-4 rounded-2xl bg-light/30 border border-borderColor/60 space-y-3">
                <p className="font-bold text-xs text-gray-700 uppercase tracking-wider">2. Route & Schedule</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Pickup Location *</label>
                    <input
                      type="text"
                      required
                      value={manualForm.pickupLocation}
                      onChange={(e) => setManualForm({ ...manualForm, pickupLocation: e.target.value })}
                      placeholder="e.g. Delhi Airport T3 or Connaught Place"
                      className="w-full border border-borderColor rounded-xl px-3 py-2 text-xs bg-white focus:border-primary outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Drop Location</label>
                    <input
                      type="text"
                      value={manualForm.dropLocation}
                      onChange={(e) => setManualForm({ ...manualForm, dropLocation: e.target.value })}
                      placeholder="e.g. Taj Mahal, Agra"
                      className="w-full border border-borderColor rounded-xl px-3 py-2 text-xs bg-white focus:border-primary outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Pickup Date *</label>
                    <input
                      type="date"
                      required
                      value={manualForm.pickupDate}
                      onChange={(e) => setManualForm({ ...manualForm, pickupDate: e.target.value })}
                      className="w-full border border-borderColor rounded-xl px-3 py-2 text-xs bg-white focus:border-primary outline-none"
                    />
                  </div>
                  {manualForm.serviceType === 'outstation_roundtrip' && (
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1">Return Date *</label>
                      <input
                        type="date"
                        required
                        value={manualForm.returnDate}
                        onChange={(e) => setManualForm({ ...manualForm, returnDate: e.target.value })}
                        className="w-full border border-borderColor rounded-xl px-3 py-2 text-xs bg-white focus:border-primary outline-none"
                      />
                    </div>
                  )}
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Pickup Time</label>
                    <input
                      type="text"
                      value={manualForm.pickupTime}
                      onChange={(e) => setManualForm({ ...manualForm, pickupTime: e.target.value })}
                      placeholder="10:00 AM"
                      className="w-full border border-borderColor rounded-xl px-3 py-2 text-xs bg-white focus:border-primary outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Estimated Distance (KM)</label>
                    <input
                      type="number"
                      value={manualForm.distanceKm}
                      onChange={(e) => setManualForm({ ...manualForm, distanceKm: Number(e.target.value) })}
                      className="w-full border border-borderColor rounded-xl px-3 py-2 text-xs bg-white focus:border-primary outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Vendor & Payment Settings */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Assign Vendor (Optional)</label>
                  <select
                    value={manualForm.vendorId}
                    onChange={(e) => setManualForm({ ...manualForm, vendorId: e.target.value })}
                    className="w-full border border-borderColor rounded-xl px-3 py-2 text-xs bg-white outline-none focus:border-primary"
                  >
                    <option value="">-- GoRido Direct Fleet --</option>
                    {vendors.map((v) => (
                      <option key={v._id} value={v._id}>
                        {v.companyName || v.name} ({v.city || 'All India'})
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Payment Status</label>
                  <select
                    value={manualForm.paymentStatus}
                    onChange={(e) => setManualForm({ ...manualForm, paymentStatus: e.target.value })}
                    className="w-full border border-borderColor rounded-xl px-3 py-2 text-xs bg-white outline-none focus:border-primary"
                  >
                    <option value="pending">Pending</option>
                    <option value="paid">Pre-paid / Full Paid</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Payment Method</label>
                  <select
                    value={manualForm.paymentMethod}
                    onChange={(e) => setManualForm({ ...manualForm, paymentMethod: e.target.value })}
                    className="w-full border border-borderColor rounded-xl px-3 py-2 text-xs bg-white outline-none focus:border-primary"
                  >
                    <option value="pay_on_pickup">Pay On Pickup (Cash/UPI)</option>
                    <option value="upi">UPI / QR Code</option>
                    <option value="corporate_invoice">Corporate Invoice / Credit</option>
                    <option value="card">Card / Razorpay</option>
                  </select>
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Booking Notes / Remarks</label>
                <textarea
                  rows="2"
                  value={manualForm.notes}
                  onChange={(e) => setManualForm({ ...manualForm, notes: e.target.value })}
                  placeholder="e.g. VIP client, flight AI-804 arrival, infant seat requested."
                  className="w-full border border-borderColor rounded-xl px-3 py-2 text-xs bg-white outline-none focus:border-primary"
                ></textarea>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-borderColor">
                <button
                  type="button"
                  onClick={() => setShowManualModal(false)}
                  className="px-4 py-2.5 rounded-xl border border-borderColor text-xs font-semibold text-gray-600 hover:bg-light cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isCreatingManual}
                  className="px-6 py-2.5 rounded-xl bg-primary hover:bg-primary/90 text-white text-xs font-bold transition shadow-sm cursor-pointer"
                >
                  {isCreatingManual ? 'Creating Reservation...' : 'Confirm & Create Booking →'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageBookings;
