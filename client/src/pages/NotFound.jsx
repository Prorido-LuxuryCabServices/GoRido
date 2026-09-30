import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import SEO from '../components/SEO';

const NotFound = () => {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-6 py-20 bg-light/30">
      <SEO
        title="404 - Page Not Found"
        description="The page you are looking for does not exist or has been moved."
        noindex
      />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-md w-full text-center bg-white p-8 sm:p-10 rounded-3xl border border-borderColor/80 shadow-lg"
      >
        <span className="text-6xl sm:text-7xl">🚗💨</span>
        <h1 className="text-4xl font-extrabold text-gray-900 mt-6 tracking-tight">404</h1>
        <h2 className="text-xl font-bold text-gray-800 mt-2">Page Not Found</h2>
        <p className="text-gray-500 text-sm mt-3 leading-relaxed">
          Looks like this road leads nowhere! The page you're looking for doesn't exist or has taken a detour.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-primary hover:bg-primary-dull text-white text-xs font-bold transition shadow-sm"
          >
            Go Back Home ➔
          </Link>
          <Link
            to="/cars"
            className="w-full sm:w-auto px-6 py-2.5 rounded-xl border border-borderColor hover:bg-light text-gray-700 text-xs font-bold transition"
          >
            Explore Fleet
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;
