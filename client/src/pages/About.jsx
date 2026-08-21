import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { assets } from '../assets/assets'

const MotionMain = motion.main
const MotionSection = motion.section
const MotionDiv = motion.div
const MotionArticle = motion.article

const values = [
  { number: '01', title: 'Reliable vehicles', description: 'Every vehicle is selected to offer a comfortable, dependable drive for every kind of journey.' },
  { number: '02', title: 'Easy booking', description: 'Find the right car, choose your dates, and book in just a few simple steps.' },
  { number: '03', title: 'Trusted support', description: 'Our friendly team is here to make every rental smooth from pickup to return.' },
]

const benefits = [
  'A quality selection of cars for every occasion',
  'Straightforward pricing with no unnecessary surprises',
  'Flexible rentals built around your schedule',
  'Helpful support whenever you need us',
]

const stats = [
  { value: '500+', label: 'Happy drivers' },
  { value: '50+', label: 'Quality vehicles' },
  { value: '4.9/5', label: 'Customer rating' },
]

const About = () => {
  return (
    <MotionMain initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }}>
      <section className="overflow-hidden bg-light">
        <div className="px-6 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto min-h-125 py-16 md:py-20 flex flex-col-reverse md:flex-row items-center gap-10">
          <MotionDiv initial={{ opacity: 0, x: -28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.55 }} className="md:w-1/2">
            <p className="text-primary text-sm uppercase tracking-widest font-semibold">About CarRental</p>
            <h1 className="text-4xl lg:text-5xl font-semibold text-gray-900 leading-tight mt-4">More than a car rental, <span className="text-primary">your road-trip partner.</span></h1>
            <p className="text-gray-600 text-lg leading-8 mt-6 max-w-xl">We make it simple to find a vehicle that fits your plans—whether you are heading out for business, a weekend away, or an everyday drive.</p>
            <Link to="/cars" className="inline-flex mt-8 px-7 py-3 bg-primary hover:bg-primary-dull text-white rounded-lg font-medium transition">Explore our cars</Link>
          </MotionDiv>

          <MotionDiv initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="md:w-1/2 relative">
            <div className="absolute inset-7 bg-primary/10 rounded-full blur-3xl" />
            <img src={assets.main_car} alt="Premium rental car" className="relative w-full max-w-xl mx-auto drop-shadow-xl" />
          </MotionDiv>
        </div>
      </section>

      <MotionSection initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.55 }} className="px-6 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-20">
          <div className="bg-light rounded-2xl p-5 md:p-8">
            <img src={assets.banner_car_image} alt="Luxury car available to rent" className="w-full rounded-xl" />
          </div>
          <div>
            <p className="text-primary text-sm uppercase tracking-widest font-semibold">Who we are</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mt-3">Making every journey feel effortless.</h2>
            <p className="text-gray-600 leading-7 mt-5">CarRental was built around one simple idea: renting a car should feel as exciting as planning the trip itself. We connect drivers with well-maintained vehicles and a booking experience that stays clear, quick, and stress-free.</p>
            <p className="text-gray-600 leading-7 mt-4">From city errands to memorable escapes, we are here to help you travel with confidence and comfort.</p>
          </div>
        </div>
      </MotionSection>

      <section className="bg-light py-20 md:py-24">
        <div className="px-6 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto">
          <MotionDiv initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.45 }} className="text-center max-w-2xl mx-auto">
            <p className="text-primary text-sm uppercase tracking-widest font-semibold">What drives us</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mt-3">A better way to get moving.</h2>
          </MotionDiv>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            {values.map((value, index) => (
              <MotionArticle key={value.title} initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.45, delay: index * 0.1 }} className="bg-white rounded-xl border border-borderColor p-7">
                <span className="text-primary text-sm font-semibold">{value.number}</span>
                <h3 className="text-xl text-gray-900 font-semibold mt-5">{value.title}</h3>
                <p className="text-gray-500 leading-7 mt-3">{value.description}</p>
              </MotionArticle>
            ))}
          </div>
        </div>
      </section>

      <MotionSection initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.55 }} className="px-6 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto py-20 md:py-28">
        <div className="bg-primary rounded-2xl p-8 md:p-12 text-white grid grid-cols-1 lg:grid-cols-2 gap-12 items-center overflow-hidden relative">
          <div className="absolute -right-20 -bottom-28 w-96 h-96 rounded-full bg-white/10" />
          <div className="relative">
            <p className="text-white/75 text-sm uppercase tracking-widest font-semibold">Why choose us</p>
            <h2 className="text-3xl md:text-4xl font-semibold mt-3">Ready when you are.</h2>
            <ul className="mt-7 space-y-4">
              {benefits.map((benefit) => <li key={benefit} className="flex items-start gap-3"><span className="mt-0.5 w-5 h-5 shrink-0 rounded-full bg-white/20 flex items-center justify-center text-xs">✓</span><span>{benefit}</span></li>)}
            </ul>
            <Link to="/cars" className="inline-flex mt-8 px-7 py-3 bg-white hover:bg-gray-100 text-primary rounded-lg font-medium transition">Browse vehicles</Link>
          </div>
          <div className="relative grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-4">
            {stats.map((stat) => <div key={stat.label} className="bg-white/10 border border-white/15 rounded-xl px-6 py-5"><p className="text-3xl font-semibold">{stat.value}</p><p className="text-white/75 mt-1">{stat.label}</p></div>)}
          </div>
        </div>
      </MotionSection>
    </MotionMain>
  )
}

export default About
