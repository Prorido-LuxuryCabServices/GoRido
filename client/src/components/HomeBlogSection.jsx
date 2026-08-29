import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

const featuredArticles = [
  {
    id: 'outstation-road-trip-guide',
    title: 'How to Choose the Perfect Outstation Cab for Family Road Trips',
    category: 'Road Trips',
    date: 'Aug 18, 2026',
    author: 'GoRido Travel Desk',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=800',
    summary: 'From boot capacity and child seats to AC efficiency, discover how to select the ideal SUV or sedan for long-distance highway travel.',
  },
  {
    id: 'save-money-oneway-cabs',
    title: 'Why One-Way Outstation Cabs Are Saving Travelers Up to 50%',
    category: 'Booking Guide',
    date: 'Aug 12, 2026',
    author: 'Mobility Insights',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1506015391300-4802dc74de2e?q=80&w=800',
    summary: 'Understand the math behind zero-dead-mileage one-way cabs and how you can eliminate return fare penalties on intercity trips.',
  },
  {
    id: 'airport-transfer-tips',
    title: 'Never Miss a Flight: The Ultimate Guide to Airport Cab Transfers',
    category: 'Travel Tips',
    date: 'Aug 06, 2026',
    author: 'Aviation Logistics',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800',
    summary: 'Everything you need to know about flight delay tracking, meet-and-greet terminals, and calculating pickup buffers during peak hours.',
  },
];

const HomeBlogSection = () => {
  return (
    <motion.section
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      className="py-16 md:py-24 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto border-t border-borderColor/60"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
        <div>
          <span className="text-primary text-xs font-bold uppercase tracking-wider px-3 py-1 bg-primary/10 rounded-full inline-block">
            Travel Guides & Insights
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-3">
            Latest from the <span className="text-primary">GoRido Blog</span>
          </h2>
          <p className="text-gray-500 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
            Expert highway itineraries, smart car rental hacks, and city travel guides to make your journeys seamless.
          </p>
        </div>
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-primary text-primary hover:bg-primary hover:text-white text-xs font-bold transition duration-300 self-start md:self-auto shrink-0 shadow-sm"
        >
          View All Articles ➔
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {featuredArticles.map((article, idx) => (
          <Link
            key={article.id}
            to="/blog"
            className="group overflow-hidden rounded-3xl border border-borderColor/80 bg-white shadow-sm hover:shadow-xl hover:border-primary/50 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="aspect-[16/10] overflow-hidden bg-light relative">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-primary text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                  {article.category}
                </span>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between text-[11px] text-gray-400 font-medium mb-2.5">
                  <span>{article.date}</span>
                  <span>•</span>
                  <span>{article.readTime}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary transition-colors leading-snug line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-xs text-gray-500 mt-2.5 leading-relaxed line-clamp-3">
                  {article.summary}
                </p>
              </div>
            </div>

            <div className="p-6 pt-0 border-t border-borderColor/40 mt-4 flex items-center justify-between text-xs">
              <span className="text-gray-400 font-medium">By {article.author}</span>
              <span className="font-bold text-primary inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                Read Article ➔
              </span>
            </div>
          </Link>
        ))}
      </div>
    </motion.section>
  );
};

export default HomeBlogSection;
