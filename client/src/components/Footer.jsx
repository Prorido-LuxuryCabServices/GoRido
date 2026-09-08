import React from "react";
import { assets } from "../assets/assets";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  Mail,
  ArrowRight,
  PlaneTakeoff,
  ShieldCheck,
  Clock,
  Sparkles,
  Lock,
  ChevronRight,
  Headphones,
} from "lucide-react";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay },
});

const popularRoutes = [
  { name: "Delhi to Agra Cabs", from: "Delhi", to: "Agra" },
  { name: "Delhi to Jaipur Cabs", from: "Delhi", to: "Jaipur" },
  { name: "Delhi to Dehradun Cabs", from: "Delhi", to: "Dehradun" },
  { name: "Mumbai to Pune Cabs", from: "Mumbai", to: "Pune" },
  { name: "Mumbai to Shirdi Cabs", from: "Mumbai", to: "Shirdi" },
  { name: "Bangalore to Mysore Cabs", from: "Bangalore", to: "Mysore" },
  { name: "Bangalore to Coorg Cabs", from: "Bangalore", to: "Coorg" },
  { name: "Chandigarh to Shimla Cabs", from: "Chandigarh", to: "Shimla" },
  { name: "Chennai to Pondicherry Cabs", from: "Chennai", to: "Pondicherry" },
  { name: "Hyderabad to Vijayawada Cabs", from: "Hyderabad", to: "Vijayawada" },
];

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800/80 pt-16 pb-24 md:pb-12 text-sm relative overflow-hidden">
      {/* Subtle Background Glow Elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-indigo-600/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 max-w-7xl mx-auto">
        {/* Pre-Footer Action Banner */}
        <motion.div
          {...fadeUp(0)}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-blue-950/70 via-slate-900 to-indigo-950/80 border border-slate-800 p-6 sm:p-8 mb-16 shadow-2xl backdrop-blur-sm"
        >
          <div className="absolute top-0 right-0 w-80 h-full bg-gradient-to-l from-blue-600/10 to-transparent pointer-events-none" />
          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold">
                <Sparkles size={13} className="text-blue-400" />
                <span>Pan-India Executive Mobility</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Ready for your next journey across 32+ cities?
              </h3>
              <p className="text-sm text-slate-300 max-w-xl">
                Book verified chauffeur-driven airport transfers, intercity outstation cabs, and hourly rentals with guaranteed upfront fares.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <Link
                to="/booking"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-lg shadow-blue-600/30 transition-all duration-200 flex items-center gap-2 hover:scale-[1.02]"
              >
                <span>Book Instant Ride</span>
                <ArrowRight size={16} />
              </Link>
              <a
                href="tel:+919873041678"
                className="px-5 py-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-sm transition flex items-center gap-2 hover:border-slate-600"
              >
                <Phone size={15} className="text-emerald-400" />
                <span>+91 9873041678</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* 5-Column Navigation Grid */}
        <motion.div
          {...fadeUp(0.1)}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-14 border-b border-slate-800/80"
        >
          {/* Column 1: Brand, Trust Badges, Socials (Col 4) */}
          <div className="lg:col-span-4 space-y-5">
            <Link
              to="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 group"
            >
              {/* Crisp SVG Logo adapted for dark theme */}
              <svg width="150" height="38" viewBox="0 0 165 42" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="2" y="5" width="34" height="32" rx="10" fill="url(#goridoGradDark)"/>
                <path d="M9 22L13 14H25L29 22H9Z" fill="white" fillOpacity="0.2" stroke="white" strokeWidth="1.8" strokeLinejoin="round"/>
                <path d="M8 22H30V26C30 26.6 29.6 27 29 27H9C8.4 27 8 26.6 8 26V22Z" fill="white"/>
                <circle cx="13" cy="24.5" r="1.5" fill="#2563EB"/>
                <circle cx="25" cy="24.5" r="1.5" fill="#2563EB"/>
                <rect x="15" y="16" width="8" height="4" rx="1" fill="white" fillOpacity="0.9"/>
                <text x="44" y="29" fontFamily="'Plus Jakarta Sans', Inter, -apple-system, sans-serif" fontSize="25" fontWeight="900" letterSpacing="-0.8">
                  <tspan fill="#FFFFFF">Go</tspan><tspan fill="#60A5FA">Rido</tspan>
                </text>
                <circle cx="152" cy="25" r="3.5" fill="#60A5FA"/>
                <defs>
                  <linearGradient id="goridoGradDark" x1="2" y1="5" x2="36" y2="37" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#3B82F6"/>
                    <stop offset="1" stopColor="#1D4ED8"/>
                  </linearGradient>
                </defs>
              </svg>
            </Link>

            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              India&apos;s premier intercity chauffeur car rental platform. Guaranteed upfront fares, flight tracking, and verified chauffeurs across 32+ cities and 33 airport hubs.
            </p>

            {/* Trust Micro-Badges */}
            <div className="space-y-2 pt-1">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <ShieldCheck size={15} className="text-blue-400 shrink-0" />
                <span>100% GST Invoicing & Corporate Compliant</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <Clock size={15} className="text-emerald-400 shrink-0" />
                <span>Free 60-min Airport Flight Delay Buffer</span>
              </div>
            </div>

            {/* Social Channel Icons */}
            <div className="pt-2">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-3">
                Connect With Us
              </span>
              <div className="flex items-center gap-2.5">
                {[
                  { name: "Facebook", logo: assets.facebook_logo, url: "https://www.facebook.com/rajshekharsocial/" },
                  { name: "Instagram", logo: assets.instagram_logo, url: "https://www.instagram.com/gorido_car_rental/" },
                  { name: "X (Twitter)", logo: assets.twitter_logo, url: "https://x.com/GoRidoCarRental" },
                  { name: "Email Support", logo: assets.gmail_logo, url: "mailto:cs@gorido.in" },
                ].map((item, i) => (
                  <a
                    key={i}
                    href={item.url}
                    target={item.url.startsWith("http") ? "_blank" : undefined}
                    rel={item.url.startsWith("http") ? "noopener noreferrer" : undefined}
                    aria-label={item.name}
                    className="w-9 h-9 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center hover:border-blue-500/60 hover:bg-blue-600/10 transition-all duration-200 group"
                  >
                    <img
                      src={item.logo}
                      className="w-4 h-4 opacity-75 group-hover:opacity-100 group-hover:scale-110 transition duration-200"
                      alt={item.name}
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Mobility Services & Tariffs (Col 2) */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
              <span>Services</span>
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/services" target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>All Tariffs & Plans</span>
                </Link>
              </li>
              <li>
                <Link to="/services/airport-cab-transfer" target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Airport Transfers</span>
                </Link>
              </li>
              <li>
                <Link to="/services/intercity-outstation-cabs" target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Outstation One-Way</span>
                </Link>
              </li>
              <li>
                <Link to="/services/hourly-city-cabs" target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Hourly City Rental</span>
                </Link>
              </li>
              <li>
                <Link to="/services/wedding-car-rental" target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Wedding Car Rental</span>
                </Link>
              </li>
              <li>
                <Link to="/services/private-group-van-rental" target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Group Van Rental</span>
                </Link>
              </li>
              <li>
                <Link to="/services/luxury-group-charter-coach" target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Charter Coaches</span>
                </Link>
              </li>
              <li>
                <Link to="/cars" target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Fleet Showcase</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Pan-India Coverage (Airports & Cities) (Col 2) */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
              <span>Coverage</span>
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link
                  to="/airports"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 font-semibold transition flex items-center gap-1"
                >
                  <PlaneTakeoff size={13} className="text-blue-400 shrink-0" />
                  <span>Airports (33 Hubs)</span>
                </Link>
              </li>
              <li>
                <Link to="/our-presence" target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Cities (32 Metros)</span>
                </Link>
              </li>
              <li>
                <Link to="/airports" target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Delhi IGI (DEL)</span>
                </Link>
              </li>
              <li>
                <Link to="/airports" target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Mumbai CSMIA (BOM)</span>
                </Link>
              </li>
              <li>
                <Link to="/airports" target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Bangalore KIA (BLR)</span>
                </Link>
              </li>
              <li>
                <Link to="/airports" target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Dehradun Jolly (DED)</span>
                </Link>
              </li>
              <li>
                <Link to="/directory" target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Intercity Routes</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Partners & Corporate (Col 2) */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
              <span>Partners</span>
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link
                  to="/business-enquiry"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-blue-400 font-medium transition flex items-center gap-1"
                >
                  <ChevronRight size={13} className="text-blue-500" />
                  <span>Business Enquiry</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/partner-with-us"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-emerald-400 font-medium transition flex items-center gap-1"
                >
                  <ChevronRight size={13} className="text-emerald-500" />
                  <span>Partner With Us</span>
                </Link>
              </li>
              <li>
                <Link
                  to="/influencers"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-purple-400 font-medium transition flex items-center gap-1"
                >
                  <ChevronRight size={13} className="text-purple-500" />
                  <span>Creator Program</span>
                </Link>
              </li>
              <li>
                <Link to="/blog" target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Travel Blog & Guides</span>
                </Link>
              </li>
              <li>
                <Link to="/about" target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>About GoRido</span>
                </Link>
              </li>
              <li>
                <Link to="/faq" target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Help Center & FAQ</span>
                </Link>
              </li>
              <li>
                <Link to="/owner-access-request" target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Fleet Owner Portal</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 5: 24/7 Helpline & Contact (Col 2) */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xs font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500"></span>
              <span>24/7 Support</span>
            </h2>

            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="text-blue-400 shrink-0 mt-0.5" />
                <span className="leading-relaxed text-slate-400">
                  A202 Maxvel Residency, Sahastradhara Road, Dehradun, Uttarakhand 248001
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone size={15} className="text-emerald-400 shrink-0" />
                <a
                  href="tel:+919873041678"
                  className="text-slate-200 hover:text-white font-semibold transition"
                >
                  +91 9873041678
                </a>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail size={15} className="text-blue-400 shrink-0" />
                <a
                  href="mailto:cs@gorido.in"
                  className="text-slate-200 hover:text-white font-semibold transition"
                >
                  cs@gorido.in
                </a>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/contact"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 px-3 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-200 text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition"
              >
                <Headphones size={13} className="text-blue-400" />
                <span>Contact Help Desk</span>
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Popular Intercity Routes Section */}
        <motion.div {...fadeUp(0.15)} className="py-8 border-b border-slate-800/80">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <span className="text-xs font-bold text-white uppercase tracking-wider">
              Popular Intercity Routes
            </span>
            <Link
              to="/directory"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-blue-400 hover:text-blue-300 font-semibold inline-flex items-center gap-1"
            >
              <span>Explore All Intercity Routes</span>
              <ArrowRight size={12} />
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {popularRoutes.map((route, i) => (
              <Link
                key={i}
                to={`/booking?pickup=${encodeURIComponent(route.from)}&destination=${encodeURIComponent(route.to)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800/80 hover:border-blue-500/50 hover:bg-slate-900 text-xs text-slate-300 hover:text-white transition-all duration-150"
              >
                {route.name}
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Bottom Bar: Security Badges, Legal Links, Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-400">
          {/* Copyright */}
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <span>© {new Date().getFullYear()} GoRido Mobility Inc.</span>
            <span className="hidden sm:inline text-slate-700">•</span>
            <span className="text-slate-400">All rights reserved.</span>
          </div>

          {/* Legal Links */}
          <ul className="flex flex-wrap items-center justify-center gap-4 text-slate-400">
            <li>
              <Link to="/privacy-policy" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
                Privacy Policy
              </Link>
            </li>
            <li className="text-slate-700">•</li>
            <li>
              <Link to="/terms-of-service" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
                Terms of Service
              </Link>
            </li>
            <li className="text-slate-700">•</li>
            <li>
              <Link to="/cancellation-refund" target="_blank" rel="noopener noreferrer" className="hover:text-white transition">
                Cancellation &amp; Refund SLA
              </Link>
            </li>
          </ul>

          {/* Security & Payment Badges */}
          <div className="flex items-center gap-3 text-[11px] text-slate-300">
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800">
              <Lock size={12} className="text-emerald-400" />
              <span>256-Bit SSL Encrypted</span>
            </div>
            <div className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 font-semibold tracking-wider text-slate-300">
              UPI • CARDS • NETBANKING
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
