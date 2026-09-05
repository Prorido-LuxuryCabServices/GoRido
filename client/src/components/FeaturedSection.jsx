import React from 'react'
import Title from './Title'
import { assets } from '../assets/assets'
import CarCard from './CarCard'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'

const FeaturedSection = () => {

    const navigate = useNavigate()
    const {cars} = useAppContext()

  return (
    <motion.div 
    id="featured-fleet"
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 1, ease: "easeOut" }}
    className='scroll-mt-24 flex flex-col items-center py-16 sm:py-24 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32'>

        <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        >
            <Title title='Featured Cabs & Fleet' subTitle='Explore our affordable, verified chauffeur-driven cabs available for your next trip.'/>
        </motion.div>

        <motion.div 
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
        className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-10 sm:mt-18 w-full max-w-7xl'>
        {
            [...cars]
              .sort((a, b) => (a.starting_from || a.pricePerDay || a.airport_base_price || 0) - (b.starting_from || b.pricePerDay || b.airport_base_price || 0))
              .slice(0, 6)
              .map((car)=> (
                <motion.div key={car._id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: "easeOut"  }}
                >
                    <CarCard car={car}/>
                </motion.div>
            ))
        }
        </motion.div>

        <motion.button 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.4 }}
        onClick={()=> {
            navigate('/cars');
        }}
         className='flex items-center justify-center gap-2 px-6 py-2.5 border border-borderColor hover:border-primary/50 hover:bg-gray-50 rounded-xl mt-10 sm:mt-16 text-xs sm:text-sm font-semibold cursor-pointer transition'>
            <span>Explore all cars</span>
            <ArrowRight size={15} className="text-primary" />
        </motion.button>
      
    </motion.div>
  )
}

export default FeaturedSection
