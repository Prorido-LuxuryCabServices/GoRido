import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  Plane,
  Building2,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Mail,
  Lock,
  User as UserIcon,
  Phone,
  Sparkles,
  ArrowRight,
  Tag,
  Car
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import toast from 'react-hot-toast';
import ooty2 from '../services-media/ooty-2.webp';
import ooty3 from '../services-media/sd_6976b246170e6.webp';
import { useLocation } from 'react-router-dom';
import ooty4 from '../services-media/tour-bus-charter-family-sight-seeing-e1778080295948-1024x611.webp';

const Login = () => {
  const { setShowLogin, axios, setToken, setUser, user, token, navigate } = useAppContext();
  const location = useLocation();

  // Smart post-login navigation: preserves current booking / form page without losing state
  const handlePostAuthNavigation = (loggedUser) => {
    handleClose();
    if (loggedUser?.role === 'owner' || loggedUser?.role === 'admin') {
      navigate('/owner');
      return;
    }
    const searchParams = new URLSearchParams(location.search);
    const redirectParam = searchParams.get('redirect');
    if (redirectParam) {
      navigate(redirectParam);
      return;
    }
    // Only navigate to home if the user is on the dedicated /login route
    // If they were on /booking or any other page, stay there so all filled details are preserved!
    if (location.pathname === '/login') {
      navigate('/');
    }
  };

  // If already logged in, dismiss modal immediately
  useEffect(() => {
    if (user) {
      setShowLogin(false);
    }
  }, [user]);

  // Carousel slide index: 0, 1, 2
  const [slideIdx, setSlideIdx] = useState(0);

  // Account Type: "rider" (Customer) | "partner" (Fleet Partner / Car Owner)
  const [accountType, setAccountType] = useState("rider");

  // Auth Flow: "mobile" | "email_login" | "email_register" | "forgot_email" | "forgot_otp" | "mobile_step2"
  const [authMode, setAuthMode] = useState("mobile");

  // Form states
  const [mobileNumber, setMobileNumber] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [referralCode, setReferralCode] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Auto-advance carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % 3);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleClose = () => {
    setShowLogin(false);
  };

  const handleMobileContinue = (e) => {
    e.preventDefault();
    const cleanPhone = mobileNumber.replace(/\D/g, '');
    if (cleanPhone.length !== 10) {
      setPhoneError("Please enter a valid 10-digit Mobile Number.");
      return;
    }
    setPhoneError("");
    setAuthMode("mobile_step2");
  };

  // Complete phone-based auth
  const handlePhoneAuthSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const pseudoEmail = email ? email.toLowerCase().trim() : `user${mobileNumber.replace(/\D/g, '')}@gorido.in`;
      const pass = password || "GoRido@2025";
      const userName = name || `User ${mobileNumber.slice(-4)}`;

      // Attempt login or fallback register
      let res = await axios.post('/api/user/login', { email: pseudoEmail, password: pass });
      if (!res.data.success) {
        // Register new user
        res = await axios.post('/api/user/register', {
          name: userName,
          email: pseudoEmail,
          password: pass,
          phone: mobileNumber
        });
      }

      if (res.data.success) {
        localStorage.setItem('token', res.data.token);
        axios.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
        setToken(res.data.token);
        if (res.data.user) setUser(res.data.user);
        toast.success(`Welcome to GoRido, ${res.data.user?.name || userName}!`);
        handlePostAuthNavigation(res.data.user || { name: userName });
      } else {
        toast.error(res.data.message || "Failed to authenticate");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || "Authentication error");
    } finally {
      setIsLoading(false);
    }
  };

  // Quick Google Sign In
  const handleGoogleAuth = async () => {
    setIsLoading(true);
    try {
      const userGoogleEmail = window.prompt("Enter your Google Account email for instant sign-in:", email || "user@gmail.com");
      if (!userGoogleEmail || !userGoogleEmail.trim()) {
        setIsLoading(false);
        return;
      }
      const cleanEmail = userGoogleEmail.trim().toLowerCase();
      const googleName = cleanEmail.split('@')[0];
      const { data } = await axios.post('/api/user/google-auth', {
        email: cleanEmail,
        name: googleName
      });
      if (data.success) {
        localStorage.setItem('token', data.token);
        axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
        setToken(data.token);
        if (data.user) setUser(data.user);
        toast.success(`Welcome to GoRido, ${data.user?.name || googleName}!`);
        handlePostAuthNavigation(data.user || { name: googleName });
      } else {
        toast.error(data.message || "Google sign-in failed");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || "Google authentication failed");
    } finally {
      setIsLoading(false);
    }
  };

  // Standard Email Login / Register
  const onEmailSubmit = async (event) => {
    event.preventDefault();
    setIsLoading(true);
    try {
      const endpoint = authMode === "email_register" ? "/api/user/register" : "/api/user/login";
      const payload = authMode === "email_register"
        ? { name, email, password, phone: mobileNumber || undefined, referralCode: referralCode.trim() || undefined }
        : { email, password };
      
      const { data } = await axios.post(endpoint, payload);

      if (data.success) {
        localStorage.setItem('token', data.token);
        axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
        setToken(data.token);
        if (data.user) setUser(data.user);
        toast.success(
          data.user?.role === 'owner' || data.user?.role === 'admin'
            ? "Welcome Administrator! Accessing Fleet & Admin Panel..."
            : authMode === "email_login" 
            ? "Signed in successfully!" 
            : `Account created successfully! ${referralCode ? 'Referral bonus (+200 pts) applied 🎉' : '+100 pts welcome bonus 🎉'}`
        );
        handlePostAuthNavigation(data.user);
      } else {
        toast.error(data.message || "Authentication failed");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || "Authentication error");
    } finally {
      setIsLoading(false);
    }
  };

  // Fleet Partner Login
  const handlePartnerSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const { data } = await axios.post('/api/user/login', { email, password });
      if (data.success) {
        localStorage.setItem('token', data.token);
        axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
        setToken(data.token);
        if (data.user) setUser(data.user);
        handleClose();
        if (data.user?.role === 'owner' || data.user?.role === 'admin') {
          toast.success(`Welcome to Fleet Dashboard, ${data.user?.name || 'Partner'}!`);
          navigate('/owner');
        } else {
          toast.success("Signed in! Submit a vehicle attachment request to activate the partner panel.");
          navigate('/owner-request');
        }
      } else {
        toast.error(data.message || "Invalid email or password");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || err.message || "Partner sign in failed");
    } finally {
      setIsLoading(false);
    }
  };

  // Forgot password - send OTP
  const onSendOtpHandler = async (event) => {
    event.preventDefault();
    if (!email) {
      toast.error("Please enter your registered email address");
      return;
    }
    setIsLoading(true);
    try {
      const { data } = await axios.post('/api/user/forgot-password', { email });
      if (data.success) {
        toast.success(data.message);
        setAuthMode("forgot_otp");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Reset password with OTP
  const onResetPasswordHandler = async (event) => {
    event.preventDefault();
    if (!otp || otp.length !== 6) {
      toast.error("Please enter the 6-digit verification code");
      return;
    }
    if (!newPassword || newPassword.length < 8) {
      toast.error("New password must be at least 8 characters");
      return;
    }
    setIsLoading(true);
    try {
      const { data } = await axios.post('/api/user/reset-password', {
        email,
        otp,
        newPassword
      });
      if (data.success) {
        localStorage.setItem('token', data.token);
        axios.defaults.headers.common['Authorization'] = `Bearer ${data.token}`;
        setToken(data.token);
        toast.success(data.message);
        handleClose();
        navigate('/');
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  // Carousel slide images & copy matching GoRido brand
  const slides = [
    {
      img: ooty2,
      type: "benefits",
      title: "Sign up/Login now to",
      items: [
        {
          icon: Plane,
          title: "Lock Your Cab Price",
          desc: "Confirmed booking with transparent pricing & zero surge"
        },
        {
          icon: Building2,
          title: "Intercity & Outstation Cabs",
          desc: "Clean commercial cabs for outstation round-trips & local travel"
        },
        {
          icon: ShieldCheck,
          title: "Driver Details Before Pickup",
          desc: "Name, mobile and car number before the trip"
        }
      ]
    },
    {
      img: ooty3,
      type: "social_proof",
      title: "Sign up now to join the club of",
      stat: "10 Lakh+ Happy Travellers",
      desc: "Serving 100+ Cities & Hill Stations across India with verified commercial drivers"
    },
    {
      img: ooty4,
      type: "offers",
      title: "Sign up now to get",
      items: [
        {
          title: "FLAT 5% OFF",
          desc: "On Your First Cab Booking*"
        },
        {
          title: "FLAT 5% OFF*",
          desc: "On Airport Transfers & Hourly Rentals"
        },
        {
          title: "Zero* Convenience Fee",
          desc: "No Hidden Charges at Checkout"
        }
      ],
      coupon: "GORIDO5"
    }
  ];

  const currSlide = slides[slideIdx];

  return (
    <div
      onClick={handleClose}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-3 sm:p-4 md:p-6 transition-all"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[860px] max-h-[92vh] flex flex-col md:flex-row bg-white rounded-2xl md:rounded-3xl shadow-2xl overflow-y-auto md:overflow-hidden border border-white/20"
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Close modal"
          className="absolute top-3 right-3 md:top-4 md:right-4 z-30 w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition cursor-pointer shadow-xs"
        >
          <X className="w-4 h-4" />
        </button>

        {/* LEFT COLUMN: Visual Carousel (MakeMyTrip Style) - Visible on tablet/desktop */}
        <div className="hidden md:flex relative md:w-[46%] md:min-h-[530px] bg-slate-900 text-white overflow-hidden flex-col justify-between p-6 md:p-8">
          {/* Background Images */}
          {slides.map((s, idx) => (
            <div
              key={idx}
              className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                slideIdx === idx ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
              }`}
            >
              <img
                src={s.img}
                alt="Scenic travel vista"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/30" />
            </div>
          ))}

          {/* Top Brand Tag */}
          <div className="relative z-10 flex items-center gap-2">
            <span className="text-lg font-black tracking-tight text-white flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse"></span>
              GoRido
            </span>
          </div>

          {/* Middle Content Animated */}
          <div className="relative z-10 my-auto py-4">
            <AnimatePresence mode="wait">
              {currSlide.type === "benefits" && (
                <motion.div
                  key="slide-benefits"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-xl md:text-2xl font-extrabold text-white mb-5 tracking-tight">
                    {currSlide.title}
                  </h3>
                  <div className="space-y-4">
                    {currSlide.items.map((item, i) => {
                      const IconComp = item.icon;
                      return (
                        <div key={i} className="flex items-start gap-3 pb-3 border-b border-white/15 last:border-0 last:pb-0">
                          <div className="w-8 h-8 rounded-lg bg-white/15 backdrop-blur-xs flex items-center justify-center shrink-0 mt-0.5">
                            <IconComp className="w-4 h-4 text-white" />
                          </div>
                          <div>
                            <p className="text-sm font-bold text-white leading-snug">{item.title}</p>
                            <p className="text-xs text-white/75 mt-0.5 leading-relaxed">{item.desc}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {currSlide.type === "social_proof" && (
                <motion.div
                  key="slide-social"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-2xl border border-white/30 bg-black/40 backdrop-blur-sm p-6 text-center shadow-xl"
                >
                  <p className="text-sm font-semibold text-white/90 mb-2">
                    {currSlide.title}
                  </p>
                  <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight leading-tight">
                    {currSlide.stat}
                  </h3>
                  <p className="text-xs text-white/80 mt-3 leading-relaxed">
                    {currSlide.desc}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-[11px] font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Commercial tourist-permit cabs</span>
                  </div>
                </motion.div>
              )}

              {currSlide.type === "offers" && (
                <motion.div
                  key="slide-offers"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-xl md:text-2xl font-extrabold text-white mb-4 tracking-tight">
                    {currSlide.title}
                  </h3>
                  <div className="space-y-3">
                    {currSlide.items.map((item, i) => (
                      <div key={i} className="flex items-center justify-between pb-2.5 border-b border-white/15 last:border-0 last:pb-0">
                        <span className="text-xs text-white/85">{item.desc}</span>
                        <span className="text-sm font-black text-white">{item.title}</span>
                      </div>
                    ))}
                  </div>
                  {currSlide.coupon && (
                    <div className="mt-5 p-3 rounded-xl bg-blue-600/30 border border-blue-400/40 backdrop-blur-xs flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-blue-200">COUPON CODE:</span>
                      <span className="text-xs font-black tracking-widest text-amber-300 bg-black/40 px-2.5 py-1 rounded border border-amber-300/30 font-mono">
                        {currSlide.coupon}
                      </span>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Bottom Carousel Controls: < • • • > */}
          <div className="relative z-10 flex items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => setSlideIdx((prev) => (prev - 1 + 3) % 3)}
              aria-label="Previous slide"
              className="w-6 h-6 rounded-full bg-black/40 hover:bg-black/70 flex items-center justify-center text-white/80 hover:text-white transition cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <div className="flex items-center gap-1.5">
              {[0, 1, 2].map((idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    slideIdx === idx ? 'w-5 bg-white' : 'w-1.5 bg-white/40 hover:bg-white/60'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
            <button
              type="button"
              onClick={() => setSlideIdx((prev) => (prev + 1) % 3)}
              aria-label="Next slide"
              className="w-6 h-6 rounded-full bg-black/40 hover:bg-black/70 flex items-center justify-center text-white/80 hover:text-white transition cursor-pointer"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: Authentication Form */}
        <div className="w-full md:w-[54%] p-5 sm:p-7 md:p-8 flex flex-col justify-between overflow-y-auto max-h-[85vh] md:max-h-[580px]">
          <div>
            {/* Mobile Header with GoRido Brand */}
            <div className="flex md:hidden items-center justify-between pb-3 mb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#1D61F2] animate-pulse"></span>
                <span className="text-lg font-black tracking-tight text-slate-900">GoRido</span>
              </div>
            </div>

            {/* Top Navigation Tabs: Mobile | Email & Admin | Fleet Partner */}
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-2xl mb-4 text-xs font-bold">
              <button
                type="button"
                onClick={() => {
                  setAccountType("rider");
                  setAuthMode("mobile");
                }}
                className={`flex-1 py-2 px-2 rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer ${
                  accountType === "rider" && (authMode === "mobile" || authMode === "mobile_step2")
                    ? "bg-white text-[#1D61F2] shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Mobile</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setAccountType("rider");
                  setAuthMode("email_login");
                }}
                className={`flex-1 py-2 px-2 rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer ${
                  accountType === "rider" && (authMode === "email_login" || authMode === "email_register" || authMode === "forgot_email" || authMode === "forgot_otp")
                    ? "bg-white text-[#1D61F2] shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Email / Admin</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setAccountType("partner");
                }}
                className={`flex-1 py-2 px-2 rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer ${
                  accountType === "partner"
                    ? "bg-white text-[#1D61F2] shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Fleet Partner</span>
              </button>
            </div>

            {/* CASE 1: RIDER - MOBILE ENTRY */}
            {accountType === "rider" && authMode === "mobile" && (
              <div>
                <h4 className="text-lg font-bold text-slate-900 mb-1">
                  Sign in or Sign up
                </h4>
                <p className="text-xs text-slate-500 mb-5">
                  Enter your 10-digit mobile number to access rides, invoices, and instant booking benefits.
                </p>

                <form onSubmit={handleMobileContinue} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      Mobile Number
                    </label>
                    <div
                      className={`flex items-center border rounded-xl px-3 py-2.5 transition bg-white ${
                        phoneError
                          ? 'border-red-500 ring-2 ring-red-100'
                          : 'border-slate-300 focus-within:border-[#1D61F2] focus-within:ring-2 focus-within:ring-blue-100'
                      }`}
                    >
                      {/* Indian Flag +91 */}
                      <div className="flex items-center gap-1.5 pr-2.5 border-r border-slate-200 shrink-0 select-none">
                        <span className="text-base leading-none">🇮🇳</span>
                        <span className="text-xs font-bold text-slate-700">+91</span>
                        <span className="text-[10px] text-slate-400">▾</span>
                      </div>
                      <input
                        type="tel"
                        maxLength={10}
                        value={mobileNumber}
                        onChange={(e) => {
                          const val = e.target.value.replace(/\D/g, '');
                          setMobileNumber(val);
                          if (phoneError && val.length === 10) setPhoneError("");
                        }}
                        placeholder="Enter Mobile Number"
                        className="w-full pl-3 text-sm font-medium text-slate-900 outline-none placeholder:text-slate-400"
                        autoFocus
                      />
                    </div>
                    {phoneError && (
                      <p className="flex items-center gap-1 text-xs text-red-500 mt-1.5 font-medium">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{phoneError}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-[#1D61F2] hover:bg-blue-700 text-white text-sm font-bold uppercase tracking-wider rounded-xl shadow-md shadow-blue-500/20 transition active:scale-[0.99] cursor-pointer"
                  >
                    Continue
                  </button>
                </form>

                {/* Divider: Or Login/Signup With */}
                <div className="relative my-6 text-center">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-slate-200"></div>
                  </div>
                  <span className="relative px-3 bg-white text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Or Login/Signup With
                  </span>
                </div>

                {/* Alternate Social / Email Buttons */}
                <div className="flex items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleGoogleAuth}
                    title="Sign in with Google"
                    className="w-11 h-11 rounded-full border border-slate-200 hover:border-slate-300 hover:bg-slate-50 flex items-center justify-center transition shadow-2xs cursor-pointer"
                  >
                    <svg className="w-5 h-5" viewBox="0 0 24 24">
                      <path
                        fill="#4285F4"
                        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
                      />
                      <path
                        fill="#34A853"
                        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.33 24 12 24z"
                      />
                      <path
                        fill="#FBBC05"
                        d="M5.28 14.27A7.16 7.16 0 0 1 4.9 12c0-.79.14-1.57.38-2.27V6.58H1.25A11.96 11.96 0 0 0 0 12c0 1.92.45 3.74 1.25 5.42l4.03-3.15z"
                      />
                      <path
                        fill="#EA4335"
                        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.33 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                      />
                    </svg>
                  </button>
                  <button
                    type="button"
                    onClick={() => setAuthMode("email_login")}
                    title="Sign in with Email & Password"
                    className="w-11 h-11 rounded-full border border-slate-200 hover:border-slate-300 hover:bg-slate-50 flex items-center justify-center text-slate-700 transition shadow-2xs cursor-pointer"
                  >
                    <Mail className="w-5 h-5 text-slate-700" />
                  </button>
                </div>
              </div>
            )}

            {/* CASE 2: MOBILE STEP 2 (Complete with password / name) */}
            {accountType === "rider" && authMode === "mobile_step2" && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="text-lg font-bold text-slate-900">
                      Welcome Back!
                    </h4>
                    <p className="text-xs text-slate-500">
                      Mobile: <span className="font-semibold text-slate-800">+91 {mobileNumber}</span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setAuthMode("mobile")}
                    className="text-xs text-[#1D61F2] hover:underline font-semibold cursor-pointer"
                  >
                    Change
                  </button>
                </div>

                <form onSubmit={handlePhoneAuthSubmit} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Full Name (optional for existing users)
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Rahul Sharma"
                      className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#1D61F2] focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Password / Security PIN <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter at least 8 characters"
                      className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#1D61F2] focus:ring-2 focus:ring-blue-100"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-3 bg-[#1D61F2] hover:bg-blue-700 text-white text-sm font-bold uppercase tracking-wider rounded-xl shadow-md transition disabled:opacity-60 cursor-pointer"
                  >
                    {isLoading ? "Signing In..." : "Confirm & Sign In"}
                  </button>
                </form>
              </div>
            )}

            {/* CASE 3: EMAIL LOGIN / REGISTER */}
            {accountType === "rider" && (authMode === "email_login" || authMode === "email_register") && (
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-lg font-bold text-slate-900">
                    {authMode === "email_login" ? "Sign in with Email / Admin" : "Create GoRido Account"}
                  </h4>
                  <button
                    type="button"
                    onClick={() => setAuthMode("mobile")}
                    className="text-xs text-[#1D61F2] hover:underline font-semibold cursor-pointer"
                  >
                    Use Mobile instead
                  </button>
                </div>

                {authMode === "email_login" && (
                  <p className="text-xs text-slate-500 mb-3">
                    Customers &amp; Administrators can sign in below. Admin credentials automatically unlock the Admin &amp; Fleet Panel.
                  </p>
                )}

                <form onSubmit={onEmailSubmit} className="space-y-3">
                  {authMode === "email_register" && (
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Rahul Sharma"
                        className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#1D61F2] focus:ring-2 focus:ring-blue-100"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. rahul@gmail.com"
                      className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#1D61F2] focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-xs font-semibold text-slate-700">
                        Password <span className="text-red-500">*</span>
                      </label>
                      {authMode === "email_login" && (
                        <button
                          type="button"
                          onClick={() => setAuthMode("forgot_email")}
                          className="text-xs text-[#1D61F2] hover:underline cursor-pointer"
                        >
                          Forgot?
                        </button>
                      )}
                    </div>
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter password (min 8 chars)"
                      className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm text-slate-800 outline-none focus:border-[#1D61F2] focus:ring-2 focus:ring-blue-100"
                    />
                  </div>

                  {authMode === "email_register" && (
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <label className="block text-xs font-semibold text-slate-700">
                          Referral Code (Optional)
                        </label>
                        <span className="text-[10px] text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 rounded">
                          +100 Bonus Points
                        </span>
                      </div>
                      <div className="relative">
                        <input
                          type="text"
                          value={referralCode}
                          onChange={(e) => setReferralCode(e.target.value.toUpperCase())}
                          placeholder="e.g. AMIT4821"
                          className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm uppercase font-mono tracking-wider text-slate-800 outline-none focus:border-[#1D61F2] focus:ring-2 focus:ring-blue-100"
                        />
                        <Tag className="w-4 h-4 text-slate-400 absolute right-3 top-2.5 pointer-events-none" />
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-2.5 bg-[#1D61F2] hover:bg-blue-700 text-white text-sm font-bold rounded-xl shadow-sm transition disabled:opacity-60 cursor-pointer mt-1"
                  >
                    {isLoading
                      ? "Processing..."
                      : authMode === "email_login"
                      ? "Sign In →"
                      : "Create Account →"}
                  </button>

                  <p className="text-center text-xs text-slate-500 pt-1">
                    {authMode === "email_login" ? (
                      <>
                        Don't have an account?{" "}
                        <button
                          type="button"
                          onClick={() => setAuthMode("email_register")}
                          className="text-[#1D61F2] font-semibold hover:underline cursor-pointer"
                        >
                          Create one free
                        </button>
                      </>
                    ) : (
                      <>
                        Already have an account?{" "}
                        <button
                          type="button"
                          onClick={() => setAuthMode("email_login")}
                          className="text-[#1D61F2] font-semibold hover:underline cursor-pointer"
                        >
                          Sign in
                        </button>
                      </>
                    )}
                  </p>
                </form>
              </div>
            )}

            {/* CASE 4: FORGOT PASSWORD (OTP) */}
            {accountType === "rider" && authMode === "forgot_email" && (
              <form onSubmit={onSendOtpHandler} className="space-y-4">
                <h4 className="text-lg font-bold text-slate-900">Reset Password</h4>
                <p className="text-xs text-slate-500">
                  Enter your registered email and we'll send a 6-digit OTP to reset your password.
                </p>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. rahul@gmail.com"
                    className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-[#1D61F2]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-2.5 bg-[#1D61F2] hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition disabled:opacity-60 cursor-pointer"
                >
                  {isLoading ? "Sending OTP..." : "Send Verification OTP →"}
                </button>
                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => setAuthMode("email_login")}
                    className="text-xs text-slate-500 hover:text-slate-800 cursor-pointer"
                  >
                    ← Back to Sign In
                  </button>
                </div>
              </form>
            )}

            {accountType === "rider" && authMode === "forgot_otp" && (
              <form onSubmit={onResetPasswordHandler} className="space-y-3">
                <h4 className="text-lg font-bold text-slate-900">Enter Verification Code</h4>
                <p className="text-xs text-slate-500">
                  Enter the 6-digit code sent to <span className="font-semibold">{email}</span>.
                </p>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">6-Digit OTP</label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                    placeholder="123456"
                    className="w-full border border-slate-200 rounded-xl px-3 py-2 text-center tracking-widest font-bold text-base outline-none focus:border-[#1D61F2]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Set New Password</label>
                  <input
                    type="password"
                    required
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Min 8 characters"
                    className="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm outline-none focus:border-[#1D61F2]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-2.5 bg-[#1D61F2] hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition disabled:opacity-60 cursor-pointer"
                >
                  {isLoading ? "Resetting..." : "Reset Password & Sign In"}
                </button>
              </form>
            )}

            {/* CASE 5: FLEET PARTNER / OWNER PORTAL */}
            {accountType === "partner" && (
              <div className="space-y-4">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#1D61F2]">
                  <Car className="w-4 h-4 text-[#1D61F2]" />
                  <span>Fleet Partner & Owner Portal</span>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-slate-900 leading-tight">
                    Partner Access
                  </h4>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    Sign in to access your Fleet Dashboard, manage drivers, and track daily bookings.
                  </p>
                </div>

                <form onSubmit={handlePartnerSubmit} className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      Partner Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. partner@gorido.in"
                      className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-[#1D61F2] focus:ring-2 focus:ring-blue-100 bg-slate-50/50"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-xs font-semibold text-slate-700">
                        Password <span className="text-red-500">*</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          setAccountType("rider");
                          setAuthMode("forgot_email");
                        }}
                        className="text-xs text-[#1D61F2] hover:underline cursor-pointer"
                      >
                        Forgot?
                      </button>
                    </div>
                    <input
                      type="password"
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter partner password"
                      className="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-[#1D61F2] focus:ring-2 focus:ring-blue-100 bg-slate-50/50"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-3 bg-slate-900 hover:bg-black text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-md transition disabled:opacity-60 cursor-pointer mt-1"
                  >
                    {isLoading ? "Verifying..." : "Sign In to Fleet Dashboard →"}
                  </button>
                </form>

                {/* Attach Taxi / Register New Vehicle Banner */}
                <div className="p-3.5 rounded-2xl bg-blue-50/80 border border-blue-200/70 mt-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs font-bold text-slate-900">Want to attach your taxi or car?</p>
                      <p className="text-[11px] text-slate-600 mt-0.5 leading-relaxed">
                        Earn steady outstation & airport revenue with weekly payouts and 24/7 partner support.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      handleClose();
                      navigate('/owner-request');
                    }}
                    className="mt-3 w-full py-2 bg-white hover:bg-blue-50/50 text-[#1D61F2] border border-blue-200/90 text-xs font-bold rounded-xl transition shadow-2xs cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>Attach Taxi / Register as Partner →</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Skip & explore link */}
          <div className="pt-4 text-center">
            <button
              type="button"
              onClick={handleClose}
              className="text-xs font-semibold text-slate-500 hover:text-slate-900 transition underline decoration-slate-300 underline-offset-4 cursor-pointer"
            >
              Skip & explore website first →
            </button>
          </div>

          {/* Legal disclaimer at bottom */}
          <div className="pt-3 mt-2 border-t border-slate-100 text-center">
            <p className="text-[11px] text-slate-500 leading-relaxed">
              By proceeding, you agree to GoRido's{' '}
              <a href="/faq" className="text-[#1D61F2] hover:underline font-medium">
                Privacy Policy
              </a>
              ,{' '}
              <a href="/faq" className="text-[#1D61F2] hover:underline font-medium">
                User Agreement
              </a>{' '}
              and{' '}
              <a href="/faq" className="text-[#1D61F2] hover:underline font-medium">
                T&Cs
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
