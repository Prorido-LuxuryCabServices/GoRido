import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Clock, Calendar, Car, BookOpen, Lightbulb } from 'lucide-react';

const featuredArticles = [
  {
    id: 'outstation-road-trip-guide',
    title: 'How to Choose the Perfect Outstation Cab for Family Road Trips',
    category: 'Road Trips',
    categoryIcon: Car,
    date: 'Aug 18, 2024',
    author: 'GoRido Travel Desk',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=800',
    summary: 'From budget tips to vehicle types, discover how to select the ideal SUV or sedan for a safe, comfortable, and memorable highway journey.',
  },
  {
    id: 'save-money-oneway-cabs',
    title: 'Why One-Way Outstation Cabs Are Saving Travelers Up to 50%',
    category: 'Booking Guide',
    categoryIcon: BookOpen,
    date: 'Aug 12, 2024',
    author: 'Mobility Insights',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1506015391300-4802dc74de2e?q=80&w=800',
    summary: 'Learn how one-way cab rentals work, their key benefits, and why they are the smartest choice for flexible and affordable travel across India.',
  },
  {
    id: 'airport-transfer-tips',
    title: 'Never Miss a Flight: The Ultimate Guide to Airport Cab Transfers',
    category: 'Travel Tips',
    categoryIcon: Lightbulb,
    date: 'Aug 06, 2024',
    author: 'Aviation Logistics',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800',
    summary: 'Everything you need to know about flight scheduling, pickup timing, luggage assistance, and choosing the right cab for a stress-free airport transfer.',
  },
];

const HomeBlogSection = () => {
  return (
    <section className="bg-[#F3F6FF] py-16 sm:py-20 md:py-24">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
        className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto"
      >
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-5 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-[#1D61F2] text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 bg-[#1D61F2]/10 rounded-full border border-[#1D61F2]/20 mb-4">
              <BookOpen size={12} className="shrink-0" />
              Travel Guides &amp; Insights
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-slate-900 tracking-tight leading-tight">
              Latest from the{' '}
              <span className="text-[#1D61F2]">GoRido Blog</span>
            </h2>
            <p className="text-slate-500 text-sm sm:text-[15px] mt-3 leading-relaxed">
              Expert highway itineraries, smart car rental hacks, and city travel guides to make your journeys seamless.
            </p>
          </div>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#1D61F2] text-[#1D61F2] hover:bg-[#1D61F2] hover:text-white text-xs sm:text-sm font-bold transition-all duration-300 shrink-0 self-start md:self-auto mt-1"
          >
            <span>View All Articles</span>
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
                        <span>Read Article</span>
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
