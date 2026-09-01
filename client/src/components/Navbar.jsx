import React, { useState, useEffect } from 'react';
import { assets, menuLinks } from '../assets/assets';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';

const servicesList = [
  { name: '✈️ Airport Cab Transfer', desc: 'Guaranteed fixed fares & flight tracking', path: '/booking?serviceType=airport_transfer' },
  { name: '🛣️ Outstation Cabs', desc: 'One-way & round-trip intercity cabs', path: '/booking?serviceType=outstation_oneway' },
  { name: '⏱️ Hourly City Rental', desc: 'Chauffeur on standby for 4h, 8h, or 12h', path: '/booking?serviceType=local_hourly' },
  { name: '💐 Wedding & Luxury Rental', desc: 'Premium chauffeur-driven vehicles', path: '/booking?serviceType=wedding' },
];

const Navbar = () => {
  const { setShowLogin, user, logout, isOwner } = useAppContext();
  const location = useLocation();
  const [moreOpen, setMoreOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const navigate = useNavigate();

  // Close mobile sheets when route changes
  useEffect(() => {
    setMoreOpen(false);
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

  const handleOwnerClick = () => {
    setMoreOpen(false);
    if (isOwner) {
      navigate('/owner');
    } else {
      navigate('/owner-access-request');
    }
  };

  return (
    <>
      {/* Top Sticky Header */}
      <header className="sticky top-0 z-50 flex items-center justify-between px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24 py-3 sm:py-3.5 text-gray-700 border-b border-borderColor/70 bg-white/95 backdrop-blur-md transition-all shadow-2xs">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2" onClick={() => setMoreOpen(false)}>
          <img
            src={assets.logo}
            alt="GoRido Car Rental"
            className="h-7 sm:h-9 w-auto"
          />
        </Link>

        {/* Tablet & Desktop Navigation Links (md and above) */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-7 xl:gap-8 text-xs lg:text-sm font-semibold text-gray-600">
          <Link
            to="/"
            className={`transition hover:text-primary ${
              location.pathname === '/' ? 'text-primary font-bold' : ''
            }`}
          >
            Home
          </Link>

          {/* Services Dropdown */}
          <div 
            className="relative group"
            onMouseEnter={() => setServicesDropdown(true)}
            onMouseLeave={() => setServicesDropdown(false)}
          >
            <button
              type="button"
              onClick={() => navigate('/services')}
              className={`flex items-center gap-1 transition hover:text-primary cursor-pointer py-1.5 ${
                location.pathname.startsWith('/services') ? 'text-primary font-bold' : ''
              }`}
            >
              <span>Services & Fares</span>
              <span className="text-[10px] lg:text-xs transition-transform duration-200 group-hover:rotate-180">▾</span>
            </button>

            {/* Dropdown Menu */}
            {servicesDropdown && (
              <div className="absolute top-full left-0 w-80 bg-white rounded-2xl shadow-xl border border-borderColor/80 py-3 px-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                {servicesList.map((srv, idx) => (
                  <Link
                    key={idx}
                    to={srv.path}
                    onClick={() => setServicesDropdown(false)}
                    className="block px-3.5 py-2.5 rounded-xl hover:bg-primary/5 transition group/item"
                  >
                    <span className="block text-xs font-bold text-gray-800 group-hover/item:text-primary transition">
                      {srv.name}
                    </span>
                    <span className="block text-[11px] text-gray-400 mt-0.5">
                      {srv.desc}
                    </span>
                  </Link>
                ))}
                <div className="border-t border-borderColor/60 mt-2 pt-2 px-2">
                  <Link
                    to="/services"
                    onClick={() => setServicesDropdown(false)}
                    className="block py-1 text-center text-xs font-bold text-primary hover:underline"
                  >
                    Explore All Pricing & Routes →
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
            to="/booking"
            className={`transition hover:text-primary ${
              location.pathname === '/booking' ? 'text-primary font-bold' : ''
            }`}
          >
            Book Now
          </Link>

          <Link
            to="/about"
            className={`transition hover:text-primary ${
              location.pathname === '/about' ? 'text-primary font-bold' : ''
            }`}
          >
            About
          </Link>

          <Link
            to="/contact"
            className={`transition hover:text-primary ${
              location.pathname === '/contact' ? 'text-primary font-bold' : ''
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Tablet & Desktop Action Buttons */}
        <div className="hidden md:flex items-center gap-3 text-sm font-semibold">
          {user ? (
            <>
              <Link
                to="/my-bookings"
                className="text-gray-700 hover:text-primary transition text-xs lg:text-sm"
              >
                My Bookings
              </Link>

              <button
                onClick={handleOwnerClick}
                className="px-3.5 py-2 rounded-xl border border-borderColor hover:border-primary text-gray-700 hover:text-primary transition cursor-pointer text-xs font-bold"
              >
                {isOwner ? 'Admin Panel' : 'Partner Access'}
              </button>

              <button
                onClick={logout}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl transition text-xs font-bold cursor-pointer"
              >
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={() => setShowLogin(true)}
              className="px-5 py-2.5 bg-primary hover:bg-primary-dull transition text-white rounded-xl text-xs font-bold shadow-sm hover:shadow cursor-pointer"
            >
              Sign In / Register
            </button>
          )}
        </div>

        {/* Mobile Top Header Right Action (< md) */}
        <div className="flex md:hidden items-center gap-2">
          {!user ? (
            <button
              onClick={() => setShowLogin(true)}
              className="px-3.5 py-1.5 bg-primary hover:bg-primary-dull text-white rounded-xl text-xs font-bold transition shadow-2xs active:scale-95 cursor-pointer flex items-center gap-1.5"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span>Sign In</span>
            </button>
          ) : (
            <button
              onClick={() => navigate('/my-bookings')}
              className="px-3 py-1.5 bg-primary/10 hover:bg-primary/20 text-primary rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>{user.name ? user.name.split(' ')[0] : 'My Account'}</span>
            </button>
          )}
        </div>
      </header>

      {/* Sticky Mobile Bottom Navigation Bar (< md) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-t border-slate-200/90 px-3 py-1.5 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
        <div className="flex items-center justify-around max-w-md mx-auto">
          {/* Tab 1: Home */}
          <Link
            to="/"
            onClick={() => setMoreOpen(false)}
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition ${
              location.pathname === '/' ? 'text-primary font-bold' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <svg className="w-5 h-5 mb-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={location.pathname === '/' ? 2.2 : 1.75}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span className="text-[10px]">Home</span>
          </Link>

          {/* Tab 2: Book Cab (Primary Action CTA) */}
          <Link
            to="/booking"
            onClick={() => setMoreOpen(false)}
            className="flex items-center gap-1.5 py-2 px-4 bg-primary hover:bg-primary-dull text-white rounded-xl text-xs font-bold shadow-sm transition active:scale-95"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span>Book Cab</span>
          </Link>

          {/* Tab 3: My Bookings */}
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
              location.pathname === '/my-bookings' ? 'text-primary font-bold' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <svg className="w-5 h-5 mb-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={location.pathname === '/my-bookings' ? 2.2 : 1.75}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <span className="text-[10px]">Bookings</span>
          </button>

          {/* Tab 4: More Slide-up Trigger */}
          <button
            type="button"
            onClick={() => setMoreOpen(!moreOpen)}
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition cursor-pointer ${
              moreOpen ? 'text-primary font-bold' : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <svg className="w-5 h-5 mb-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={moreOpen ? 2.2 : 1.75}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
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
                  className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs flex items-center justify-center cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* Sheet Content Body */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {/* Services Section */}
                <div className="bg-slate-50/80 rounded-2xl p-3 border border-slate-100">
                  <div className="flex items-center justify-between mb-2 px-1">
                    <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                      <span>✨</span>
                      <span>Our Cab Services</span>
                    </span>
                    <Link
                      to="/services"
                      onClick={() => setMoreOpen(false)}
                      className="text-[11px] font-bold text-primary hover:underline"
                    >
                      View All Fares →
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {servicesList.map((srv, idx) => (
                      <Link
                        key={idx}
                        to={srv.path}
                        onClick={() => setMoreOpen(false)}
                        className="p-2.5 bg-white rounded-xl border border-slate-200/80 hover:border-primary/50 transition flex flex-col justify-between"
                      >
                        <span className="text-xs font-bold text-slate-900 leading-snug">{srv.name}</span>
                        <span className="text-[10px] text-slate-400 mt-1 line-clamp-1">{srv.desc}</span>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Secondary Quick Links Grid */}
                <div>
                  <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-1 mb-2">
                    Quick Navigation
                  </h4>
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      to="/cars"
                      onClick={() => setMoreOpen(false)}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-slate-200/80 hover:border-primary transition"
                    >
                      <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center text-sm shrink-0">
                        🚗
                      </div>
                      <div>
                        <span className="block text-xs font-bold text-slate-800">Our Fleet</span>
                        <span className="block text-[10px] text-slate-400">Sedan, SUV, Luxury</span>
                      </div>
                    </Link>

                    <Link
                      to="/about"
                      onClick={() => setMoreOpen(false)}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-slate-200/80 hover:border-primary transition"
                    >
                      <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center text-sm shrink-0">
                        🏢
                      </div>
                      <div>
                        <span className="block text-xs font-bold text-slate-800">About Us</span>
                        <span className="block text-[10px] text-slate-400">Our Story & Trust</span>
                      </div>
                    </Link>

                    <Link
                      to="/contact"
                      onClick={() => setMoreOpen(false)}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-slate-200/80 hover:border-primary transition"
                    >
                      <div className="w-8 h-8 rounded-lg bg-rose-50 text-rose-600 flex items-center justify-center text-sm shrink-0">
                        📞
                      </div>
                      <div>
                        <span className="block text-xs font-bold text-slate-800">Contact</span>
                        <span className="block text-[10px] text-slate-400">24/7 Helpline</span>
                      </div>
                    </Link>

                    <Link
                      to="/faq"
                      onClick={() => setMoreOpen(false)}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-slate-200/80 hover:border-primary transition"
                    >
                      <div className="w-8 h-8 rounded-lg bg-purple-50 text-purple-600 flex items-center justify-center text-sm shrink-0">
                        ❓
                      </div>
                      <div>
                        <span className="block text-xs font-bold text-slate-800">FAQ & Help</span>
                        <span className="block text-[10px] text-slate-400">Instant Answers</span>
                      </div>
                    </Link>

                    <Link
                      to="/blog"
                      onClick={() => setMoreOpen(false)}
                      className="flex items-center gap-2.5 p-3 rounded-xl bg-white border border-slate-200/80 hover:border-primary transition col-span-2"
                    >
                      <div className="w-8 h-8 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center text-sm shrink-0">
                        📖
                      </div>
                      <div>
                        <span className="block text-xs font-bold text-slate-800">Blog & Travel Guides</span>
                        <span className="block text-[10px] text-slate-400">Top routes, travel tips and itineraries</span>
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
                      <span>💼</span>
                      <span>{isOwner ? 'Go to Admin / Owner Panel' : 'Become a Partner / Car Owner'}</span>
                    </span>
                    <span className="text-xs text-slate-400">➔</span>
                  </button>
                </div>

                {/* Auth Details / Logout */}
                {user ? (
                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                    <div className="text-xs text-slate-500">
                      Signed in as <strong className="text-slate-900">{user.name || user.email}</strong>
                    </div>
                    <button
                      onClick={() => {
                        setMoreOpen(false);
                        logout();
                      }}
                      className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg text-xs font-semibold cursor-pointer transition"
                    >
                      Logout
                    </button>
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
