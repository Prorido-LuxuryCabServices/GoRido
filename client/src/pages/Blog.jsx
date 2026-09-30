import React, { useMemo, useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Sparkles, Car, Route, Lightbulb, ArrowRight, Calendar, Clock } from 'lucide-react';
import axios from 'axios';
import SEO from '../components/SEO';
import PageFaqSection from '../components/PageFaqSection';
import { assets } from '../assets/assets';
import { ScrollBlurReveal, BlurRevealItem } from '../components/animations/ScrollBlurReveal';
import { BlogEditorialPattern, RoadTripCtaPattern } from '../components/ContextualBgPatterns';

const MotionMain = motion.main;
const MotionDiv = motion.div;

const categoryIconMap = {
  'Road Trips': Car,
  'Travel Tips': Lightbulb,
  'Booking Guide': BookOpen,
};

const articles = [
  {
    id: 'outstation-road-trip-guide',
    title: 'How to Choose the Perfect Outstation Cab for Family Road Trips',
    category: 'Road Trips',
    date: 'Aug 18, 2024',
    author: 'GoRido Travel Desk',
    readTime: '5 min read',
    image: assets.blog_family_roadtrip,
    summary: 'From budget tips to vehicle types, discover how to select the ideal SUV or sedan for a safe, comfortable, and memorable highway journey.',
    content: `Planning a family road trip requires careful consideration of vehicle capacity, passenger comfort, and highway performance. When travelling with 4 or more family members, luggage space quickly becomes a priority.
    
    1. **Sedan vs. SUV vs. MPV:** For couples or families of 3, a compact sedan like the Swift Dzire or Honda City provides excellent fuel economy and comfort. However, for 4 or more passengers with multiple large suitcases, an SUV like the Toyota Innova Crysta or Hyundai Creta ensures everyone has ample legroom and dedicated AC vents.
    
    2. **Understanding Pricing Inclusions:** With GoRido, outstation round-trip bookings include 250 KM per day and driver allowances. Make sure you calculate intermediate sightseeing distances when planning your itinerary.
    
    3. **Highway Safety:** GoRido vehicles undergo stringent mechanical audits and tire tread depth checks before every highway assignment, ensuring you enjoy a safe and memorable journey.`
  },
  {
    id: 'outstation-roundtrip-pricing-explained',
    title: 'How GoRido Outstation Round-Trip Pricing Works',
    category: 'Booking Guide',
    date: 'Aug 12, 2024',
    author: 'Mobility Insights',
    readTime: '6 min read',
    image: assets.blog_oneway_intercity,
    summary: 'Outstation bookings on GoRido are always round-trip. Here is exactly how the per-km rate, driver allowance, and pickup/drop buffer add up.',
    content: `GoRido outstation bookings are always round-trip — the vehicle and driver stay with you and return to the origin city. This keeps pricing simple and avoids the dead-mileage disputes that come with one-way bookings.

    Distance is billed as double your one-way distance, plus a small garage-to-garage pickup/drop buffer (disclosed in the Terms & Conditions), so the fare you see includes the full round trip, not just the leg to your destination.

    **What's in your fare:**
    - A transparent per-km rate shown before you book.
    - Driver allowance shown separately in your breakup.
    - Doorstep pickup from your exact address.
    - The full breakup — base fare, per-km charges, driver allowance — shown before you pay.`
  },
  {
    id: 'airport-transfer-tips',
    title: 'Never Miss a Flight: The Ultimate Guide to Airport Cab Transfers',
    category: 'Travel Tips',
    date: 'Aug 06, 2024',
    author: 'Aviation Logistics',
    readTime: '6 min read',
    image: assets.blog_airport_transfer,
    summary: 'Everything you need to know about flight scheduling, pickup timing, luggage assistance, and choosing the right cab for a stress-free airport transfer.',
    content: `Airport transit can be stressful, especially during peak commute hours or late-night arrivals. Booking an airport transfer with GoRido means your driver is assigned in advance.
    
    **How Flight Tracking Works:**
    When you provide your flight number during booking, our dispatch software monitors live radar flight statuses. If your incoming flight is delayed, your driver automatically adjusts their arrival time, with 15 minutes of complimentary terminal wait time included after touchdown.
    
    **Tips for Stress-Free Airport Transit:**
    - Always schedule your pickup at least 3 hours before international departures.
    - Select an SUV if traveling with more than 2 oversized bags or sports equipment.`
  },
  {
    id: 'city-hourly-rental-secrets',
    title: 'Maximizing Efficiency with Hourly City Driver Rentals',
    category: 'Travel Tips',
    date: 'Jul 29, 2024',
    author: 'City Mobility Desk',
    readTime: '4 min read',
    image: assets.blog_chauffeur_city,
    summary: 'Why booking an 8hr/80km dedicated driver cab is superior to calling multiple on-demand rides for multi-stop days.',
    content: `When you have back-to-back client meetings, wedding shopping, or doctor appointments across town, summoning individual rides after every stop creates unnecessary friction and surge pricing.
    
    An hourly package (4hr/40km or 8hr/80km) gives you a dedicated driver on standby. Leave your shopping bags or files securely in the car while you attend to your engagements.`
  },
  {
    id: 'dynamic-pricing-explained',
    title: 'Demystifying Dynamic Pricing: How GoRido Keeps Fares Transparent',
    category: 'Booking Guide',
    date: 'Jul 21, 2024',
    author: 'GoRido Tech Team',
    readTime: '5 min read',
    image: assets.blog_pricing_tech,
    summary: 'Take a peek under the hood of our pricing engine to see how base fares, extra km rates, and GST taxes are calculated with precision.',
    content: `Transparency is at the heart of GoRido. Our dynamic pricing engine evaluates distance, package duration, vehicle category, and night allowances using deterministic formulas without arbitrary price spikes.
    
    Every receipt provides an itemized tax breakdown, allowing corporate clients to claim input GST credits effortlessly.`
  },
  {
    id: 'top-weekend-getaways',
    title: 'Top Scenic Weekend Road Trips You Can Take by Car This Season',
    category: 'Road Trips',
    date: 'Jul 14, 2024',
    author: 'Travel & Explore',
    readTime: '7 min read',
    image: assets.blog_scenic_getaway,
    summary: 'Discover hand-picked weekend scenic routes, highway food stops, and serene destination retreats best explored by private cab.',
    content: `Nothing beats the feeling of the open road on a long weekend. Relax in the plush back seat of an executive sedan or spacious SUV while our seasoned driver navigates mountain bends and highway expressways.
    
    Pack your playlist, unwind, and let GoRido take care of the driving.`
  }
];

const categories = ['All Articles', 'Road Trips', 'Travel Tips', 'Booking Guide'];
const articlesPerPage = 6;

const Blog = () => {
  const [blogList, setBlogList] = useState(articles);
  const [selectedCategory, setSelectedCategory] = useState('All Articles');
  const [currentPage, setCurrentPage] = useState(1);
  // Each post has its own URL (/blog/:slug) so it can be shared and indexed
  const { slug } = useParams();
  const navigate = useNavigate();
  const selectedArticle = useMemo(() => (slug ? blogList.find((a) => a.id === slug) || null : null), [slug, blogList]);
  const setSelectedArticle = (article) => navigate(article ? `/blog/${article.id}` : '/blog');

  useEffect(() => {
    const fetchApiBlogs = async () => {
      try {
        const { data } = await axios.get('/api/blogs');
        if (data.success && data.blogs?.length > 0) {
          // Normalize server blogs to match frontend fields
          const formatted = data.blogs.map((b) => ({
            id: b.slug || b._id,
            title: b.title,
            category: b.category,
            date: new Date(b.createdAt).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' }),
            author: b.author || 'GoRido Travel Desk',
            readTime: b.readTime || '5 min read',
            image: b.image || assets.blog_family_roadtrip,
            summary: b.summary,
            content: b.content
          }));
          // Put newest dynamic blogs at the top, followed by default guide articles
          setBlogList([...formatted, ...articles]);
        }
      } catch (err) {
        console.error('Error fetching dynamic blogs:', err);
      }
    };
    fetchApiBlogs();
  }, []);

  const visibleArticles = useMemo(
    () =>
      selectedCategory === 'All Articles'
        ? blogList
        : blogList.filter((article) => article.category === selectedCategory),
    [selectedCategory, blogList]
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
    <MotionMain initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }} className="relative overflow-hidden bg-[#F3F6FF] pb-20">
      <SEO
        title={selectedArticle ? `${selectedArticle.title} | GoRido Blog` : 'Travel Guides, Road Trip Tips & Cab Fare Guides'}
        description={
          selectedArticle?.summary ||
          'Read the latest articles on outstation travel, round-trip pricing explained, airport transfer tips and how cab fares are calculated.'
        }
        schema={schema}
      />

      {/* Header Banner - Clean Light Theme */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50/50 text-slate-900 py-16 md:py-24 text-center border-b border-borderColor/60">
        <BlogEditorialPattern />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/5 blur-3xl rounded-full pointer-events-none" />

        <ScrollBlurReveal className="relative px-6 max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-primary text-xs font-bold uppercase tracking-wider">
            <BookOpen size={14} className="text-amber-500" />
            GoRido Travel Insights
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 mt-4 tracking-tight">
            Guides, Tips & <span className="text-[#1D61F2]">Road Trip Insights</span>
          </h1>
          <p className="text-slate-600 max-w-xl mx-auto mt-3 text-sm sm:text-base leading-relaxed">
            Discover practical advice, route ideas, and insider tips to make every journey effortless.
          </p>
        </ScrollBlurReveal>
      </section>

      {/* Blog Feed Section */}
      <section className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto py-12">
        {/* Filter Navigation */}
        <ScrollBlurReveal className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-borderColor/60 pb-6">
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
        </ScrollBlurReveal>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 mt-8">
          {paginatedArticles.map((article, index) => {
            const CategoryIcon = categoryIconMap[article.category] || BookOpen;
            return (
              <BlurRevealItem
                as="article"
                key={article.id}
                index={index % 6}
                stagger={0.08}
                onClick={() => setSelectedArticle(article)}
                className="group flex flex-col bg-white rounded-2xl overflow-hidden shadow-[0_4px_24px_-4px_rgba(29,97,242,0.08)] hover:shadow-[0_12px_40px_-6px_rgba(29,97,242,0.15)] border border-slate-100 hover:border-[#1D61F2]/20 transition-all duration-300 cursor-pointer h-full"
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
              </BlurRevealItem>
            );
          })}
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

        {/* Road Trip & Intercity Cab Pre-Footer CTA */}
        <ScrollBlurReveal className="mt-16 sm:mt-20">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-50/90 via-white to-slate-50 p-8 sm:p-12 border border-blue-200/80 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
            <RoadTripCtaPattern />
            <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/5 blur-3xl rounded-full pointer-events-none" />
            <div className="relative max-w-xl text-center md:text-left">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider mb-3 border border-blue-100">
                <Sparkles size={12} className="text-blue-500" />
                Turn Travel Inspiration Into Reality
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Planning Your Next <span className="text-[#1D61F2]">Road Trip?</span>
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm mt-2 leading-relaxed">
                Book a verified cab with driver cab with zero hidden surcharges, flexible pickup timings, and upfront transparent fares.
              </p>
            </div>
            <div className="relative flex flex-col sm:flex-row items-center gap-3 shrink-0">
              <Link
                to="/booking?serviceType=outstation_roundtrip"
                className="w-full sm:w-auto px-7 py-3.5 bg-primary hover:bg-primary-dull text-white text-xs sm:text-sm font-bold rounded-xl transition shadow-lg shadow-primary/25 inline-flex items-center justify-center gap-2"
              >
                <span>Book Outstation Cab</span>
                <ArrowRight size={15} />
              </Link>
              <Link
                to="/cars"
                className="w-full sm:w-auto px-6 py-3.5 bg-white border border-slate-200 hover:border-primary text-slate-700 hover:text-primary text-xs sm:text-sm font-bold rounded-xl transition shadow-xs inline-flex items-center justify-center"
              >
                Explore Fleet
              </Link>
            </div>
          </div>
        </ScrollBlurReveal>
      </section>

      {/* Travel & Blog FAQs Section */}
      <PageFaqSection
        badge="Travel & Mobility FAQs"
        title="Frequently Asked Questions for Travelers"
        subtitle="Insights on planning scenic highway itineraries, understanding interstate border taxes, and traveling safely."
        faqs={[
          {
            q: "How can I plan scenic road trip itineraries with a GoRido driver?",
            a: "You can book an Outstation cab and request intermediate sightseeing detours, photography viewpoints, and clean highway restaurant halts. Our experienced highway drivers know optimal scenic routes, expressway bypasses, and hill road conditions."
          },
          {
            q: "Are interstate state border taxes and green taxes included during road trips?",
            a: "State border entry permits, national expressway FastTag tolls, and local green taxes (applicable in regions like Himachal Pradesh or Uttarakhand) are either displayed transparently upfront or billed at actual receipts with zero surcharge."
          },
          {
            q: "What safety protocols are followed for late-night highway road trips?",
            a: "All highway vehicles are speed-governed at 80 km/h in accordance with national safety norms, equipped with real-time GPS telemetry, and piloted by vetted drivers with at least 5+ years of interstate commercial driving experience."
          },
          {
            q: "How does GoRido's round-trip pricing avoid the extra charges traditional taxis add?",
            a: "Conventional taxi operators often quote a one-way fare, then add a separate return kilometer charge to cover dead mileage once you're already on the trip. GoRido bookings are round-trip from the start — the fare shown upfront already includes double the one-way distance plus a small pickup/drop buffer, so there's no surprise return-leg charge added later."
          },
          {
            q: "Can I suggest travel topics or submit guest travel stories to GoRido Blog?",
            a: "Yes! If you have explored an offbeat road trip route or have helpful driver travel tips, feel free to share your travelogue with our editorial team at cs@gorido.in."
          }
        ]}
      />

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

              {/* Contextual Trip Booking Prompt inside Modal */}
              <div className="mt-6 p-4 rounded-xl bg-blue-50/80 border border-blue-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-center sm:text-left">
                  <p className="font-bold text-xs sm:text-sm text-slate-800">Heading on a road trip?</p>
                  <p className="text-[11px] text-slate-500">Book a comfortable clean cab with an experienced highway driver.</p>
                </div>
                <Link
                  to="/booking?serviceType=outstation_roundtrip"
                  className="shrink-0 px-5 py-2 bg-primary hover:bg-primary-dull text-white text-xs font-bold rounded-lg transition inline-flex items-center gap-1.5"
                >
                  <span>Check Fares</span>
                  <ArrowRight size={13} />
                </Link>
              </div>

              <div className="mt-6 pt-6 border-t border-borderColor flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  className="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition cursor-pointer"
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
