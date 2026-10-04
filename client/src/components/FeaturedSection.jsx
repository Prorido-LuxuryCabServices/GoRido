import React from 'react'
import Title from './Title'
import CarCard from './CarCard'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'
import { ArrowRight } from 'lucide-react'
import { ScrollBlurReveal } from './animations/ScrollBlurReveal'
import { FeaturedFleetPattern } from './ContextualBgPatterns'

// The cars a first-time visitor should see: one per tier, economy first
const FEATURED_MODELS = ['dzire', 'ertiga', 'crysta', 'hycross', 'tempo traveller', 'camry'];
const pickFeatured = (cars) => {
 const picked = [];
 FEATURED_MODELS.forEach((m) => {
 const hit = cars.find((c) => `${c.brand} ${c.model} ${c.name || ''}`.toLowerCase().includes(m) && !picked.includes(c));
 if (hit) picked.push(hit);
 });
 if (picked.length < 6) {
 const rest = [...cars].filter((c) => !picked.includes(c)).sort((a, b) => (a.extra_km_rate || 0) - (b.extra_km_rate || 0));
 picked.push(...rest.slice(0, 6 - picked.length));
 }
 return picked;
};

const FeaturedSection = () => {

 const navigate = useNavigate()
 const {cars} = useAppContext()

 return (
 <section 
 id="featured-fleet"
 className='relative scroll-mt-24 flex flex-col items-center py-12 sm:py-20 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 overflow-hidden bg-white transition-colors'
 >
 <FeaturedFleetPattern />
 <ScrollBlurReveal duration={0.7} yOffset={24} blur="10px">
 <Title title='Top 6 Cabs, Budget to Premium' subTitle='From an economy sedan to a Tempo Traveller: seats, bags and the per-km rate on every card.'/>
 </ScrollBlurReveal>

 {/* One car from each tier, cheapest first; swipe sideways on phones */}
 <div className='mt-8 sm:mt-14 w-full max-w-7xl -mx-4 px-4 sm:mx-0 sm:px-0 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-8 sm:overflow-visible'>
 {pickFeatured(cars).map((car, i) => (
 <div key={car._id} className='snap-start shrink-0 w-[85%] sm:w-auto'>
 <CarCard car={car} index={i} />
 </div>
 ))}
 </div>

 <ScrollBlurReveal delay={0.2} duration={0.5} yOffset={20} blur="8px">
 <button 
 type="button"
 onClick={()=> {
 navigate('/cars');
 }}
 className='flex items-center justify-center gap-2 px-6 py-2.5 border border-borderColor hover:border-primary/50 hover:bg-gray-50 text-slate-700 rounded-xl mt-10 sm:mt-16 text-xs sm:text-sm font-semibold cursor-pointer transition'
 >
 <span>Explore all cars</span>
 <ArrowRight size={15} className="text-primary" />
 </button>
 </ScrollBlurReveal>
 
 </section>
 )
}

export default FeaturedSection
