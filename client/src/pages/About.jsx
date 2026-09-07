import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import AnimatedCounter from '../components/AnimatedCounter';
import {
  Sparkles,
  Car,
  ArrowUpRight,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Lock,
  Route,
  Clock,
  UserCheck,
  Receipt,
  Globe,
  Plane,
  Headphones,
  TrendingUp,
  MapPin,
  Star,
  Phone,
  Check
} from 'lucide-react';
import { assets } from '../assets/assets';
import SEO from '../components/SEO';

const MotionDiv = motion.div;
const MotionSection = motion.section;

const fallbackCarImg = "https://lh3.googleusercontent.com/aida-public/AB6AXuD9xRHwKCLRpyFy1qVEFxGaB7bzB8cYtv_3xzfL7TtkvX9rrH28UYkn80VLps1nd0Ad_PWk6ixC4ZVHZjWoau9I3vFlj9ha9wM_cev7B-EaUW2JQUMz7Z6Ee4kTm_FCQj1Vv6VcruJA04PaDvtRe6jQTWuSulecWunsC8_tUbuVqe7phPB3-I-nqyR54YwBvuU_Mj1FvZG3gVVw6m9wDDl9z-5SXgao8nc-gjFrtDXsjyGtTP8aVBGJ4A";

const About = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "About GoRido Mobility",
    "description": "GoRido was founded to make outstation and city travel reliable, comfortable, and 100% transparent. No hidden surge fees, no dead-mileage markups."
  };

  return (
    <main className="bg-[#F8FAFC] text-[#131b2e] antialiased selection:bg-[#2563eb] selection:text-white min-h-screen">
      <SEO
        title="About Us & Our Mission | GoRido Mobility"
        description="Learn about GoRido: India's premier intercity car rental and mobility platform offering transparent dynamic pricing, verified drivers, and 24/7 support."
        schema={schema}
      />

      {/* Hero Section */}
      <section className="relative pt-12 md:pt-16 pb-20 md:pb-28 overflow-hidden">
        {/* Subtle Background Pattern Texture */}
        <div className="absolute inset-0 bg-dot-matrix-subtle opacity-35 pointer-events-none" />

        {/* Sweeping Concentric Orbit Rings */}
        <div className="absolute -left-28 -top-28 w-[500px] h-[500px] rounded-full border border-blue-200/40 pointer-events-none" />
        <div className="absolute -left-12 -top-12 w-[360px] h-[360px] rounded-full border border-blue-200/25 pointer-events-none" />
        <div className="absolute -right-32 -bottom-32 w-[540px] h-[540px] rounded-full border border-indigo-200/35 pointer-events-none" />
        <div className="absolute -right-16 -bottom-16 w-[380px] h-[380px] rounded-full border border-indigo-200/20 pointer-events-none" />

        {/* Highway Ribbon Transit Path SVG Motif */}
        <svg
          className="hidden sm:block absolute top-10 left-0 w-96 h-48 text-blue-200/35 pointer-events-none -z-10 select-none"
          viewBox="0 0 380 180"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 10 160 C 80 160, 140 100, 240 70 C 290 55, 340 60, 370 65"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeDasharray="6 6"
          />
          <circle cx="240" cy="70" r="4" fill="#2563eb" fillOpacity="0.4" />
          <circle cx="10" cy="160" r="3" fill="#2563eb" fillOpacity="0.4" />
        </svg>

        {/* Ambient subtle backdrops */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute top-1/3 left-10 w-80 h-80 bg-blue-600/5 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Hero Content (7 Cols) */}
            <MotionDiv
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7 flex flex-col items-start space-y-6"
            >
              {/* Badge Eyebrow */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEF4FF] border border-blue-200 shadow-sm">
                <Sparkles className="text-[#2563eb] w-3.5 h-3.5" />
                <span className="text-[11px] font-bold text-[#2563eb] tracking-widest uppercase font-['Plus_Jakarta_Sans',sans-serif]">
                  About GoRido Mobility
                </span>
              </div>

              {/* Headline */}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#131b2e] tracking-tight leading-[1.18] font-['Plus_Jakarta_Sans',sans-serif]">
                More than a car rental, your{' '}
                <span className="text-[#2563eb]">
                  trusted travel partner.
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-base sm:text-lg text-[#434655] leading-relaxed max-w-2xl font-['Inter',sans-serif]">
                GoRido was founded with a singular purpose: to make outstation and city travel reliable, comfortable, and 100% transparent. No hidden surge fees, no dead-mileage markups.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/booking"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#2563eb] text-white font-semibold text-sm shadow-glow-primary hover:bg-[#1D4ED8] transition-all duration-200 active:scale-[0.98]"
                >
                  <span>Book Your Ride</span>
                  <Car className="w-4 h-4" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#EEF4FF] text-[#2563eb] border border-blue-200 font-semibold text-sm hover:bg-blue-100/60 transition-all duration-200"
                >
                  <span>Our Services</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>

              {/* Trust Badges Under Hero */}
              <div className="flex flex-wrap items-center gap-6 pt-6 border-t border-slate-200 w-full">
                <div className="flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#006c49]"></span>
                  </span>
                  <span className="text-sm font-semibold text-[#131b2e]">Zero Surge Guarantee</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="text-[#006c49] w-4 h-4" />
                  <span className="text-sm font-semibold text-[#131b2e]">100% Verified Drivers</span>
                </div>
                <div className="flex items-center gap-2">
                  <Lock className="text-[#2563eb] w-4 h-4" />
                  <span className="text-sm font-semibold text-[#131b2e]">256-bit Secure Booking</span>
                </div>
              </div>
            </MotionDiv>

            {/* Right Hero Visual Card (5 Cols) */}
            <MotionDiv
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative rounded-3xl bg-white border border-slate-200 p-6 shadow-ambient-blue hover:-translate-y-1 transition-transform duration-300">
                {/* Floating Live Status Badge */}
                <div className="absolute -top-3.5 right-6 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#d1fae5] text-[#065f46] text-xs font-semibold shadow-sm border border-emerald-200">
                  <span className="w-2 h-2 rounded-full bg-[#006c49] animate-pulse"></span>
                  <span>Available in <AnimatedCounter end={150} suffix="+ Cities" duration={1800} /></span>
                </div>

                {/* Vehicle Visual Container */}
                <div className="relative h-64 rounded-2xl overflow-hidden bg-gradient-to-tr from-[#EEF4FF] via-white to-blue-50 mb-6 flex items-center justify-center group">
                  <img
                    src={fallbackCarImg}
                    onError={(e) => {
                      e.currentTarget.src = assets.hero_luxury_sedan || assets.main_car;
                    }}
                    alt="GoRido Executive Fleet"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                  <div className="absolute bottom-4 left-4 text-white">
                    <span className="px-2.5 py-0.5 rounded-md bg-[#2563eb]/90 text-[11px] font-bold uppercase tracking-wider backdrop-blur-sm">
                      Executive Comfort
                    </span>
                    <p className="text-lg font-bold text-white mt-1 font-['Plus_Jakarta_Sans',sans-serif]">
                      Premium Chauffeured Fleet
                    </p>
                  </div>
                </div>

                {/* Card Metric Grid */}
                <div className="grid grid-cols-3 gap-3 text-center border-t border-slate-200 pt-4">
                  <div className="p-2.5 rounded-xl bg-[#F8FAFC]">
                    <span className="text-2xl font-black text-[#2563eb] block leading-tight font-['Plus_Jakarta_Sans',sans-serif]">
                      <AnimatedCounter end={4.9} decimals={1} suffix="★" duration={1800} />
                    </span>
                    <span className="text-[11px] font-semibold text-[#434655] uppercase tracking-wider">
                      Rating
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#F8FAFC]">
                    <span className="text-2xl font-black text-[#2563eb] block leading-tight font-['Plus_Jakarta_Sans',sans-serif]">
                      <AnimatedCounter end={100} suffix="%" duration={1600} />
                    </span>
                    <span className="text-[11px] font-semibold text-[#434655] uppercase tracking-wider">
                      Fixed Fare
                    </span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#F8FAFC]">
                    <span className="text-2xl font-black text-[#2563eb] block leading-tight font-['Plus_Jakarta_Sans',sans-serif]">
                      0%
                    </span>
                    <span className="text-[11px] font-semibold text-[#434655] uppercase tracking-wider">
                      Cancellation Fee
                    </span>
                  </div>
                </div>
              </div>
            </MotionDiv>
          </div>
        </div>
      </section>

      {/* Brand Story & Philosophy Section */}
      <MotionSection
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="py-16 md:py-24 bg-white border-y border-slate-200 relative overflow-hidden"
      >
        {/* Pattern texture overlay */}
        <div className="absolute inset-0 bg-dot-matrix-subtle opacity-30 pointer-events-none" />

        {/* Concentric Decorative Orbit Arcs */}
        <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-[450px] h-[450px] rounded-full border border-blue-200/30 pointer-events-none" />
        <div className="absolute -left-6 top-1/2 -translate-y-1/2 w-[300px] h-[300px] rounded-full border border-blue-200/20 pointer-events-none" />
        <div className="absolute -right-24 top-1/3 w-[460px] h-[460px] rounded-full border border-emerald-200/30 pointer-events-none" />

        {/* Ambient Radial Backlights */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[350px] bg-blue-500/[0.04] blur-[90px] rounded-full pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[350px] bg-emerald-500/[0.04] blur-[90px] rounded-full pointer-events-none" />

        {/* Winding Route SVG Track */}
        <svg
          className="absolute -right-10 top-1/4 w-80 h-40 text-blue-200/25 pointer-events-none select-none"
          viewBox="0 0 320 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M 0 80 C 80 40, 160 120, 240 60 C 280 30, 310 50, 320 60"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="5 5"
          />
        </svg>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEF4FF] border border-blue-200 shadow-sm">
              <Sparkles className="text-[#2563eb] w-3.5 h-3.5" />
              <span className="text-[11px] font-bold text-[#2563eb] tracking-widest uppercase font-['Plus_Jakarta_Sans',sans-serif]">
                Our Core Philosophy
              </span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#131b2e] tracking-tight font-['Plus_Jakarta_Sans',sans-serif]">
              Transforming Intercity Mobility with Technology
            </h2>
            <p className="text-base sm:text-lg text-[#434655] leading-relaxed">
              Long-distance intercity rides shouldn't be plagued with last-minute cancellations, murky pricing, and fatigued drivers. We re-engineered the transit journey from route-matching to door-to-door arrival.
            </p>
          </div>

          {/* Bento Grid Layout for Technology & Guarantees */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Bento Card 1 */}
            <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 border border-slate-200/90 shadow-sm hover:shadow-ambient-blue hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#EEF4FF] text-[#2563eb] flex items-center justify-center mb-6">
                  <Route className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#131b2e] mb-2 font-['Plus_Jakarta_Sans',sans-serif]">
                  Dynamic Route Intelligence
                </h3>
                <p className="text-sm text-[#434655] leading-relaxed mb-6">
                  Our predictive route optimization algorithms calibrate tolls, road quality, and live congestion data to ensure seamless transit without detour markups.
                </p>
              </div>
              <div className="flex items-center gap-2 text-[#2563eb] text-xs font-semibold border-t border-slate-100 pt-4">
                <CheckCircle2 className="w-4 h-4 text-[#2563eb]" />
                <span>Real-time GPS Monitoring</span>
              </div>
            </div>

            {/* Bento Card 2 (Featured with Zero Cancellation Badge) */}
            <div className="bg-gradient-to-b from-[#EEF4FF] to-white rounded-3xl p-8 border-2 border-blue-200 shadow-ambient-blue relative overflow-hidden hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between">
              <div className="absolute top-4 right-4 bg-[#006c49] text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-sm">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Zero Cancellation</span>
              </div>
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#2563eb] text-white flex items-center justify-center mb-6 shadow-md shadow-blue-500/20">
                  <Clock className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#131b2e] mb-2 font-['Plus_Jakarta_Sans',sans-serif]">
                  Guaranteed Chauffeur Arrival
                </h3>
                <p className="text-sm text-[#434655] leading-relaxed mb-6">
                  Once confirmed, your ride is locked. In the rare event of an operational anomaly, our automated backup allocation dispatches an immediate upgraded replacement with ₹500 credit.
                </p>
              </div>
              <div className="flex items-center gap-2 text-[#006c49] text-xs font-bold border-t border-blue-100 pt-4">
                <ShieldCheck className="w-4 h-4" />
                <span>100% Punctuality SLA Guaranteed</span>
              </div>
            </div>

            {/* Bento Card 3 */}
            <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 border border-slate-200/90 shadow-sm hover:shadow-ambient-blue hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#EEF4FF] text-[#2563eb] flex items-center justify-center mb-6">
                  <UserCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-[#131b2e] mb-2 font-['Plus_Jakarta_Sans',sans-serif]">
                  Verified Chauffeur Network
                </h3>
                <p className="text-sm text-[#434655] leading-relaxed mb-6">
                  We operate an invite-only chauffeur ecosystem. Every professional undergoes complete biometric background verification and highway defense-driving certifications.
                </p>
              </div>
              <div className="flex items-center gap-2 text-[#2563eb] text-xs font-semibold border-t border-slate-100 pt-4">
                <CheckCircle2 className="w-4 h-4 text-[#2563eb]" />
                <span>Police & Document Verified</span>
              </div>
            </div>
          </div>
        </div>
      </MotionSection>

      {/* Core Values (Pillars of GoRido) */}
      <MotionSection
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="py-16 md:py-24 relative overflow-hidden"
      >
        {/* Subtle Background Pattern Texture */}
        <div className="absolute inset-0 bg-dot-matrix-subtle opacity-35 pointer-events-none" />

        {/* Orbit Arcs framing the 3 Pillars */}
        <div className="absolute -left-36 top-1/3 w-[520px] h-[520px] rounded-full border border-blue-200/35 pointer-events-none" />
        <div className="absolute -right-36 top-1/2 w-[520px] h-[520px] rounded-full border border-indigo-200/30 pointer-events-none" />

        {/* Ambient Color Glows */}
        <div className="absolute top-1/3 left-1/3 w-80 h-80 bg-blue-400/[0.04] blur-3xl rounded-full pointer-events-none" />
        <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-indigo-400/[0.04] blur-3xl rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEF4FF] border border-blue-200 mb-3 shadow-sm">
                <span className="text-[11px] font-bold text-[#2563eb] tracking-widest uppercase font-['Plus_Jakarta_Sans',sans-serif]">
                  The Foundations
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-extrabold text-[#131b2e] tracking-tight font-['Plus_Jakarta_Sans',sans-serif]">
                Pillars of GoRido
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#434655] max-w-md">
              Built on unyielding principles of transparent operations, human respect, and pristine vehicle hygiene.
            </p>
          </div>

          {/* 3 Pillar Columns with Connecting & Separator Lines */}
          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Horizontal Pathway Line connecting cards across the row */}
            <div className="hidden md:flex items-center absolute top-14 left-[16%] right-[16%] h-0.5 pointer-events-none z-0">
              <div className="w-full border-t-2 border-dashed border-blue-300/70" />
            </div>

            {/* Subtle Vertical Divider Lines Between Cards on Desktop */}
            <div className="hidden md:block absolute top-10 bottom-10 left-1/3 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-blue-200 to-transparent pointer-events-none z-20" />
            <div className="hidden md:block absolute top-10 bottom-10 left-2/3 -translate-x-1/2 w-px bg-gradient-to-b from-transparent via-blue-200 to-transparent pointer-events-none z-20" />

            {/* Pillar 01 */}
            <div className="rounded-3xl bg-white/95 backdrop-blur-sm border border-slate-200 p-8 hover:shadow-ambient-blue transition-all duration-300 relative z-10 group flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-4xl font-black text-blue-200 group-hover:text-[#2563eb] transition-colors font-['Plus_Jakarta_Sans',sans-serif]">
                    01
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-[#EEF4FF] text-[#2563eb] flex items-center justify-center">
                    <Receipt className="w-5 h-5" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-[#131b2e] mb-3 font-['Plus_Jakarta_Sans',sans-serif]">
                  Transparent Dynamic Pricing
                </h3>
                <p className="text-sm text-[#434655] mb-6 leading-relaxed">
                  No hidden night fees or sudden mid-trip toll requests. We pioneered clean tariff calculators where you pay strictly for what you use.
                </p>
              </div>
              <ul className="space-y-2.5 border-t border-slate-200 pt-4 text-[#131b2e]">
                <li className="flex items-center gap-2 text-sm">
                  <Check className="text-[#006c49] w-4 h-4 shrink-0" />
                  <span>Clear per-km upfront rates</span>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Check className="text-[#006c49] w-4 h-4 shrink-0" />
                  <span>Zero dead-mileage on one-way rides</span>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Check className="text-[#006c49] w-4 h-4 shrink-0" />
                  <span>GST & state toll breakdown included</span>
                </li>
              </ul>
            </div>

            {/* Pillar 02 */}
            <div className="rounded-3xl bg-white/95 backdrop-blur-sm border border-slate-200 p-8 hover:shadow-ambient-blue transition-all duration-300 relative z-10 group flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-4xl font-black text-blue-200 group-hover:text-[#2563eb] transition-colors font-['Plus_Jakarta_Sans',sans-serif]">
                    02
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-[#EEF4FF] text-[#2563eb] flex items-center justify-center">
                    <UserCheck className="w-5 h-5" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-[#131b2e] mb-3 font-['Plus_Jakarta_Sans',sans-serif]">
                  Verified Chauffeurs
                </h3>
                <p className="text-sm text-[#434655] mb-6 leading-relaxed">
                  More than ordinary cab operators. Our chauffeurs are hospitality ambassadors, trained specifically for comfortable long-distance driving and privacy discretion.
                </p>
              </div>
              <ul className="space-y-2.5 border-t border-slate-200 pt-4 text-[#131b2e]">
                <li className="flex items-center gap-2 text-sm">
                  <Check className="text-[#006c49] w-4 h-4 shrink-0" />
                  <span>Rigorous background criminal checks</span>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Check className="text-[#006c49] w-4 h-4 shrink-0" />
                  <span>Highway route & night-safety trained</span>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Check className="text-[#006c49] w-4 h-4 shrink-0" />
                  <span>Polite, bilingual, and disciplined</span>
                </li>
              </ul>
            </div>

            {/* Pillar 03 */}
            <div className="rounded-3xl bg-white/95 backdrop-blur-sm border border-slate-200 p-8 hover:shadow-ambient-blue transition-all duration-300 relative z-10 group flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="text-4xl font-black text-blue-200 group-hover:text-[#2563eb] transition-colors font-['Plus_Jakarta_Sans',sans-serif]">
                    03
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-[#EEF4FF] text-[#2563eb] flex items-center justify-center">
                    <Sparkles className="w-5 h-5" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-[#131b2e] mb-3 font-['Plus_Jakarta_Sans',sans-serif]">
                  Sanitized & Maintained Fleet
                </h3>
                <p className="text-sm text-[#434655] mb-6 leading-relaxed">
                  Every vehicle undergoes mandatory mechanical inspections before heading on highway assignments, ensuring a rattle-free, spotless sanctuary.
                </p>
              </div>
              <ul className="space-y-2.5 border-t border-slate-200 pt-4 text-[#131b2e]">
                <li className="flex items-center gap-2 text-sm">
                  <Check className="text-[#006c49] w-4 h-4 shrink-0" />
                  <span>40-point structural & AC checklist</span>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Check className="text-[#006c49] w-4 h-4 shrink-0" />
                  <span>Deep pre-trip cabin sanitization</span>
                </li>
                <li className="flex items-center gap-2 text-sm">
                  <Check className="text-[#006c49] w-4 h-4 shrink-0" />
                  <span>Fleet age constrained to under 3.5 years</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </MotionSection>

      {/* Why Drivers & Passengers Choose Us + Interactive Stats */}
      <MotionSection
        id="services"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="py-16 md:py-24 bg-[#f2f3ff]/70 border-t border-slate-200 relative overflow-hidden"
      >
        {/* Subtle Background Pattern Texture */}
        <div className="absolute inset-0 bg-dot-matrix-subtle opacity-35 pointer-events-none" />

        {/* Ambient Ring Accents */}
        <div className="absolute -left-28 bottom-0 w-[450px] h-[450px] rounded-full border border-blue-200/35 pointer-events-none" />
        <div className="absolute -right-28 top-0 w-[480px] h-[480px] rounded-full border border-indigo-200/30 pointer-events-none" />

        {/* Ambient Radial Backlights */}
        <div className="absolute top-1/2 left-10 w-96 h-96 bg-blue-500/[0.04] blur-3xl rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left: Feature Highlights (7 Cols) */}
            <div className="lg:col-span-7 space-y-8">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EEF4FF] border border-blue-200 mb-3 shadow-sm">
                  <span className="text-[11px] font-bold text-[#2563eb] tracking-widest uppercase font-['Plus_Jakarta_Sans',sans-serif]">
                    The GoRido Edge
                  </span>
                </div>
                <h2 className="text-3xl md:text-4xl font-extrabold text-[#131b2e] tracking-tight font-['Plus_Jakarta_Sans',sans-serif]">
                  Why Drivers & Passengers Choose Us
                </h2>
                <p className="text-base sm:text-lg text-[#434655] mt-2 leading-relaxed">
                  Engineered to bring peace of mind to interstate travel and high-stakes airport transfers.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-5 rounded-2xl bg-white/95 backdrop-blur-sm border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-xl bg-[#EEF4FF] text-[#2563eb] flex items-center justify-center mb-3">
                    <Globe className="w-5 h-5" />
                  </div>
                  <h4 className="text-lg font-bold text-[#131b2e] mb-1 font-['Plus_Jakarta_Sans',sans-serif]">
                    150+ Cities Covered
                  </h4>
                  <p className="text-sm text-[#434655]">
                    Pan-India coverage across all metro belts, tier-2 hubs, and major tourist circuits.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white/95 backdrop-blur-sm border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-xl bg-[#EEF4FF] text-[#2563eb] flex items-center justify-center mb-3">
                    <Plane className="w-5 h-5" />
                  </div>
                  <h4 className="text-lg font-bold text-[#131b2e] mb-1 font-['Plus_Jakarta_Sans',sans-serif]">
                    Flight Delay Tracking
                  </h4>
                  <p className="text-sm text-[#434655]">
                    45 mins complimentary airport wait time with automatic arrival sync.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white/95 backdrop-blur-sm border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-xl bg-[#EEF4FF] text-[#2563eb] flex items-center justify-center mb-3">
                    <Lock className="w-5 h-5" />
                  </div>
                  <h4 className="text-lg font-bold text-[#131b2e] mb-1 font-['Plus_Jakarta_Sans',sans-serif]">
                    Instant Encrypted Pay
                  </h4>
                  <p className="text-sm text-[#434655]">
                    Instant checkout with 256-bit SSL encryption, corporate invoices, and digital receipts.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-white/95 backdrop-blur-sm border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-10 h-10 rounded-xl bg-[#EEF4FF] text-[#2563eb] flex items-center justify-center mb-3">
                    <Headphones className="w-5 h-5" />
                  </div>
                  <h4 className="text-lg font-bold text-[#131b2e] mb-1 font-['Plus_Jakarta_Sans',sans-serif]">
                    24/7 Dedicated Support
                  </h4>
                  <p className="text-sm text-[#434655]">
                    Human dispatchers on call round-the-clock to manage route anomalies or custom stops.
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Interactive Dynamic Stats Showcase (5 Cols) */}
            <div className="lg:col-span-5">
              <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 border border-slate-200 shadow-ambient-blue">
                <h3 className="text-2xl font-bold text-[#131b2e] mb-6 flex items-center justify-between font-['Plus_Jakarta_Sans',sans-serif]">
                  <span>Mobility Milestones</span>
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-[#006c49]"></span>
                  </span>
                </h3>

                <div className="space-y-4">
                  {/* Stat Item 1 */}
                  <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 flex items-center justify-between hover:bg-[#EEF4FF] transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#2563eb] flex items-center justify-center">
                        <Car className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-xl sm:text-2xl font-black text-[#131b2e] block leading-none font-['Plus_Jakarta_Sans',sans-serif]">
                          <AnimatedCounter end={50000} suffix="+" duration={2000} />
                        </span>
                        <span className="text-xs text-[#434655]">Trips Completed</span>
                      </div>
                    </div>
                    <TrendingUp className="text-[#006c49] w-5 h-5" />
                  </div>

                  {/* Stat Item 2 */}
                  <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 flex items-center justify-between hover:bg-[#EEF4FF] transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#2563eb] flex items-center justify-center">
                        <MapPin className="w-5 h-5" />
                      </div>
                      <div>
                        <span className="text-xl sm:text-2xl font-black text-[#131b2e] block leading-none font-['Plus_Jakarta_Sans',sans-serif]">
                          <AnimatedCounter end={150} suffix="+" duration={1800} />
                        </span>
                        <span className="text-xs text-[#434655]">Cities Covered</span>
                      </div>
                    </div>
                    <MapPin className="text-[#006c49] w-5 h-5" />
                  </div>

                  {/* Stat Item 3 */}
                  <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 flex items-center justify-between hover:bg-[#EEF4FF] transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#2563eb] flex items-center justify-center">
                        <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                      </div>
                      <div>
                        <span className="text-xl sm:text-2xl font-black text-[#131b2e] block leading-none font-['Plus_Jakarta_Sans',sans-serif]">
                          <AnimatedCounter end={4.9} decimals={1} suffix=" / 5" duration={1800} />
                        </span>
                        <span className="text-xs text-[#434655]">Customer Rating</span>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-[#2563eb] bg-[#EEF4FF] border border-blue-200 px-2.5 py-1 rounded-md">
                      <AnimatedCounter end={28} suffix="k+ Reviews" duration={1800} />
                    </span>
                  </div>

                  {/* Stat Item 4 */}
                  <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200 flex items-center justify-between hover:bg-[#EEF4FF] transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#2563eb] flex items-center justify-center">
                        <ShieldCheck className="w-5 h-5 text-[#2563eb]" />
                      </div>
                      <div>
                        <span className="text-xl sm:text-2xl font-black text-[#131b2e] block leading-none font-['Plus_Jakarta_Sans',sans-serif]">
                          <AnimatedCounter end={1200} suffix="+" duration={2000} />
                        </span>
                        <span className="text-xs text-[#434655]">Verified Cars</span>
                      </div>
                    </div>
                    <CheckCircle2 className="text-[#006c49] w-5 h-5" />
                  </div>
                </div>

                {/* Quick Trip Estimate Trigger Inside Box */}
                <div className="mt-6 pt-6 border-t border-slate-200 text-center">
                  <Link
                    to="/booking"
                    className="w-full py-3 rounded-xl bg-[#2563eb] text-white font-semibold text-sm inline-flex items-center justify-center gap-2 hover:bg-[#1D4ED8] transition-all shadow-glow-primary active:scale-[0.98]"
                  >
                    <span>Experience GoRido Today</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </MotionSection>

      {/* CTA Reservation Band */}
      <section className="py-16 bg-gradient-to-r from-[#004ac6] via-[#1D61F2] to-[#2563eb] text-white relative overflow-hidden" id="book">
        {/* Subtle geometric highway circuit wave SVG overlay */}
        <svg
          className="absolute inset-0 w-full h-full text-white/10 pointer-events-none select-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="cta-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cta-grid)" />
        </svg>

        {/* Sweeping concentric orbit arcs on CTA banner */}
        <div className="absolute -left-20 -bottom-20 w-[420px] h-[420px] rounded-full border border-white/15 pointer-events-none" />
        <div className="absolute -right-20 -top-20 w-[480px] h-[480px] rounded-full border border-white/10 pointer-events-none" />
        <div className="absolute -right-10 -bottom-10 w-96 h-96 bg-blue-300/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-3 text-center lg:text-left">
              <span className="text-[11px] font-bold tracking-widest uppercase text-[#EEF4FF] font-['Plus_Jakarta_Sans',sans-serif]">
                Next-Gen Intercity Travel
              </span>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white font-['Plus_Jakarta_Sans',sans-serif]">
                Ready for a comfortable, surge-free journey?
              </h2>
              <p className="text-sm sm:text-base text-blue-100 max-w-xl">
                Book your chauffeur in under 60 seconds with instant ride confirmation and flexible cancellation.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                to="/booking"
                className="px-8 py-4 rounded-xl bg-white text-[#004ac6] font-bold text-sm shadow-xl hover:bg-[#EEF4FF] transition-all duration-200 active:scale-[0.98]"
              >
                Book Outstation Cab
              </Link>
              <a
                href="tel:+919873041678"
                className="px-6 py-4 rounded-xl border border-white/40 text-white font-bold text-sm hover:bg-white/10 transition-all duration-200 flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>+91 9873041678</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
