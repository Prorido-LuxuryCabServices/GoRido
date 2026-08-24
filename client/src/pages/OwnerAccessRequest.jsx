import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { toast } from 'react-hot-toast';
import { useAppContext } from '../context/AppContext';
import SEO from '../components/SEO';

const MotionDiv = motion.div;

const OwnerAccessRequest = () => {
  const { user, token, setShowLogin, axios } = useAppContext();
  const navigate = useNavigate();

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [city, setCity] = useState('');
  const [fleetSize, setFleetSize] = useState('1-5 Vehicles');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      toast.error('Please log in first to submit an owner access request');
      setShowLogin(true);
      return;
    }

    if (!name || !email || !phone) {
      toast.error('Please fill in all required contact details');
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        name,
        email,
        phone,
        city,
        fleetSize,
        message
      };

      const { data } = await axios.post('/api/owner/request-access', payload);

      if (data.success) {
        if (data.isAlreadyOwner) {
          toast.success(data.message);
          navigate('/owner');
        } else {
          setSubmitted(true);
          toast.success('Request sent! Email notification dispatched to hussainasghar017@gmail.com');
        }
      } else {
        toast.error(data.message || 'Failed to submit request');
      }
    } catch (err) {
      console.error('Owner request error:', err);
      toast.error(err.response?.data?.message || err.message || 'Error submitting request');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-light/40 py-12 px-4 sm:px-6 lg:px-8">
      <SEO
        title="Partner & Owner Access Request | GoRido"
        description="Apply for owner and fleet partner access to list chauffeur-driven vehicles, manage bookings, and access the GoRido Admin Panel."
      />

      <div className="max-w-3xl mx-auto space-y-8">
        
        {/* Header Title */}
        <div className="text-center space-y-2">
          <span className="text-primary text-xs font-bold uppercase tracking-wider">
            GoRido Partner Ecosystem
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Request Owner & Admin Access
          </h1>
          <p className="text-sm sm:text-base text-gray-600 max-w-xl mx-auto">
            To ensure the highest safety and chauffeur standards, all fleet owner accounts require review by administrator <strong className="text-gray-900">hussainasghar017@gmail.com</strong>.
          </p>
        </div>

        {/* Success Confirmation Card */}
        {submitted ? (
          <MotionDiv
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl p-8 shadow-sm border border-borderColor text-center space-y-5"
          >
            <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto text-3xl">
              ✉️
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-gray-900">Request Dispatched to Admin</h2>
              <p className="text-sm text-gray-600 max-w-md mx-auto">
                An email alert with your profile and fleet details has been sent to{' '}
                <strong className="text-gray-900">hussainasghar017@gmail.com</strong>.
              </p>
              <p className="text-xs text-gray-500 pt-2">
                Once reviewed and approved, your account role will be upgraded to <strong>Owner</strong> with full access to the Admin Dashboard.
              </p>
            </div>

            <div className="pt-4 flex justify-center gap-3">
              <button
                type="button"
                onClick={() => navigate('/')}
                className="px-6 py-2.5 bg-primary text-white text-xs font-bold rounded-xl shadow-sm hover:bg-primary-dull transition cursor-pointer"
              >
                Back to Home
              </button>
            </div>
          </MotionDiv>
        ) : (
          /* Application Form Card */
          <MotionDiv
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl p-6 sm:p-10 shadow-sm border border-borderColor space-y-6"
          >
            {/* Feature Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pb-6 border-b border-borderColor/60">
              <div className="bg-light p-3.5 rounded-xl border border-borderColor/60 text-center">
                <span className="text-xl block mb-1">🚗</span>
                <strong className="text-xs text-gray-900 block font-bold">List Fleet</strong>
                <span className="text-[11px] text-gray-500">Upload luxury cars & rates</span>
              </div>
              <div className="bg-light p-3.5 rounded-xl border border-borderColor/60 text-center">
                <span className="text-xl block mb-1">📅</span>
                <strong className="text-xs text-gray-900 block font-bold">Manage Bookings</strong>
                <span className="text-[11px] text-gray-500">Live trip & customer tracking</span>
              </div>
              <div className="bg-light p-3.5 rounded-xl border border-borderColor/60 text-center">
                <span className="text-xl block mb-1">🛡️</span>
                <strong className="text-xs text-gray-900 block font-bold">Admin Controls</strong>
                <span className="text-[11px] text-gray-500">Sync Google Sheet & reports</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Your Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full bg-light/60 border border-borderColor rounded-xl px-4 py-3 text-sm text-gray-700 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full bg-light/60 border border-borderColor rounded-xl px-4 py-3 text-sm text-gray-700 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Phone / WhatsApp Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full bg-light/60 border border-borderColor rounded-xl px-4 py-3 text-sm text-gray-700 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                    Operating City / Hub
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="e.g. New Delhi, Mumbai, Bengaluru"
                    className="w-full bg-light/60 border border-borderColor rounded-xl px-4 py-3 text-sm text-gray-700 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Fleet Size / Vehicle Count
                </label>
                <select
                  value={fleetSize}
                  onChange={(e) => setFleetSize(e.target.value)}
                  className="w-full bg-white border border-borderColor rounded-xl px-4 py-3 text-sm text-gray-700 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 cursor-pointer"
                >
                  <option value="1-2 Vehicles">1 - 2 Vehicles</option>
                  <option value="3-5 Vehicles">3 - 5 Vehicles</option>
                  <option value="6-10 Vehicles">6 - 10 Vehicles</option>
                  <option value="11-25 Vehicles">11 - 25 Vehicles</option>
                  <option value="25+ Vehicles">25+ Commercial Vehicles / Coach Fleet</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1.5">
                  Business Details / Message for Hussain (Admin)
                </label>
                <textarea
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your fleet models, chauffeur experience, or partner requirements..."
                  className="w-full bg-light/60 border border-borderColor rounded-xl px-4 py-3 text-sm text-gray-700 outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-primary hover:bg-primary-dull text-white font-bold text-sm rounded-xl shadow-sm transition-all active:scale-[0.99] disabled:opacity-60 cursor-pointer"
                >
                  {isSubmitting
                    ? 'Sending Request to hussainasghar017@gmail.com...'
                    : 'Send Request to hussainasghar017@gmail.com'}
                </button>
              </div>
            </form>
          </MotionDiv>
        )}

      </div>
    </div>
  );
};

export default OwnerAccessRequest;
