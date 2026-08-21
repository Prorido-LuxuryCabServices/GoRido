import React, { useMemo, useState } from 'react'
import { motion } from 'motion/react'
import { assets } from '../assets/assets'

const MotionMain = motion.main
const MotionDiv = motion.div
const MotionArticle = motion.article

const articles = [
  { title: 'How to choose the right rental car for your next trip', category: 'Travel Tips', date: 'August 14, 2026', image: assets.car_image1 },
  { title: 'Five easy ways to make every road trip more comfortable', category: 'Road Trips', date: 'August 8, 2026', image: assets.banner_car_image },
  { title: 'A simple guide to booking your first rental car', category: 'Booking Guide', date: 'August 4, 2026', image: assets.main_car },
  { title: 'City driving made easy: what to look for in a rental', category: 'Travel Tips', date: 'July 31, 2026', image: assets.car_image2 },
  { title: 'Plan the perfect weekend escape by car', category: 'Road Trips', date: 'July 28, 2026', image: assets.car_image3 },
  { title: 'Everything you need to know before car pickup', category: 'Booking Guide', date: 'July 22, 2026', image: assets.car_image4 },
  { title: 'Six scenic drives worth adding to your travel list', category: 'Road Trips', date: 'July 16, 2026', image: assets.testimonial_image_1 },
  { title: 'How flexible car rental helps your business travel', category: 'Travel Tips', date: 'July 12, 2026', image: assets.testimonial_image_2 },
  { title: 'How to return your rental car with confidence', category: 'Booking Guide', date: 'July 9, 2026', image: assets.car_image1 },
]

const categories = ['All Articles', 'Travel Tips', 'Road Trips', 'Booking Guide']
const articlesPerPage = 6

const Blog = () => {
  const [selectedCategory, setSelectedCategory] = useState('All Articles')
  const [currentPage, setCurrentPage] = useState(1)
  const visibleArticles = useMemo(
    () => selectedCategory === 'All Articles' ? articles : articles.filter((article) => article.category === selectedCategory),
    [selectedCategory],
  )
  const totalPages = Math.ceil(visibleArticles.length / articlesPerPage)
  const paginatedArticles = visibleArticles.slice((currentPage - 1) * articlesPerPage, currentPage * articlesPerPage)

  const selectCategory = (category) => {
    setSelectedCategory(category)
    setCurrentPage(1)
  }

  return (
    <MotionMain initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>
      <section className="bg-light py-18 md:py-24 text-center">
        <MotionDiv initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="px-6">
          <p className="text-primary font-medium">Blog</p>
          <h1 className="text-3xl md:text-4xl font-semibold text-gray-900 mt-2">Things to do and ways to <span className="text-primary">get there</span></h1>
          <p className="text-gray-500 max-w-xl mx-auto mt-4">Tips, inspiration, and practical guides for every journey you take.</p>
        </MotionDiv>
      </section>

      <section className="px-6 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto py-16 md:py-20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <p className="text-primary text-sm uppercase tracking-widest font-semibold">Explore</p>
            <h2 className="text-2xl font-semibold text-gray-900 mt-2">Related Articles</h2>
          </div>
          <div className="flex flex-wrap gap-2" aria-label="Filter blog articles">
            {categories.map((category) => (
              <button key={category} type="button" onClick={() => selectCategory(category)} className={`rounded-full px-4 py-2 text-sm transition cursor-pointer ${selectedCategory === category ? 'bg-primary text-white' : 'bg-light text-gray-600 hover:bg-primary/10 hover:text-primary'}`}>
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
          {paginatedArticles.map((article, index) => (
            <MotionArticle key={article.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: index * 0.06 }} className="overflow-hidden rounded-xl border border-borderColor bg-white shadow-sm">
              <img src={article.image} alt="" className="w-full h-48 object-cover bg-light" />
              <div className="p-5">
                <span className="inline-flex bg-primary/10 text-primary px-2.5 py-1 rounded-full text-xs font-medium">{article.category}</span>
                <h3 className="text-lg leading-6 font-semibold text-gray-900 mt-3">{article.title}</h3>
                <p className="text-sm text-gray-500 mt-4">{article.date}</p>
              </div>
            </MotionArticle>
          ))}
        </div>

        {visibleArticles.length === 0 && <p className="text-center text-gray-500 py-16">No articles are available in this category yet.</p>}

        {totalPages > 1 && (
          <nav className="flex items-center justify-center gap-2 mt-12" aria-label="Blog pagination">
            <button type="button" onClick={() => setCurrentPage((page) => Math.max(1, page - 1))} disabled={currentPage === 1} className="px-3 py-2 rounded-lg border border-borderColor text-sm text-gray-600 hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-40 transition cursor-pointer">Previous</button>
            {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
              <button key={page} type="button" onClick={() => setCurrentPage(page)} aria-current={page === currentPage ? 'page' : undefined} className={`w-10 h-10 rounded-lg text-sm font-medium transition cursor-pointer ${page === currentPage ? 'bg-primary text-white' : 'border border-borderColor text-gray-600 hover:border-primary hover:text-primary'}`}>{page}</button>
            ))}
            <button type="button" onClick={() => setCurrentPage((page) => Math.min(totalPages, page + 1))} disabled={currentPage === totalPages} className="px-3 py-2 rounded-lg border border-borderColor text-sm text-gray-600 hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-40 transition cursor-pointer">Next</button>
          </nav>
        )}
      </section>
    </MotionMain>
  )
}

export default Blog
