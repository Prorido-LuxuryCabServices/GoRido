import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import SEO from '../components/SEO';
import { useAppContext } from '../context/AppContext';
import { assets } from '../assets/assets';

const MotionMain = motion.main;
const MotionSection = motion.section;
const MotionDiv = motion.div;

const fallbackServices = [
  {
    id: "premium-airport-transfer",
    serviceType: "airport_transfer",
    name: "Premium Airport Transfer",
    tagline: "Guaranteed on-time airport pickup and drop-off with live flight tracking",
    description: "Never miss a flight or wait at the arrivals terminal. Our drivers track your flight status in real time and provide complimentary 45 minutes of wait time with meet & greet at arrival gates.",
    startingPrice: 799,
    pricingUnit: "flat package",
    features: [
      "Live flight delay & arrival tracking",
      "45 mins complimentary waiting time",
      "Meet & Greet service with personalized nameboard",
      "Spacious boot space for luggage & international transit"
    ],
    vehicleTiers: [
      { name: "Airport Sedan (Dzire / Etios)", price: "₹799 flat (upto 25 km)", seats: "4 Seats", luggage: "3 Bags" },
      { name: "Airport SUV (Ertiga / Crysta)", price: "₹1,199 flat (upto 25 km)", seats: "6-7 Seats", luggage: "5 Bags" },
      { name: "Executive Mercedes / BMW", price: "₹2,499 flat", seats: "4 Seats", luggage: "3 Bags" }
    ],
    image: "https://images.unsplash.com/photo-1506015391300-4802dc74de2e?q=80&w=800"
  },
  {
    id: "chauffeur-luxury-rental",
    serviceType: "luxury",
    name: "Chauffeur-Driven Luxury Car Rental",
    tagline: "Ultra-premium chauffeur-driven luxury sedans and flagship SUVs",
    description: "Experience royal luxury with our ultra-premium fleet including Rolls Royce, Mercedes Maybach, BMW 7-Series, Mercedes S-Class, and Audi A8 with trained elite suit-clad chauffeurs.",
    startingPrice: 18999,
    pricingUnit: "per package",
    features: [
      "Elite suit-clad trained professional chauffeurs",
      "Rolls Royce, Maybach, BMW 7-Series & Mercedes S-Class",
      "Complimentary premium refreshments & high-speed Wi-Fi",
      "VIP protocol & executive security transit available"
    ],
    vehicleTiers: [
      { name: "BMW 7 Series / Audi A8", price: "Starting ₹18,999", seats: "4 Seats", luggage: "3 Bags" },
      { name: "Mercedes Maybach S-Class", price: "Starting ₹39,999", seats: "4 Seats", luggage: "3 Bags" },
      { name: "Rolls Royce Ghost", price: "Starting ₹64,999", seats: "4 Seats", luggage: "3 Bags" }
    ],
    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=800"
  },
  {
    id: "wedding-car-rental",
    serviceType: "wedding",
    name: "Wedding Car Rental",
    tagline: "Exquisite luxury bridal cars and coordinated guest convoys",
    description: "Make your grand entrance in high style on your special day. Decorated luxury cars, vintage Rolls Royce, BMWs, Mercedes, and coordinated fleet management for guests and VIPs.",
    startingPrice: 7999,
    pricingUnit: "per event",
    features: [
      "Custom floral car decorations available",
      "Uniformed professional chauffeurs",
      "Vintage Rolls Royce & convertible options",
      "Guest transit coordination with luxury tempo travelers & buses"
    ],
    vehicleTiers: [
      { name: "Luxury Bridal Car (Mercedes S-Class / E-Class)", price: "From ₹9,999 / event", seats: "4 Seats", luggage: "Ample" },
      { name: "VIP Guest Convoys (Innova Crysta Fleet)", price: "Custom package", seats: "7 Seats each", luggage: "Ample" }
    ],
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800"
  },
  {
    id: "intercity-outstation-cabs",
    serviceType: "outstation_oneway",
    name: "Intercity Outstation Cabs",
    tagline: "Comfortable intercity one-way and round-trip journeys across India",
    description: "Enjoy verified, polite chauffeurs for your outstation travel. Pay only for one-way distance with zero dead-mileage charges or plan multi-day scenic road trips across 100+ cities.",
    startingPrice: 12,
    pricingUnit: "per km",
    features: [
      "Zero return fare on one-way journeys",
      "Doorstep pickup & drop in 100+ Indian cities",
      "GPS tracking & emergency SOS enabled",
      "Included driver allowance & toll transparency"
    ],
    vehicleTiers: [
      { name: "Sedan (Dzire / Etios)", price: "₹12 - ₹14 / km", seats: "4 Seats", luggage: "2 Bags" },
      { name: "SUV (Ertiga / Creta)", price: "₹16 - ₹18 / km", seats: "6 Seats", luggage: "4 Bags" },
      { name: "Premium SUV (Innova Crysta)", price: "₹20 - ₹24 / km", seats: "7 Seats", luggage: "5 Bags" }
    ],
    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=800"
  },
  {
    id: "corporate-cab-service",
    serviceType: "corporate",
    name: "Corporate Cab Service",
    tagline: "Seamless executive transportation and employee commute solutions",
    description: "Empower your business travel with centralized corporate invoicing, priority vehicle dispatch, executive sedans, and dedicated account support for seamless operations.",
    startingPrice: 2499,
    pricingUnit: "per day",
    features: [
      "Monthly consolidated tax billing & GST invoices",
      "Executive sedans (Camry, Mercedes, BMW)",
      "Dedicated corporate SLA and 24/7 concierge",
      "Custom employee shuttle fleets available"
    ],
    vehicleTiers: [
      { name: "Executive Sedan", price: "Custom Monthly Billing", seats: "4 Seats", luggage: "3 Bags" },
      { name: "Luxury Fleet (Audi / BMW)", price: "On-demand dispatch", seats: "4 Seats", luggage: "3 Bags" }
    ],
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=800"
  },
  {
    id: "hourly-cabs",
    serviceType: "local_hourly",
    name: "Hourly Cabs",
    tagline: "Dedicated cab and chauffeur at your disposal for city travel",
    description: "Need a car for client meetings, shopping sprees, or family visits? Book flexible hourly packages with unlimited stops and complete convenience within city limits.",
    startingPrice: 1199,
    pricingUnit: "per 4 hrs",
    features: [
      "Multiple stops allowed anywhere in city limits",
      "Available in 4hr/40km, 8hr/80km, 12hr/120km packages",
      "Chauffeur on standby throughout your trip",
      "Affordable extra km and hourly extension rates"
    ],
    vehicleTiers: [
      { name: "4 Hours / 40 KM Package", price: "Starting ₹1,199", seats: "4-6 Seats", luggage: "Flexible" },
      { name: "8 Hours / 80 KM Package", price: "Starting ₹2,199", seats: "4-6 Seats", luggage: "Flexible" },
      { name: "12 Hours / 120 KM Package", price: "Starting ₹2,999", seats: "4-6 Seats", luggage: "Flexible" }
    ],
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800"
  },
  {
    id: "private-group-van-rental",
    serviceType: "van_rental",
    name: "Private Group Van Rental",
    tagline: "Spacious luxury vans & tempo travelers for family and group tours",
    description: "Travel together in ultimate comfort. Premium Force Urbania, Tempo Travelers (12 to 26 seats), and Toyota VIP Commuters with reclining pushback seats, dual AC, and ample luggage space.",
    startingPrice: 3499,
    pricingUnit: "per day",
    features: [
      "Luxury pushback reclining seats with individual AC vents",
      "Force Urbania, Tempo Traveler (12, 17, 20 & 26 Seaters)",
      "Massive luggage capacity for group bags & equipment",
      "Experienced highway chauffeurs for outstation tours"
    ],
    vehicleTiers: [
      { name: "Toyota VIP Commuter (9-10 Pax)", price: "From ₹3,499 / day", seats: "9-10 Seats", luggage: "6 Bags" },
      { name: "Force Urbania Luxury (12-17 Pax)", price: "From ₹4,999 / day", seats: "12-17 Seats", luggage: "10+ Bags" },
      { name: "Executive Tempo Traveler (20-26 Pax)", price: "From ₹6,499 / day", seats: "20-26 Seats", luggage: "15+ Bags" }
    ],
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=800"
  },
  {
    id: "luxury-group-charter-coach",
    serviceType: "charter_coach",
    name: "Luxury Group Charter Coach",
    tagline: "Deluxe multi-axle Volvo & BharatBenz charter buses for large groups",
    description: "Premium large-scale group transit for weddings, corporate offsites, school/college tours, and pilgrimages. Fleet includes 35 to 55-seater Volvo, Scania, and BharatBenz coaches.",
    startingPrice: 18500,
    pricingUnit: "per day",
    features: [
      "Volvo 9600 / BharatBenz multi-axle luxury air suspension coaches",
      "Seating capacity from 35, 40, 45, 50 to 55 passengers",
      "On-board charging ports, LED screens, and panoramic windows",
      "Professional 2-driver crew for long-distance highway routes"
    ],
    vehicleTiers: [
      { name: "Mini Coach (30-35 Seater)", price: "From ₹18,500 / day", seats: "35 Seats", luggage: "15+ Large" },
      { name: "Luxury Coach (40-45 Seater)", price: "From ₹23,500 / day", seats: "45 Seats", luggage: "20+ Large" },
      { name: "Volvo Multi-Axle (52-55 Seater)", price: "From ₹28,500 / day", seats: "55 Seats", luggage: "30+ Large" }
    ],
    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=800"
  }
];

const Services = () => {
  const { currency, setBookingDraft } = useAppContext();
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState("all");

  // Display all 8 official GoRido services
  const displayServices = fallbackServices;

  const handleBookService = (service) => {
    const serviceType = service.serviceType || "outstation_oneway";
    setBookingDraft(prev => ({ ...prev, serviceType }));
    navigate(`/booking?serviceType=${serviceType}`);
    window.scrollTo(0, 0);
  };

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "provider": {
      "@type": "Organization",
      "name": "GoRido Car Rental & Mobility",
      "url": "https://gorido.com"
    },
    "serviceType": "Car Rental, Outstation Cabs, Airport Transfers, Hourly City Rentals",
    "areaServed": "All major metropolitan areas",
    "description": "Premier car rental, outstation taxi, and airport transfer services with transparent dynamic pricing."
  };

  return (
    <MotionMain initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }} className="bg-light/30">
      <SEO
        title="Mobility Services & Transparent Pricing"
        description="Explore GoRido's full range of car rental services: Premium Airport Transfers, Chauffeur-Driven Luxury, Wedding Car Rentals, Intercity Outstation Cabs, Corporate Cabs, Hourly Cabs, Private Group Vans, and Luxury Charter Coaches."
        schema={schema}
      />

      {/* Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-light to-transparent py-16 md:py-24">
        <div className="px-6 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto text-center">
          <MotionDiv initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider">
              GoRido Mobility Solutions
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-4 tracking-tight">
              Services Tailored for <span className="text-primary">Every Journey</span>
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto mt-4 text-base sm:text-lg leading-relaxed">
              Explore our 8 specialized mobility services — from airport transfers and outstation journeys to executive luxury, wedding convoys, group vans, and luxury charter coaches.
            </p>
          </MotionDiv>
        </div>
      </section>

      {/* Services List Section */}
      <section className="px-6 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto py-12 md:py-16">
        <div className="space-y-16">
          {displayServices.map((service, index) => {
            const isReversed = index % 2 === 1;
            const features = service.features || [
              "Verified Professional Chauffeur",
              "Transparent Per-KM Fare Breakdown",
              "24/7 Customer Support & GPS",
              "Sanitized Air-Conditioned Fleet"
            ];
            const startingPrice = service.startingPrice || 12;
            const pricingUnit = service.pricingUnit || "per km";

            return (
              <MotionSection
                id={service.id}
                key={service.id || service.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-borderColor/70 shadow-sm ${
                  isReversed ? 'lg:grid-flow-dense' : ''
                }`}
              >
                {/* Image Section */}
                <div className={`lg:col-span-5 ${isReversed ? 'lg:col-start-8' : ''}`}>
                  <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-light shadow-inner group">
                    <img
                      src={service.image || "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=800"}
                      alt={service.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-4 left-4 bg-primary text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-md">
                      Starting {currency}{startingPrice} {pricingUnit}
                    </div>
                  </div>
                </div>

                {/* Details Section */}
                <div className={`lg:col-span-7 ${isReversed ? 'lg:col-start-1' : ''}`}>
                  <div className="flex items-center gap-2 text-primary font-semibold text-xs tracking-wider uppercase">
                    <span>GoRido Feature Service</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-2">
                    {service.name}
                  </h2>
                  <p className="text-primary font-medium text-sm sm:text-base mt-1">
                    {service.tagline || "Dependable, transparent, and built around your schedule."}
                  </p>
                  <p className="text-gray-600 text-sm sm:text-base leading-relaxed mt-4">
                    {service.description}
                  </p>

                  {/* Feature Bullets */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6 pt-6 border-t border-borderColor/60">
                    {features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2 text-sm text-gray-700">
                        <span className="flex-shrink-0 w-5 h-5 rounded-full bg-green-50 text-green-600 flex items-center justify-center font-bold text-xs mt-0.5">
                          ✓
                        </span>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-4 mt-8 pt-4">
                    <button
                      onClick={() => handleBookService(service)}
                      className="px-6 py-3 bg-primary hover:bg-primary-dull text-white text-sm font-semibold rounded-xl transition shadow-md hover:shadow-lg cursor-pointer"
                    >
                      Book {service.name}
                    </button>
                    <Link
                      to="/cars"
                      className="px-6 py-3 border border-borderColor hover:border-primary text-gray-700 hover:text-primary text-sm font-semibold rounded-xl transition cursor-pointer"
                    >
                      View Eligible Fleet
                    </Link>
                  </div>
                </div>
              </MotionSection>
            );
          })}
        </div>
      </section>

      {/* Dynamic Pricing Highlights */}
      <section className="bg-white py-16 md:py-20 border-y border-borderColor/60">
        <div className="px-6 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto">
            <span className="text-primary text-xs font-semibold tracking-widest uppercase">
              Dynamic Pricing Engine
            </span>
            <h2 className="text-3xl font-bold text-gray-900 mt-2">
              Transparent, Real-Time Fare Calculations
            </h2>
            <p className="text-gray-600 mt-3 text-sm sm:text-base">
              Say goodbye to surprise surge fees and hidden charges. Our dynamic pricing engine calculates your exact fare instantly based on vehicle tier, distance, package hours, and driver allowance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="p-6 rounded-2xl border border-borderColor/80 bg-light/30">
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center text-xl font-bold mb-4">
                01
              </div>
              <h3 className="text-lg font-bold text-gray-900">Per-KM Distance Rate</h3>
              <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                Clear per-kilometer tariffs starting from ₹11/km for hatchbacks, ₹13/km for sedans, and ₹18/km for luxury SUVs. Zero return fare on one-way trips.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-borderColor/80 bg-light/30">
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center text-xl font-bold mb-4">
                02
              </div>
              <h3 className="text-lg font-bold text-gray-900">Included Distance & Hours</h3>
              <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                Local hourly packages include 40km, 80km, or 120km upfront. Outstation round-trips calculate on a fair 250km/day allowance.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-borderColor/80 bg-light/30">
              <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center text-xl font-bold mb-4">
                03
              </div>
              <h3 className="text-lg font-bold text-gray-900">GST & Promo Inclusions</h3>
              <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                Government GST tax (5%) is transparently itemized with official tax invoices, and promotional promo codes apply instant discounts at checkout.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <Link
              to="/booking"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-primary hover:bg-primary-dull text-white font-semibold rounded-xl transition shadow-lg"
            >
              Try Dynamic Price Calculator ➔
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto py-16">
        <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-12 md:p-16 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="max-w-xl">
            <span className="text-white/80 text-xs font-bold uppercase tracking-wider">Custom Business Travel</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-2 leading-tight">Need a custom corporate or event fleet package?</h2>
            <p className="text-white/80 text-sm sm:text-base mt-4 leading-relaxed">
              Contact our mobility specialists for monthly contracts, dedicated account managers, and custom luxury convoys.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 shrink-0">
            <Link
              to="/contact"
              className="px-8 py-3.5 bg-white text-primary hover:bg-gray-100 font-semibold rounded-xl text-center transition shadow"
            >
              Get Custom Quote
            </Link>
            <Link
              to="/booking"
              className="px-8 py-3.5 bg-primary-dull border border-white/30 hover:bg-blue-800 text-white font-semibold rounded-xl text-center transition"
            >
              Instant Booking
            </Link>
          </div>
        </div>
      </section>
    </MotionMain>
  );
};

export default Services;
