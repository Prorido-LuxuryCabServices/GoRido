import React, { useState, useEffect, useRef } from 'react';
import { assets } from '../assets/assets';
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
} from 'lucide-react';

const servicesList = [
  {
    name: 'Airport Cab Transfer',
    desc: 'Fixed fares & live flight tracking',
    path: '/services/airport-cab-transfer',
    icon: PlaneTakeoff,
    iconColor: 'text-blue-400 bg-blue-500/10',
  },
  {
    name: 'Outstation Cabs',
    desc: 'Round-trip intercity cabs with verified drivers',
    path: '/services/intercity-outstation-cabs',
    icon: Route,
    iconColor: 'text-violet-400 bg-violet-500/10',
  },
  {
    name: 'Hourly City Rental',
    desc: 'Driver on standby for 4h, 8h, or 12h',
    path: '/services/hourly-city-cabs',
    icon: Clock,
    iconColor: 'text-amber-400 bg-amber-500/10',
  },
  {
    name: 'Wedding & Bridal Cars',
    desc: 'Luxury bridal cars & guest convoys',
    path: '/services/wedding-car-rental',
    icon: Gem,
    iconColor: 'text-rose-400 bg-rose-500/10',
  },
  {
    name: 'Private Van Rental',
    desc: 'Force Urbania & tempo travellers 9-26 seats',
    path: '/services/private-group-van-rental',
    icon: Users,
    iconColor: 'text-teal-400 bg-teal-500/10',
  },
  {
    name: 'Group Charter Coach',
    desc: 'Volvo & BharatBenz buses 35-55 seats',
    path: '/services/luxury-group-charter-coach',
    icon: Car,
    iconColor: 'text-sky-400 bg-sky-500/10',
  },
];

const Navbar = () => {
  const { setShowLogin, user, logout, isOwner } = useAppContext();
  const location = useLocation();
  const [moreOpen, setMoreOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const [contactDropdown, setContactDropdown] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const userMenuRef = useRef(null);
  const navigate = useNavigate();

  // Handle scroll detection for dynamic glassmorphism
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    setContactDropdown(false);
    if (location.pathname === path || (path === '/' && location.pathname === '')) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Floating Glassmorphic Header */}
      <header
        className={`fixed top-0 inset-x-0 z-50 px-4 sm:px-6 lg:px-8 xl:px-12 transition-all duration-300 ${
          isScrolled
            ? 'py-2 sm:py-2.5 bg-[#030712]/90 backdrop-blur-xl border-b border-blue-500/20 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.8)]'
            : 'py-3 sm:py-3.5 bg-[#030712]/40 backdrop-blur-md border-b border-white/10'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 sm:gap-6">
          {/* Brand Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 shrink-0 select-none py-1 mr-2"
            onClick={() => handleNavClick('/')}
          >
            <img
              src={assets.logo}
              alt="GoRido Car Rental"
              className="h-7 sm:h-8 lg:h-9 w-auto object-contain brightness-110 drop-shadow-[0_2px_10px_rgba(37,99,235,0.4)]"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-4 lg:gap-6 xl:gap-7 text-xs lg:text-sm font-bold text-slate-300">
            {/* Services Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setServicesDropdown(true)}
              onMouseLeave={() => setServicesDropdown(false)}
            >
              <Link
                to="/services"
                className={`flex items-center gap-1 transition hover:text-white cursor-pointer py-1.5 ${
                  location.pathname.startsWith('/services') ? 'text-blue-400 font-extrabold' : ''
                }`}
              >
                <span>Services &amp; Fares</span>
                <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180 text-slate-400" />
              </Link>

              {/* Dropdown Menu */}
              {servicesDropdown && (
                <div className="absolute top-full left-0 w-80 bg-slate-950/95 backdrop-blur-2xl rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.9)] border border-white/15 py-3 px-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  {servicesList.map((srv, idx) => {
                    const SrvIcon = srv.icon;
                    return (
                      <Link
                        key={idx}
                        to={srv.path}
                        onClick={() => setServicesDropdown(false)}
                        className="flex items-start gap-3 px-3 py-2 rounded-xl hover:bg-white/10 transition group/item"
                      >
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${srv.iconColor}`}
                        >
                          <SrvIcon size={16} strokeWidth={2} />
                        </div>
                        <div>
                          <span className="block text-xs font-bold text-white group-hover/item:text-blue-400 transition">
                            {srv.name}
                          </span>
                          <span className="block text-[11px] text-slate-400 mt-0.5">
                            {srv.desc}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                  <div className="border-t border-white/10 mt-2 pt-2 px-2">
                    <Link
                      to="/services"
                      onClick={() => setServicesDropdown(false)}
                      className="flex items-center justify-center gap-1 py-1 text-center text-xs font-bold text-blue-400 hover:text-blue-300 transition"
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
              className={`transition hover:text-white ${
                location.pathname === '/cars' || location.pathname === '/fleet'
                  ? 'text-blue-400 font-extrabold'
                  : ''
              }`}
            >
              Fleet
            </Link>

            <Link
              to="/airports"
              className={`transition hover:text-white ${
                location.pathname === '/airports' || location.pathname === '/airport-cabs'
                  ? 'text-blue-400 font-extrabold'
                  : ''
              }`}
            >
              Airports
            </Link>

            <Link
              to="/our-presence"
              className={`transition hover:text-white ${
                location.pathname === '/our-presence' ||
                location.pathname === '/presence' ||
                location.pathname === '/cities'
                  ? 'text-blue-400 font-extrabold'
                  : ''
              }`}
            >
              Cities we serve
            </Link>

            <Link
              to="/business-enquiry"
              className={`transition hover:text-white inline-flex items-center gap-1.5 ${
                location.pathname === '/business-enquiry' ||
                location.pathname === '/corporate-enquiry'
                  ? 'text-blue-400 font-extrabold'
                  : ''
              }`}
            >
              <span>Corporate</span>
              <span className="text-[10px] font-black px-1.5 py-0.5 rounded-md bg-blue-500/20 text-blue-300 border border-blue-400/40 leading-none">
                B2B
              </span>
            </Link>

            {/* More Dropdown */}
            <div
              className="relative group"
              onMouseEnter={() => setContactDropdown(true)}
              onMouseLeave={() => setContactDropdown(false)}
            >
              <button
                type="button"
                onClick={() => setContactDropdown(!contactDropdown)}
                className={`flex items-center gap-1 transition hover:text-white cursor-pointer py-1.5 ${
                  location.pathname.startsWith('/contact') ||
                  location.pathname === '/about' ||
                  location.pathname === '/blog' ||
                  location.pathname === '/faq'
                    ? 'text-blue-400 font-extrabold'
                    : ''
                }`}
              >
                <span>More</span>
                <ChevronDown className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180 text-slate-400" />
              </button>

              {/* Dropdown Menu */}
              {contactDropdown && (
                <div className="absolute top-full right-0 w-60 pt-1 z-50">
                  <div className="bg-slate-950/95 backdrop-blur-2xl rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.9)] border border-white/15 py-2.5 px-2 animate-in fade-in slide-in-from-top-2 duration-150">
                    <Link
                      to="/about"
                      onClick={() => setContactDropdown(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-white/10 transition text-xs font-bold text-white hover:text-blue-400"
                    >
                      <Building2 size={15} className="text-indigo-400 shrink-0" />
                      <span>About GoRido</span>
                    </Link>

                    <Link
                      to="/partner-with-us"
                      onClick={() => setContactDropdown(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-white/10 transition text-xs font-bold text-white hover:text-blue-400"
                    >
                      <Briefcase size={15} className="text-emerald-400 shrink-0" />
                      <span>Attach Cab / Partner</span>
                    </Link>

                    <Link
                      to="/blog"
                      onClick={() => setContactDropdown(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-white/10 transition text-xs font-bold text-white hover:text-blue-400"
                    >
                      <BookOpen size={15} className="text-teal-400 shrink-0" />
                      <span>Blog &amp; Travel Guides</span>
                    </Link>

                    <Link
                      to="/faq"
                      onClick={() => setContactDropdown(false)}
                      className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-white/10 transition text-xs font-bold text-white hover:text-blue-400"
                    >
                      <HelpCircle size={15} className="text-purple-400 shrink-0" />
                      <span>FAQ &amp; Help</span>
                    </Link>

                    <div className="border-t border-white/10 mt-1.5 pt-2 px-1">
                      <Link
                        to="/contact"
                        onClick={() => setContactDropdown(false)}
                        className="flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/10 transition"
                      >
                        <span className="flex items-center gap-1.5">
                          <Phone size={13} className="text-rose-400" />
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

          {/* Right Action Area (Book Now + User Auth) */}
          <div className="flex items-center gap-2.5 sm:gap-3.5 shrink-0">
            {/* Primary Strong CTA: BOOK NOW */}
            <Link
              to="/booking"
              className="px-5 sm:px-6 py-2 sm:py-2.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs sm:text-sm tracking-wide shadow-[0_0_20px_rgba(37,99,235,0.6)] hover:shadow-[0_0_25px_rgba(37,99,235,0.85)] transition-all duration-300 hover:-translate-y-0.5 inline-flex items-center gap-1.5"
            >
              <Zap size={14} className="fill-white" />
              <span>BOOK NOW</span>
            </Link>

            {/* User Account / Sign In */}
            {user ? (
              <div className="relative" ref={userMenuRef}>
                <button
                  type="button"
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 p-1.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 transition"
                >
                  <div className="w-7 h-7 rounded-full bg-blue-600/30 text-blue-400 font-bold text-xs flex items-center justify-center border border-blue-400/40">
                    {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
                  </div>
                  <ChevronDown
                    size={12}
                    className={`text-slate-400 transition-transform ${userMenuOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {/* Dropdown */}
                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-slate-950/95 backdrop-blur-2xl rounded-2xl shadow-2xl border border-white/15 py-2.5 z-50 text-white animate-in fade-in zoom-in-95 duration-150">
                    <div className="px-4 py-2 border-b border-white/10">
                      <p className="text-xs font-bold truncate">{user.name || 'GoRido Member'}</p>
                      <p className="text-[11px] text-slate-400 truncate">{user.email}</p>
                    </div>
                    <div className="py-1 px-1.5 space-y-0.5">
                      <Link
                        to="/my-bookings"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition"
                      >
                        <CalendarCheck size={14} />
                        <span>My Bookings</span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          setUserMenuOpen(false);
                          logout();
                        }}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-rose-400 hover:bg-rose-500/10 transition"
                      >
                        <LogOut size={14} />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setShowLogin(true)}
                className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-white/20 bg-white/[0.06] hover:bg-white/[0.12] text-slate-200 text-xs font-bold transition backdrop-blur-md"
              >
                <User size={13} />
                <span>Sign In</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Sticky Mobile Bottom Navigation Bar (< md) */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#030712]/95 backdrop-blur-xl border-t border-white/15 px-3 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-10px_30px_rgba(0,0,0,0.8)]">
        <div className="flex items-center justify-around max-w-md mx-auto">
          {/* Home */}
          <Link
            to="/"
            onClick={() => handleNavClick('/')}
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition ${
              location.pathname === '/' ? 'text-blue-400 font-bold' : 'text-slate-400'
            }`}
          >
            <Home size={18} className="mb-0.5" />
            <span className="text-[10px]">Home</span>
          </Link>

          {/* Book Now (Hero CTA) */}
          <Link
            to="/booking"
            className="flex items-center gap-1.5 py-2 px-5 bg-blue-600 text-white rounded-full text-xs font-black shadow-[0_0_15px_rgba(37,99,235,0.8)] transition active:scale-95"
          >
            <Zap size={14} className="fill-white" />
            <span>BOOK NOW</span>
          </Link>

          {/* Fleet */}
          <Link
            to="/cars"
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition ${
              location.pathname === '/cars' ? 'text-blue-400 font-bold' : 'text-slate-400'
            }`}
          >
            <Car size={18} className="mb-0.5" />
            <span className="text-[10px]">Fleet</span>
          </Link>

          {/* More Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMoreOpen(!moreOpen)}
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-xl transition cursor-pointer ${
              moreOpen ? 'text-blue-400 font-bold' : 'text-slate-400'
            }`}
          >
            <Menu size={18} className="mb-0.5" />
            <span className="text-[10px]">More</span>
          </button>
        </div>
      </div>

      {/* Full-Screen Mobile Drawer Modal */}
      <AnimatePresence>
        {moreOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMoreOpen(false)}
              className="md:hidden fixed inset-0 z-50 bg-black/70 backdrop-blur-md"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="md:hidden fixed inset-x-0 bottom-0 z-50 bg-[#070d1e] rounded-t-3xl shadow-2xl border-t border-white/20 max-h-[85vh] flex flex-col overflow-hidden text-white"
            >
              <div
                className="pt-3 pb-2 flex flex-col items-center justify-center cursor-pointer"
                onClick={() => setMoreOpen(false)}
              >
                <div className="w-12 h-1.5 bg-slate-600 rounded-full" />
              </div>

              <div className="px-5 py-3 flex items-center justify-between border-b border-white/10">
                <span className="font-extrabold text-sm uppercase tracking-wider text-blue-400">
                  Explore GoRido
                </span>
                <button
                  type="button"
                  onClick={() => setMoreOpen(false)}
                  className="p-1 rounded-full bg-white/10 text-slate-300"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="overflow-y-auto px-5 py-4 space-y-4">
                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    to="/services"
                    onClick={() => setMoreOpen(false)}
                    className="p-3 bg-white/5 rounded-2xl border border-white/10 flex flex-col gap-1 hover:bg-white/10"
                  >
                    <Route size={18} className="text-blue-400" />
                    <span className="text-xs font-bold">Services &amp; Fares</span>
                  </Link>

                  <Link
                    to="/airports"
                    onClick={() => setMoreOpen(false)}
                    className="p-3 bg-white/5 rounded-2xl border border-white/10 flex flex-col gap-1 hover:bg-white/10"
                  >
                    <PlaneTakeoff size={18} className="text-amber-400" />
                    <span className="text-xs font-bold">Airport Cabs</span>
                  </Link>

                  <Link
                    to="/our-presence"
                    onClick={() => setMoreOpen(false)}
                    className="p-3 bg-white/5 rounded-2xl border border-white/10 flex flex-col gap-1 hover:bg-white/10"
                  >
                    <MapPin size={18} className="text-emerald-400" />
                    <span className="text-xs font-bold">Cities We Serve</span>
                  </Link>

                  <Link
                    to="/business-enquiry"
                    onClick={() => setMoreOpen(false)}
                    className="p-3 bg-white/5 rounded-2xl border border-white/10 flex flex-col gap-1 hover:bg-white/10"
                  >
                    <Building2 size={18} className="text-purple-400" />
                    <span className="text-xs font-bold">Corporate (B2B)</span>
                  </Link>
                </div>

                <div className="space-y-1 pt-2 border-t border-white/10 text-sm">
                  <Link
                    to="/partner-with-us"
                    onClick={() => setMoreOpen(false)}
                    className="flex items-center justify-between py-2 text-slate-300 hover:text-white"
                  >
                    <span>Attach Cab / Partner With Us</span>
                    <ArrowRight size={14} />
                  </Link>
                  <Link
                    to="/about"
                    onClick={() => setMoreOpen(false)}
                    className="flex items-center justify-between py-2 text-slate-300 hover:text-white"
                  >
                    <span>About GoRido</span>
                    <ArrowRight size={14} />
                  </Link>
                  <Link
                    to="/faq"
                    onClick={() => setMoreOpen(false)}
                    className="flex items-center justify-between py-2 text-slate-300 hover:text-white"
                  >
                    <span>FAQ &amp; Support</span>
                    <ArrowRight size={14} />
                  </Link>
                </div>

                <div className="pt-3">
                  <Link
                    to="/booking"
                    onClick={() => setMoreOpen(false)}
                    className="w-full py-3.5 rounded-2xl bg-blue-600 text-white font-bold text-center block shadow-lg shadow-blue-600/40"
                  >
                    BOOK NOW
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
