import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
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
    description: 'Zero hidden charges, clear per-km tariffs, zero dead-mileage on one-way trips, and upfront tax breakdowns.'
  },
  {
    number: '02',
    title: 'Verified Chauffeurs',
    description: 'Every chauffeur is background-verified, route-trained, polite, and dedicated to passenger safety and punctuality.'
  },
  {
    number: '03',
    title: 'Sanitized & Maintained Fleet',
    description: 'From compact sedans to luxury executive SUVs, all vehicles undergo 40-point safety checks and deep sanitization.'
  },
];

const benefits = [
  'All-India & US metropolitan coverage across 100+ cities',
  'Instant Razorpay checkout with secure SSL encryption',
  'Flight delay tracking with 45 mins complimentary airport wait time',
  '24/7 dedicated customer helpline and roadside assistance',
];

const stats = [
  { value: '50,000+', label: 'Trips Completed' },
  { value: '150+', label: 'Cities Covered' },
  { value: '4.9/5', label: 'Customer Rating' },
  { value: '1,200+', label: 'Verified Cars' },
];

const About = () => {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "name": "About GoRido Mobility",
    "description": "Learn about GoRido's mission to transform intercity travel, car rentals, and airport transit with transparent dynamic pricing."
  };

  return (
    <MotionMain initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }} className="bg-light/30">
      <SEO
        title="About Us & Our Mission"
        description="Learn about GoRido: India and US's premier intercity car rental and mobility platform offering transparent dynamic pricing, verified drivers, and 24/7 support."
        schema={schema}
      />

      {/* Hero Header */}
      <section className="overflow-hidden bg-gradient-to-b from-primary/10 via-light to-transparent py-16 md:py-24">
        <div className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-10">
          <MotionDiv initial={{ opacity: 0, x: -28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.55 }} className="md:w-1/2">
            <span className="text-primary text-xs uppercase tracking-widest font-bold px-3 py-1 bg-primary/10 rounded-full">
              About GoRido Mobility
            </span>
            <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900 leading-tight mt-4">
              More than a car rental, <span className="text-primary">your trusted travel partner.</span>
            </h1>
            <p className="text-gray-600 text-base sm:text-lg leading-relaxed mt-4 max-w-xl">
              GoRido was founded with a singular purpose: to make outstation and city travel reliable, comfortable, and 100% transparent. No hidden surge fees, no dead-mileage markups.
            </p>
            <div className="flex flex-wrap gap-4 mt-8">
              <Link to="/booking" className="px-7 py-3.5 bg-primary hover:bg-primary-dull text-white rounded-xl font-bold text-sm transition shadow-md">
                Book Your Ride ➔
              </Link>
              <Link to="/services" className="px-7 py-3.5 border border-borderColor hover:border-primary text-gray-700 hover:text-primary rounded-xl font-semibold text-sm transition">
                Our Services
              </Link>
            </div>
          </MotionDiv>

          <MotionDiv initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="md:w-1/2 relative">
            <div className="absolute inset-7 bg-primary/15 rounded-full blur-3xl" />
            <img src={assets.main_car} alt="GoRido Premium Fleet" className="relative w-full max-w-xl mx-auto drop-shadow-2xl" />
          </MotionDiv>
        </div>
      </section>

      {/* Who We Are Story */}
      <MotionSection
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
        className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto py-20"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-20">
          <div className="bg-white border border-borderColor rounded-3xl p-4 shadow-sm">
            <img src={assets.banner_car_image} alt="GoRido Fleet" className="w-full rounded-2xl object-cover" />
          </div>
          <div>
            <span className="text-primary text-xs uppercase tracking-widest font-bold">Our Philosophy</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">
              Transforming Intercity Mobility with Technology.
            </h2>
            <p className="text-gray-600 leading-relaxed mt-4 text-sm sm:text-base">
              Traditional cab rentals often suffered from opaque pricing, erratic driver cancellations, and inflated one-way charges. GoRido changes this by combining real-time dynamic pricing algorithms, GPS tracking, and vetted chauffeur networks.
            </p>
            <p className="text-gray-600 leading-relaxed mt-3 text-sm sm:text-base">
              Whether you need an executive sedan for a board meeting in Chicago, a 7-seater Innova Crysta for a family trip to the hills, or an airport drop at 4 AM, GoRido guarantees on-time arrival and total peace of mind.
            </p>
          </div>
        </div>
      </MotionSection>

      {/* Core Values */}
      <section className="bg-white py-20 border-y border-borderColor/60">
        <div className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto">
            <span className="text-primary text-xs uppercase tracking-widest font-bold">What Drives Us</span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">The Pillars of GoRido</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {values.map((value, index) => (
              <MotionArticle
                key={value.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="bg-light/30 rounded-3xl border border-borderColor p-8 hover:shadow-md transition"
              >
                <span className="text-primary text-sm font-extrabold px-3 py-1 bg-primary/10 rounded-full">{value.number}</span>
                <h3 className="text-xl text-gray-900 font-bold mt-5">{value.title}</h3>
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
        <div className="bg-primary rounded-3xl p-8 md:p-14 text-white grid grid-cols-1 lg:grid-cols-2 gap-12 items-center overflow-hidden relative shadow-2xl">
          <div className="relative">
            <span className="text-white/80 text-xs uppercase tracking-widest font-bold">Why Drivers & Passengers Choose Us</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 leading-tight">Ready When You Are.</h2>
            <ul className="mt-6 space-y-3.5 text-sm sm:text-base">
              {benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-3">
                  <span className="mt-0.5 w-5 h-5 shrink-0 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold">✓</span>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
            <Link to="/cars" className="inline-flex mt-8 px-8 py-3.5 bg-white hover:bg-gray-100 text-primary rounded-xl font-bold text-sm transition shadow">
              Explore Our Fleet ➔
            </Link>
          </div>

          <div className="relative grid grid-cols-2 gap-4">
            {stats.map((stat) => (
              <div key={stat.label} className="bg-white/10 border border-white/15 rounded-2xl p-6 backdrop-blur-xs">
                <p className="text-3xl sm:text-4xl font-extrabold">{stat.value}</p>
                <p className="text-white/80 text-xs sm:text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </MotionSection>
    </MotionMain>
  );
};

export default About;
