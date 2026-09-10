import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Clock, Calendar, Car, BookOpen, Lightbulb } from 'lucide-react';
import { assets } from '../assets/assets';

const featuredArticles = [
  {
    id: 'outstation-road-trip-guide',
    title: 'How to Choose the Best Outstation Cab for Family Trips',
    category: 'Road Trips',
    categoryIcon: Car,
    date: 'Aug 18, 2024',
    author: 'GoRido Travel Team',
    readTime: '5 min read',
    image: assets.blog_family_roadtrip,
    summary: 'Simple tips to help you pick the right SUV or sedan for a safe, comfortable, and fun family road trip.',
  },
  {
    id: 'save-money-oneway-cabs',
    title: 'How One-Way Cabs Help You Save Up to 50% on Fares',
    category: 'Booking Tips',
    categoryIcon: BookOpen,
    date: 'Aug 12, 2024',
    author: 'GoRido Travel Team',
    readTime: '6 min read',
    image: assets.blog_oneway_intercity,
    summary: 'See how one-way cabs work, why they save you money, and when to book one for easy travel between cities.',
  },
  {
    id: 'airport-transfer-tips',
    title: 'Never Miss a Flight: Easy Guide to Airport Cab Pickups',
    category: 'Travel Tips',
    categoryIcon: Lightbulb,
    date: 'Aug 06, 2024',
    author: 'GoRido Travel Team',
    readTime: '6 min read',
    image: assets.blog_airport_transfer,
    summary: 'Simple tips on airport cab booking, timing your pickup, and traveling with luggage completely stress-free.',
  },
];

const HomeBlogSection = () => {
  return (
    <section className="relative bg-[#F3F6FF] py-16 sm:py-20 md:py-24 border-t border-slate-200/70 overflow-hidden">
      {/* 1. Subtle Dot Matrix Texture */}
      <div className="absolute inset-0 bg-dot-matrix-subtle opacity-30 pointer-events-none" />

      {/* 2. Soft Ambient Radial Glows */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl pointer-events-none" />

      {/* 3. Top-Left Travel Guide Spline Pattern */}
      <div className="hidden sm:block absolute top-0 left-0 w-80 sm:w-96 md:w-[460px] h-full pointer-events-none select-none z-0 overflow-hidden">
        <svg viewBox="0 0 460 600" fill="none" className="w-full h-full text-[#1D61F2]">
          {/* Concentric Guide Rings */}
          <circle cx="40" cy="80" r="90" stroke="currentColor" strokeWidth="1" strokeOpacity="0.08" />
          <circle cx="40" cy="80" r="170" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" strokeOpacity="0.12" />
          <circle cx="40" cy="80" r="260" stroke="currentColor" strokeWidth="1" strokeOpacity="0.06" />

          {/* Guide Path Curve */}
          <path
            d="M -30 220 C 70 160, 130 270, 240 180 C 310 120, 360 150, 430 110"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="5 7"
            strokeOpacity="0.16"
          />

          {/* Travel Tip Badge Pill */}
          <g transform="translate(180, 85)">
            <rect width="68" height="24" rx="12" fill="#1D61F2" fillOpacity="0.06" stroke="#1D61F2" strokeWidth="1" strokeOpacity="0.18" />
            <text x="34" y="16" textAnchor="middle" fill="#1D61F2" fillOpacity="0.4" fontSize="10" fontWeight="bold" fontFamily="sans-serif">ROAD TRIPS</text>
          </g>

          {/* Waypoints */}
          <circle cx="110" cy="225" r="3.5" fill="currentColor" fillOpacity="0.25" />
          <circle cx="230" cy="185" r="4" fill="currentColor" fillOpacity="0.3" />

          {/* Coordinate Marks */}
          <path d="M 60 400 L 72 400 M 66 394 L 66 406" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.16" />
          <path d="M 160 490 L 172 490 M 166 484 L 166 496" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.16" />
        </svg>
      </div>

      {/* 4. Bottom-Right Travel Story Ribbon */}
      <div className="hidden sm:block absolute bottom-0 right-0 w-80 sm:w-96 md:w-[460px] h-full pointer-events-none select-none z-0 overflow-hidden">
        <svg viewBox="0 0 460 600" fill="none" className="w-full h-full text-[#1D61F2]">
          {/* Winding Story Line */}
          <path
            d="M 460 360 C 360 430, 270 320, 170 420 C 100 490, 40 460, -20 520"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="7 7"
            strokeOpacity="0.14"
          />

          {/* Concentric Destination Rings */}
          <circle cx="390" cy="500" r="90" stroke="currentColor" strokeWidth="1" strokeOpacity="0.08" />
          <circle cx="390" cy="500" r="170" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 5" strokeOpacity="0.1" />

          {/* Milestone Tag */}
          <g transform="translate(200, 430)">
            <circle cx="0" cy="0" r="3.5" fill="currentColor" fillOpacity="0.35" />
            <text x="8" y="3.5" fill="#1D61F2" fillOpacity="0.32" fontSize="10" fontWeight="bold" fontFamily="sans-serif">TRAVEL HACKS</text>
          </g>

          {/* Matrix Dots */}
          {[0, 1, 2, 3].map((r) =>
            [0, 1, 2, 3].map((c) => (
              <circle
                key={`blog-dot-${r}-${c}`}
                cx={330 + c * 24}
                cy={240 + r * 22}
                r="1.5"
                fill="currentColor"
                fillOpacity={0.07 + (r + c) * 0.012}
              />
            ))
          )}
        </svg>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="relative px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto z-10"
      >
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-5 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-[#1D61F2] text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 bg-[#1D61F2]/10 rounded-full border border-[#1D61F2]/20 mb-4 shadow-2xs">
              <BookOpen size={12} className="shrink-0" />
              Travel Tips &amp; Guides
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-slate-900 tracking-tight leading-tight">
              Latest from the{' '}
              <span className="text-[#1D61F2]">GoRido Blog</span>
            </h2>
            <p className="text-slate-500 text-sm sm:text-[15px] mt-3 leading-relaxed">
              Simple travel tips, road trip guides, and money-saving cab hacks for your next journey.
            </p>
          </div>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#1D61F2] text-[#1D61F2] hover:bg-[#1D61F2] hover:text-white text-xs sm:text-sm font-bold transition-all duration-300 shrink-0 self-start md:self-auto mt-1"
          >
            <span>View All Guides</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {featuredArticles.map((article, idx) => {
            const CategoryIcon = article.categoryIcon;
            return (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <Link
                  to="/blog"
                  className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-[0_4px_24px_-4px_rgba(29,97,242,0.08)] hover:shadow-[0_12px_40px_-6px_rgba(29,97,242,0.15)] border border-slate-100 hover:border-[#1D61F2]/20 transition-all duration-300 h-full"
                >
                  {/* Image */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      loading="lazy"
                    />
                    <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-sm text-[#1D61F2] text-[11px] font-bold px-3 py-1.5 rounded-full shadow-sm">
                      <CategoryIcon size={11} className="shrink-0" />
                      {article.category}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="flex flex-col flex-1 p-5 sm:p-6">
                    {/* Date & Read time */}
                    <div className="flex items-center gap-3 text-[11px] text-slate-400 font-medium mb-3">
                      <span className="flex items-center gap-1.5">
                        <Calendar size={11} className="shrink-0" />
                        {article.date}
                      </span>
                      <span className="text-slate-300">|</span>
                      <span className="flex items-center gap-1.5">
                        <Clock size={11} className="shrink-0" />
                        {article.readTime}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-[15px] sm:text-base font-bold text-slate-900 group-hover:text-[#1D61F2] transition-colors duration-200 leading-snug line-clamp-2">
                      {article.title}
                    </h3>

                    {/* Summary */}
                    <p className="text-xs sm:text-[13px] text-slate-500 mt-2.5 leading-relaxed line-clamp-3 flex-1">
                      {article.summary}
                    </p>

                    {/* Footer */}
                    <div className="flex items-center justify-between mt-5 pt-4 border-t border-slate-100">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-[#1D61F2] flex items-center justify-center shrink-0">
                          <span className="text-white text-[11px] font-black leading-none">G</span>
                        </div>
                        <span className="text-[11px] sm:text-xs text-slate-500 font-medium">
                          By {article.author}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[#1D61F2] text-[11px] sm:text-xs font-bold group-hover:gap-2 transition-all duration-200">
                        <span>Read Guide</span>
                        <ArrowRight size={12} className="group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};

export default HomeBlogSection;
