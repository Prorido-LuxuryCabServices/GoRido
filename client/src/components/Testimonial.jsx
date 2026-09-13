import React from "react";
import { Star, ShieldCheck, Car, MapPin, Quote } from "lucide-react";
import { ScrollBlurReveal, BlurRevealItem } from "./animations/ScrollBlurReveal";
import { getCloudinaryUrl } from "../utils/cloudinary";

const testimonials = [
  {
    name: "Aarav Sharma",
    initial: "A",
    location: "Mumbai",
    route: "Mumbai ➔ Lonavala",
    vehicle: "Innova Crysta",
    image: "/testimonials/customer_aarav.jpg",
    avatarBg: "bg-blue-600",
    testimonial:
      "Booked an Innova Crysta for a weekend family trip. The driver was polite, drove smoothly in the ghats, and the car was spotless with cold AC.",
  },
  {
    name: "Priya Iyer",
    initial: "P",
    location: "Bengaluru",
    route: "BLR Airport ➔ Electronic City",
    vehicle: "Maruti Ertiga",
    image: "/testimonials/customer_priya.jpg",
    avatarBg: "bg-teal-600",
    testimonial:
      "Early 5 AM airport pickup. Driver arrived 10 minutes before time and waited patiently. Clear billing with no surprise airport parking charges.",
  },
  {
    name: "Rohit Verma",
    initial: "R",
    location: "Delhi NCR",
    route: "Delhi ➔ Agra Highway",
    vehicle: "Maruti Dzire",
    image: "/testimonials/customer_rohit.jpg",
    avatarBg: "bg-indigo-600",
    testimonial:
      "Needed a cab for a quick same-day business trip to Agra. Clean sedan, working phone charger, and smooth fast-tag toll transit throughout.",
  },
  {
    name: "Ananya Deshmukh",
    initial: "A",
    location: "Pune",
    route: "Pune ➔ Shirdi",
    vehicle: "Toyota Etios",
    image: "/testimonials/customer_ananya.jpg",
    avatarBg: "bg-rose-600",
    testimonial:
      "Traveled with elderly parents. The driver was respectful, helped with all our luggage, and made comfortable stops along the highway.",
  },
  {
    name: "Vikramaditya Rao",
    initial: "V",
    location: "Hyderabad",
    route: "Hyderabad ➔ Vijayawada",
    vehicle: "Innova Crysta",
    image: "/testimonials/customer_vikram.jpg",
    avatarBg: "bg-amber-600",
    testimonial:
      "Comfortable intercity ride. The per-km price was transparent with zero hidden fees. Driver had great knowledge of the best highway dhabas.",
  },
  {
    name: "Sneha Mukherjee",
    initial: "S",
    location: "Kolkata",
    route: "CCU Airport ➔ Salt Lake",
    vehicle: "Honda City",
    image: "/testimonials/customer_sneha.jpg",
    avatarBg: "bg-emerald-600",
    testimonial:
      "Our flight landed late at midnight. Driver was waiting right at the arrival gate with our name. Felt very safe and comfortable.",
  },
  {
    name: "Rajesh Patel",
    initial: "R",
    location: "Ahmedabad",
    route: "Ahmedabad ➔ Vadodara",
    vehicle: "Maruti Dzire",
    image: "/testimonials/customer_rajesh.jpg",
    avatarBg: "bg-cyan-600",
    testimonial:
      "Regularly book GoRido for business commute between Ahmedabad and Baroda. Always on time, polite drivers, and instant GST invoice download.",
  },
  {
    name: "Meera Nambiar",
    initial: "M",
    location: "Chennai",
    route: "Chennai ➔ Pondicherry",
    vehicle: "Toyota Innova",
    image: "/testimonials/customer_meera.jpg",
    avatarBg: "bg-purple-600",
    testimonial:
      "Scenic road trip along ECR. Driver drove carefully and let us stop for photos. The car was fresh and smelled great throughout the 4-hour ride.",
  },
  {
    name: "Karan Johar",
    initial: "K",
    location: "Chandigarh",
    route: "Chandigarh ➔ Shimla",
    vehicle: "Maruti Ertiga",
    image: "/testimonials/customer_karan.jpg",
    avatarBg: "bg-orange-600",
    testimonial:
      "Hill driving requires experienced drivers. Our driver was skilled and drove safely on mountain turns. Highly recommended for family hill trips.",
  },
  {
    name: "Divya Menon",
    initial: "D",
    location: "Kochi",
    route: "COK Airport ➔ Munnar",
    vehicle: "Innova Crysta",
    image: "/testimonials/customer_divya.jpg",
    avatarBg: "bg-sky-600",
    testimonial:
      "Booked for our Kerala vacation. The vehicle was clean and spacious for all our suitcases. Hassle-free booking experience from start to finish.",
  },
];

const Testimonial = () => {
  return (
    <section className="relative py-16 sm:py-20 lg:py-24 bg-gradient-to-b from-[#F8FAFC] via-white to-[#F0F5FF]/40 border-y border-blue-100/60 overflow-hidden">
      {/* 1. Subtle Dot Matrix Texture */}
      <div className="absolute inset-0 bg-dot-matrix-subtle opacity-35 pointer-events-none" />

      {/* 2. Ambient Soft Glows */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl pointer-events-none" />

      {/* 3. Decorative Journey & Highway SVG Patterns (Left & Right) */}
      <div className="hidden sm:block absolute top-0 left-0 w-80 sm:w-96 md:w-[450px] h-full pointer-events-none select-none z-0 overflow-hidden">
        <svg viewBox="0 0 450 600" fill="none" className="w-full h-full text-[#1D61F2]">
          {/* Concentric Journey Rings */}
          <circle cx="30" cy="80" r="100" stroke="currentColor" strokeWidth="1" strokeOpacity="0.08" />
          <circle cx="30" cy="80" r="180" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" strokeOpacity="0.12" />
          <circle cx="30" cy="80" r="260" stroke="currentColor" strokeWidth="1" strokeOpacity="0.06" />

          {/* Highway Ribbon Spline Curve */}
          <path
            d="M -30 280 C 70 200, 120 340, 240 240 C 310 180, 360 210, 420 170"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="6 8"
            strokeOpacity="0.16"
          />

          {/* Floating Quote Motif */}
          <g transform="translate(180, 100)" opacity="0.12">
            <path
              d="M10 25h12v-12h-8c0-5 3-8 8-8v-5c-8 0-12 5-12 13v12zm24 0h12v-12h-8c0-5 3-8 8-8v-5c-8 0-12 5-12 13v12z"
              fill="currentColor"
            />
          </g>

          {/* Route Milestone Dots */}
          <circle cx="120" cy="285" r="3.5" fill="currentColor" fillOpacity="0.25" />
          <circle cx="240" cy="240" r="4.5" fill="currentColor" fillOpacity="0.3" />
          <circle cx="360" cy="195" r="3" fill="currentColor" fillOpacity="0.2" />

          {/* Coordinate Marks */}
          <path d="M 60 420 L 72 420 M 66 414 L 66 426" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.18" />
          <path d="M 180 500 L 192 500 M 186 494 L 186 506" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.18" />
        </svg>
      </div>

      <div className="hidden sm:block absolute bottom-0 right-0 w-80 sm:w-96 md:w-[450px] h-full pointer-events-none select-none z-0 overflow-hidden">
        <svg viewBox="0 0 450 600" fill="none" className="w-full h-full text-[#1D61F2]">
          {/* Journey Path Arcs */}
          <path
            d="M 450 350 C 350 420, 260 300, 160 400 C 90 470, 40 440, -10 500"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="8 6"
            strokeOpacity="0.14"
          />
          <path
            d="M 450 460 C 370 510, 310 440, 210 520"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeOpacity="0.09"
          />

          {/* Concentric Radar Rings on bottom right */}
          <circle cx="400" cy="500" r="90" stroke="currentColor" strokeWidth="1" strokeOpacity="0.08" />
          <circle cx="400" cy="500" r="170" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 5" strokeOpacity="0.1" />

          {/* Milestone Badge Pill */}
          <g transform="translate(210, 410)">
            <circle cx="0" cy="0" r="3.5" fill="currentColor" fillOpacity="0.35" />
            <text x="8" y="3.5" fill="#1D61F2" fillOpacity="0.35" fontSize="10" fontWeight="bold" fontFamily="sans-serif">HAPPY RIDERS</text>
          </g>

          {/* Grid Dots */}
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3].map((c) => (
              <circle
                key={`testi-dot-${r}-${c}`}
                cx={320 + c * 24}
                cy={220 + r * 22}
                r="1.5"
                fill="currentColor"
                fillOpacity={0.08 + (r + c) * 0.015}
              />
            ))
          )}
        </svg>
      </div>

      <div className="relative px-4 sm:px-6 md:px-8 lg:px-12 max-w-7xl mx-auto z-10">
        {/* Section Header */}
        <ScrollBlurReveal className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-[#1D61F2] text-xs font-bold uppercase tracking-wider mb-3.5 shadow-2xs">
            <Star size={13} className="text-amber-500 fill-amber-500" />
            Happy Riders Across India
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            What Our <span className="text-[#1D61F2]">Customers</span> Say
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm md:text-base mt-2.5 leading-relaxed">
            Real stories from people who travel with GoRido every day for comfortable and on-time rides.
          </p>
        </ScrollBlurReveal>

        {/* 10 Testimonials Grid: 5 top row + 5 bottom row on desktop; 1-2 on mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4 lg:gap-4">
          {testimonials.map((item, idx) => (
            <BlurRevealItem
              key={idx}
              index={idx}
              stagger={0.04}
              className="bg-white/95 backdrop-blur-xs rounded-xl sm:rounded-2xl p-4 sm:p-4.5 border border-slate-200/80 shadow-xs hover:shadow-md hover:border-blue-300 transition-all duration-200 flex flex-col justify-between group"
            >
              <div>
                {/* User Header */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="relative w-10 h-10 rounded-full overflow-hidden shrink-0 border-2 border-white shadow-sm ring-1 ring-slate-200 group-hover:ring-blue-400 group-hover:scale-105 transition-all">
                    {item.image ? (
                      <img
                        src={getCloudinaryUrl(item.image)}
                        alt={item.name}
                        className="w-full h-full object-cover object-center"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                          if (e.currentTarget.nextElementSibling) {
                            e.currentTarget.nextElementSibling.style.display = 'flex';
                          }
                        }}
                      />
                    ) : null}
                    <div
                      className={`w-full h-full ${item.avatarBg} text-white font-bold text-sm items-center justify-center ${item.image ? 'hidden' : 'flex'}`}
                    >
                      {item.initial}
                    </div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="font-bold text-xs sm:text-sm text-slate-900 truncate leading-tight">
                      {item.name}
                    </h4>
                    <p className="text-[11px] text-slate-400 truncate flex items-center gap-1 mt-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block shrink-0" />
                      <span>{item.location}</span>
                    </p>
                  </div>
                </div>

                {/* Rating Stars & Vehicle */}
                <div className="flex items-center justify-between gap-1 mb-2.5 pb-2.5 border-b border-slate-100">
                  <div className="flex items-center gap-0.5">
                    {Array(5)
                      .fill(0)
                      .map((_, i) => (
                        <Star
                          key={i}
                          size={11}
                          className="text-amber-400 fill-amber-400"
                        />
                      ))}
                    <span className="text-[11px] font-bold text-slate-700 ml-1">5.0</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-slate-600 bg-slate-100/80 px-2 py-0.5 rounded">
                    <Car size={10} className="text-[#1D61F2]" />
                    <span className="truncate max-w-[80px]">{item.vehicle}</span>
                  </span>
                </div>

                {/* Quote Text */}
                <p className="text-slate-600 text-xs leading-relaxed italic">
                  "{item.testimonial}"
                </p>
              </div>

              {/* Bottom Route Badge */}
              <div className="mt-3.5 pt-2.5 border-t border-slate-100 flex items-center gap-1.5 text-[11px] text-slate-500">
                <MapPin size={11} className="text-blue-500 shrink-0" />
                <span className="font-semibold text-slate-700 truncate">{item.route}</span>
              </div>
            </BlurRevealItem>
          ))}
        </div>

        {/* Trust Footer Bar */}
        <ScrollBlurReveal yOffset={16} blur="8px" className="mt-10 pt-6 border-t border-slate-200/60 flex flex-wrap items-center justify-center gap-4 sm:gap-8 text-xs sm:text-sm text-slate-600 font-medium text-center">
          <div className="flex items-center gap-1.5">
            <ShieldCheck size={16} className="text-emerald-600" />
            <span>100% Verified Rides</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Star size={16} className="text-amber-500 fill-amber-500" />
            <span>4.9 / 5 Average Rating</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Car size={16} className="text-blue-600" />
            <span>Cabs in 500+ Indian Cities</span>
          </div>
        </ScrollBlurReveal>
      </div>
    </section>
  );
};

export default Testimonial;
