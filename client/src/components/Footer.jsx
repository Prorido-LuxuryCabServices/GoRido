import React, { useState } from "react";
import { assets } from "../assets/assets";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { routesFrom, cityName } from "../data/routeCatalog";
import { trackContactClick } from "../utils/analytics";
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

// More routes for visitors and search engines: from each big city, a spread of 4 trips between 100 and 500 km
const FOOTER_ORIGINS = ['delhi', 'mumbai', 'bengaluru', 'chennai', 'hyderabad', 'pune', 'jaipur', 'chandigarh', 'ahmedabad', 'kolkata', 'lucknow', 'dehradun'];
const spreadRoutes = FOOTER_ORIGINS.flatMap((from) => {
  const list = routesFrom(from).filter((r) => r.km >= 100 && r.km <= 500);
  const step = Math.max(1, Math.floor(list.length / 4));
  return [0, 1, 2, 3].map((i) => list[i * step]).filter(Boolean).map((r) => ({
    name: `${cityName(r.from)} to ${cityName(r.to)} Cabs`,
    slug: r.slug,
  }));
});
const footerRoutes = [...popularRoutes, ...spreadRoutes].filter((r, i, all) => all.findIndex((x) => x.slug === r.slug) === i);

const scrollToTop = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const Footer = () => {
  const [showAllRoutes, setShowAllRoutes] = useState(false);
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
                Outstation round trips, airport cabs and hourly rentals with a verified driver. See the full fare before you book.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
              <Link
                to="/booking"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-semibold text-sm shadow-lg shadow-blue-600/30 transition-all duration-200 flex items-center gap-2 hover:scale-[1.02]"
              >
                <span>Book a cab</span>
                <ArrowRight size={16} />
              </Link>
              <a
                href="https://api.whatsapp.com/send?phone=919873041678&text=Hi%20GoRido%2C%20I%20would%20like%20to%20inquire%20about%20booking%20a%20cab."
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition flex items-center gap-2 shadow-lg shadow-emerald-600/20 hover:scale-[1.02]"
              >
                <MessageCircle size={15} />
                <span>WhatsApp</span>
              </a>
              <Link
                to="/contact"
                className="px-5 py-3 rounded-xl bg-slate-900/90 hover:bg-slate-800 border border-slate-700 text-slate-200 font-semibold text-sm transition flex items-center gap-2 hover:border-slate-600"
              >
                <Mail size={15} className="text-emerald-400" />
                <span>Contact us</span>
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
              className="inline-flex items-center gap-2.5 group"
            >
              <img
                src={assets.logoWhite || assets.logo}
                alt="GoRido Premium Cabs"
                width="130"
                height="36"
                className="h-8 sm:h-9 w-auto object-contain"
              />
            </Link>

            <p className="text-slate-400 text-sm leading-relaxed max-w-sm">
              Cabs with a verified driver for outstation round trips, airport runs and hourly city use, at a transparent per-km fare.
            </p>

            {/* Trust Micro-Badges */}
            <div className="space-y-2 pt-1">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <ShieldCheck size={15} className="text-blue-400 shrink-0" />
                <span>Commercial Tourist Cabs & GST Invoices</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <Clock size={15} className="text-emerald-400 shrink-0" />
                <span>Fare breakup before you pay</span>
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
                  { name: "LinkedIn", logo: assets.linkedin_logo, url: "https://www.linkedin.com/in/gorido/" },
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

          {/* Column 2: Services & Tariffs (Col 2) */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
              <span>Services</span>
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link to="/services" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>All Tariffs & Plans</span>
                </Link>
              </li>
              <li>
                <Link to="/services/airport-cab-transfer" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Airport Transfers</span>
                </Link>
              </li>
              <li>
                <Link to="/services/intercity-outstation-cabs" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Outstation Cabs</span>
                </Link>
              </li>
              <li>
                <Link to="/services/hourly-city-cabs" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Hourly City Rental</span>
                </Link>
              </li>
              <li>
                <Link to="/services/wedding-car-rental" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Wedding Car Rental</span>
                </Link>
              </li>
              <li>
                <Link to="/services/private-group-van-rental" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Group Van Rental</span>
                </Link>
              </li>
              <li>
                <Link to="/services/luxury-group-charter-coach" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Charter Coaches</span>
                </Link>
              </li>
              <li>
                <Link to="/cars" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Fleet Showcase</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Coverage (Airports & Cities) (Col 2) */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500"></span>
              <span>Coverage</span>
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link
                  to="/airports"
                  className="text-blue-400 hover:text-blue-300 font-semibold transition flex items-center gap-1"
                >
                  <PlaneTakeoff size={13} className="text-blue-400 shrink-0" />
                  <span>All 100 airports</span>
                </Link>
              </li>
              <li>
                <Link to="/our-presence" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Cities we serve</span>
                </Link>
              </li>
              <li>
                <Link to="/airports/del" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Delhi airport (DEL)</span>
                </Link>
              </li>
              <li>
                <Link to="/airports/bom" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Mumbai airport (BOM)</span>
                </Link>
              </li>
              <li>
                <Link to="/airports/blr" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Bengaluru airport (BLR)</span>
                </Link>
              </li>
              <li>
                <Link to="/airports/ded" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Dehradun airport (DED)</span>
                </Link>
              </li>
              <li>
                <Link to="/our-presence#cities-by-state" className="hover:text-white transition flex items-center gap-1">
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
                  className="text-white hover:text-blue-400 font-medium transition flex items-center gap-1"
                >
                  <ChevronRight size={13} className="text-blue-500" />
                  <span>Business Enquiry</span>
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>About GoRido</span>
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Travel Blog & Guides</span>
                </Link>
              </li>
              <li>
                <Link to="/partner-with-us" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Partner with Us (Vendors)</span>
                </Link>
              </li>
              <li>
                <Link to="/careers" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Careers</span>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 bg-emerald-500/20 text-emerald-400 rounded-md ml-1">Hiring</span>
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Help Center & FAQ</span>
                </Link>
              </li>
              <li>
                <Link to="/pay" className="hover:text-white transition flex items-center gap-1">
                  <ChevronRight size={13} className="text-slate-600" />
                  <span>Online Payment</span>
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
                  onClick={() => trackContactClick({ channel: 'whatsapp', location: 'footer' })}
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
              className="text-xs text-blue-400 hover:text-blue-300 font-semibold inline-flex items-center gap-1"
            >
              <span>Explore All Intercity Routes</span>
              <ArrowRight size={12} />
            </Link>
          </div>
          <div className="flex flex-wrap gap-2">
            {footerRoutes.map((route, i) => (
              <Link
                key={route.slug}
                to={`/route/${route.slug}`}
                className={`${!showAllRoutes && i >= 16 ? 'hidden sm:inline-block ' : ''}px-3 py-2 sm:py-1.5 rounded-lg bg-slate-900/80 border border-slate-800/80 hover:border-blue-500/50 hover:bg-slate-900 text-xs text-slate-300 hover:text-white transition-all duration-150`}
              >
                {route.name}
              </Link>
            ))}
          </div>
          {!showAllRoutes && footerRoutes.length > 16 && (
            <button
              type="button"
              onClick={() => setShowAllRoutes(true)}
              className="sm:hidden mt-3 px-4 py-2 rounded-lg border border-slate-700 text-xs font-semibold text-blue-300"
            >
              Show all {footerRoutes.length} routes
            </button>
          )}
        </motion.div>

        {/* Bottom Bar: Security Badges, Legal Links, Copyright */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-slate-400">
          {/* Copyright */}
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <span>© {new Date().getFullYear()} GoRido Premium Cabs</span>
            <span className="hidden sm:inline text-slate-700">•</span>
            <span className="text-slate-400">All rights reserved.</span>
          </div>

          {/* Legal Links */}
          <ul className="flex flex-wrap items-center justify-center gap-4 text-slate-400">
            <li>
              <Link to="/privacy-policy" className="hover:text-white transition">
                Privacy Policy
              </Link>
            </li>
            <li className="text-slate-700">•</li>
            <li>
              <Link to="/terms-of-service" className="hover:text-white transition">
                Terms of Service
              </Link>
            </li>
            <li className="text-slate-700">•</li>
            <li>
              <Link to="/cancellation-refund" className="hover:text-white transition">
                Cancellation &amp; Refund Policy
              </Link>
            </li>
          </ul>

          {/* Security & Payment Badges */}
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-[11px] text-slate-300">
            <div className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800">
              <Lock size={12} className="text-emerald-400" />
              <span>256-Bit SSL Encrypted</span>
            </div>
            <Link
              to="/pay"
              className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 font-semibold tracking-wider text-slate-300 hover:text-white hover:border-blue-500/50 transition text-center"
            >
              UPI • CARDS • NETBANKING
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
