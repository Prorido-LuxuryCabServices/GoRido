import React, { useState, useEffect, useRef } from "react";
import { Star, ShieldCheck, Car, MapPin, Quote, ChevronLeft, ChevronRight } from "lucide-react";

const Testimonial = () => {
  const testimonials = [
    {
      name: "Aarav Sharma",
      initial: "A",
      location: "Mumbai, Maharashtra",
      route: "Mumbai ➔ Mahabaleshwar",
      vehicle: "Toyota Innova Crysta",
      avatarBg: "bg-[#2563EB]",
      vehicleBadge: "bg-blue-50/80 text-slate-700 border-blue-100/70",
      carIconColor: "text-blue-500",
      cardBorder: "border-slate-100 hover:border-emerald-200",
      cornerGlow: "bg-emerald-100/50",
      shadowGlow: "shadow-[0_8px_30px_-6px_rgba(16,185,129,0.12)] hover:shadow-[0_16px_36px_-6px_rgba(16,185,129,0.22)]",
      testimonial:
        "Booked an Innova Crysta for a family trip to Mahabaleshwar. Chauffeur Santosh drove very responsibly through the ghats, didn't honk unnecessarily, and the vehicle had zero old-cab smell. Tolls were included upfront so no stopping for cash payments.",
    },
    {
      name: "Priya Iyer",
      initial: "P",
      location: "Bengaluru, Karnataka",
      route: "BLR Airport T2 ➔ Whitefield",
      vehicle: "Maruti Suzuki Ertiga",
      avatarBg: "bg-[#0D9488]",
      vehicleBadge: "bg-blue-50/80 text-slate-700 border-blue-100/70",
      carIconColor: "text-blue-500",
      cardBorder: "border-slate-100 hover:border-blue-200",
      cornerGlow: "bg-blue-100/50",
      shadowGlow: "shadow-[0_8px_30px_-6px_rgba(37,99,235,0.12)] hover:shadow-[0_16px_36px_-6px_rgba(37,99,235,0.22)]",
      testimonial:
        "Had a 5:30 AM red-eye flight from Kempegowda T2. Driver was parked at my apartment gate by 4:45 AM without a single frantic call. The vehicle was clean, AC was chilled, and the airport toll was already covered in the bill.",
    },
    {
      name: "Rohit Verma",
      initial: "R",
      location: "Delhi NCR",
      route: "Delhi ➔ Agra Highway",
      vehicle: "Toyota Urban Cruiser Hyryder",
      avatarBg: "bg-[#7C3AED]",
      vehicleBadge: "bg-purple-50/80 text-purple-800 border-purple-100/70",
      carIconColor: "text-purple-500",
      cardBorder: "border-slate-100 hover:border-purple-200",
      cornerGlow: "bg-purple-100/50",
      shadowGlow: "shadow-[0_8px_30px_-6px_rgba(124,58,237,0.12)] hover:shadow-[0_16px_36px_-6px_rgba(124,58,237,0.22)]",
      testimonial:
        "Needed a reliable sedan for client visits across Greater Noida and Agra on the Yamuna Expressway. Driver arrived in clean uniform, offered sealed mineral water bottles, and drove within speed limits. Made corporate expense filing effortless with the GST invoice.",
    },
    {
      name: "Ananya Deshmukh",
      initial: "A",
      location: "Pune, Maharashtra",
      route: "Pune ➔ Shirdi Pilgrimage",
      vehicle: "Maruti Suzuki Dzire",
      avatarBg: "bg-[#E11D48]",
      vehicleBadge: "bg-rose-50/80 text-rose-700 border-rose-100/70",
      carIconColor: "text-rose-500",
      cardBorder: "border-slate-100 hover:border-rose-200",
      cornerGlow: "bg-rose-100/50",
      shadowGlow: "shadow-[0_8px_30px_-6px_rgba(225,29,72,0.12)] hover:shadow-[0_16px_36px_-6px_rgba(225,29,72,0.22)]",
      testimonial:
        "Traveled with my elderly parents to Shirdi. The chauffeur was exceptionally courteous, helping with luggage and stopping whenever my mother needed a break. Much better experience than taking private state buses or booking unpredictable local aggregators.",
    },
    {
      name: "Vikramaditya Rao",
      initial: "V",
      location: "Hyderabad, Telangana",
      route: "Hyderabad ➔ Vijayawada",
      vehicle: "Innova Crysta Luxury",
      avatarBg: "bg-[#D97706]",
      vehicleBadge: "bg-amber-50/80 text-amber-700 border-amber-100/70",
      carIconColor: "text-amber-500",
      cardBorder: "border-slate-100 hover:border-amber-200",
      cornerGlow: "bg-amber-100/50",
      shadowGlow: "shadow-[0_8px_30px_-6px_rgba(217,119,6,0.12)] hover:shadow-[0_16px_36px_-6px_rgba(217,119,6,0.22)]",
      testimonial:
        "Booked for an urgent site audit between Hyderabad and Vijayawada. Car arrived 15 mins early, phone charger was working, and the ride was completely rattle-free. Genuine per-km billing without any surprise return tolls.",
    },
    {
      name: "Sneha Mukherjee",
      initial: "S",
      location: "Kolkata, West Bengal",
      route: "Kolkata ➔ Mandarmani Beach",
      vehicle: "Honda City Executive",
      avatarBg: "bg-[#059669]",
      vehicleBadge: "bg-emerald-50/80 text-emerald-700 border-emerald-100/70",
      carIconColor: "text-emerald-500",
      cardBorder: "border-slate-100 hover:border-emerald-200",
      cornerGlow: "bg-emerald-100/50",
      shadowGlow: "shadow-[0_8px_30px_-6px_rgba(5,150,105,0.12)] hover:shadow-[0_16px_36px_-6px_rgba(5,150,105,0.22)]",
      testimonial:
        "Booked a weekend trip from Kolkata to Mandarmani beach. Pristine condition, child seat was arranged upon prior request, and our driver was polite and knew all the cleanest highway food stops.",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [itemsPerView, setItemsPerView] = useState(3);
  const timerRef = useRef(null);

  // Responsive items-per-view calculation
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setItemsPerView(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2);
      } else {
        setItemsPerView(3);
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Move to next slide
  const nextSlide = () => {
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev + 1);
  };

  // Move to previous slide
  const prevSlide = () => {
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  // Seamless circular loop when index reaches testimonials.length
  useEffect(() => {
    if (currentIndex === testimonials.length) {
      const snapTimer = setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex(0);
      }, 600); // Wait for the 600ms transition to complete before snapping
      return () => clearTimeout(snapTimer);
    }
  }, [currentIndex, testimonials.length]);

  // 2-second interval auto-advance (pauses on hover)
  useEffect(() => {
    if (isPaused) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      nextSlide();
    }, 2000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, currentIndex]);

  // Double-extended list so transition is always smooth and never empty
  const displayList = [...testimonials, ...testimonials.slice(0, 3)];

  return (
    <section className="relative py-20 sm:py-28 overflow-hidden bg-gradient-to-b from-[#F8FAFC] via-white to-[#F0F6FF]/30 border-y border-slate-200/70">
      {/* Background Micro-Dot Matrix Texture */}
      <div className="absolute inset-0 bg-dot-matrix-subtle opacity-30 pointer-events-none" />

      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[350px] bg-blue-500/[0.04] blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[550px] h-[350px] bg-indigo-500/[0.04] blur-[100px] rounded-full pointer-events-none" />

      {/* Framing Background Motifs (Bound to Max Content Width so they frame the header gracefully across all screens) */}
      <div className="hidden sm:block absolute inset-x-0 top-0 max-w-7xl mx-auto px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 h-full pointer-events-none z-0">
        {/* Top-Left Background Motif: Floating Quote Bubble & Dashed Path */}
        <div className="absolute -left-6 sm:left-2 lg:left-6 top-6 sm:top-10 pointer-events-none select-none opacity-30 sm:opacity-90 transition-opacity">
          <div className="absolute -left-12 -top-12 w-64 h-64 rounded-full border border-blue-200/40 pointer-events-none" />
          <div className="absolute -left-4 -top-4 w-48 h-48 rounded-full border border-blue-200/25 pointer-events-none" />

          {/* Quote Bubble Badge with floating effect */}
          <div className="relative w-12 sm:w-14 h-12 sm:h-14 rounded-2xl bg-blue-100/80 border border-blue-200/70 flex items-center justify-center shadow-xs animate-bounce" style={{ animationDuration: '4s' }}>
            <Quote size={22} className="text-blue-500 fill-blue-500/20 transform rotate-180" />
          </div>

          {/* Dashed trajectory line */}
          <svg
            className="w-36 sm:w-56 h-24 sm:h-36 text-blue-300/70 mt-2"
            viewBox="0 0 200 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M 20 10 C 20 50, 60 90, 150 110"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeDasharray="4 6"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Top-Right Background Motif: Floating Car Badge & Dashed Path */}
        <div className="absolute -right-6 sm:right-2 lg:right-6 top-6 sm:top-10 pointer-events-none select-none opacity-30 sm:opacity-90 transition-opacity">
          <div className="absolute -right-16 -top-16 w-68 h-68 rounded-full border border-blue-200/40 pointer-events-none" />
          <div className="absolute -right-8 -top-8 w-52 h-52 rounded-full border border-blue-200/25 pointer-events-none" />

          {/* Car Badge with smooth animation */}
          <div className="relative ml-auto mr-2 sm:mr-0 w-12 sm:w-14 h-12 sm:h-14 rounded-2xl bg-blue-100/80 border border-blue-200/70 flex items-center justify-center shadow-xs animate-pulse">
            <Car size={24} className="text-blue-500 fill-blue-500/20" />
          </div>

          {/* Dashed trajectory line */}
          <svg
            className="w-36 sm:w-56 h-24 sm:h-36 text-blue-300/70 mt-2"
            viewBox="0 0 200 120"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M 180 10 C 180 50, 140 90, 50 110"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeDasharray="4 6"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      <div className="relative px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 max-w-7xl mx-auto z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-blue-50/90 border border-blue-200/70 text-blue-600 text-xs font-bold uppercase tracking-wider mb-3.5 shadow-2xs">
            <Star size={13} className="text-blue-500 fill-blue-500/20" />
            Verified Rider Feedback
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            What Our <span className="text-[#1D61F2]">Customers</span> Say
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-3 leading-relaxed">
            See why travelers across India trust GoRido for a comfortable, transparent, and verified chauffeur experience.
          </p>
        </div>

        {/* Carousel Container with Hover-Pause */}
        <div
          className="relative overflow-hidden py-4 -my-4"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Slider Track: shifts by 1 card every 2 seconds */}
          <div
            className="flex"
            style={{
              transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`,
              transition: isTransitioning
                ? "transform 600ms cubic-bezier(0.16, 1, 0.3, 1)"
                : "none",
            }}
          >
            {displayList.map((item, index) => (
              <div
                key={index}
                className="shrink-0 px-3"
                style={{ width: `${100 / itemsPerView}%` }}
              >
                <div
                  className={`group relative bg-white p-6 sm:p-7 rounded-[2rem] border ${item.cardBorder} ${item.shadowGlow} transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between overflow-hidden h-full`}
                >
                  {/* Corner Ambient Glow Wash */}
                  <div
                    className={`absolute -right-10 -bottom-10 w-36 h-36 rounded-full blur-2xl pointer-events-none transition-opacity duration-300 opacity-70 group-hover:opacity-100 ${item.cornerGlow}`}
                  />

                  <div>
                    {/* Header: Circle Avatar, Name & Verified Badge */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-12 h-12 rounded-full ${item.avatarBg} text-white flex items-center justify-center font-bold text-lg shadow-xs group-hover:scale-105 transition-transform`}
                        >
                          {item.initial}
                        </div>

                        <div>
                          <h4 className="font-bold text-slate-900 text-base leading-snug">
                            {item.name}
                          </h4>
                          <p className="text-xs text-slate-400 mt-0.5">{item.location}</p>
                        </div>
                      </div>

                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200/80 shadow-2xs">
                        <ShieldCheck size={13} className="text-emerald-600" />
                        Verified
                      </span>
                    </div>

                    {/* Stars Rating & Vehicle Tag */}
                    <div className="flex items-center justify-between mt-5 pt-4 border-t border-slate-100 gap-2">
                      <div className="flex items-center gap-1 shrink-0">
                        {Array(5)
                          .fill(0)
                          .map((_, i) => (
                            <Star
                              key={i}
                              size={15}
                              className="text-amber-400 fill-amber-400"
                            />
                          ))}
                        <span className="text-xs font-bold text-slate-800 ml-1">5.0</span>
                      </div>

                      <span
                        className={`inline-flex items-center gap-1.5 text-[11px] font-medium px-2.5 py-1 rounded-md border shrink-0 ${item.vehicleBadge}`}
                      >
                        <Car size={13} className={item.carIconColor} />
                        {item.vehicle}
                      </span>
                    </div>

                    {/* Testimonial Quote Text */}
                    <p className="text-slate-600 text-xs sm:text-[13px] leading-relaxed mt-4 font-normal relative z-10">
                      "{item.testimonial}"
                    </p>
                  </div>

                  {/* Bottom Route Footer */}
                  <div className="mt-6 pt-3.5 border-t border-slate-100 flex items-center justify-between text-xs relative z-10">
                    <div className="flex items-center gap-1.5 text-slate-400 font-medium">
                      <MapPin size={13} className="text-slate-400" />
                      <span>Route:</span>
                    </div>
                    <span className="font-bold text-[#1D61F2] tracking-tight">{item.route}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Carousel Navigation Bar & Pagination Dots */}
        <div className="flex items-center justify-between mt-10 max-w-sm mx-auto">
          {/* Previous Arrow Button */}
          <button
            onClick={prevSlide}
            aria-label="Previous testimonial"
            className="w-10 h-10 rounded-full bg-white border border-slate-200 text-slate-600 hover:text-[#1D61F2] hover:border-blue-300 shadow-xs flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95"
          >
            <ChevronLeft size={20} />
          </button>

          {/* Active Dot Indicators */}
          <div className="flex items-center gap-2">
            {testimonials.map((_, dotIndex) => (
              <button
                key={dotIndex}
                onClick={() => {
                  setIsTransitioning(true);
                  setCurrentIndex(dotIndex);
                }}
                aria-label={`Go to slide ${dotIndex + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentIndex % testimonials.length === dotIndex
                    ? "w-7 bg-[#1D61F2]"
                    : "w-2 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>

          {/* Next Arrow Button */}
          <button
            onClick={nextSlide}
            aria-label="Next testimonial"
            className="w-10 h-10 rounded-full bg-white border border-slate-200 text-slate-600 hover:text-[#1D61F2] hover:border-blue-300 shadow-xs flex items-center justify-center transition-all duration-200 hover:scale-105 active:scale-95"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;

