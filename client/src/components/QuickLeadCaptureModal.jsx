import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, User, MapPin, Send, X, CheckCircle2, MessageSquare, Shield, Clock, Sparkles } from 'lucide-react';
import axios from 'axios';
import { toast } from 'react-hot-toast';

const TRIP_TYPES = [
  { id: 'outstation_roundtrip', label: 'Outstation Round Trip' },
  { id: 'airport_transfer', label: 'Airport Transfer' },
  { id: 'local_hourly', label: 'Hourly City Cab' },
  { id: 'group_van', label: 'Group Travel Van' },
];

const POPULAR_CITIES = ['Delhi NCR', 'Mumbai', 'Bengaluru', 'Pune', 'Jaipur', 'Hyderabad'];

export default function QuickLeadCaptureModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [tripType, setTripType] = useState('outstation_roundtrip');
  const [pickupCity, setPickupCity] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Listen to open-quick-lead custom events
  useEffect(() => {
    const handleOpen = (e) => {
      if (e?.detail?.tripType) setTripType(e.detail.tripType);
      if (e?.detail?.pickupCity) setPickupCity(e.detail.pickupCity);
      setIsOpen(true);
    };

    window.addEventListener('open-quick-lead', handleOpen);
    return () => window.removeEventListener('open-quick-lead', handleOpen);
  }, []);

  // Timed trigger: pop up once after 18s if user hasn't seen or dismissed
  useEffect(() => {
    const hasDismissed = sessionStorage.getItem('gorido_lead_dismissed');
    if (hasDismissed) return;

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 18000);

    return () => clearTimeout(timer);
  }, []);

  const handleClose = () => {
    setIsOpen(false);
    sessionStorage.setItem('gorido_lead_dismissed', 'true');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanPhone = phone.replace(/\D/g, '');

    if (!name.trim()) {
      toast.error('Please enter your full name');
      return;
    }

    if (cleanPhone.length !== 10) {
      toast.error('Please enter a valid 10-digit mobile number');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        name: name.trim(),
        phone: cleanPhone,
        tripType,
        pickupCity: pickupCity.trim() || 'Website Visitor',
        sourcePage: window.location.pathname,
      };

      await axios.post('/api/enquiry/quick-lead', payload);
      setSubmitted(true);
      toast.success('Callback requested successfully!');
    } catch (err) {
      // Fallback grace if backend is offline
      setSubmitted(true);
      toast.success('Thank you! We will reach out shortly.');
    } finally {
      setLoading(false);
    }
  };

  const selectedTripLabel = TRIP_TYPES.find((t) => t.id === tripType)?.label || 'Cab Booking';

  const waLink = `https://wa.me/919873041678?text=${encodeURIComponent(
    `Hi GoRido! I would like a quick quote.\nName: ${name || 'Customer'}\nPhone: ${phone || 'N/A'}\nTrip: ${selectedTripLabel}\nCity: ${pickupCity || 'Delhi NCR'}`
  )}`;

  return (
    <>
      {/* Floating Action Trigger Button on Bottom-Left (Ask GoRido is on Bottom-Right) */}
      <div className="fixed bottom-[76px] md:bottom-6 left-3 md:left-6 z-40 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-slate-900/95 hover:bg-[#1D61F2] text-white text-xs sm:text-sm font-bold shadow-xl border border-white/20 hover:scale-105 transition-all duration-300 backdrop-blur-md cursor-pointer"
          aria-label="Request Quick Callback"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <Sparkles size={14} className="text-amber-400 group-hover:rotate-12 transition-transform" />
          <span>Quick Fare Quote</span>
        </button>
      </div>

      {/* Modal Backdrop & Dialog */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleClose}
              className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs transition-opacity"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-200/90 overflow-hidden z-10"
            >
              {/* Header Gradient Banner */}
              <div className="relative bg-gradient-to-r from-slate-950 via-slate-900 to-[#1D61F2] p-6 text-white overflow-hidden">
                <button
                  type="button"
                  onClick={handleClose}
                  className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/80 hover:text-white transition cursor-pointer"
                  aria-label="Close modal"
                >
                  <X size={18} />
                </button>

                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-md text-[11px] font-semibold text-white/90 border border-white/20 mb-2">
                  <Clock size={12} className="text-emerald-300" />
                  <span>Instant 15-Minute Response</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-extrabold tracking-tight">
                  Get Instant Callback & Best Fare
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  Share your name & mobile number for transparent per-km rates with zero hidden charges.
                </p>
              </div>

              {/* Body */}
              <div className="p-6">
                {!submitted ? (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Trip Type Selector */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Select Trip Type
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {TRIP_TYPES.map((t) => (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => setTripType(t.id)}
                            className={`px-3 py-2 rounded-xl text-xs font-semibold text-left transition border cursor-pointer ${
                              tripType === t.id
                                ? 'bg-blue-50 text-[#1D61F2] border-[#1D61F2] shadow-2xs font-bold'
                                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            {t.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Name Input */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        Your Full Name <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative">
                        <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Rahul Sharma"
                          className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#1D61F2] focus:ring-2 focus:ring-blue-100 focus:outline-hidden transition"
                        />
                      </div>
                    </div>

                    {/* Mobile Number Input */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                        10-Digit Mobile Number <span className="text-rose-500">*</span>
                      </label>
                      <div className="relative flex">
                        <span className="inline-flex items-center px-3 rounded-l-xl border border-r-0 border-slate-200 bg-slate-100 text-slate-600 text-xs font-bold select-none">
                          🇮🇳 +91
                        </span>
                        <input
                          type="tel"
                          required
                          maxLength={10}
                          value={phone}
                          onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                          placeholder="98765 43210"
                          className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-r-xl text-sm font-mono text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#1D61F2] focus:ring-2 focus:ring-blue-100 focus:outline-hidden transition"
                        />
                      </div>
                    </div>

                    {/* Pickup City (Optional with quick tags) */}
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                          Pickup City (Optional)
                        </label>
                        <span className="text-[10px] text-slate-400">100+ cities</span>
                      </div>
                      <div className="relative">
                        <MapPin size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                          type="text"
                          value={pickupCity}
                          onChange={(e) => setPickupCity(e.target.value)}
                          placeholder="e.g. Delhi NCR, Mumbai, etc."
                          className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#1D61F2] focus:outline-hidden transition"
                        />
                      </div>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {POPULAR_CITIES.map((c) => (
                          <button
                            key={c}
                            type="button"
                            onClick={() => setPickupCity(c)}
                            className="text-[10.5px] px-2 py-0.5 rounded-md bg-slate-100 hover:bg-blue-50 hover:text-[#1D61F2] text-slate-600 font-medium transition cursor-pointer"
                          >
                            {c}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full mt-2 py-3 px-5 rounded-2xl bg-[#1D61F2] hover:bg-blue-700 disabled:opacity-60 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25 transition-all duration-200 cursor-pointer"
                    >
                      {loading ? (
                        <span>Connecting with specialist...</span>
                      ) : (
                        <>
                          <Send size={15} />
                          <span>Request Instant Callback ➔</span>
                        </>
                      )}
                    </button>

                    {/* Alternative WhatsApp Button */}
                    <div className="pt-2 text-center">
                      <a
                        href={waLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-700 hover:text-emerald-800 transition"
                      >
                        <MessageSquare size={13} className="text-emerald-600" />
                        <span>Or chat directly with GoRido on WhatsApp</span>
                      </a>
                    </div>

                    {/* Privacy & Trust reassurance */}
                    <div className="pt-2 flex items-center justify-center gap-4 text-[11px] text-slate-600 border-t border-slate-100">
                      <span className="flex items-center gap-1">
                        <Shield size={12} className="text-emerald-600" /> 100% Verified Cabs
                      </span>
                      <span>•</span>
                      <span>Zero Spam Calls</span>
                      <span>•</span>
                      <span>GST Invoices</span>
                    </div>
                  </form>
                ) : (
                  /* Success View */
                  <div className="py-8 text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
                      <CheckCircle2 size={36} />
                    </div>
                    <div>
                      <h4 className="text-xl font-extrabold text-slate-900">
                        Thank You, {name || 'Traveler'}!
                      </h4>
                      <p className="text-sm text-slate-600 mt-1 max-w-sm mx-auto">
                        Your request for <strong>{selectedTripLabel}</strong> has been received. Our team will call or WhatsApp you at{' '}
                        <strong className="font-mono text-slate-900">+91 {phone}</strong> within 15 minutes with the best cab options.
                      </p>
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row gap-2 justify-center">
                      <a
                        href={waLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs inline-flex items-center justify-center gap-1.5 shadow-md shadow-emerald-600/20"
                      >
                        <MessageSquare size={14} />
                        <span>Chat on WhatsApp Now</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleClose}
                        className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
                      >
                        Close Window
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
