import React, { useState } from 'react';
import { assets, menuLinks } from '../assets/assets';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import toast from 'react-hot-toast';
import { motion } from 'motion/react';

const Navbar = () => {
  const { setShowLogin, user, logout, isOwner, axios, setIsOwner } = useAppContext();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const changeRole = async () => {
    try {
      const { data } = await axios.post('/api/owner/change-role');
      if (data.success) {
        setIsOwner(true);
        toast.success(data.message);
        navigate('/owner');
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`sticky top-0 z-50 flex items-center justify-between px-6 md:px-16 lg:px-24 xl:px-32 py-4 text-gray-700 border-b border-borderColor/70 bg-white/95 backdrop-blur-md transition-all shadow-2xs`}
    >
      {/* Brand Logo */}
      <Link to="/" className="flex items-center gap-2">
        <motion.img
          whileHover={{ scale: 1.05 }}
          src={assets.logo}
          alt="GoRido Car Rental"
          className="h-10 w-auto"
        />
      </Link>

      {/* Desktop Navigation Links */}
      <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold text-gray-600">
        {menuLinks.map((link, index) => (
          <Link
            key={index}
            to={link.path}
            className={`transition hover:text-primary ${
              location.pathname === link.path ? 'text-primary font-bold' : ''
            }`}
          >
            {link.name}
          </Link>
        ))}
        <Link
          to="/faq"
          className={`transition hover:text-primary ${
            location.pathname === '/faq' ? 'text-primary font-bold' : ''
          }`}
        >
          FAQ
        </Link>
        <Link
          to="/blog"
          className={`transition hover:text-primary ${
            location.pathname === '/blog' ? 'text-primary font-bold' : ''
          }`}
        >
          Blog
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
              onClick={() => (isOwner ? navigate('/owner') : changeRole())}
              className="px-4 py-2 rounded-xl border border-borderColor hover:border-primary text-gray-700 hover:text-primary transition cursor-pointer text-xs font-bold"
            >
              {isOwner ? 'Admin Panel' : 'Owner Access'}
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

      {/* Mobile Hamburger Toggle */}
      <button
        className="lg:hidden p-2 rounded-xl border border-borderColor text-gray-700 cursor-pointer"
        aria-label="Toggle Menu"
        onClick={() => setOpen(!open)}
      >
        <img src={open ? assets.close_icon : assets.menu_icon} alt="menu" className="w-5 h-5" />
      </button>

      {/* Mobile Drawer Menu */}
      {open && (
        <div className="lg:hidden fixed top-16 left-0 right-0 bottom-0 bg-white border-t border-borderColor p-6 flex flex-col gap-5 z-50 shadow-2xl overflow-y-auto">
          <nav className="flex flex-col gap-4 text-base font-semibold text-gray-800">
            {menuLinks.map((link, index) => (
              <Link
                key={index}
                to={link.path}
                onClick={() => setOpen(false)}
                className={`py-2 border-b border-borderColor/50 ${
                  location.pathname === link.path ? 'text-primary font-bold' : ''
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/faq"
              onClick={() => setOpen(false)}
              className="py-2 border-b border-borderColor/50"
            >
              Help Center & FAQ
            </Link>
            <Link
              to="/blog"
              onClick={() => setOpen(false)}
              className="py-2 border-b border-borderColor/50"
            >
              Blog & Travel Guides
            </Link>
          </nav>

          <div className="flex flex-col gap-3 pt-4 border-t border-borderColor">
            {user ? (
              <>
                <Link
                  to="/my-bookings"
                  onClick={() => setOpen(false)}
                  className="w-full py-3 text-center rounded-xl bg-light text-gray-800 font-bold text-sm"
                >
                  My Bookings
                </Link>
                <button
                  onClick={() => {
                    setOpen(false);
                    isOwner ? navigate('/owner') : changeRole();
                  }}
                  className="w-full py-3 rounded-xl border border-primary text-primary font-bold text-sm"
                >
                  {isOwner ? 'Admin Panel' : 'Become Owner / List Cars'}
                </button>
                <button
                  onClick={() => {
                    setOpen(false);
                    logout();
                  }}
                  className="w-full py-3 rounded-xl bg-red-50 text-red-600 font-bold text-sm"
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
                className="w-full py-3.5 bg-primary text-white font-bold rounded-xl text-sm shadow-md"
              >
                Sign In / Create Account
              </button>
            )}
          </div>
        </div>
      )}
    </motion.header>
  );
};

export default Navbar;
