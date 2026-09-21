import React from 'react';
import { assets } from '../assets/assets';
import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Check, Clock, ShieldCheck, ArrowRight } from 'lucide-react';

const Banner = () => {
  const navigate = useNavigate();

  const handleBookClick = () => {
    navigate('/booking?serviceType=outstation_roundtrip');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFleetClick = () => {
    navigate('/cars');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="px-4 sm:px-6 md:px-8 lg:px-16 xl:px-24 my-14 sm:my-20">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative overflow-hidden rounded-3xl max-w-7xl mx-auto bg-gradient-to-br from-[#0F172A] via-[#1E40AF] to-[#2563EB] shadow-2xl shadow-blue-900/25 border border-white/10"
      >
        {/* Ambient Decorative Lighting & Circles */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-sky-400/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 right-1/4 w-80 h-80 bg-blue-500/25 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-72 h-72 bg-white/5 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12 p-6 sm:p-10 md:p-12 lg:p-14">
          
          {/* Left Column: Brand Typography & Call to Actions */}
          <div className="w-full lg:w-7/12 text-white text-center lg:text-left">
            {/* Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-xs font-semibold tracking-wide shadow-sm"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              SPECIAL PROMO DEAL • ZERO HIDDEN CHARGES
            </motion.div>

            {/* Main Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-2xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-white mt-4 sm:mt-5 leading-tight sm:leading-tight"
            >
              Let’s Drive <span className="text-sky-300 font-extrabold">Sport & Luxury</span> Cars
            </motion.h2>

            {/* Subheading / Value Proposition */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-3 sm:mt-4 text-sm sm:text-base text-blue-100/90 leading-relaxed max-w-xl mx-auto lg:mx-0 font-normal"
            >
              Experience exhilarating drives and unmatched highway comfort. Rent top-rated sport sedans and SUVs with transparent upfront rates, verified polite chauffeurs, and 24/7 roadside assistance.
            </motion.p>

            {/* Trust Highlights List */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 sm:gap-3 mt-5 sm:mt-6 text-xs text-white/95"
            >
              <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-white/15">
                <Check className="w-4 h-4 text-sky-300" strokeWidth={2.5} />
                Tolls & Fuel Included
              </span>
              <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-white/15">
                <Clock className="w-4 h-4 text-sky-300" strokeWidth={2} />
                Guaranteed On-Time Pickup
              </span>
              <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-white/15">
                <ShieldCheck className="w-4 h-4 text-sky-300" strokeWidth={2} />
                Free Cancellation
              </span>
            </motion.div>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 sm:gap-4 mt-7 sm:mt-8"
            >
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleBookClick}
                className="px-7 py-3.5 bg-white hover:bg-slate-50 text-primary font-bold rounded-xl text-sm sm:text-base shadow-xl shadow-blue-950/30 transition-all cursor-pointer flex items-center gap-2"
              >
                <span>Book Your Ride Now</span>
                <ArrowRight size={17} strokeWidth={2.5} />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleFleetClick}
                className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl text-sm sm:text-base border border-white/25 transition-all cursor-pointer"
              >
                Explore Fleet
              </motion.button>
            </motion.div>
          </div>

          {/* Right Column: Featured Banner Graphic */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 30 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-full lg:w-5/12 flex justify-center"
          >
            <div
              onClick={handleBookClick}
              className="group relative cursor-pointer max-w-sm sm:max-w-md w-full rounded-2xl overflow-hidden shadow-2xl shadow-blue-950/50 border border-white/20 transition-all duration-300 hover:shadow-blue-500/30 hover:scale-[1.02]"
              title="Click to Book This Offer"
            >
              {/* Floating Top Badge */}
              <div className="absolute top-3 right-3 z-20 px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md border border-white/20 text-white text-[11px] font-semibold tracking-wider uppercase flex items-center gap-1.5 shadow-md">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                Featured Offer
              </div>

              {/* The Banner Image */}
              <img
                src={assets.banner_promo_card || assets.banner_promo}
                alt="Let's Drive Sport Car - GoRido Special Offer"
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />

              {/* Interactive Subtle Glow Ring on Hover */}
              <div className="absolute inset-0 ring-1 ring-inset ring-white/30 rounded-2xl pointer-events-none group-hover:ring-sky-300/60 transition-all duration-300" />
            </div>
          </motion.div>

        </div>
      </motion.div>
    </section>
  );
};

export default Banner;

