import React, { useEffect, useState } from 'react';
import Title from '../../components/owner/Title';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

const ManagePayments = () => {
  const { axios, currency } = useAppContext();
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);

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

  const totalCollected = payments
    .filter((p) => p.paymentStatus === 'paid')
    .reduce((sum, p) => sum + (p.price || 0), 0);

  return (
    <div className="px-4 py-8 md:px-10 w-full min-h-screen bg-light/20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Title
          title="Payment Transactions & Razorpay Log"
          subTitle="Audit all digital and offline transactions, verify Razorpay payment signatures, and track customer receipts."
        />

        <div className="bg-white rounded-2xl p-4 border border-borderColor shadow-xs">
          <span className="text-xs text-gray-400 font-bold block uppercase">Total Settled Payments</span>
          <span className="text-xl font-extrabold text-primary">{currency}{totalCollected}</span>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white rounded-3xl overflow-hidden border border-borderColor shadow-xs mt-6">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs sm:text-sm text-gray-600">
            <thead className="bg-light/60 text-gray-500 font-bold uppercase text-[11px] border-b border-borderColor">
              <tr>
                <th className="p-4">Transaction ID / Ref</th>
                <th className="p-4">Customer</th>
                <th className="p-4">Booking Ref</th>
                <th className="p-4">Gateway / Method</th>
                <th className="p-4">Amount</th>
                <th className="p-4">Payment Status</th>
                <th className="p-4">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-borderColor/60">
              {payments.map((p) => (
                <tr key={p._id} className="hover:bg-light/30 transition">
                  <td className="p-4 font-mono font-bold text-gray-900 text-xs">
                    {p.razorpayPaymentId || `TXN_${p._id.slice(-8).toUpperCase()}`}
                  </td>
                  <td className="p-4">
                    <p className="font-bold text-gray-900">{p.customerName || p.user?.name || 'Customer'}</p>
                    <p className="text-[11px] text-gray-400">{p.customerEmail || p.user?.email}</p>
                  </td>
                  <td className="p-4 font-semibold text-primary">
                    #{p._id.slice(-6).toUpperCase()}
                  </td>
                  <td className="p-4">
                    <span className="text-xs font-semibold capitalize">
                      {p.paymentMethod === 'razorpay' ? '💳 Razorpay Gateway' : '💵 Pay on Pickup'}
                    </span>
                  </td>
                  <td className="p-4 font-extrabold text-gray-900">
                    {currency}{p.price}
                  </td>
                  <td className="p-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      p.paymentStatus === 'paid'
                        ? 'bg-green-100 text-green-700'
                        : p.paymentStatus === 'failed'
                        ? 'bg-red-100 text-red-700'
                        : 'bg-amber-100 text-amber-700'
                    }`}>
                      {p.paymentStatus}
                    </span>
                  </td>
                  <td className="p-4 text-gray-400 text-xs">
                    {new Date(p.updatedAt || p.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))}

              {payments.length === 0 && !loading && (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-gray-400">
                    No payment transaction records found.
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
