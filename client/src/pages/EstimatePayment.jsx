import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { CheckCircle2, ShieldCheck, Clock, CreditCard, ChevronRight, ArrowLeft } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import SEO from '../components/SEO';

// Counts down to the server's real expiry time for this quote
const useCountdown = (iso) => {
  const [left, setLeft] = useState(() => (iso ? new Date(iso).getTime() - Date.now() : 0));
  useEffect(() => {
    if (!iso) return undefined;
    const tick = () => setLeft(new Date(iso).getTime() - Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [iso]);
  return left;
};
const two = (n) => String(n).padStart(2, '0');

const EstimatePayment = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const { axios, currency } = useAppContext();

  const [loading, setLoading] = useState(true);
  const [estimate, setEstimate] = useState(null);
  const [selectedGateway, setSelectedGateway] = useState('razorpay');
  const [isProcessing, setIsProcessing] = useState(false);
  const msLeft = useCountdown(estimate?.expiresAt);

  useEffect(() => {
    const fetchEstimate = async () => {
      try {
        setLoading(true);
        const { data } = await axios.get(`/api/enquiry/estimate/${token}`);
        if (data.success) {
          setEstimate(data.estimate);
        } else {
          toast.error(data.message || 'Estimate quote not found or expired');
        }
      } catch (err) {
        toast.error(err.response?.data?.message || err.message || 'Error fetching estimate');
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchEstimate();
  }, [token, axios]);

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) return resolve(true);
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePayNow = async () => {
    if (!estimate) return;

    if (estimate.status === 'paid' || estimate.convertedBookingId) {
      toast.success('This estimate has already been paid and confirmed!');
      const bookingId = estimate.convertedBookingId?._id || estimate.convertedBookingId;
      if (bookingId) navigate(`/booking-confirmation/${bookingId}`);
      return;
    }

    try {
      setIsProcessing(true);

      // Create Payment Order for Estimate
      const { data: orderData } = await axios.post('/api/payment/estimate-order', {
        estimateToken: token,
        gateway: selectedGateway
      });

      if (!orderData.success) {
        toast.error(orderData.message || 'Failed to initialize payment');
        setIsProcessing(false);
        return;
      }

      // Razorpay checkout (UPI incl. GPay/PhonePe, cards, NetBanking)
      const loaded = await loadRazorpayScript();
      if (!loaded) {
        toast.error('Razorpay SDK failed to load. Please try again.');
        setIsProcessing(false);
        return;
      }

      const options = {
        key: orderData.key || 'rzp_test_GoRidoDemo',
        amount: orderData.amount,
        currency: 'INR',
        name: 'GoRido Cab Estimate Payment',
        description: `Quote Payment #${estimate.id.slice(-6).toUpperCase()}`,
        order_id: orderData.orderId,
        prefill: {
          name: estimate.customerName,
          email: estimate.customerEmail,
          contact: estimate.customerPhone
        },
        theme: { color: '#2563EB' },
        handler: async (response) => {
          try {
            const { data: convertData } = await axios.post('/api/enquiry/convert-estimate', {
              token,
              gateway: 'razorpay',
              orderId: response.razorpay_order_id,
              paymentId: response.razorpay_payment_id,
              signature: response.razorpay_signature
            });

            if (convertData.success) {
              toast.success('Payment received! Booking confirmed 🎉');
              navigate(`/booking-confirmation/${convertData.bookingId}`);
            } else {
              toast.error(convertData.message || 'Payment recorded. Please contact support.');
            }
          } catch (err) {
            toast.error('Conversion error: ' + err.message);
          }
        },
        modal: {
          ondismiss: () => {
            toast('Payment cancelled.', { icon: 'ℹ️' });
            setIsProcessing(false);
          }
        }
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
      setIsProcessing(false);
    } catch (err) {
      console.error('Estimate payment error:', err);
      toast.error(err.response?.data?.message || err.message || 'Network error occurred');
      setIsProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center space-y-3">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        <p className="text-xs text-gray-500 font-medium">Retrieving your estimate tariff quote...</p>
      </div>
    );
  }

  if (!estimate) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center">
        <div className="w-16 h-16 rounded-3xl bg-rose-50 text-rose-600 flex items-center justify-center mb-4 text-2xl font-bold">
          ✕
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Estimate Quote Not Found</h1>
        <p className="text-sm text-gray-500 max-w-md mt-2">
          This payment link may have expired or already been settled. Please contact GoRido support if you require a new estimate.
        </p>
        <button
          onClick={() => navigate('/')}
          className="mt-6 px-6 py-2.5 bg-primary text-white text-xs font-bold rounded-xl shadow-md cursor-pointer"
        >
          Return to Homepage
        </button>
      </div>
    );
  }

  const isAlreadyPaid = estimate.status === 'paid' || Boolean(estimate.convertedBookingId);
  const isExpired = !isAlreadyPaid && Boolean(estimate.expiresAt) && msLeft <= 0;

  return (
    <main className="min-h-screen bg-[#F8FAFC] py-10 px-4 sm:px-6 lg:px-8">
      <SEO
        title={`Custom Trip Estimate Quote #${estimate.id?.slice(-6).toUpperCase()} | GoRido`}
        description="Review your custom cab estimate and complete your secure online payment."
      />

      <div className="max-w-3xl mx-auto">
        <button
          type="button"
          onClick={() => navigate('/')}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-primary transition mb-6 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to GoRido Home</span>
        </button>

        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden">
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-[#0F172A] via-[#1E3A8A] to-[#2563EB] p-6 sm:p-8 text-white">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest px-3 py-1 bg-white/20 rounded-full inline-block backdrop-blur-sm">
                  Official Tariff Proposal
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold mt-2">
                  Trip Estimate #{estimate.id?.slice(-6).toUpperCase()}
                </h1>
                <p className="text-xs sm:text-sm text-blue-100 mt-1">
                  Prepared for {estimate.customerName} • {estimate.serviceType?.toUpperCase()}
                </p>
              </div>

              <div className="text-right">
                <span className="text-xs text-blue-200 block font-medium">Approved Amount</span>
                <div className="text-3xl sm:text-4xl font-black text-white">
                  {currency}{Number(estimate.amount).toLocaleString('en-IN')}
                </div>
                <span className="text-[10px] text-emerald-300 block font-bold">5% GST & DA Included</span>
              </div>
            </div>
          </div>

          {/* Real deadline: this quote is valid for 24 hours after it was sent */}
          {!isAlreadyPaid && estimate.expiresAt && (
            <div className={`px-5 py-3 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-semibold ${isExpired ? 'bg-red-50 text-red-700' : 'bg-amber-50 text-amber-800'}`}>
              {isExpired ? (
                <span>This quote has expired. Message us on WhatsApp for a fresh one.</span>
              ) : (
                <>
                  <span>This quote is valid for 24 hours from the time it was sent.</span>
                  <span className="font-mono tabular-nums bg-white/70 border border-amber-200 rounded-md px-2 py-0.5">
                    {two(Math.floor(msLeft / 3600000))}:{two(Math.floor((msLeft % 3600000) / 60000))}:{two(Math.floor((msLeft % 60000) / 1000))} left
                  </span>
                </>
              )}
            </div>
          )}

          {/* Status Alert if Already Settled */}
          {isAlreadyPaid && (
            <div className="bg-emerald-50 border-b border-emerald-100 p-4 flex items-center justify-between gap-3 text-emerald-800 text-xs sm:text-sm">
              <div className="flex items-center gap-2 font-bold">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>This estimate is already paid & converted to Confirmed Booking!</span>
              </div>
              <button
                onClick={() => {
                  const bookingId = estimate.convertedBookingId?._id || estimate.convertedBookingId;
                  if (bookingId) navigate(`/booking-confirmation/${bookingId}`);
                }}
                className="px-4 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold shadow-xs cursor-pointer shrink-0"
              >
                View Confirmed Booking ➔
              </button>
            </div>
          )}

          {/* Content Body */}
          <div className="p-6 sm:p-8 space-y-6">
            {/* Trip Requirements & Inclusions */}
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200/80 space-y-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Itinerary & Trip Scope
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div>
                  <span className="text-slate-400 block text-[11px]">Primary Requirement / Route</span>
                  <p className="font-bold text-slate-800 mt-0.5">{estimate.subject || 'Custom Cab Service'}</p>
                </div>
                <div>
                  <span className="text-slate-400 block text-[11px]">Contact Details</span>
                  <p className="font-bold text-slate-800 mt-0.5">{estimate.customerPhone} • {estimate.customerEmail}</p>
                </div>
              </div>

              {estimate.details && (
                <div className="pt-3 border-t border-slate-200/60">
                  <span className="text-slate-400 block text-[11px]">Staff Tariff Inclusions & Notes</span>
                  <p className="text-slate-700 mt-1 leading-relaxed whitespace-pre-wrap text-xs bg-white p-3 rounded-xl border border-slate-200/60 font-medium">
                    {estimate.details}
                  </p>
                </div>
              )}
            </div>

            {/* Inclusions Checkmarks */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-50/60 border border-emerald-100 text-emerald-900 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Commercial Yellow Plate</span>
              </div>
              <div className="flex items-center gap-2 p-3 rounded-xl bg-blue-50/60 border border-blue-100 text-blue-900 font-medium">
                <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0" />
                <span>Highway Driver Allowance</span>
              </div>
              <div className="flex items-center gap-2 p-3 rounded-xl bg-indigo-50/60 border border-indigo-100 text-indigo-900 font-medium">
                <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0" />
                <span>GST Tax Invoice Included</span>
              </div>
            </div>

            {/* Select Gateway */}
            {!isAlreadyPaid && (
              <div className="space-y-3 pt-4 border-t border-slate-100">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Select Payment Gateway / Method
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { id: 'razorpay', label: 'UPI / Cards / NetBanking', badge: 'GPay, PhonePe, Paytm via Razorpay', color: 'border-blue-500 bg-blue-50/50' },
                  ].map((gw) => (
                    <button
                      key={gw.id}
                      type="button"
                      onClick={() => setSelectedGateway(gw.id)}
                      className={`p-3.5 rounded-2xl border text-left transition cursor-pointer flex flex-col justify-between ${
                        selectedGateway === gw.id
                          ? `${gw.color} ring-2 ring-primary/40 shadow-xs`
                          : 'border-slate-200 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div>
                        <span className="font-extrabold text-slate-800 text-xs sm:text-sm block">{gw.label}</span>
                        <span className="text-[10px] text-slate-500 block mt-0.5">{gw.badge}</span>
                      </div>
                      <div className="mt-3 flex justify-end">
                        <span className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center ${
                          selectedGateway === gw.id ? 'border-primary bg-primary' : 'border-slate-300'
                        }`}>
                          {selectedGateway === gw.id && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>

                {/* Visual Trust Logos */}
                <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-[11px] text-slate-400 border-t border-slate-100">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    <span>256-Bit Encrypted Secure Payment Session</span>
                  </span>
                  <div className="flex items-center gap-2 font-bold text-slate-600">
                    <span className="px-1.5 py-0.5 bg-slate-100 rounded text-[10px]">UPI</span>
                    <span className="px-1.5 py-0.5 bg-slate-100 rounded text-[10px]">RuPay</span>
                    <span className="px-1.5 py-0.5 bg-slate-100 rounded text-[10px]">Visa</span>
                    <span className="px-1.5 py-0.5 bg-slate-100 rounded text-[10px]">Mastercard</span>
                    <span className="px-1.5 py-0.5 bg-slate-100 rounded text-[10px]">NetBanking</span>
                  </div>
                </div>

                {/* Pay Button */}
                <button
                  type="button"
                  disabled={isProcessing || isExpired}
                  onClick={handlePayNow}
                  className="w-full py-4 mt-4 bg-primary hover:bg-primary-dull text-white text-sm sm:text-base font-bold rounded-2xl shadow-xl shadow-primary/25 transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <span>
                    {isProcessing ? 'Connecting to Gateway...' : `Accept & Pay ${currency}${Number(estimate.amount).toLocaleString('en-IN')} `}
                  </span>
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default EstimatePayment;
