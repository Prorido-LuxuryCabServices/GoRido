import React from "react";
import { assets } from "../assets/assets";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { MapPin, Building2, Phone, Mail, ArrowRight } from "lucide-react";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay },
});

const Footer = () => {
  return (
    <footer className="bg-white border-t border-borderColor/70 pt-16 pb-24 md:pb-8 text-sm text-gray-500">
      <div className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto">
        <motion.div
          {...fadeUp(0)}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-borderColor/60"
        >
          {/* Brand Col (Col 4) */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              onClick={() => {
                if (window.location.pathname === '/' || window.location.pathname === '') {
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }
              }}
              className="inline-block mb-4"
            >
              <img
                src={assets.logo}
                alt="GoRido"
                className="h-10 w-auto"
              />
            </Link>

            <p className="text-gray-600 text-sm leading-relaxed max-w-sm">
              GoRido is a premier intercity car rental and mobility platform offering outstation one-way cabs, airport transfers, and hourly city rentals with transparent dynamic pricing.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3 mt-6">
              {[
                { name: "Facebook", logo: assets.facebook_logo, url: "https://www.facebook.com/rajshekharsocial/" },
                { name: "Instagram", logo: assets.instagram_logo, url: "https://www.instagram.com/gorido_car_rental/" },
                { name: "X (Twitter)", logo: assets.twitter_logo, url: "https://x.com/GoRidoCarRental" },
                { name: "Email", logo: assets.gmail_logo, url: "mailto:cs@gorido.in" },
              ].map((item, i) => (
                <a
                  key={i}
                  href={item.url}
                  target={item.url.startsWith("http") ? "_blank" : undefined}
                  rel={item.url.startsWith("http") ? "noopener noreferrer" : undefined}
                  aria-label={item.name}
                  className="w-9 h-9 rounded-full bg-light border border-borderColor flex items-center justify-center hover:border-primary hover:bg-primary/10 transition"
                >
                  <img src={item.logo} className="w-4 h-4 opacity-70 hover:opacity-100 transition" alt={item.name} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links (Col 2) */}
          <div className="lg:col-span-2 sm:col-span-1">
            <h2 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
              Mobility Services
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm text-gray-600">
              <li><Link className="hover:text-primary transition" to="/services">All Services & Tariffs</Link></li>
              <li><Link className="hover:text-primary transition" to="/our-presence">Our Presence (32 Cities)</Link></li>
              <li><Link className="hover:text-primary transition" to="/services/airport-cab-transfer">Airport Transfers</Link></li>
              <li><Link className="hover:text-primary transition" to="/airports">Pan-India Airports (33 Hubs)</Link></li>
              <li><Link className="hover:text-primary transition" to="/services/intercity-outstation-cabs">Outstation Cabs</Link></li>
              <li><Link className="hover:text-primary transition" to="/services/hourly-city-cabs">Hourly City Rentals</Link></li>
              <li><Link className="hover:text-primary transition" to="/services/wedding-car-rental">Wedding Car Rental</Link></li>
              <li><Link className="hover:text-primary transition" to="/services/private-group-van-rental">Group Van Rental</Link></li>
              <li><Link className="hover:text-primary transition" to="/services/luxury-group-charter-coach">Charter Coaches</Link></li>
            </ul>
          </div>

          {/* Resources & Legal (Col 3) */}
          <div className="lg:col-span-3 sm:col-span-1">
            <h2 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
              Legal & Support
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm text-gray-600">
              <li><Link className="hover:text-primary transition" to="/faq">Help Center & FAQs</Link></li>
              <li><Link className="hover:text-primary transition" to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link className="hover:text-primary transition" to="/terms-of-service">Terms of Service</Link></li>
              <li><Link className="hover:text-primary transition" to="/cancellation-refund">Cancellation & Refund</Link></li>
              <li><Link className="hover:text-primary transition" to="/blog">Travel Blog</Link></li>
            </ul>
          </div>

          {/* Contact (Col 3) */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-bold text-gray-900 uppercase tracking-wider">
              24/7 Helpline
            </h2>
            <ul className="mt-4 flex flex-col gap-2.5 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <MapPin size={15} className="text-primary shrink-0 mt-0.5" />
                <span>A202 Maxvel Residency, Sahastradhara Road</span>
              </li>
              <li className="flex items-start gap-2">
                <Building2 size={15} className="text-primary shrink-0 mt-0.5" />
                <span>Dehradun, Uttarakhand 248001</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={15} className="text-primary shrink-0" />
                <a href="tel:+919873041678" className="hover:text-primary transition">+91 9873041678</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={15} className="text-primary shrink-0" />
                <a href="mailto:cs@gorido.in" className="hover:text-primary transition">cs@gorido.in</a>
              </li>
              <li className="pt-2">
                <Link
                  to="/booking"
                  className="inline-flex items-center gap-1 text-xs font-bold text-primary hover:underline"
                >
                  <span>Book Instant Ride</span>
                  <ArrowRight size={12} />
                </Link>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Bottom Copyright */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between pt-8 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} GoRido Mobility Inc. All rights reserved.</p>

          <ul className="flex items-center gap-4 text-gray-600">
            <li><Link className="hover:text-primary transition" to="/privacy-policy">Privacy</Link></li>
            <li>•</li>
            <li><Link className="hover:text-primary transition" to="/terms-of-service">Terms</Link></li>
            <li>•</li>
            <li><Link className="hover:text-primary transition" to="/cancellation-refund">Refund SLA</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
