import React, { useState, useEffect } from 'react';
import { assets, menuLinks } from '../assets/assets';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';

const servicesList = [
  { name: 'Airport Cab Transfer', path: '/booking?serviceType=airport_transfer' },
  { name: 'Intercity Outstation Cabs', path: '/booking?serviceType=outstation_oneway' },
  { name: 'Hourly City Cabs', path: '/booking?serviceType=local_hourly' },
  { name: 'Corporate Cab Service', path: '/services#corporate-cab-service' },
  { name: 'Private Group Van Rental', path: '/services#private-group-van-rental' },
  { name: 'Wedding Car Rental', path: '/booking?serviceType=wedding' },
  { name: 'Chauffeur-Driven Luxury', path: '/cars' },
  { name: 'Luxury Group Charter Coach', path: '/services#luxury-group-charter-coach' },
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
              <span>Our Services</span>
              <span className="text-xs transition-transform duration-200 group-hover:rotate-180">▾</span>
            </button>

            {/* Dropdown Menu */}
            {servicesDropdown && (
              <div className="absolute top-full left-0 w-72 bg-white rounded-2xl shadow-xl border border-borderColor/80 py-2.5 px-1.5 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                {servicesList.map((srv, idx) => (
                  <Link
                    key={idx}
                    to={srv.path}
                    onClick={() => setServicesDropdown(false)}
                    className="block px-3.5 py-2.5 rounded-xl text-xs font-semibold text-gray-700 hover:bg-primary/10 hover:text-primary transition"
                  >
                    {srv.name}
                  </Link>
                ))}
                <div className="border-t border-borderColor/60 mt-1.5 pt-1.5 px-2">
                  <Link
                    to="/services"
                    onClick={() => setServicesDropdown(false)}
                    className="block py-1.5 text-center text-xs font-bold text-primary hover:underline"
                  >
                    View All Services →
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
            className="lg:hidden fixed inset-x-0 top-[58px] sm:top-[65px] bottom-0 z-40 bg-white flex flex-col justify-between overflow-y-auto p-5 sm:p-6 shadow-2xl"
          >
            <div className="flex flex-col gap-2">
              <nav className="flex flex-col text-sm font-semibold text-gray-800">
                <Link
                  to="/"
                  onClick={() => setOpen(false)}
                  className={`py-3 px-3 rounded-xl border-b border-borderColor/40 flex items-center justify-between ${
                    location.pathname === '/' ? 'text-primary font-bold bg-primary/5' : 'hover:bg-light'
                  }`}
                >
                  <span>🏠 Home</span>
                  <span className="text-xs text-gray-400">➔</span>
                </Link>

                {/* Collapsible Mobile Services Section */}
                <div className="border-b border-borderColor/40 py-1">
                  <button
                    type="button"
                    onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                    className="w-full py-2.5 px-3 rounded-xl flex items-center justify-between text-left font-semibold hover:bg-light"
                  >
                    <span className="flex items-center gap-2">
                      <span>✨ Our Services</span>
                    </span>
                    <span className={`text-xs transition-transform duration-200 ${mobileServicesOpen ? 'rotate-180' : ''}`}>
                      ▾
                    </span>
                  </button>

                  {mobileServicesOpen && (
                    <div className="pl-4 pr-1 py-1 space-y-1 bg-light/50 rounded-xl my-1">
                      {servicesList.map((srv, idx) => (
                        <Link
                          key={idx}
                          to={srv.path}
                          onClick={() => setOpen(false)}
                          className="block py-2 px-2.5 rounded-lg text-xs font-medium text-gray-700 hover:text-primary hover:bg-white transition"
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
                  className={`py-3 px-3 rounded-xl border-b border-borderColor/40 flex items-center justify-between ${
                    location.pathname === '/cars' || location.pathname === '/fleet' ? 'text-primary font-bold bg-primary/5' : 'hover:bg-light'
                  }`}
                >
                  <span>🚘 Our Fleet</span>
                  <span className="text-xs text-gray-400">➔</span>
                </Link>

                <Link
                  to="/booking"
                  onClick={() => setOpen(false)}
                  className={`py-3 px-3 rounded-xl border-b border-borderColor/40 flex items-center justify-between ${
                    location.pathname === '/booking' ? 'text-primary font-bold bg-primary/5' : 'hover:bg-light'
                  }`}
                >
                  <span>⚡ Book Now</span>
                  <span className="text-xs text-gray-400">➔</span>
                </Link>

                <Link
                  to="/about"
                  onClick={() => setOpen(false)}
                  className={`py-3 px-3 rounded-xl border-b border-borderColor/40 flex items-center justify-between ${
                    location.pathname === '/about' ? 'text-primary font-bold bg-primary/5' : 'hover:bg-light'
                  }`}
                >
                  <span>ℹ️ About Us</span>
                  <span className="text-xs text-gray-400">➔</span>
                </Link>

                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className={`py-3 px-3 rounded-xl border-b border-borderColor/40 flex items-center justify-between ${
                    location.pathname === '/contact' ? 'text-primary font-bold bg-primary/5' : 'hover:bg-light'
                  }`}
                >
                  <span>📞 Contact Us</span>
                  <span className="text-xs text-gray-400">➔</span>
                </Link>

                <Link
                  to="/faq"
                  onClick={() => setOpen(false)}
                  className="py-3 px-3 rounded-xl border-b border-borderColor/40 flex items-center justify-between hover:bg-light"
                >
                  <span>❓ Help Center & FAQ</span>
                  <span className="text-xs text-gray-400">➔</span>
                </Link>

                <Link
                  to="/blog"
                  onClick={() => setOpen(false)}
                  className="py-3 px-3 rounded-xl flex items-center justify-between hover:bg-light"
                >
                  <span>📖 Blog & Travel Guides</span>
                  <span className="text-xs text-gray-400">➔</span>
                </Link>
              </nav>
            </div>

            {/* Mobile Auth & Partner Actions */}
            <div className="flex flex-col gap-2.5 pt-4 mt-4 border-t border-borderColor">
              {user ? (
                <>
                  <div className="text-xs text-gray-500 font-medium px-1">
                    Signed in as <strong className="text-gray-900">{user.name || user.email}</strong>
                  </div>
                  <Link
                    to="/my-bookings"
                    onClick={() => setOpen(false)}
                    className="w-full py-3 text-center rounded-xl bg-primary/10 text-primary font-bold text-xs"
                  >
                    📋 My Bookings
                  </Link>
                  <button
                    onClick={handleOwnerClick}
                    className="w-full py-3 rounded-xl border border-borderColor hover:border-primary text-gray-700 font-bold text-xs cursor-pointer"
                  >
                    {isOwner ? '⚙️ Admin Panel' : '🤝 Partner / Owner Access'}
                  </button>
                  <button
                    onClick={() => {
                      setOpen(false);
                      logout();
                    }}
                    className="w-full py-3 rounded-xl bg-red-50 text-red-600 font-bold text-xs cursor-pointer"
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
                  className="w-full py-3.5 bg-primary hover:bg-primary-dull text-white font-bold rounded-xl text-xs shadow-md cursor-pointer"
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
