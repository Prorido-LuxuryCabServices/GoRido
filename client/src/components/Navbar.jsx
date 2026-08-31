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
  const [open, setOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const navigate = useNavigate();

  // Close mobile drawer when route changes
  useEffect(() => {
    setOpen(false);
    setMobileServicesOpen(false);
  }, [location.pathname]);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [open]);

  const handleOwnerClick = () => {
    setOpen(false);
    if (isOwner) {
      navigate('/owner');
    } else {
      navigate('/owner-access-request');
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 flex items-center justify-between px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 py-3.5 sm:py-4 text-gray-700 border-b border-borderColor/70 bg-white/95 backdrop-blur-md transition-all shadow-2xs">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <img
            src={assets.logo}
            alt="GoRido Car Rental"
            className="h-8 sm:h-10 w-auto"
          />
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-sm font-semibold text-gray-600">
          <Link
            to="/"
            className={`transition hover:text-primary ${
              location.pathname === '/' ? 'text-primary font-bold' : ''
            }`}
          >
            Home
          </Link>

          {/* Our Services Dropdown */}
          <div 
            className="relative group"
            onMouseEnter={() => setServicesDropdown(true)}
            onMouseLeave={() => setServicesDropdown(false)}
          >
            <button
              type="button"
              onClick={() => navigate('/services')}
              className={`flex items-center gap-1.5 transition hover:text-primary cursor-pointer py-2 ${
                location.pathname.startsWith('/services') ? 'text-primary font-bold' : ''
              }`}
            >
              <span>Services & Fares</span>
              <span className="text-xs transition-transform duration-200 group-hover:rotate-180">▾</span>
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
            Our Fleet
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

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center gap-4 text-sm font-semibold">
          {user ? (
            <>
              <Link
                to="/my-bookings"
                className="text-gray-700 hover:text-primary transition"
              >
                My Bookings
              </Link>

              <button
                onClick={handleOwnerClick}
                className="px-4 py-2 rounded-xl border border-borderColor hover:border-primary text-gray-700 hover:text-primary transition cursor-pointer text-xs font-bold"
              >
                {isOwner ? 'Admin Panel' : 'Partner Access'}
              </button>

              <button
                onClick={logout}
                className="px-5 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded-xl transition text-xs font-bold cursor-pointer"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setShowLogin(true)}
                className="px-6 py-2.5 bg-primary hover:bg-primary-dull transition text-white rounded-xl text-xs font-bold shadow-sm hover:shadow cursor-pointer"
              >
                Sign In / Register
              </button>
            </>
          )}
        </div>

        {/* Mobile Hamburger / Close Toggle */}
        <button
          className="lg:hidden p-2 rounded-xl border border-borderColor bg-light/50 hover:bg-light text-gray-700 transition cursor-pointer flex items-center justify-center"
          aria-label={open ? 'Close Menu' : 'Open Menu'}
          onClick={() => setOpen(!open)}
        >
          <img
            src={open ? assets.close_icon : assets.menu_icon}
            alt={open ? 'close menu' : 'open menu'}
            className="w-5 h-5 transition-transform duration-200"
          />
        </button>
      </header>

      {/* Mobile Drawer Full Overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-x-0 top-[58px] sm:top-[65px] bottom-0 z-40 bg-white flex flex-col justify-between overflow-y-auto p-4 sm:p-6 shadow-2xl"
          >
            <div className="flex flex-col gap-1">
              <nav className="flex flex-col text-sm font-medium text-slate-800 space-y-1">
                <Link
                  to="/"
                  onClick={() => setOpen(false)}
                  className={`py-2.5 px-3 rounded-xl border border-transparent flex items-center justify-between transition ${
                    location.pathname === '/' ? 'text-primary font-bold bg-primary/10 border-primary/20' : 'hover:bg-slate-50'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                    <span>Home</span>
                  </span>
                  <span className="text-xs text-slate-400">➔</span>
                </Link>

                {/* Collapsible Mobile Services Section */}
                <div className="rounded-xl border border-transparent">
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                    className="w-full py-2.5 px-3 rounded-xl flex items-center justify-between text-left font-medium hover:bg-slate-50 transition"
                  >
                    <span className="flex items-center gap-2.5">
                      <svg className="w-4 h-4 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                      </svg>
                      <span>Our Services</span>
                    </span>
                    <span className={`text-xs text-slate-400 transition-transform duration-200 ${mobileServicesOpen ? 'rotate-180 text-primary' : ''}`}>
                      ▾
                    </span>
                  </button>

                  {mobileServicesOpen && (
                    <div className="pl-4 pr-1 py-1.5 space-y-1 bg-slate-50/80 rounded-xl my-1 border border-slate-100">
                      {servicesList.map((srv, idx) => (
                        <Link
                          key={idx}
                          to={srv.path}
                          onClick={() => setOpen(false)}
                          className="block py-2 px-2.5 rounded-lg text-xs font-medium text-slate-700 hover:text-primary hover:bg-white transition"
                        >
                          • {srv.name}
                        </Link>
                      ))}
                      <Link
                        to="/services"
                        onClick={() => setOpen(false)}
                        className="block py-2 px-2.5 text-xs font-bold text-primary hover:underline"
                      >
                        View All Services ➔
                      </Link>
                    </div>
                  )}
                </div>

                <Link
                  to="/cars"
                  onClick={() => setOpen(false)}
                  className={`py-2.5 px-3 rounded-xl border border-transparent flex items-center justify-between transition ${
                    location.pathname === '/cars' || location.pathname === '/fleet' ? 'text-primary font-bold bg-primary/10 border-primary/20' : 'hover:bg-slate-50'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h2" />
                    </svg>
                    <span>Our Fleet</span>
                  </span>
                  <span className="text-xs text-slate-400">➔</span>
                </Link>

                <Link
                  to="/booking"
                  onClick={() => setOpen(false)}
                  className={`py-2.5 px-3 rounded-xl border border-transparent flex items-center justify-between transition ${
                    location.pathname === '/booking' ? 'text-primary font-bold bg-primary/10 border-primary/20' : 'hover:bg-slate-50'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <svg className="w-4 h-4 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <span>Book Now</span>
                  </span>
                  <span className="text-xs text-slate-400">➔</span>
                </Link>

                <Link
                  to="/about"
                  onClick={() => setOpen(false)}
                  className={`py-2.5 px-3 rounded-xl border border-transparent flex items-center justify-between transition ${
                    location.pathname === '/about' ? 'text-primary font-bold bg-primary/10 border-primary/20' : 'hover:bg-slate-50'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <svg className="w-4 h-4 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>About Us</span>
                  </span>
                  <span className="text-xs text-slate-400">➔</span>
                </Link>

                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className={`py-2.5 px-3 rounded-xl border border-transparent flex items-center justify-between transition ${
                    location.pathname === '/contact' ? 'text-primary font-bold bg-primary/10 border-primary/20' : 'hover:bg-slate-50'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <svg className="w-4 h-4 text-rose-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <span>Contact Us</span>
                  </span>
                  <span className="text-xs text-slate-400">➔</span>
                </Link>

                <Link
                  to="/faq"
                  onClick={() => setOpen(false)}
                  className={`py-2.5 px-3 rounded-xl border border-transparent flex items-center justify-between transition ${
                    location.pathname === '/faq' ? 'text-primary font-bold bg-primary/10 border-primary/20' : 'hover:bg-slate-50'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <svg className="w-4 h-4 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>Help Center & FAQ</span>
                  </span>
                  <span className="text-xs text-slate-400">➔</span>
                </Link>

                <Link
                  to="/blog"
                  onClick={() => setOpen(false)}
                  className={`py-2.5 px-3 rounded-xl border border-transparent flex items-center justify-between transition ${
                    location.pathname === '/blog' ? 'text-primary font-bold bg-primary/10 border-primary/20' : 'hover:bg-slate-50'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <svg className="w-4 h-4 text-teal-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                    </svg>
                    <span>Blog & Travel Guides</span>
                  </span>
                  <span className="text-xs text-slate-400">➔</span>
                </Link>
              </nav>
            </div>

            {/* Mobile Auth & Partner Actions */}
            <div className="flex flex-col gap-2.5 pt-4 mt-3 border-t border-slate-100">
              {user ? (
                <>
                  <div className="text-xs text-slate-500 font-medium px-1">
                    Signed in as <strong className="text-slate-900">{user.name || user.email}</strong>
                  </div>
                  <Link
                    to="/my-bookings"
                    onClick={() => setOpen(false)}
                    className="w-full py-2.5 text-center rounded-xl bg-primary/10 text-primary font-bold text-xs flex items-center justify-center gap-2"
                  >
                    <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                    <span>My Bookings</span>
                  </Link>
                  <button
                    onClick={handleOwnerClick}
                    className="w-full py-2.5 rounded-xl border border-slate-200 hover:border-primary text-slate-700 font-semibold text-xs cursor-pointer flex items-center justify-center gap-2"
                  >
                    <svg className="w-3.5 h-3.5 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span>{isOwner ? 'Admin Panel' : 'Partner / Owner Access'}</span>
                  </button>
                  <button
                    onClick={() => {
                      setOpen(false);
                      logout();
                    }}
                    className="w-full py-2.5 rounded-xl bg-rose-50 text-rose-600 font-semibold text-xs cursor-pointer"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <button
                  onClick={() => {
                    setOpen(false);
                    setShowLogin(true);
                  }}
                  className="w-full py-3 bg-primary hover:bg-primary-dull text-white font-bold rounded-xl text-xs shadow-sm cursor-pointer"
                >
                  Sign In / Create Account ➔
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
