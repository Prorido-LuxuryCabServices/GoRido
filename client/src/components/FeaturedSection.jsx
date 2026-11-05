import React, { useState } from 'react'
import Title from './Title'
import CarCard from './CarCard'
import { useNavigate } from 'react-router-dom'
import { useAppContext } from '../context/AppContext'
import { ArrowRight, Route, Clock, PlaneTakeoff } from 'lucide-react'
import { ScrollBlurReveal } from './animations/ScrollBlurReveal'
import { FeaturedFleetPattern } from './ContextualBgPatterns'

// The cars a first-time visitor should see: one per tier, economy first (promoting modern Force Urbania over old Tempo Traveller)
const FEATURED_MODELS = ['dzire', 'ertiga', 'crysta', 'hycross', 'urbania', 'camry'];

const pickFeatured = (cars) => {
  const picked = [];
  FEATURED_MODELS.forEach((m) => {
    let hit = cars.find((c) => `${c.brand || ''} ${c.model || ''} ${c.name || ''}`.toLowerCase().includes(m) && !picked.includes(c));
    if (!hit && m === 'urbania') {
      // Fallback if listed under van or tempo
      hit = cars.find((c) => `${c.brand || ''} ${c.model || ''} ${c.name || ''} ${c.category || ''}`.toLowerCase().includes('van') && !picked.includes(c));
    }
    if (hit) picked.push(hit);
  });
  if (picked.length < 6) {
    const rest = [...cars].filter((c) => !picked.includes(c)).sort((a, b) => (a.extra_km_rate || 0) - (b.extra_km_rate || 0));
    picked.push(...rest.slice(0, 6 - picked.length));
  }
  return picked;
};

const SERVICE_TABS = [
  { id: 'outstation', label: 'Outstation (Round Trip)', shortLabel: 'Outstation', icon: Route },
  { id: 'city_package', label: 'City Package (Hourly)', shortLabel: 'Hourly', icon: Clock },
  { id: 'airport_transfer', label: 'Airport Transfer', shortLabel: 'Airport', icon: PlaneTakeoff },
];

const FeaturedSection = () => {
  const navigate = useNavigate();
  const { cars } = useAppContext();
  const [activeService, setActiveService] = useState('outstation');

  return (
    <section 
      id="featured-fleet"
      className='relative scroll-mt-24 flex flex-col items-center py-12 sm:py-20 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 overflow-hidden bg-white transition-colors'
    >
      <FeaturedFleetPattern />
      <ScrollBlurReveal duration={0.7} yOffset={24} blur="10px">
        <Title 
          title='Top 6 Cabs, Budget to Premium' 
          subTitle='From an economy sedan to a Force Urbania: seats, bags and the per-km rate on every card.'
        />
      </ScrollBlurReveal>

      {/* Service Type Switcher Tabs (Outstation, City Package, Airport Transfer) */}
      <div className="mt-6 grid grid-cols-3 sm:flex sm:flex-wrap items-center justify-center gap-1.5 sm:gap-2 p-1.5 bg-slate-100/90 backdrop-blur-sm rounded-2xl border border-slate-200/80 shadow-xs max-w-xl mx-auto z-10 w-full sm:w-auto">
        {SERVICE_TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeService === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveService(tab.id)}
              className={`flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer select-none text-center ${
                isActive 
                  ? 'bg-primary text-white shadow-sm shadow-blue-500/25 scale-[1.02]' 
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
              }`}
            >
              <Icon size={14} className={isActive ? 'text-white' : 'text-slate-500'} />
              <span className="sm:hidden truncate">{tab.shortLabel}</span>
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* One car from each tier, cheapest first; swipe sideways on phones */}
      <div className='mt-8 sm:mt-12 w-full max-w-7xl -mx-4 px-4 sm:mx-0 sm:px-0 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:gap-8 sm:overflow-visible no-scrollbar'>
        {pickFeatured(cars).map((car, i) => (
          <div key={car._id} className='snap-start shrink-0 w-[85%] sm:w-auto'>
            <CarCard car={car} index={i} activeService={activeService} />
          </div>
        ))}
      </div>

      <ScrollBlurReveal delay={0.2} duration={0.5} yOffset={20} blur="8px">
        <button 
          type="button"
          onClick={() => {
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
