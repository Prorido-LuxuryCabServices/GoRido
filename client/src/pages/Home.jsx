import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import Hero from '../components/Hero';
import HomeTrustFeatures from '../components/HomeTrustFeatures';
import FeaturedSection from '../components/FeaturedSection';
import Banner from '../components/Banner';
import Testimonial from '../components/Testimonial';
import HomeBlogSection from '../components/HomeBlogSection';
import SEO from '../components/SEO';
import { useAppContext } from '../context/AppContext';

const MotionSection = motion.section;

const Home = () => {
  const { currency } = useAppContext();

  const schema = {
    "@context": "https://schema.org",
    "@type": "AutoRental",
    "name": "GoRido Car Rental & Mobility",
    "image": "https://gorido.com/assets/logo.svg",
    "url": "https://gorido.com",
    "telephone": "+919873041678",
    "priceRange": "₹",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "A202 Maxvel Residency, Sahastradhara Road",
      "addressLocality": "Dehradun",
      "addressRegion": "Uttarakhand",
      "postalCode": "248001",
      "addressCountry": "IN"
    },
    "description": "GoRido offers outstation one-way cabs, local hourly rentals, and airport transfer services with transparent dynamic pricing."
  };

  return (
    <main>
      <SEO
        title="GoRido | Car Rental, Outstation Cabs & Airport Transfers"
        description="Book verified outstation cabs, hourly city car rentals, and airport transfers with GoRido. Instant dynamic price calculation, zero hidden fees, and verified chauffeurs."
        schema={schema}
      />

      {/* Hero Section with Multi-Tab Search */}
      <Hero />

      {/* Trust & Security, Moving Brands Marquee, How It Works, and Why GoRido */}
      <HomeTrustFeatures />

      {/* Services Grid Showcase */}
      <MotionSection
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="py-16 md:py-24 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-primary text-xs font-bold uppercase tracking-wider">
              Mobility Services
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2">
              Popular Ways to Ride with <span className="text-primary">GoRido</span>
            </h2>
          </div>
          <Link
            to="/services"
            className="text-primary text-sm font-semibold hover:underline inline-flex items-center gap-1"
          >
            Explore all services ➔
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              title: "Airport Transfers",
              desc: "Flight delay tracking & complimentary 45 min wait time at arrivals.",
              tag: "From ₹799 fixed",
              link: "/booking?serviceType=airport_transfer",
              icon: "✈️"
            },
            {
              title: "Outstation Cabs",
              desc: "One-way and round-trip intercity cabs with zero dead-mileage charges.",
              tag: "From ₹12/km",
              link: "/booking?serviceType=outstation_oneway",
              icon: "🛣️"
            },
            {
              title: "Hourly City Rental",
              desc: "Chauffeur on standby for shopping, meetings, and multi-stop errands.",
              tag: "From ₹1,199 / 4hrs",
              link: "/booking?serviceType=local_hourly",
              icon: "⏱️"
            },
            {
              title: "Wedding Car Rental",
              desc: "Decorated cars and coordinated guest convoys for your special day.",
              tag: "From ₹7,999 / event",
              link: "/services#wedding-car-rental",
              icon: "💍"
            }
          ].map((srv, idx) => (
            <Link
              key={idx}
              to={srv.link}
              className="group p-6 rounded-3xl border border-borderColor/80 bg-white hover:border-primary hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                  {srv.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mt-4 group-hover:text-primary transition">
                  {srv.title}
                </h3>
                <p className="text-xs text-gray-500 mt-2 leading-relaxed">{srv.desc}</p>
              </div>
              <div className="mt-6 pt-4 border-t border-borderColor/50 flex items-center justify-between">
                <span className="text-xs font-bold text-primary">{srv.tag}</span>
                <span className="text-xs font-semibold text-gray-400 group-hover:text-primary transition">
                  Book ➔
                </span>
              </div>
            </Link>
          ))}
        </div>
      </MotionSection>

      {/* Featured Fleet Catalog */}
      <FeaturedSection />

      {/* Dynamic Pricing Highlights */}
      <section className="bg-light/60 py-16 md:py-24 border-y border-borderColor/60">
        <div className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <span className="text-primary text-xs font-bold uppercase tracking-wider">
                Transparent Pricing Engine
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-2 leading-tight">
                No Hidden Surges. <br className="hidden sm:inline" />
                Pay Only For What You Travel.
              </h2>
              <p className="text-gray-600 text-sm sm:text-base mt-4 leading-relaxed">
                GoRido eliminates unclear pricing. Our proprietary dynamic pricing engine computes exact fares based on vehicle category, included kilometres, extra km tariffs, and transparent driver allowances.
              </p>

              <div className="space-y-4 mt-8">
                {[
                  { title: "Zero Return Fare for One-Way", desc: "Why pay round-trip fare when you are only travelling one-way? Save up to 50% on outstation travel." },
                  { title: "Included Kilometres & Hours", desc: "Every local package includes dedicated distance upfront. Clear extra-km rates apply only if you exceed." },
                  { title: "Clear Tax & Toll Invoicing", desc: "GST taxes and parking/toll guidelines are clearly outlined before booking confirmation." }
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3.5">
                    <span className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      ✓
                    </span>
                    <div>
                      <h3 className="font-bold text-gray-900 text-sm">{item.title}</h3>
                      <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  to="/booking"
                  className="inline-flex items-center gap-2 px-7 py-3 bg-primary hover:bg-primary-dull text-white text-sm font-semibold rounded-xl transition shadow-md"
                >
                  Calculate Your Trip Fare ➔
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6 bg-white rounded-3xl p-6 sm:p-8 border border-borderColor shadow-lg">
              <h3 className="font-bold text-gray-900 text-lg mb-4">Sample Outstation Tariff Card</h3>
              <div className="space-y-3 text-xs sm:text-sm">
                <div className="flex justify-between p-3 rounded-xl bg-light/60 font-semibold">
                  <span>Vehicle Category</span>
                  <span>Per KM Rate</span>
                  <span>Driver Allowance</span>
                </div>
                <div className="flex justify-between p-3 border-b border-borderColor/60">
                  <span className="font-medium text-gray-800">Sedan (Dzire / Etios)</span>
                  <span className="text-primary font-bold">{currency}13 / km</span>
                  <span className="text-gray-500">{currency}300 / day</span>
                </div>
                <div className="flex justify-between p-3 border-b border-borderColor/60">
                  <span className="font-medium text-gray-800">SUV (Ertiga / Creta)</span>
                  <span className="text-primary font-bold">{currency}18 / km</span>
                  <span className="text-gray-500">{currency}400 / day</span>
                </div>
                <div className="flex justify-between p-3 border-b border-borderColor/60">
                  <span className="font-medium text-gray-800">Premium SUV (Innova)</span>
                  <span className="text-primary font-bold">{currency}22 / km</span>
                  <span className="text-gray-500">{currency}450 / day</span>
                </div>
                <div className="flex justify-between p-3">
                  <span className="font-medium text-gray-800">Luxury (Mercedes / BMW)</span>
                  <span className="text-primary font-bold">{currency}35 / km</span>
                  <span className="text-gray-500">{currency}600 / day</span>
                </div>
              </div>
              <p className="text-[11px] text-gray-400 mt-4 text-center">
                * Minimum 250 km/day applies on round-trip bookings. Night charges apply 10 PM - 6 AM.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <Banner />

      {/* Customer Testimonials */}
      <Testimonial />

      {/* Featured Travel Guides & Blog Section */}
      <HomeBlogSection />
    </main>
  );
};

export default Home;
