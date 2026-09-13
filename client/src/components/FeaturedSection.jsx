import React from 'react'
import Title from './Title'
import { assets } from '../assets/assets'
import CarCard from './CarCard'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { ScrollBlurReveal } from './animations/ScrollBlurReveal'
import { FeaturedFleetPattern } from './ContextualBgPatterns'

const FeaturedSection = () => {

    const navigate = useNavigate()
    const {cars} = useAppContext()

  return (
    <section 
      id="featured-fleet"
      className='relative scroll-mt-24 flex flex-col items-center py-16 sm:py-24 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 overflow-hidden'
    >
        <FeaturedFleetPattern />
        <ScrollBlurReveal duration={0.7} yOffset={24} blur="10px">
            <Title title='Featured Cabs & Fleet' subTitle='Explore our affordable, verified chauffeur-driven cabs available for your next trip.'/>
        </ScrollBlurReveal>

        <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-10 sm:mt-18 w-full max-w-7xl'>
        {
            [...cars]
              .sort((a, b) => (a.starting_from || a.pricePerDay || a.airport_base_price || 0) - (b.starting_from || b.pricePerDay || b.airport_base_price || 0))
              .slice(0, 6)
              .map((car, i) => (
                <CarCard key={car._id} car={car} index={i} />
            ))
        }
        </div>

        <ScrollBlurReveal delay={0.2} duration={0.5} yOffset={20} blur="8px">
          <button 
            type="button"
            onClick={()=> {
                navigate('/cars');
            }}
            className='flex items-center justify-center gap-2 px-6 py-2.5 border border-borderColor hover:border-primary/50 hover:bg-gray-50 rounded-xl mt-10 sm:mt-16 text-xs sm:text-sm font-semibold cursor-pointer transition'
          >
              <span>Explore all cars</span>
              <ArrowRight size={15} className="text-primary" />
          </button>
        </ScrollBlurReveal>
      
    </section>
  )
}

export default FeaturedSection
