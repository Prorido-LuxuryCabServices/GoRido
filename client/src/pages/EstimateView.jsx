import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { CheckCircle2, MapPin, Calendar, ShieldCheck } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import SEO from '../components/SEO';
import Loader from '../components/Loader';
import { loadRazorpayScript } from '../utils/loadRazorpay';

const formatDate = (d) => d ? new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '';

const EstimateView = () => {
  const { token } = useParams();
  const { axios, currency } = useAppContext();
  const [enquiry, setEnquiry] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [paying, setPaying] = useState(false);
  const [paid, setPaid] = useState(false);
  const [bookingId, setBookingId] = useState(null);

  useEffect(() => {
    const fetchEstimate = async () => {
      try {
        const { data } = await axios.get(`/api/enquiry/estimate/${token}`);
        if (data.success) {
          setEnquiry(data.enquiry);
          if (data.enquiry.estimate?.status === 'paid') setPaid(true);
        } else {
          setNotFound(true);
        }
      } catch (err) {
        setNotFound(true);
      }
    };
    fetchEstimate();
  }, [token, axios]);

  const handlePay = async () => {
    setPaying(true);
    try {
      const loaded = await loadRazorpayScript();
      if (!loaded) {
        toast.error('Payment gateway failed to load. Please try again.');
        setPaying(false);
        return;
      }

      const { data: orderData } = await axios.post(`/api/enquiry/estimate/${token}/create-order`);
      if (!orderData.success) {
        toast.error(orderData.message || 'Could not start payment');
        setPaying(false);
        return;
      }

      const options = {
        key: orderData.key,
        amount: orderData.amount,
        currency: orderData.currency || 'INR',
        name: 'GoRido',
        description: `Estimate for ${enquiry.subject}`,
        order_id: orderData.isLive ? orderData.orderId : undefined,
        handler: async (response) => {
          try {
            const { data: verifyData } = await axios.post('/api/enquiry/estimate/verify', {
              token,
              razorpayOrderId: response.razorpay_order_id || orderData.orderId,
              razorpayPaymentId: response.razorpay_payment_id || `pay_sim_${Date.now()}`,
              razorpaySignature: response.razorpay_signature || ''
            });
            if (verifyData.success) {
              toast.success('Payment confirmed! Your booking is set.');
              setPaid(true);
              setBookingId(verifyData.booking?._id);
            } else {
              toast.error(verifyData.message || 'Payment verification failed');
            }
          } catch (err) {
            toast.error('Payment verification failed');
          } finally {
            setPaying(false);
          }
        },
        modal: { ondismiss: () => setPaying(false) },
        prefill: { name: `${enquiry.firstName} ${enquiry.lastName}`, email: enquiry.email, contact: enquiry.phone },
        theme: { color: '#1D61F2' }
      };

      if (!orderData.isLive) {
        // Test-mode fallback: simulate a successful payment without opening the real Razorpay modal
        await options.handler({ razorpay_payment_id: `pay_sim_${Date.now()}`, razorpay_order_id: orderData.orderId, razorpay_signature: '' });
        return;
      }

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      toast.error('Something went wrong. Please try again.');
      setPaying(false);
    }
  };

  if (notFound) {
    return (
      <main className="flex min-h-[60vh] items-center justify-center px-6">
        <div className="max-w-md rounded-3xl border border-borderColor bg-white p-8 text-center shadow-lg">
          <span className="text-4xl">🔍</span>
          <h1 className="text-2xl font-bold text-gray-900 mt-3">Estimate Not Found</h1>
          <p className="mt-2 text-sm text-gray-500">This link is invalid or has expired. Please contact GoRido support.</p>
          <Link to="/contact" className="mt-6 inline-flex rounded-xl bg-primary px-6 py-2.5 font-semibold text-white text-sm">
            Contact Support
          </Link>
        </div>
      </main>
    );
  }

  if (!enquiry) return <Loader />;

  const est = enquiry.estimate;

  return (
    <main className="bg-light/30 min-h-screen py-12 px-4 sm:px-6">
      <SEO title="Your GoRido Estimate" description="Review and pay your GoRido trip estimate." />
      <div className="max-w-xl mx-auto bg-white rounded-3xl border border-borderColor shadow-lg p-6 sm:p-10">
        <div className="text-center mb-6">
          <span className="text-primary text-xs font-bold uppercase tracking-wider">GoRido Estimate</span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-2">Hi {enquiry.firstName}, here's your quote</h1>
        </div>

        <div className="bg-light/50 rounded-2xl p-5 space-y-3 text-sm">
          {est.serviceType && (
            <div className="flex items-center gap-2 text-gray-700">
              <ShieldCheck className="w-4 h-4 text-primary shrink-0" />
              <span className="capitalize">{est.serviceType.replace(/_/g, ' ')}</span>
            </div>
          )}
          {(est.pickupLocation || est.dropLocation) && (
            <div className="flex items-center gap-2 text-gray-700">
              <MapPin className="w-4 h-4 text-primary shrink-0" />
              <span>{est.pickupLocation}{est.dropLocation ? ` → ${est.dropLocation}` : ''}</span>
            </div>
          )}
          {est.pickupDate && (
            <div className="flex items-center gap-2 text-gray-700">
              <Calendar className="w-4 h-4 text-primary shrink-0" />
              <span>{formatDate(est.pickupDate)}{est.returnDate && est.returnDate !== est.pickupDate ? ` – ${formatDate(est.returnDate)}` : ''}</span>
            </div>
          )}
          {est.description && (
            <p className="text-gray-600 pt-2 border-t border-borderColor/60">{est.description}</p>
          )}
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-borderColor pt-5">
          <span className="text-sm font-bold text-gray-700">Total Amount</span>
          <span className="text-3xl font-black text-primary">{currency}{Number(est.amount).toLocaleString('en-IN')}</span>
        </div>

        {paid ? (
          <div className="mt-6 rounded-2xl bg-emerald-50 border border-emerald-200 p-5 text-center">
            <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto mb-2" />
            <p className="font-bold text-emerald-800">Payment confirmed — your booking is set!</p>
            <p className="text-xs text-emerald-700 mt-1">Our team will reach out with driver details closer to your trip.</p>
            {bookingId && (
              <Link to={`/booking-confirmation/${bookingId}`} className="mt-4 inline-flex rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 text-xs font-bold">
                View Booking
              </Link>
            )}
          </div>
        ) : (
          <button
            type="button"
            onClick={handlePay}
            disabled={paying}
            className="mt-6 w-full rounded-xl bg-primary hover:bg-primary-dull disabled:opacity-60 text-white py-3.5 text-sm font-bold transition"
          >
            {paying ? 'Processing…' : `Pay ${currency}${Number(est.amount).toLocaleString('en-IN')} & Confirm`}
          </button>
        )}

        <p className="text-center text-xs text-gray-400 mt-4">
          Questions about this estimate? WhatsApp us at +91 9873041678.
        </p>
      </div>
    </main>
  );
};

export default EstimateView;
