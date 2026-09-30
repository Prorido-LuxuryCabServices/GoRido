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
  MessageCircle,
} from "lucide-react";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay },
});

// Links go to the route pages (good for visitors and for search engines); all exist in routeCatalog
const popularRoutes = [
  { name: "Delhi to Agra Cabs", slug: "delhi-to-agra-cab" },
  { name: "Delhi to Jaipur Cabs", slug: "delhi-to-jaipur-cab" },
  { name: "Delhi to Dehradun Cabs", slug: "delhi-to-dehradun-cab" },
  { name: "Mumbai to Pune Cabs", slug: "mumbai-to-pune-cab" },
  { name: "Mumbai to Shirdi Cabs", slug: "mumbai-to-shirdi-cab" },
  { name: "Bangalore to Mysore Cabs", slug: "bangalore-to-mysore-cab" },
  { name: "Bangalore to Ooty Cabs", slug: "bengaluru-to-ooty-cab" },
  { name: "Chandigarh to Shimla Cabs", slug: "chandigarh-to-shimla-cab" },
  { name: "Chennai to Pondicherry Cabs", slug: "chennai-to-puducherry-cab" },
  { name: "Hyderabad to Vijayawada Cabs", slug: "hyderabad-to-vijayawada-cab" },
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
                <span>Cabs with Driver · 100+ Cities</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Ready for your next journey across 100+ cities?
              </h3>
              <p className="text-sm text-slate-300 max-w-xl">
                Book verified driver-driven airport transfers, intercity outstation cabs, and hourly rentals with transparent upfront fares.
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
                href="https://api.whatsapp.com/send?phone=919873041678&text=Hi%20GoRido%2C%20I%20would%20like%20to%20inquire%20about%20booking%20a%20cab."
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition flex items-center gap-2 shadow-lg shadow-emerald-600/20 hover:scale-[1.02]"
              >
                <MessageCircle size={15} />
                <span>WhatsApp Desk</span>
              </a>
              <Link
                to="/contact"
                className="px-5 py-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-sm transition flex items-center gap-2 hover:border-slate-600"
              >
                <Phone size={15} className="text-emerald-400" />
                <span>Contact Us</span>
              </Link>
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
              <img
                src={assets.logoWhite || assets.logo}
                alt="GoRido Premium Cabs"
                className="h-8 sm:h-9 w-auto object-contain"
              />
            </Link>

            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              India&apos;s trusted cab platform with verified drivers for intercity travel, airport transfers, and local hourly rentals across major cities with honesty, integrity, and on-time service.
            </p>

            {/* Trust Micro-Badges */}
            <div className="space-y-2 pt-1">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <ShieldCheck size={15} className="text-blue-400 shrink-0" />
                <span>Commercial Tourist Cabs & GST Invoices</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <Clock size={15} className="text-emerald-400 shrink-0" />
                <span>15-min Complimentary Wait Time at Pickups</span>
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
                  <span>Outstation Cabs</span>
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
                  <span>Airports (100 Hubs)</span>
                </Link>
              </li>
              <li>
                <Link to="/our-presence" target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Cities (100 Hubs)</span>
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
                <Link to="/our-presence#cities-by-state" target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-1">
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
                <Link to="/about" target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>About GoRido</span>
                </Link>
              </li>
              <li>
                <Link to="/blog" target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Travel Blog & Guides</span>
                </Link>
              </li>
              <li>
                <Link to="/business-enquiry" target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Business Enquiry</span>
                </Link>
              </li>
              <li>
                <Link to="/faq" target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Help Center & FAQ</span>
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
              <div className="flex items-center gap-2.5">
                <Phone size={15} className="text-emerald-400 shrink-0" />
                <a
                  href="https://api.whatsapp.com/send?phone=919873041678&text=Hi%20GoRido%2C%20I%20need%20help%20with%20a%20cab%20booking."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-200 hover:text-white font-semibold transition"
                >
                  Chat on WhatsApp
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
              to="/our-presence#cities-by-state"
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
                to={`/route/${route.slug}`}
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
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-[11px] text-slate-300">
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800">
              <Lock size={12} className="text-emerald-400" />
              <span>256-Bit SSL Encrypted</span>
            </div>
            <div className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 font-semibold tracking-wider text-slate-300 text-center">
              UPI • CARDS • NETBANKING
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
