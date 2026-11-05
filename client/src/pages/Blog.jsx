import React, { useMemo, useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Sparkles, Car, Route, Lightbulb, ArrowRight, Calendar, Clock, ShieldCheck } from 'lucide-react';
import axios from 'axios';
import SEO from '../components/SEO';
import PageFaqSection from '../components/PageFaqSection';
import { assets } from '../assets/assets';
import { ScrollBlurReveal, BlurRevealItem } from '../components/animations/ScrollBlurReveal';
import { BlogEditorialPattern, RoadTripCtaPattern } from '../components/ContextualBgPatterns';
import { allBlogsData } from '../data/blogsData';

const MotionMain = motion.main;
const MotionDiv = motion.div;

const categoryIconMap = {
  'Road Trips': Car,
  'Travel Tips': Lightbulb,
  'Booking Guide': BookOpen,
  'Fleet & Luxury': Sparkles,
  'Company News': ShieldCheck,
};

const categories = ['All Articles', 'Road Trips', 'Travel Tips', 'Booking Guide', 'Fleet & Luxury', 'Company News'];
const articlesPerPage = 6;

const Blog = () => {
  const [blogList, setBlogList] = useState(allBlogsData);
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
            date: b.createdAt
              ? new Date(b.createdAt).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })
              : b.date || 'Recently Updated',
            author: b.author || 'GoRido Travel Desk',
            readTime: b.readTime || '5 min read',
            image: b.image || assets.blog_family_roadtrip,
            summary: b.summary,
            content: b.content
          }));
          // Merge API blogs with static blogs by slug/id so API edits & new admin blogs are respected,
          // while preserving the curated, verified unique image from allBlogsData
          const apiMap = new Map(formatted.map((b) => [b.id, b]));
          const merged = allBlogsData.map((sb) => {
            const apiBlog = apiMap.get(sb.id);
            if (!apiBlog) return sb;
            return {
              ...sb,
              ...apiBlog,
              image: sb.image // Always prioritize curated, verified unique image from blogsData
            };
          });
          const dynamicOnly = formatted.filter((fb) => !allBlogsData.some((sb) => sb.id === fb.id));
          setBlogList([...dynamicOnly, ...merged]);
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

  const canonicalUrl = selectedArticle ? `https://gorido.in/blog/${selectedArticle.id}` : 'https://gorido.in/blog';
  const pageTitle = selectedArticle
    ? `${selectedArticle.title} | GoRido Travel Guide`
    : 'Travel Blog & Cab Booking Guides | GoRido';
  const pageDescription = selectedArticle
    ? selectedArticle.summary
    : 'Explore road trip itineraries, expressway travel tips, fleet comparisons, and transparent cab booking guides across India.';

  return (
    <MotionMain
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white min-h-screen text-slate-900"
    >
      <SEO
        title={pageTitle}
        description={pageDescription}
        canonical={canonicalUrl}
        ogImage={selectedArticle ? (selectedArticle.image?.startsWith('http') ? selectedArticle.image : `https://gorido.in${selectedArticle.image}`) : 'https://gorido.in/gorido-logo.png'}
        ogType={selectedArticle ? 'article' : 'website'}
      />

      {/* Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-50/70 via-white to-white py-16 sm:py-20 text-center px-4">
        <BlogEditorialPattern />
        <ScrollBlurReveal className="relative max-w-3xl mx-auto">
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
          <div className="flex sm:flex-wrap overflow-x-auto no-scrollbar gap-2 pb-1 max-w-full -mx-4 px-4 sm:mx-0 sm:px-0">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => selectCategory(category)}
                className={`shrink-0 rounded-xl px-4 py-2 text-xs font-semibold transition cursor-pointer whitespace-nowrap ${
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
                    <CategoryIcon size={12} className="text-[#1D61F2]" />
                    {article.category}
                  </span>
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 p-5 sm:p-6">
                  {/* Metadata */}
                  <div className="flex items-center gap-3 text-[11px] font-medium text-slate-400">
                    <span className="inline-flex items-center gap-1">
                      <Calendar size={11} className="text-slate-400" />
                      {article.date}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-slate-300" />
                    <span className="inline-flex items-center gap-1">
                      <Clock size={11} className="text-slate-400" />
                      {article.readTime}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 group-hover:text-[#1D61F2] transition-colors duration-200 mt-2.5 line-clamp-2 leading-snug">
                    {article.title}
                  </h3>

                  {/* Summary */}
                  <p className="text-xs sm:text-sm text-slate-500 mt-2 line-clamp-3 leading-relaxed flex-1">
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
          <nav className="flex items-center justify-center gap-2 mt-12 select-none">
            {/* Mobile View: Compact Prev / Page X of Y / Next */}
            <div className="sm:hidden flex items-center justify-between w-full max-w-xs px-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setCurrentPage((p) => Math.max(1, p - 1));
                  window.scrollTo({ top: 400, behavior: 'smooth' });
                }}
                disabled={currentPage === 1}
                className="px-4 py-2 rounded-xl border border-borderColor text-xs font-semibold text-gray-700 bg-white hover:border-primary disabled:opacity-30 transition cursor-pointer shadow-2xs"
              >
                Previous
              </button>
              <span className="text-xs font-bold text-slate-700 px-3 py-1.5 bg-slate-100 rounded-xl">
                {currentPage} / {totalPages}
              </span>
              <button
                type="button"
                onClick={() => {
                  setCurrentPage((p) => Math.min(totalPages, p + 1));
                  window.scrollTo({ top: 400, behavior: 'smooth' });
                }}
                disabled={currentPage === totalPages}
                className="px-4 py-2 rounded-xl border border-borderColor text-xs font-semibold text-gray-700 bg-white hover:border-primary disabled:opacity-30 transition cursor-pointer shadow-2xs"
              >
                Next
              </button>
            </div>

            {/* Tablet & Desktop View: Full Numbered Buttons */}
            <div className="hidden sm:flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setCurrentPage((p) => Math.max(1, p - 1));
                  window.scrollTo({ top: 400, behavior: 'smooth' });
                }}
                disabled={currentPage === 1}
                className="px-4 py-2 rounded-xl border border-borderColor text-xs font-semibold text-gray-600 hover:border-primary disabled:opacity-40 transition cursor-pointer"
              >
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => {
                    setCurrentPage(page);
                    window.scrollTo({ top: 400, behavior: 'smooth' });
                  }}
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
                onClick={() => {
                  setCurrentPage((p) => Math.min(totalPages, p + 1));
                  window.scrollTo({ top: 400, behavior: 'smooth' });
                }}
                disabled={currentPage === totalPages}
                className="px-4 py-2 rounded-xl border border-borderColor text-xs font-semibold text-gray-600 hover:border-primary disabled:opacity-40 transition cursor-pointer"
              >
                Next
              </button>
            </div>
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
              <p className="text-slate-600 text-sm sm:text-base mt-2 leading-relaxed">
                Book a clean commercial cab with a certified highway driver. Fixed transparent per-km tariffs, zero surge multipliers, and 24x7 route support.
              </p>
            </div>
            <div className="relative flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <Link
                to="/booking?serviceType=outstation_roundtrip"
                className="px-6 py-3 bg-[#1D61F2] hover:bg-blue-700 text-white font-bold text-sm rounded-xl shadow-lg shadow-blue-500/20 transition flex items-center justify-center gap-2 group text-center"
              >
                <span>Book Outstation Cab</span>
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                to="/services"
                className="px-6 py-3 bg-white hover:bg-slate-50 text-slate-700 font-bold text-sm rounded-xl border border-slate-200 transition text-center"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </ScrollBlurReveal>
      </section>

      {/* Travel & Blog FAQs Section */}
      <PageFaqSection
        badge="Travel & Cab Booking FAQs"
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
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 sm:p-6 overflow-y-auto">
            <MotionDiv
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-2xl sm:rounded-3xl max-w-3xl w-full p-4 sm:p-8 md:p-10 shadow-2xl border border-borderColor my-4 sm:my-8 max-h-[92vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between border-b border-borderColor/60 pb-3 sm:pb-4">
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold">
                  {selectedArticle.category}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedArticle(null)}
                  className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-gray-600 hover:text-gray-900 font-bold flex items-center justify-center cursor-pointer transition shrink-0 active:scale-95"
                  aria-label="Close article"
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
                <img src={selectedArticle.image} alt={selectedArticle.title} className="w-full h-full object-cover" />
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
