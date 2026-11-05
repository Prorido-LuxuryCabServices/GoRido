import React from 'react';
import { Link } from 'react-router-dom';
import { 
 ArrowRight, Sparkles, Crown, Gem,
 BusFront, Bus, Briefcase, Star, Car as CarIcon, Zap, Layers
} from 'lucide-react';
import { FLEET_SEGMENTS } from '../data/fleetSegmentsData';
import TiltCard from './animations/TiltCard';
import { ScrollBlurReveal, BlurRevealItem } from './animations/ScrollBlurReveal';
import { LuxuryMeshPattern } from './ContextualBgPatterns';

const SEGMENT_ICONS = {
 all: Layers,
 'ultra-luxury': Crown,
 'mid-luxury': Gem,
 'luxury-van': BusFront,
 'luxury-coach': Bus,
 'executive-luxury': Briefcase,
 premium: Star,
 standard: CarIcon,
 'electric-ev': Zap,
};

const FleetSegmentsShowcase = () => {
  // 8 cards, economy first and luxury last (the order of FLEET_SEGMENTS)
  const displaySegments = FLEET_SEGMENTS.filter((s) => s.id !== 'all');

  return (
    <section id="fleet-segments" className="relative scroll-mt-24 py-14 sm:py-20 lg:py-24 overflow-hidden bg-gradient-to-b from-white via-slate-50/70 to-white border-b border-slate-100 transition-colors">
      <LuxuryMeshPattern />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32">
        {/* Section Header */}
        <ScrollBlurReveal duration={0.6} yOffset={24} blur="10px" className="text-center max-w-3xl mx-auto mb-8 sm:mb-14">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold tracking-wide">
            <Sparkles size={14} className="text-primary" />
            Our fleet by type
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mt-4 tracking-tight">
            8 Distinct Fleet Segments, <span className="text-[#1D61F2]">Engineered for Every Need</span>
          </h2>
          <p className="text-slate-600 mt-3 text-sm sm:text-base leading-relaxed">
            From economy sedans for everyday trips to vans and buses for groups, and luxury cars for weddings. Pick the type that fits your trip and see its per-km fare.
          </p>
        </ScrollBlurReveal>

        {/* Phones: swipe sideways through the 8 types. Larger screens: grid. */}
        <div className="-mx-4 px-4 sm:mx-0 sm:px-0 flex gap-3 overflow-x-auto snap-x snap-mandatory pb-3 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-6 sm:overflow-visible no-scrollbar">
          {displaySegments.map((segment, index) => {
            const IconComp = SEGMENT_ICONS[segment.id] || CarIcon;
            return (
              <BlurRevealItem
                key={segment.id}
                index={index}
                stagger={0.06}
                className="w-[78%] max-w-72 shrink-0 snap-start sm:w-full sm:max-w-none sm:shrink h-auto"
              >
                <TiltCard
                  scale={1.03}
                  maxTilt={8}
                  innerClassName="group relative h-full bg-white rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-2xl hover:border-primary/40 transition-all duration-300 overflow-hidden"
                >
                  <Link
                    to={`/booking?tier=${segment.id}`}
                    aria-label={`${segment.name}: book now`}
                    className="relative flex h-full flex-col justify-between p-5 sm:p-6"
                  >
                    {/* Ambient Top Corner Gradient Accent */}
                    <div
                      className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${segment.gradient} opacity-10 rounded-bl-full pointer-events-none group-hover:opacity-20 transition-opacity duration-500`}
                    />

                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="w-11 h-11 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-700 shadow-2xs group-hover:scale-105 group-hover:bg-blue-50/70 group-hover:text-primary transition-all duration-300">
                          <IconComp size={20} strokeWidth={1.8} />
                        </div>
                        <span
                          className={`inline-flex items-center gap-1 text-[11px] font-medium px-2.5 py-1 rounded-full border shadow-2xs ${segment.accentBg}`}
                        >
                          <IconComp size={11} strokeWidth={2} />
                          <span>{segment.badge}</span>
                        </span>
                      </div>

                      <h3 className="text-base sm:text-lg font-semibold text-slate-900 mt-4 group-hover:text-primary transition-colors leading-snug">
                        {segment.name}
                      </h3>
                      <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed font-normal">
                        {segment.tagline}
                      </p>

                      <div className="mt-4 pt-3.5 border-t border-slate-100">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                          Cars:
                        </span>
                        <p className="text-xs font-semibold text-slate-800 mt-0.5 line-clamp-2">
                          {segment.fleetModels || segment.sampleModels}
                        </p>
                      </div>

                      {segment.highlights && (
                        <div className="mt-3 flex flex-wrap gap-1">
                          {segment.highlights.slice(0, 2).map((hl, i) => (
                            <span key={i} className="text-[10px] font-medium text-slate-600 bg-slate-100/90 px-2 py-0.5 rounded-md">
                              ✓ {hl}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Footer: starting per-km fare (from the rate sheet) and the call to action */}
                    <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                      <div>
                        <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider block">Fares from</span>
                        <span className="text-sm sm:text-base font-black text-emerald-700">
                          ₹{segment.startingPerKm}
                          <span className="text-xs text-slate-500 font-normal"> / km</span>
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-primary text-white text-xs font-bold shadow-xs group-hover:shadow-md transition-all">
                        <span>Book now</span>
                        <ArrowRight size={13} />
                      </span>
                    </div>
                  </Link>
                </TiltCard>
              </BlurRevealItem>
            );
          })}
        </div>
        <p className="sm:hidden text-center text-[11px] text-slate-400 mt-1">Swipe to see all 8 →</p>

        {/* Bottom link to the full fleet */}
        <div className="text-center mt-8 sm:mt-14">
          <Link
            to="/cars"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold shadow-lg hover:shadow-xl transition-all"
          >
            <span>See all cars</span>
            <ArrowRight size={15} className="text-blue-400" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default FleetSegmentsShowcase;
