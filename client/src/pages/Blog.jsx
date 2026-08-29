import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import SEO from '../components/SEO';
import { assets } from '../assets/assets';

const MotionMain = motion.main;
const MotionDiv = motion.div;
const MotionArticle = motion.article;

const articles = [
  {
    id: 'outstation-road-trip-guide',
    title: 'How to Choose the Perfect Outstation Cab for Family Road Trips',
    category: 'Road Trips',
    date: 'August 18, 2026',
    author: 'GoRido Travel Desk',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=800',
    summary: 'From boot capacity and child seats to AC efficiency, discover how to select the ideal SUV or sedan for long-distance highway travel.',
    content: `Planning a family road trip requires careful consideration of vehicle capacity, passenger comfort, and highway performance. When travelling with 4 or more family members, luggage space quickly becomes a priority.
    
    1. **Sedan vs. SUV vs. MPV:** For couples or families of 3, a compact sedan like the Swift Dzire or Honda City provides excellent fuel economy and comfort. However, for 4 or more passengers with multiple large suitcases, an SUV like the Toyota Innova Crysta or Hyundai Creta ensures everyone has ample legroom and dedicated AC vents.
    
    2. **Understanding Pricing Inclusions:** With GoRido, outstation round-trip bookings include 250 KM per day and driver allowances. Make sure you calculate intermediate sightseeing distances when planning your itinerary.
    
    3. **Highway Safety:** GoRido vehicles undergo stringent mechanical audits and tire tread depth checks before every highway assignment, ensuring you enjoy a safe and memorable journey.`
  },
  {
    id: 'save-money-oneway-cabs',
    title: 'Why One-Way Outstation Cabs Are Saving Travelers Up to 50%',
    category: 'Booking Guide',
    date: 'August 12, 2026',
    author: 'Mobility Insights',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1506015391300-4802dc74de2e?q=80&w=800',
    summary: 'Understand the math behind zero-dead-mileage one-way cabs and how you can eliminate return fare penalties on intercity trips.',
    content: `Traditionally, if you needed a taxi to travel from New York to Boston or city to city, operators charged two-way fares to cover the car's return trip without a passenger.
    
    GoRido’s algorithmic route-matching system connects one-way travelers on high-density intercity corridors. By eliminating dead-mileage charges, passengers save 40% to 50% compared to traditional rentals.
    
    **Top Benefits of One-Way Cabs:**
    - Pay strictly for the distance you travel.
    - Doorstep pickup from your home to your exact destination address.
    - Zero stress about parking, tolls, or driving fatigue on long highways.`
  },
  {
    id: 'airport-transfer-tips',
    title: 'Never Miss a Flight: The Ultimate Guide to Airport Cab Transfers',
    category: 'Travel Tips',
    date: 'August 06, 2026',
    author: 'Aviation Logistics Team',
    readTime: '6 min read',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800',
    summary: 'Everything you need to know about flight delay tracking, meet-and-greet terminals, and calculating pickup buffers during peak hours.',
    content: `Airport transit can be stressful, especially during peak commute hours or late-night arrivals. Booking an airport transfer with GoRido guarantees on-time chauffeur dispatch.
    
    **How Flight Tracking Works:**
    When you provide your flight number during booking, our dispatch software monitors live FAA / radar flight statuses. If your incoming flight is delayed by 2 hours, your driver automatically adjusts their arrival time, with 45 minutes of complimentary terminal wait time included after touchdown.
    
    **Tips for Stress-Free Airport Transit:**
    - Always schedule your pickup at least 3 hours before international departures.
    - Select an SUV if traveling with more than 2 oversized bags or sports equipment.`
  },
  {
    id: 'city-hourly-rental-secrets',
    title: 'Maximizing Efficiency with Hourly City Chauffeur Rentals',
    category: 'Travel Tips',
    date: 'July 29, 2026',
    author: 'City Mobility Desk',
    readTime: '4 min read',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=800',
    summary: 'Why booking an 8hr/80km dedicated chauffeur cab is superior to calling multiple on-demand rides for multi-stop days.',
    content: `When you have back-to-back client meetings, wedding shopping, or doctor appointments across town, summoning individual rides after every stop creates unnecessary friction and surge surge pricing.
    
    An hourly package (4hr/40km or 8hr/80km) gives you a dedicated driver on standby. Leave your shopping bags or files securely in the car while you attend to your engagements.`
  },
  {
    id: 'dynamic-pricing-explained',
    title: 'Demystifying Dynamic Pricing: How GoRido Keeps Fares Transparent',
    category: 'Booking Guide',
    date: 'July 21, 2026',
    author: 'GoRido Tech Team',
    readTime: '5 min read',
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=800',
    summary: 'Take a peek under the hood of our pricing engine to see how base fares, extra km rates, and GST taxes are calculated with precision.',
    content: `Transparency is at the heart of GoRido. Our dynamic pricing engine evaluates distance, package duration, vehicle category, and night allowances using deterministic formulas without arbitrary price spikes.
    
    Every receipt provides an itemized tax breakdown, allowing corporate clients to claim input GST credits effortlessly.`
  },
  {
    id: 'top-weekend-getaways',
    title: 'Top Scenic Weekend Road Trips You Can Take by Car This Season',
    category: 'Road Trips',
    date: 'July 14, 2026',
    author: 'Travel & Explore',
    readTime: '7 min read',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800',
    summary: 'Discover hand-picked weekend scenic routes, highway food stops, and serene destination retreats best explored by private cab.',
    content: `Nothing beats the feeling of the open road on a long weekend. Relax in the plush back seat of an executive sedan or spacious SUV while our seasoned chauffeur navigates mountain bends and highway expressways.
    
    Pack your playlist, unwind, and let GoRido take care of the driving.`
  }
];

const categories = ['All Articles', 'Road Trips', 'Travel Tips', 'Booking Guide'];
const articlesPerPage = 6;

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('All Articles');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedArticle, setSelectedArticle] = useState(null);

  const visibleArticles = useMemo(
    () =>
      selectedCategory === 'All Articles'
        ? articles
        : articles.filter((article) => article.category === selectedCategory),
    [selectedCategory]
  );

  const totalPages = Math.ceil(visibleArticles.length / articlesPerPage);
  const paginatedArticles = visibleArticles.slice(
    (currentPage - 1) * articlesPerPage,
    currentPage * articlesPerPage
  );

  const selectCategory = (category) => {
    setSelectedCategory(category);
    setCurrentPage(1);
  };

  const schema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "GoRido Mobility & Travel Insights Blog",
    "description": "Guides, outstation road trip advice, and dynamic pricing insights from GoRido."
  };

  return (
    <MotionMain initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }} className="bg-light/30 pb-20">
      <SEO
        title="Travel Guides, Road Trip Tips & Mobility Insights"
        description="Read the latest articles on outstation travel, saving on one-way cabs, airport transfer flight delay tips, and dynamic pricing transparency."
        schema={schema}
      />

      {/* Header Banner */}
      <section className="bg-gradient-to-b from-primary/10 via-light to-transparent py-16 md:py-20 text-center">
        <MotionDiv initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="px-6 max-w-4xl mx-auto">
          <span className="text-primary text-xs uppercase tracking-widest font-bold px-3 py-1 bg-primary/10 rounded-full">
            GoRido Travel Insights
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mt-3">
            Guides, Tips & <span className="text-primary">Road Trip Insights</span>
          </h1>
          <p className="text-gray-600 max-w-xl mx-auto mt-3 text-sm sm:text-base">
            Discover practical advice, route ideas, and insider tips to make every journey effortless.
          </p>
        </MotionDiv>
      </section>

      {/* Blog Feed Section */}
      <section className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto py-12">
        {/* Filter Navigation */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-borderColor/60 pb-6">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Featured Travel Articles</h2>
            <p className="text-xs text-gray-400 mt-0.5">Showing {visibleArticles.length} published articles</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => selectCategory(category)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                  selectedCategory === category
                    ? 'bg-primary text-white shadow-sm'
                    : 'bg-white text-gray-600 border border-borderColor hover:border-primary hover:text-primary'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {paginatedArticles.map((article, index) => (
            <MotionArticle
              key={article.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.06 }}
              onClick={() => setSelectedArticle(article)}
              className="group overflow-hidden rounded-3xl border border-borderColor/80 bg-white shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer"
            >
              <div>
                <div className="aspect-[16/10] overflow-hidden bg-light">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold">
                      {article.category}
                    </span>
                    <span className="text-[11px] text-gray-400 font-medium">{article.readTime}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 mt-3 group-hover:text-primary transition leading-snug">
                    {article.title}
                  </h3>
                  <p className="text-xs text-gray-500 mt-2.5 leading-relaxed line-clamp-2">
                    {article.summary}
                  </p>
                </div>
              </div>

              <div className="p-6 pt-0 border-t border-borderColor/50 flex items-center justify-between text-xs text-gray-400">
                <span>{article.date}</span>
                <span className="font-bold text-primary group-hover:underline">Read Guide ➔</span>
              </div>
            </MotionArticle>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <nav className="flex items-center justify-center gap-2 mt-12">
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 rounded-xl border border-borderColor text-xs font-semibold text-gray-600 hover:border-primary disabled:opacity-40 transition cursor-pointer"
            >
              Previous
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => setCurrentPage(page)}
                className={`w-9 h-9 rounded-xl text-xs font-bold transition cursor-pointer ${
                  page === currentPage
                    ? 'bg-primary text-white shadow-sm'
                    : 'border border-borderColor text-gray-600 hover:border-primary hover:text-primary'
                }`}
              >
                {page}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-4 py-2 rounded-xl border border-borderColor text-xs font-semibold text-gray-600 hover:border-primary disabled:opacity-40 transition cursor-pointer"
            >
              Next
            </button>
          </nav>
        )}
      </section>

      {/* Full Article Reading Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 sm:p-6 overflow-y-auto">
            <MotionDiv
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-10 shadow-2xl border border-borderColor my-8 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-borderColor/60 pb-4">
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold">
                  {selectedArticle.category}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  className="w-8 h-8 rounded-full bg-light text-gray-500 hover:text-gray-900 font-bold flex items-center justify-center cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-4 leading-tight">
                {selectedArticle.title}
              </h2>

              <div className="flex items-center gap-4 text-xs text-gray-400 mt-2">
                <span>By {selectedArticle.author}</span>
                <span>•</span>
                <span>{selectedArticle.date}</span>
                <span>•</span>
                <span>{selectedArticle.readTime}</span>
              </div>

              <div className="aspect-[16/9] w-full rounded-2xl overflow-hidden mt-6 bg-light">
                <img src={selectedArticle.image} alt="" className="w-full h-full object-cover" />
              </div>

              <div className="mt-6 text-gray-700 text-sm sm:text-base leading-relaxed whitespace-pre-line space-y-4">
                {selectedArticle.content}
              </div>

              <div className="mt-8 pt-6 border-t border-borderColor flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  className="px-6 py-2.5 bg-primary text-white text-xs font-bold rounded-xl hover:bg-primary-dull transition"
                >
                  Close Article
                </button>
              </div>
            </MotionDiv>
          </div>
        )}
      </AnimatePresence>
    </MotionMain>
  );
};

export default Blog;
