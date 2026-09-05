import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  ShieldCheck,
  Award,
  Star,
  Users,
  MapPin,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Car
} from 'lucide-react';
import { assets } from '../assets/assets';
import SEO from '../components/SEO';

const MotionMain = motion.main;
const MotionSection = motion.section;
const MotionDiv = motion.div;
const MotionArticle = motion.article;

const values = [
  {
    number: '01',
    title: 'Transparent Dynamic Pricing',
    description: 'Zero hidden charges, clear per-km tariffs, zero dead-mileage on one-way trips, and upfront tax breakdowns.',
    color: 'from-emerald-500/10 to-teal-500/5 border-emerald-200 hover:border-emerald-400 text-emerald-700 bg-emerald-50',
    badge: 'text-emerald-600 bg-emerald-100/70'
  },
  {
    number: '02',
    title: 'Verified Chauffeurs',
    description: 'Every chauffeur is background-verified, route-trained, polite, and dedicated to passenger safety and punctuality.',
    color: 'from-blue-500/10 to-indigo-500/5 border-blue-200 hover:border-blue-400 text-blue-700 bg-blue-50',
    badge: 'text-blue-600 bg-blue-100/70'
  },
  {
    number: '03',
    title: 'Sanitized & Maintained Fleet',
    description: 'From compact sedans to luxury executive SUVs, all vehicles undergo 40-point safety checks and deep sanitization.',
    color: 'from-amber-500/10 to-orange-500/5 border-amber-200 hover:border-amber-400 text-amber-700 bg-amber-50',
    badge: 'text-amber-600 bg-amber-100/70'
  },
];

const benefits = [
  'Pan-India & US metropolitan coverage across 150+ major cities',
  'Instant Razorpay checkout with 256-bit bank-grade SSL encryption',
  'Flight delay tracking with 45 mins complimentary airport wait time',
  '24/7 dedicated trip support and zero-cancellation guarantee',
];

const stats = [
  { value: '50,000+', label: 'Trips Completed', icon: TrendingUp, color: 'text-blue-400' },
  { value: '150+', label: 'Cities Covered', icon: MapPin, color: 'text-indigo-400' },
  { value: '4.9/5', label: 'Customer Rating', icon: Star, color: 'text-amber-400' },
  { value: '1,200+', label: 'Verified Cars', icon: Car, color: 'text-emerald-400' },
];

const About = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "About GoRido Mobility",
    "description": "Learn about GoRido's mission to transform intercity travel, car rentals, and airport transit with transparent dynamic pricing."
  };

  return (
    <MotionMain initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }} className="bg-slate-50/50">
      <SEO
        title="About Us & Our Mission"
        description="Learn about GoRido: India and US's premier intercity car rental and mobility platform offering transparent dynamic pricing, verified drivers, and 24/7 support."
        schema={schema}
      />

      {/* Hero Header - Clean Light Theme */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50/50 text-slate-900 py-16 md:py-24 border-b border-borderColor/60">
        {/* Decorative subtle glows */}
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-primary/5 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-blue-100/30 blur-3xl rounded-full pointer-events-none" />

        <div className="relative px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-12">
          <MotionDiv initial={{ opacity: 0, x: -28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.55 }} className="md:w-1/2 text-center md:text-left">
            <span className="inline-flex items-center gap-2 text-primary text-xs uppercase tracking-widest font-bold px-3.5 py-1.5 bg-blue-50 border border-blue-100 rounded-full">
              <Sparkles size={14} className="text-amber-500" />
              About GoRido Mobility
            </span>
            <h1 className="text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight mt-5">
              More than a car rental, <span className="text-[#1D61F2]">your trusted travel partner.</span>
            </h1>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed mt-4 max-w-xl">
              GoRido was founded with a singular purpose: to make outstation and city travel reliable, comfortable, and 100% transparent. No hidden surge fees, no dead-mileage markups.
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 mt-8">
              <Link to="/booking" className="px-7 py-3.5 bg-primary hover:bg-primary-dull text-white rounded-xl font-bold text-sm transition shadow-lg shadow-primary/20 inline-flex items-center gap-2 group">
                <span>Book Your Ride</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/services" className="px-7 py-3.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 rounded-xl font-semibold text-sm transition shadow-sm">
                Our Services
              </Link>
            </div>
          </MotionDiv>

          <MotionDiv initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="md:w-1/2 relative">
            <div className="absolute inset-4 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
            <img src={assets.main_car} alt="GoRido Premium Fleet" className="relative w-full max-w-xl mx-auto drop-shadow-xl" />
          </MotionDiv>
        </div>
      </section>

      {/* Who We Are Story */}
      <MotionSection
        id="story"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        className="relative scroll-mt-24 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto py-20 overflow-hidden"
      >
        <div className="absolute -left-20 top-1/2 w-72 h-72 bg-dot-matrix-subtle opacity-30 pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-16">
          <div className="relative">
            <div className="bg-white border border-borderColor/80 rounded-3xl p-4 shadow-xl relative overflow-hidden">
              <img src={assets.banner_car_image} alt="GoRido Fleet" className="w-full rounded-2xl object-cover shadow-sm" />
            </div>
            {/* Floating Trust Card */}
            <div className="absolute -bottom-5 -right-3 sm:right-6 bg-white text-slate-900 border border-slate-200/90 rounded-2xl p-4 shadow-xl flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <CheckCircle2 size={20} />
              </div>
              <div>
                <p className="text-xs font-bold text-slate-900">Guaranteed Punctuality</p>
                <p className="text-[10px] text-slate-500">Zero cancellation guarantee</p>
              </div>
            </div>
          </div>

          <div>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs uppercase tracking-widest font-bold mb-3">
              Our Philosophy
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mt-2 tracking-tight">
              Transforming Intercity Mobility with Technology.
            </h2>
            <p className="text-gray-600 leading-relaxed mt-4 text-sm sm:text-base">
              Traditional cab rentals often suffered from opaque pricing, erratic driver cancellations, and inflated one-way charges. GoRido changes this by combining real-time dynamic pricing algorithms, GPS tracking, and vetted chauffeur networks.
            </p>
            <p className="text-gray-600 leading-relaxed mt-3 text-sm sm:text-base">
              Whether you need an executive sedan for a corporate assignment, a spacious 7-seater Innova Crysta for a family trip, or an airport drop at 4 AM, GoRido guarantees on-time arrival and total peace of mind.
            </p>
          </div>
        </div>
      </MotionSection>

      {/* Core Values */}
      <section id="values" className="scroll-mt-24 bg-white py-20 border-y border-borderColor/60 relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-matrix-subtle opacity-30 pointer-events-none" />

        <div className="relative px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs uppercase tracking-widest font-bold mb-2">
              What Drives Us
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">The Pillars of GoRido</h2>
            <p className="text-gray-500 text-sm mt-2">Core commitments that define every ride you take with us.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((value, index) => (
              <MotionArticle
                key={value.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="bg-white rounded-3xl border border-slate-200/90 p-8 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden group"
              >
                <div className="flex items-center justify-between">
                  <span className={`text-xs font-black px-3 py-1 rounded-full ${value.badge}`}>
                    {value.number}
                  </span>
                  <div className="w-2 h-2 rounded-full bg-primary/30 group-hover:scale-150 transition-transform" />
                </div>
                <h3 className="text-xl text-gray-900 font-bold mt-6">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed mt-3 text-sm">{value.description}</p>
              </MotionArticle>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us & Stats */}
      <MotionSection
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto py-20"
      >
        <div className="bg-gradient-to-br from-blue-50/80 via-white to-slate-50 rounded-3xl p-8 md:p-14 text-slate-900 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center overflow-hidden relative shadow-xl border border-slate-200/80">
          <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 blur-3xl rounded-full pointer-events-none" />

          <div className="relative">
            <span className="text-primary text-xs uppercase tracking-widest font-bold px-3 py-1 rounded-full bg-blue-50 border border-blue-100">
              Why Drivers & Passengers Choose Us
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold mt-4 leading-tight tracking-tight text-slate-900">Ready When You Are.</h2>
            <ul className="mt-6 space-y-3.5 text-sm sm:text-base text-slate-600">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <span className="mt-0.5 w-5 h-5 shrink-0 rounded-full bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center text-xs font-bold">✓</span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
            <Link to="/cars" className="inline-flex items-center gap-2 mt-8 px-8 py-3.5 bg-primary hover:bg-primary-dull text-white rounded-xl font-bold text-sm transition shadow-lg shadow-primary/20">
              <span>Explore Our Fleet</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="relative grid grid-cols-2 gap-4">
            {stats.map((stat) => {
              const StatIcon = stat.icon;
              return (
                <div key={stat.label} className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-sm hover:shadow-md hover:border-primary/30 transition-all group">
                  <div className={`w-9 h-9 rounded-xl bg-slate-50 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform ${stat.color}`}>
                    <StatIcon size={18} />
                  </div>
                  <p className="text-3xl sm:text-4xl font-black text-slate-900">{stat.value}</p>
                  <p className="text-slate-500 text-xs sm:text-sm mt-1">{stat.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </MotionSection>
    </MotionMain>
  );
};

export default About;
