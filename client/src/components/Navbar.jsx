import React, { useState, useEffect, useRef } from 'react';
import { assets, menuLinks } from '../assets/assets';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronDown,
  User,
  Home,
  Zap,
  CalendarCheck,
  Menu,
  X,
  ArrowRight,
  Sparkles,
  LogOut,
  ShieldCheck,
  PlaneTakeoff,
  Route,
  Clock,
  Gem,
  Users,
  Car,
  Building2,
  BookOpen,
  HelpCircle,
  Phone,
  MapPin,
  Briefcase,
  QrCode,
  CreditCard,
  ExternalLink,
} from 'lucide-react';


const servicesList = [
  { name: 'Outstation Cabs', desc: 'Round trips from ₹18/km', path: '/services/intercity-outstation-cabs', icon: Route, iconColor: 'text-violet-600 bg-violet-50' },
  { name: 'Airport Cab Transfer', desc: 'Flat fare up to 50 km or 2 hours', path: '/services/airport-cab-transfer', icon: PlaneTakeoff, iconColor: 'text-blue-600 bg-blue-50' },
  { name: 'Hourly City Rental', desc: 'Up to 8 hrs, up to 12 hrs or full day', path: '/services/hourly-city-cabs', icon: Clock, iconColor: 'text-amber-600 bg-amber-50' },
  { name: 'Wedding Cars', desc: 'Cars for guests, family and the couple', path: '/services/wedding-car-rental', icon: Gem, iconColor: 'text-rose-600 bg-rose-50' },
  { name: 'Tempo Traveller', desc: 'Vans for 8 to 18 Passengers', path: '/services/private-group-van-rental', icon: Users, iconColor: 'text-teal-600 bg-teal-50' },
  { name: 'Bus Hire', desc: 'Buses for 20 to 54 Passengers', path: '/services/luxury-group-charter-coach', icon: Car, iconColor: 'text-sky-600 bg-sky-50' },
];

const Navbar = () => {
 const { setShowLogin, user, logout, isOwner } = useAppContext();
 const location = useLocation();
 const [moreOpen, setMoreOpen] = useState(false);
 const [servicesDropdown, setServicesDropdown] = useState(false);
 const [paymentDropdown, setPaymentDropdown] = useState(false);
 const [contactDropdown, setContactDropdown] = useState(false);
 const [userMenuOpen, setUserMenuOpen] = useState(false);
 const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
 const userMenuRef = useRef(null);
 const navigate = useNavigate();

 // Close dropdowns on outside click
 useEffect(() => {
 const handleClickOutside = (event) => {
 if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
 setUserMenuOpen(false);
 }
 };
 document.addEventListener('mousedown', handleClickOutside);
 return () => document.removeEventListener('mousedown', handleClickOutside);
 }, []);

 // Close mobile sheets and dropdowns when route changes
 useEffect(() => {
 setMoreOpen(false);
 setServicesDropdown(false);
 setPaymentDropdown(false);
 setContactDropdown(false);
 setUserMenuOpen(false);
 setMobileServicesOpen(false);
 }, [location.pathname]);

 // Lock body scroll when mobile 'More' sheet is open
 useEffect(() => {
 if (moreOpen) {
 document.body.style.overflow = 'hidden';
 } else {
 document.body.style.overflow = 'unset';
 }
 return () => {
 document.body.style.overflow = 'unset';
 };
 }, [moreOpen]);

 const handleNavClick = (path) => {
 setMoreOpen(false);
 setServicesDropdown(false);
 setPaymentDropdown(false);
 setContactDropdown(false);
 if (location.pathname === path || (path === '/' && location.pathname === '')) {
 window.scrollTo({ top: 0, behavior: 'smooth' });
 }
 };

 const handleOwnerClick = () => {
 setMoreOpen(false);
 navigate(isOwner ? '/owner' : '/owner-access-request');
 };

 return (
 <>
      {/* Top Fixed Header */}
      <header className="fixed top-0 inset-x-0 z-50 px-4 sm:px-6 lg:px-8 xl:px-12 py-2.5 sm:py-3 text-slate-700 border-b border-blue-200/60 bg-gradient-to-r from-[#EEF4FF]/95 via-[#F8FAFC]/95 to-[#EEF4FF]/95 backdrop-blur-md transition-all shadow-[0_2px_15px_-3px_rgba(37,99,235,0.07)]">
        {/* Full width, so the logo sits at the top-left corner of the page on every screen size */}
        <div className="w-full flex items-center justify-between gap-3 sm:gap-6">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0 select-none py-1 mr-2" onClick={() => handleNavClick('/')}>
            <img
              src={assets.logo}
              alt="GoRido Car Rental"
              width="130"
              height="40"
              className="h-9 sm:h-10 lg:h-11 w-auto object-contain hover:opacity-95 transition-all"
            />
          </Link>

 {/* Tablet & Desktop Navigation Links */}
 <nav className="hidden md:flex items-center gap-4 lg:gap-6 xl:gap-7 text-sm lg:text-[15px] font-bold text-slate-800 ">
 {/* Services Dropdown */}
 <div 
 className="relative group"
 onMouseEnter={() => setServicesDropdown(true)}
 onMouseLeave={() => setServicesDropdown(false)}
 >
 <Link
 to="/services"
 className={`flex items-center gap-1 transition hover:text-primary cursor-pointer py-1.5 ${
 location.pathname.startsWith('/services') ? 'text-primary font-bold' : ''
 }`}
 >
 <span>Services &amp; Fares</span>
 <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180 text-gray-500" />
 </Link>

  {/* Dropdown Menu */}
  {servicesDropdown && (
    <div className="absolute top-full left-0 w-80 bg-white/98 backdrop-blur-md rounded-2xl shadow-xl border border-blue-100 py-3 px-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
      {servicesList.map((srv, idx) => {
        const SrvIcon = srv.icon;
        return (
          <Link
            key={idx}
            to={srv.path}
            onClick={() => setServicesDropdown(false)}
            className="flex items-start gap-3 px-3 py-2 rounded-xl hover:bg-primary/5 transition group/item"
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${srv.iconColor}`}>
              <SrvIcon size={16} strokeWidth={2} />
            </div>
            <div>
              <span className="block text-xs font-bold text-gray-800 group-hover/item:text-primary transition">
                {srv.name}
              </span>
              <span className="block text-[11px] text-gray-400 mt-0.5">
                {srv.desc}
              </span>
            </div>
          </Link>
        );
      })}
      <div className="border-t border-borderColor/60 mt-2 pt-2 px-2">
        <Link
          to="/services"
          onClick={() => setServicesDropdown(false)}
          className="flex items-center justify-center gap-1 py-1 text-center text-xs font-bold text-primary hover:underline"
        >
          <span>Explore All Pricing &amp; Routes</span>
          <ArrowRight size={13} />
        </Link>
      </div>
    </div>
  )}
  </div>

  <Link
    to="/cars"
    className={`transition hover:text-primary ${
      location.pathname === '/cars' || location.pathname === '/fleet' ? 'text-primary font-bold' : ''
    }`}
  >
    Fleet
  </Link>

  <Link
    to="/airports"
    className={`transition hover:text-primary ${
      location.pathname === '/airports' || location.pathname === '/airport-cabs'
        ? 'text-primary font-bold'
        : ''
    }`}
  >
    Airports
  </Link>

  <Link
    to="/our-presence"
    className={`transition hover:text-primary ${
      location.pathname === '/our-presence' || location.pathname === '/presence' || location.pathname === '/cities'
        ? 'text-primary font-bold'
        : ''
    }`}
  >
    Cities we serve
  </Link>

  <Link
    to="/business-enquiry"
    className={`transition hover:text-primary inline-flex items-center gap-1.5 ${
      location.pathname === '/business-enquiry' || location.pathname === '/corporate-enquiry'
        ? 'text-primary font-bold'
        : ''
    }`}
  >
    <span>Corporate</span>
  </Link>

  {/* Online Payment Dropdown */}
  <div 
    className="relative group"
    onMouseEnter={() => setPaymentDropdown(true)}
    onMouseLeave={() => setPaymentDropdown(false)}
  >
    <button
      type="button"
      onClick={() => setPaymentDropdown(!paymentDropdown)}
      className={`flex items-center gap-1 transition hover:text-primary cursor-pointer py-1.5 ${
        location.pathname === '/pay' || location.pathname === '/online-payment'
          ? 'text-primary font-bold'
          : ''
      }`}
    >
      <span>Online Payment</span>
      <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180 text-gray-500" />
    </button>

    {/* Dropdown Menu */}
    {paymentDropdown && (
      <div className="absolute top-full left-0 w-64 pt-1 z-50">
        <div className="bg-white/98 backdrop-blur-md rounded-2xl shadow-xl border border-blue-100 py-2 px-2 animate-in fade-in slide-in-from-top-2 duration-150 space-y-1">
          <Link
            to="/pay"
            onClick={() => setPaymentDropdown(false)}
            className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-primary/5 transition text-xs font-bold text-gray-800 hover:text-primary group/item"
          >
            <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <QrCode size={15} />
            </div>
            <div>
              <span className="block leading-snug">UPI/QR/Bank Transfer</span>
              <span className="block text-[10px] text-gray-400 font-normal">Scan QR, NEFT/IMPS</span>
            </div>
          </Link>

          <a
            href="https://pages.razorpay.com/gorido"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setPaymentDropdown(false)}
            className="flex items-center justify-between px-3 py-2 rounded-xl hover:bg-primary/5 transition text-xs font-bold text-gray-800 hover:text-primary group/item"
          >
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <CreditCard size={15} />
              </div>
              <div>
                <span className="block leading-snug">Razorpay PG</span>
                <span className="block text-[10px] text-gray-400 font-normal">Cards &amp; NetBanking</span>
              </div>
            </div>
            <ExternalLink size={12} className="text-gray-400 group-hover/item:text-primary transition shrink-0" />
          </a>
        </div>
      </div>
    )}
  </div>

  {/* Contact & More Dropdown */}
  <div 
    className="relative group"
    onMouseEnter={() => setContactDropdown(true)}
    onMouseLeave={() => setContactDropdown(false)}
  >
    <button
      type="button"
      onClick={() => setContactDropdown(!contactDropdown)}
      className={`flex items-center gap-1 transition hover:text-primary cursor-pointer py-1.5 ${
        location.pathname.startsWith('/contact') ||
        location.pathname === '/about' ||
        location.pathname === '/blog' ||
        location.pathname === '/faq'
          ? 'text-primary font-bold'
          : ''
      }`}
    >
      <span>More</span>
      <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180 text-gray-500" />
    </button>

    {/* Dropdown Menu */}
    {contactDropdown && (
      <div className="absolute top-full right-0 w-60 pt-1 z-50">
        <div className="bg-white/98 backdrop-blur-md rounded-2xl shadow-xl border border-blue-100 py-2.5 px-2 animate-in fade-in slide-in-from-top-2 duration-150">
          <Link
            to="/about"
            onClick={() => setContactDropdown(false)}
            className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-primary/5 transition text-xs font-bold text-gray-800 hover:text-primary group/item"
          >
            <Building2 size={15} className="text-indigo-600 shrink-0" />
            <span>About GoRido</span>
          </Link>

          <Link
            to="/partner-with-us"
            onClick={() => setContactDropdown(false)}
            className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-primary/5 transition text-xs font-bold text-gray-800 hover:text-primary group/item"
          >
            <Car size={15} className="text-amber-600 shrink-0" />
            <div className="flex items-center justify-between w-full">
              <span>Partner with Us (Vendors)</span>
              <span className="text-[9px] font-bold px-1.5 py-0.5 bg-amber-50 text-amber-700 rounded border border-amber-200">Supply</span>
            </div>
          </Link>

          <Link
            to="/careers"
            onClick={() => setContactDropdown(false)}
            className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-primary/5 transition text-xs font-bold text-gray-800 hover:text-primary group/item"
          >
            <Briefcase size={15} className="text-emerald-600 shrink-0" />
            <div className="flex items-center justify-between w-full">
              <span>Careers</span>
              <span className="text-[9px] font-bold px-1.5 py-0.5 bg-emerald-50 text-emerald-700 rounded border border-emerald-200">Hiring</span>
            </div>
          </Link>

          <Link
            to="/blog"
            onClick={() => setContactDropdown(false)}
            className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-primary/5 transition text-xs font-bold text-gray-800 hover:text-primary group/item"
          >
            <BookOpen size={15} className="text-teal-600 shrink-0" />
            <span>Blog &amp; Travel Guides</span>
          </Link>

          <Link
            to="/faq"
            onClick={() => setContactDropdown(false)}
            className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-primary/5 transition text-xs font-bold text-gray-800 hover:text-primary group/item"
          >
            <HelpCircle size={15} className="text-purple-600 shrink-0" />
            <span>FAQ &amp; Help</span>
          </Link>

          <div className="border-t border-borderColor/60 mt-1.5 pt-2 px-1">
            <Link
              to="/contact"
              onClick={() => setContactDropdown(false)}
              className="flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-600 hover:text-primary hover:bg-slate-50 transition"
            >
              <span className="flex items-center gap-1.5">
                <Phone size={13} className="text-rose-500" />
                <span>Contact Support</span>
              </span>
              <ArrowRight size={12} />
            </Link>
          </div>
        </div>
      </div>
    )}
 </div>
 </nav>

 {/* Right Action Area (Both Mobile & Desktop) */}
 <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
 {user ? (
 <div className="flex items-center gap-2.5" ref={userMenuRef}>
 {/* Admin Quick Button (only if admin/owner) */}
 {isOwner && (
 <Link
 to="/owner"
 className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-800 hover:bg-amber-500/20 transition text-xs font-bold"
 >
 <ShieldCheck size={14} className="text-amber-600" />
 <span>Admin Panel</span>
 </Link>
 )}

              {/* My Bookings Quick Button on large screens (Customers only) */}
              {!isOwner && (
                <Link
                  to="/my-bookings"
                  onClick={() => handleNavClick('/my-bookings')}
                  className={`hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition ${
                    location.pathname === '/my-bookings'
                      ? 'bg-primary/10 text-primary'
                      : 'text-slate-600 hover:text-primary hover:bg-slate-100/80'
                  }`}
                >
                  <CalendarCheck size={14} />
                  <span>My Bookings</span>
                </Link>
              )}

              {/* Modern User Menu Dropdown Button */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 sm:py-1.5 rounded-full border border-slate-200 hover:border-primary/40 bg-white hover:bg-slate-50 transition shadow-2xs cursor-pointer select-none"
                  aria-expanded={userMenuOpen}
                >
                  {user.image ? (
                    <img src={user.image} alt={user.name} className="w-7 h-7 rounded-full object-cover ring-1 ring-primary/30" />
                  ) : (
                    <div className="w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-xs flex items-center justify-center">
                      {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                    </div>
                  )}
                  <div className="hidden sm:flex flex-col items-start leading-none text-left">
                    <span className="text-xs font-bold text-slate-800 max-w-[90px] truncate">
                      {user.name ? user.name.split(' ')[0] : 'Account'}
                    </span>
                    <span className="text-[10px] text-slate-400 font-semibold mt-0.5">
                      {isOwner ? 'Admin' : (user.loyaltyTier || 'Bronze')}
                    </span>
                  </div>
                  <ChevronDown size={13} className={`text-slate-400 transition-transform duration-200 ${userMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Card */}
                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-slate-200/90 py-2.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                    {/* User Info Header */}
                    <div className="px-4 py-2 border-b border-slate-100 ">
                      <div className="flex items-center justify-between">
                        <p className="text-xs font-bold text-slate-900 truncate">{user.name || (isOwner ? 'GoRido Admin' : 'GoRido Member')}</p>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          isOwner ? 'bg-amber-100 text-amber-800 ' : 'bg-primary/10 text-primary'
                        }`}>
                          {isOwner ? 'Admin' : `${user.loyaltyTier || 'Bronze'} Tier`}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 truncate mt-0.5">{user.email}</p>
                      {!isOwner && (
                        <div className="mt-2 flex items-center justify-between text-[11px] bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-100 ">
                          <span className="text-slate-500 font-medium">Reward Points:</span>
                          <span className="font-bold text-amber-600 flex items-center gap-1">
                            <Sparkles size={11} className="text-amber-500" />
                            {user.loyaltyPoints ?? 100} pts
                          </span>
                        </div>
                      )}
                    </div>

                    {/* Menu Links */}
                    <div className="py-1.5 px-2 space-y-0.5">
                      {isOwner ? (
                        <>
                          <Link
                            to="/owner/profile"
                            onClick={() => setUserMenuOpen(false)}
                            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-primary/5 hover:text-primary transition"
                          >
                            <User size={15} className="text-slate-400" />
                            <div>
                              <span className="block font-bold">Admin Profile &amp; Settings</span>
                              <span className="block text-[10px] text-slate-400">Account credentials &amp; role details</span>
                            </div>
                          </Link>

                          <Link
                            to="/owner"
                            onClick={() => setUserMenuOpen(false)}
                            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-amber-800 bg-amber-50/70 hover:bg-amber-100/70 transition"
                          >
                            <ShieldCheck size={15} className="text-amber-600 " />
                            <div>
                              <span className="block font-bold">Admin &amp; Fleet Panel</span>
                              <span className="block text-[10px] text-amber-600 ">Cars, bookings, coupons &amp; blogs</span>
                            </div>
                          </Link>
                        </>
                      ) : (
                        <>
                          <Link
                            to="/profile"
                            onClick={() => setUserMenuOpen(false)}
                            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-primary/5 hover:text-primary transition"
                          >
                            <User size={15} className="text-slate-400" />
                            <div>
                              <span className="block font-bold">My Profile &amp; Rewards</span>
                              <span className="block text-[10px] text-slate-400">Account settings &amp; referrals</span>
                            </div>
                          </Link>

                          <Link
                            to="/my-bookings"
                            onClick={() => setUserMenuOpen(false)}
                            className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:bg-primary/5 hover:text-primary transition"
                          >
                            <CalendarCheck size={15} className="text-slate-400" />
                            <div>
                              <span className="block font-bold">My Bookings</span>
                              <span className="block text-[10px] text-slate-400">Track trips &amp; tax invoices</span>
                            </div>
                          </Link>
                        </>
                      )}
                    </div>

 {/* Sign Out */}
 <div className="border-t border-slate-100 mt-1 pt-1 px-2">
 <button
 type="button"
 onClick={() => {
 setUserMenuOpen(false);
 logout();
 }}
 className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 hover:bg-rose-50 transition cursor-pointer"
 >
 <LogOut size={15} />
 <span>Sign Out</span>
 </button>
 </div>
 </div>
 )}
 </div>
 </div>
 ) : (
 <div className="flex items-center gap-2">
 <Link
 to="/booking"
 className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-slate-700 hover:text-primary hover:bg-slate-100/80 rounded-xl transition"
 >
 <Zap size={14} className="text-primary " />
 <span>Book Cab</span>
 </Link>
 <button
 type="button"
 onClick={() => setShowLogin(true)}
 className="px-4 sm:px-5 py-2 sm:py-2.5 bg-primary hover:bg-primary-dull transition text-white rounded-xl text-xs font-bold shadow-xs hover:shadow cursor-pointer inline-flex items-center gap-1.5 active:scale-95"
 >
 <User size={14} />
 <span>Sign In</span>
 </button>
 </div>
 )}
 </div>
 </div>
 </header>

 {/* Sticky Mobile Bottom Navigation Bar (< md) */}
 <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#F0F6FF]/95 backdrop-blur-md border-t border-blue-200/70 px-3 py-1.5 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-4px_20px_rgba(37,99,235,0.08)]">
 <div className="flex items-center justify-around max-w-md mx-auto">
 {/* Tab 1: Home */}
 <Link
 to="/"
 onClick={() => handleNavClick('/')}
 className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition ${
 location.pathname === '/' ? 'text-primary font-bold' : 'text-slate-500 hover:text-slate-800 '
 }`}
 >
 <Home size={19} className="mb-0.5" strokeWidth={location.pathname === '/' ? 2.3 : 1.75} />
 <span className="text-[10px]">Home</span>
 </Link>

 {/* Tab 2: Book Cab (Primary Action CTA) */}
 <Link
 to="/booking"
 onClick={() => handleNavClick('/booking')}
 className="flex items-center gap-1.5 py-2 px-4 bg-primary hover:bg-primary-dull text-white rounded-xl text-xs font-bold shadow-sm transition active:scale-95"
 >
 <Zap size={14} strokeWidth={2.4} />
 <span>Book Cab</span>
 </Link>

 {/* Tab 3: My Bookings (Customers) or Admin Panel (Owner) */}
 {isOwner ? (
 <Link
 to="/owner"
 onClick={() => setMoreOpen(false)}
 className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition cursor-pointer ${
 location.pathname.startsWith('/owner') ? 'text-primary font-bold' : 'text-slate-500 hover:text-slate-800 '
 }`}
 >
 <ShieldCheck size={19} className="mb-0.5" strokeWidth={location.pathname.startsWith('/owner') ? 2.3 : 1.75} />
 <span className="text-[10px]">Admin</span>
 </Link>
 ) : (
 <button
 type="button"
 onClick={() => {
 setMoreOpen(false);
 if (user) {
 navigate('/my-bookings');
 } else {
 setShowLogin(true);
 }
 }}
 className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition cursor-pointer ${
 location.pathname === '/my-bookings' ? 'text-primary font-bold' : 'text-slate-500 hover:text-slate-800 '
 }`}
 >
 <CalendarCheck size={19} className="mb-0.5" strokeWidth={location.pathname === '/my-bookings' ? 2.3 : 1.75} />
 <span className="text-[10px]">Bookings</span>
 </button>
 )}

 {/* Tab 4: More Slide-up Trigger */}
 <button
 type="button"
 onClick={() => setMoreOpen(!moreOpen)}
 className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition cursor-pointer ${
 moreOpen ? 'text-primary font-bold' : 'text-slate-500 hover:text-slate-800 '
 }`}
 >
 <Menu size={19} className="mb-0.5" strokeWidth={moreOpen ? 2.3 : 1.75} />
 <span className="text-[10px]">More</span>
 </button>
 </div>
 </div>

 {/* Mobile 'More' Slide-up Bottom Sheet Modal */}
 <AnimatePresence>
 {moreOpen && (
 <>
 {/* Backdrop */}
 <motion.div
 initial={{ opacity: 0 }}
 animate={{ opacity: 1 }}
 exit={{ opacity: 0 }}
 transition={{ duration: 0.2 }}
 onClick={() => setMoreOpen(false)}
 className="md:hidden fixed inset-0 z-50 bg-black/50 backdrop-blur-xs"
 />

 {/* Slide-Up Sheet */}
 <motion.div
 initial={{ y: '100%' }}
 animate={{ y: 0 }}
 exit={{ y: '100%' }}
 transition={{ type: 'spring', damping: 28, stiffness: 300 }}
 className="md:hidden fixed inset-x-0 bottom-0 z-50 bg-white rounded-t-3xl shadow-2xl border-t border-slate-200 max-h-[82vh] flex flex-col overflow-hidden text-slate-800"
 >
 {/* Handle Bar */}
 <div className="pt-3 pb-2 flex flex-col items-center justify-center cursor-pointer" onClick={() => setMoreOpen(false)}>
 <div className="w-12 h-1.5 bg-slate-300 rounded-full" />
 </div>

 {/* Sheet Header */}
 <div className="px-5 pb-3 border-b border-slate-100 flex items-center justify-between">
 <div>
 <h3 className="text-sm font-bold text-slate-900">Explore GoRido</h3>
 <p className="text-[11px] text-slate-500">Fast cabs, hourly rentals & tours</p>
 </div>
 <button
 type="button"
 onClick={() => setMoreOpen(false)}
 className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center cursor-pointer transition"
 >
 <X size={14} />
 </button>
 </div>

 {/* Sheet Content Body */}
 <div className="flex-1 overflow-y-auto p-4 space-y-4">
 {/* Services Section */}
 <div className="bg-slate-50/80 rounded-2xl p-3 border border-slate-100">
 <div className="flex items-center justify-between mb-2 px-1">
 <span className="text-xs font-bold text-slate-800">
 Our Cab Services
 </span>
 <Link
 to="/services"
 onClick={() => setMoreOpen(false)}
 className="text-[11px] font-bold text-primary hover:underline inline-flex items-center gap-0.5"
 >
 <span>View All Fares</span>
 <ArrowRight size={11} />
 </Link>
 </div>
          <div className="grid grid-cols-2 gap-2">
            {servicesList.map((srv, idx) => {
              const SrvIcon = srv.icon;
              return (
                <Link
                  key={idx}
                  to={srv.path}
                  onClick={() => setMoreOpen(false)}
                  className="p-2.5 bg-white rounded-xl border border-slate-200/80 hover:border-primary/50 transition flex items-start gap-2.5"
                >
                  <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${srv.iconColor}`}>
                    <SrvIcon size={14} strokeWidth={2} />
                  </div>
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-slate-900 leading-snug block truncate">{srv.name}</span>
                    <span className="text-[10px] text-slate-400 mt-0.5 line-clamp-1 block">{srv.desc}</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Online Payment Section */}
        <div className="bg-gradient-to-r from-blue-50/80 to-indigo-50/80 rounded-2xl p-3 border border-blue-100">
          <div className="flex items-center justify-between mb-2 px-1">
            <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <CreditCard size={14} className="text-primary" />
              <span>Online Payment</span>
            </span>
            <Link
              to="/pay"
              onClick={() => setMoreOpen(false)}
              className="text-[11px] font-bold text-primary hover:underline inline-flex items-center gap-0.5"
            >
              <span>Pay Page</span>
              <ArrowRight size={11} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Link
              to="/pay"
              onClick={() => setMoreOpen(false)}
              className="p-2.5 bg-white rounded-xl border border-blue-200/60 hover:border-primary transition flex items-start gap-2.5 shadow-2xs"
            >
              <div className="w-7 h-7 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
                <QrCode size={14} strokeWidth={2} />
              </div>
              <div className="min-w-0">
                <span className="text-xs font-bold text-slate-900 leading-snug block truncate">UPI/QR/Bank</span>
                <span className="text-[10px] text-slate-400 mt-0.5 block truncate">Zero extra fee</span>
              </div>
            </Link>
            <a
              href="https://pages.razorpay.com/gorido"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMoreOpen(false)}
              className="p-2.5 bg-white rounded-xl border border-blue-200/60 hover:border-primary transition flex items-start gap-2.5 shadow-2xs"
            >
              <div className="w-7 h-7 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <CreditCard size={14} strokeWidth={2} />
              </div>
              <div className="min-w-0 flex-1">
                <span className="text-xs font-bold text-slate-900 leading-snug flex items-center gap-1">
                  <span className="truncate">Razorpay PG</span>
                  <ExternalLink size={10} className="text-slate-400 shrink-0" />
                </span>
                <span className="text-[10px] text-slate-400 mt-0.5 block truncate">Cards &amp; Netbank</span>
              </div>
            </a>
          </div>
        </div>

        {/* Secondary Quick Links Grid */}
        <div>
          <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-1 mb-2">
            Quick Navigation
          </h4>
          <div className="grid grid-cols-2 gap-2">
            <Link
              to="/our-presence"
              onClick={() => setMoreOpen(false)}
              className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-slate-200/80 hover:border-primary transition"
            >
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-[#1D61F2] flex items-center justify-center shrink-0">
                <MapPin size={16} />
              </div>
              <div>
                <span className="block text-xs font-bold text-slate-800">Cities we serve</span>
                <span className="block text-[10px] text-slate-400 mt-0.5">100+ Cities Served</span>
              </div>
            </Link>

            <Link
              to="/airports"
              onClick={() => setMoreOpen(false)}
              className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-slate-200/80 hover:border-primary transition"
            >
              <div className="w-8 h-8 rounded-lg bg-sky-50 text-sky-600 flex items-center justify-center shrink-0">
                <PlaneTakeoff size={16} />
              </div>
              <div>
                <span className="block text-xs font-bold text-slate-800">Airports Served</span>
                <span className="block text-[10px] text-slate-400 mt-0.5">100 airports</span>
              </div>
            </Link>

            <Link
              to="/cars"
              onClick={() => setMoreOpen(false)}
              className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-slate-200/80 hover:border-primary transition"
            >
              <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                <Car size={16} />
              </div>
              <div>
                <span className="block text-xs font-bold text-slate-800">Our Fleet</span>
                <span className="block text-[10px] text-slate-400 mt-0.5">Sedan, SUV, Tempo</span>
              </div>
            </Link>

            <Link
              to="/about"
              onClick={() => setMoreOpen(false)}
              className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-slate-200/80 hover:border-primary transition"
            >
              <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                <Building2 size={16} />
              </div>
              <div>
                <span className="block text-xs font-bold text-slate-800">About Us</span>
                <span className="block text-[10px] text-slate-400 mt-0.5">Our Story &amp; Trust</span>
              </div>
            </Link>

            <Link
              to="/partner-with-us"
              onClick={() => setMoreOpen(false)}
              className="flex items-center gap-2.5 p-3 rounded-xl bg-amber-50/40 border border-amber-200/70 hover:border-primary transition"
            >
              <div className="w-8 h-8 rounded-lg bg-amber-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                <Car size={16} />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="block text-xs font-bold text-slate-900">Partner with Us</span>
                  <span className="text-[9px] font-bold px-1 py-0.2 bg-amber-100 text-amber-800 rounded">Vendors</span>
                </div>
                <span className="block text-[10px] text-slate-500 mt-0.5">Fleet &amp; Cab Owners</span>
              </div>
            </Link>

            <Link
              to="/careers"
              onClick={() => setMoreOpen(false)}
              className="flex items-center gap-2.5 p-3 rounded-xl bg-emerald-50/40 border border-emerald-200/70 hover:border-primary transition"
            >
              <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                <Briefcase size={16} />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="block text-xs font-bold text-slate-900">Careers</span>
                  <span className="text-[9px] font-bold px-1 py-0.2 bg-emerald-100 text-emerald-800 rounded">Hiring</span>
                </div>
                <span className="block text-[10px] text-slate-500 mt-0.5">Join Our Team</span>
              </div>
            </Link>

            <Link
              to="/business-enquiry"
              onClick={() => setMoreOpen(false)}
              className="flex items-center gap-2.5 p-3 rounded-xl bg-blue-50/40 border border-blue-200/70 hover:border-primary transition"
            >
              <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                <Briefcase size={16} />
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="block text-xs font-bold text-slate-900">Corporate Bookings</span>
                </div>
                <span className="block text-[10px] text-slate-500 mt-0.5">Corporate Fleet &amp; Travel</span>
              </div>
            </Link>

            <Link
              to="/contact"
              onClick={() => setMoreOpen(false)}
              className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-slate-200/80 hover:border-primary transition"
            >
              <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center shrink-0">
                <Phone size={16} />
              </div>
              <div>
                <span className="block text-xs font-bold text-slate-800">Contact Us</span>
                <span className="block text-[10px] text-slate-400 mt-0.5">24/7 Support Desk</span>
              </div>
            </Link>

            <Link
              to="/faq"
              onClick={() => setMoreOpen(false)}
              className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-slate-200/80 hover:border-primary transition"
            >
              <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                <HelpCircle size={16} />
              </div>
              <div>
                <span className="block text-xs font-bold text-slate-800">FAQ &amp; Help</span>
                <span className="block text-[10px] text-slate-400 mt-0.5">Instant Answers</span>
              </div>
            </Link>

            <Link
              to="/blog"
              onClick={() => setMoreOpen(false)}
              className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-slate-200/80 hover:border-primary transition col-span-2"
            >
              <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
                <BookOpen size={16} />
              </div>
              <div>
                <span className="block text-xs font-bold text-slate-800">Blog &amp; Travel Guides</span>
                <span className="block text-[10px] text-slate-400 mt-0.5">Top routes, travel tips and itineraries</span>
              </div>
            </Link>
          </div>
        </div>

        {/* Partner / Admin Access */}
        <div className="pt-1">
          <button
            onClick={handleOwnerClick}
            className="w-full py-2.5 px-3.5 rounded-xl border border-slate-200 hover:border-primary text-slate-700 font-semibold text-xs cursor-pointer flex items-center justify-between bg-slate-50/60 transition"
          >
            <span className="flex items-center gap-2">
              <Briefcase size={15} className="text-primary" />
              <span>{isOwner ? 'Go to Admin / Owner Panel' : 'Become a Partner / Car Owner'}</span>
            </span>
            <ArrowRight size={13} className="text-slate-400" />
          </button>
        </div>

        {/* Auth Details / Logout */}
        {user ? (
          <div className="pt-2 border-t border-slate-100 space-y-2">
            <div className="flex items-center justify-between">
              <div className="text-xs text-slate-500">
                Signed in as <strong className="text-slate-900">{user.name || user.email}</strong>
              </div>
              <button
                onClick={() => {
                  setMoreOpen(false);
                  logout();
                }}
                className="px-3 py-1 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg text-xs font-semibold cursor-pointer transition"
              >
                Logout
              </button>
            </div>
            <div className="flex items-center gap-2">
              <Link
                to="/profile"
                onClick={() => setMoreOpen(false)}
                className="flex-1 py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold text-center transition flex items-center justify-center gap-1.5"
              >
                <User size={13} />
                <span>My Profile &amp; Rewards</span>
              </Link>
              <Link
                to="/my-bookings"
                onClick={() => setMoreOpen(false)}
                className="flex-1 py-2 px-3 bg-primary/10 hover:bg-primary/20 text-primary rounded-xl text-xs font-bold text-center transition flex items-center justify-center gap-1.5"
              >
                <CalendarCheck size={13} />
                <span>My Bookings</span>
              </Link>
            </div>
          </div>
        ) : (
          <div className="pt-2">
            <button
              onClick={() => {
                setMoreOpen(false);
                setShowLogin(true);
              }}
              className="w-full py-2.5 bg-primary hover:bg-primary-dull text-white font-bold rounded-xl text-xs shadow-sm cursor-pointer transition"
            >
              Sign In / Register Account ➔
            </button>
          </div>
        )}
 </div>
 </motion.div>
 </>
 )}
 </AnimatePresence>
 </>
 );
};

export default Navbar;
