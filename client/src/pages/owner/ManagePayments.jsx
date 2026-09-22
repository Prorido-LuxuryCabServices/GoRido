import React, { useEffect, useState } from 'react';
import Title from '../../components/owner/Title';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

const ManagePayments = () => {
  const { axios, currency } = useAppContext();
  const [payments, setPayments] = useState([]);
  const [gatewayFilter, setGatewayFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [capturingId, setCapturingId] = useState(null);

  const fetchPayments = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get('/api/payment/transactions');
      if (data.success) {
        setPayments(data.payments);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPayments();
  }, []);

  const handleCapture = async (bookingId) => {
    if (!window.confirm('Capture this authorized payment transaction now?')) return;
    setCapturingId(bookingId);
    try {
      const { data } = await axios.post('/api/payment/capture', { bookingId });
      if (data.success) {
        toast.success(data.message || 'Payment successfully captured! 🎉');
        fetchPayments();
      } else {
        toast.error(data.message || 'Failed to capture payment');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setCapturingId(null);
    }
  };

  const filteredPayments = payments.filter((p) => {
    if (gatewayFilter === 'all') return true;
    const gw = p.paymentGateway || p.paymentMethod;
    return gw === gatewayFilter;
  });

  const totalCollected = payments
    .filter((p) => p.paymentStatus === 'paid')
    .reduce((sum, p) => sum + (p.price || 0), 0);

  const totalAuthorizedHold = payments
    .filter((p) => p.captureStatus === 'authorized')
    .reduce((sum, p) => sum + (p.price || 0), 0);

  const renderGatewayBadge = (p) => {
    const gw = p.paymentGateway || p.paymentMethod || 'manual';
    switch (gw) {
      case 'razorpay':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-lg">
            💳 Razorpay PG
          </span>
        );
      case 'phonepe':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#5F259F] bg-purple-50 border border-purple-200 px-2 py-0.5 rounded-lg">
            📱 PhonePe PG
          </span>
        );
      case 'gpay':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-700 bg-sky-50 border border-sky-200 px-2 py-0.5 rounded-lg">
            🌐 Google Pay
          </span>
        );
      case 'openbook':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-teal-700 bg-teal-50 border border-teal-200 px-2 py-0.5 rounded-lg">
            📑 OpenBook GST
          </span>
        );
      case 'pay_on_pickup':
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-800 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-lg">
            💵 Pay on Pickup
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-gray-600 bg-gray-100 px-2 py-0.5 rounded-lg">
            {gw}
          </span>
        );
    }
  };

  return (
    <div className="px-4 py-8 md:px-10 w-full min-h-screen bg-light/20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Title
          title="Payment Transactions & Multi-Gateway Audit"
          subTitle="Audit transactions across Razorpay, PhonePe, Google Pay, OpenBook, and manage manual 24h authorization holds."
        />

        <div className="flex items-center gap-3">
          {totalAuthorizedHold > 0 && (
            <div className="bg-amber-50 rounded-2xl p-4 border border-amber-200 shadow-xs">
              <span className="text-[11px] text-amber-700 font-bold block uppercase">Authorized Holds (Pending Capture)</span>
              <span className="text-lg font-extrabold text-amber-900">{currency}{totalAuthorizedHold}</span>
            </div>
          )}
          <div className="bg-white rounded-2xl p-4 border border-borderColor shadow-xs">
            <span className="text-xs text-gray-400 font-bold block uppercase">Total Settled Payments</span>
            <span className="text-xl font-extrabold text-primary">{currency}{totalCollected}</span>
          </div>
        </div>
      </div>

      {/* Gateway Filter Tabs */}
      <div className="flex items-center gap-2 my-6 flex-wrap">
        {[
          { key: 'all', label: 'All Transactions' },
          { key: 'razorpay', label: 'Razorpay' },
          { key: 'phonepe', label: 'PhonePe' },
          { key: 'gpay', label: 'Google Pay' },
          { key: 'openbook', label: 'OpenBook' },
          { key: 'pay_on_pickup', label: 'Pay on Pickup' }
        ].map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setGatewayFilter(tab.key)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
              gatewayFilter === tab.key
                ? 'bg-primary text-white shadow-xs'
                : 'bg-white border border-borderColor text-gray-600 hover:bg-light'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Transactions Table */}
      <div className="bg-white rounded-3xl overflow-hidden border border-borderColor shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs sm:text-sm text-gray-600">
            <thead className="bg-light/60 text-gray-500 font-bold uppercase text-[11px] border-b border-borderColor">
              <tr>
                <th className="p-4">Transaction / Order ID</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Booking Ref</th>
                <th className="p-4">Gateway</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Capture Status</th>
                <th className="p-4">Date</th>
                <th className="p-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-borderColor/60">
              {filteredPayments.map((p) => (
                <tr key={p._id} className="hover:bg-light/30 transition">
                  <td className="p-4 font-mono font-bold text-gray-900 text-xs">
                    <p>{p.gatewayPaymentId || p.razorpayPaymentId || `TXN_${p._id.slice(-8).toUpperCase()}`}</p>
                    {p.gatewayOrderId && (
                      <p className="text-[10px] text-gray-400 font-normal">{p.gatewayOrderId}</p>
                    )}
                  </td>
                  <td className="p-4">
                    <p className="font-bold text-gray-900">{p.customerName || p.user?.name || 'Customer'}</p>
                    <p className="text-[11px] text-gray-400">{p.customerEmail || p.user?.email}</p>
                  </td>
                  <td className="p-4 font-semibold text-primary">
                    #{p._id.slice(-6).toUpperCase()}
                  </td>
                  <td className="p-4">
                    {renderGatewayBadge(p)}
                  </td>
                  <td className="p-4 font-extrabold text-gray-900">
                    {currency}{p.price}
                  </td>
                  <td className="p-4">
                    <div className="space-y-1">
                      <span className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        p.paymentStatus === 'paid'
                          ? 'bg-green-100 text-green-700'
                          : p.paymentStatus === 'failed'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}>
                        {p.paymentStatus}
                      </span>
                      {p.captureStatus && (
                        <p className={`text-[10px] font-semibold ${
                          p.captureStatus === 'authorized' ? 'text-amber-700' : 'text-emerald-600'
                        }`}>
                          {p.captureStatus === 'authorized' ? '⏳ 24h Hold' : '✓ Captured'}
                        </p>
                      )}
                    </div>
                  </td>
                  <td className="p-4 text-gray-400 text-xs">
                    {new Date(p.updatedAt || p.createdAt).toLocaleString()}
                  </td>
                  <td className="p-4 text-center">
                    {p.captureStatus === 'authorized' && (
                      <button
                        type="button"
                        disabled={capturingId === p._id}
                        onClick={() => handleCapture(p._id)}
                        className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold cursor-pointer transition disabled:opacity-50"
                      >
                        {capturingId === p._id ? 'Capturing...' : 'Capture'}
                      </button>
                    )}
                    {p.captureStatus === 'captured' && (
                      <span className="text-[11px] text-gray-400 font-medium">Settled</span>
                    )}
                    {(!p.captureStatus || p.paymentMethod === 'pay_on_pickup') && (
                      <span className="text-[11px] text-gray-400 font-medium">—</span>
                    )}
                  </td>
                </tr>
              ))}

              {filteredPayments.length === 0 && !loading && (
                <tr>
                  <td colSpan="8" className="p-8 text-center text-gray-400">
                    No payment transaction records found for this filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManagePayments;
