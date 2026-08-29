import React from 'react'
import { assets } from '../assets/assets'
import { motion } from 'motion/react'

const Banner = () => {
  return (
    <motion.div 
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    className='flex flex-col md:flex-row md:items-start items-center justify-between px-6 sm:px-8 min-md:pl-14 py-8 sm:pt-10 bg-gradient-to-r from-[#0558FE] to-[#A9CFFF] max-w-6xl mx-4 sm:mx-6 md:mx-auto rounded-3xl overflow-hidden shadow-lg'>

        <div className='text-white text-center md:text-left'>
            <h2 className='text-2xl sm:text-3xl font-bold'>Do You Own a Luxury Car?</h2>
            <p className='mt-2 text-sm sm:text-base font-medium'>Monetize your vehicle effortlessly by listing it on GoRido.</p>
            <p className='max-w-130 text-xs sm:text-sm text-white/90 mt-1'>We take care of insurance, driver verification and secure payments — so you can earn passive income, stress-free.</p>

            <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className='px-6 py-2.5 bg-white hover:bg-slate-100 transition-all text-primary font-bold rounded-xl text-xs sm:text-sm mt-5 shadow-sm cursor-pointer'>List your car</motion.button>
        </div>

        <motion.img 
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        src={assets.banner_car_image} alt="car" className='max-h-36 sm:max-h-45 mt-6 md:mt-10'/>
      
    </motion.div>
  )
}

export default Banner
