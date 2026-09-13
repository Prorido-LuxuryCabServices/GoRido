import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { 
  ArrowRight, Sparkles, CheckCircle2, Crown, Gem, 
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
  const navigate = useNavigate();

  // Exclude 'all' from the 8 showcase cards
  const displaySegments = FLEET_SEGMENTS.filter((s) => s.id !== 'all');

  const handleSegmentClick = (segmentId) => {
    navigate(`/cars?segment=${segmentId}#fleet-list`);
    window.scrollTo(0, 0);
  };

  return (
    <section className="relative py-20 lg:py-28 overflow-hidden bg-gradient-to-b from-white via-slate-50/70 to-white border-b border-slate-100">
      <LuxuryMeshPattern />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32">
        {/* Section Header */}
        <ScrollBlurReveal duration={0.6} yOffset={24} blur="10px" className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold tracking-wide">
            <Sparkles size={14} className="text-primary" />
            Curated Mobility Classification
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-slate-900 mt-4 tracking-tight">
            8 Distinct Fleet Segments, <span className="text-[#1D61F2]">Engineered for Every Need</span>
          </h2>
          <p className="text-slate-600 mt-3 text-sm sm:text-base leading-relaxed">
            From smart daily city commutes to high-profile dignitary delegations and 55-seater luxury highway coaches — choose the tier that matches your prestige and travel occasion.
          </p>
        </ScrollBlurReveal>

        {/* 8-Card Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {displaySegments.map((segment, index) => {
            const IconComp = SEGMENT_ICONS[segment.id] || CarIcon;
            return (
            <BlurRevealItem
              key={segment.id}
              index={index}
              stagger={0.06}
              className="w-full h-full"
            >
              <TiltCard
                onClick={() => handleSegmentClick(segment.id)}
                scale={1.03}
                maxTilt={8}
                innerClassName="group relative h-full bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs hover:shadow-2xl hover:border-primary/40 transition-all duration-300 flex flex-col justify-between cursor-pointer overflow-hidden"
              >
                {/* Ambient Top Corner Gradient Accent */}
                <div
                  className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${segment.gradient} opacity-10 rounded-bl-full pointer-events-none group-hover:opacity-20 transition-opacity duration-500`}
                />

                <div>
                  {/* Segment Icon & Badge Header */}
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

                  {/* Segment Title & Tagline */}
                  <h3 className="text-base sm:text-lg font-semibold text-slate-900 mt-4 group-hover:text-primary transition-colors leading-snug">
                    {segment.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1.5 line-clamp-2 leading-relaxed font-normal">
                    {segment.tagline}
                  </p>

                  {/* Representative Models */}
                  <div className="mt-4 pt-3.5 border-t border-slate-100">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                      Sample Vehicles:
                    </span>
                    <p className="text-xs font-semibold text-slate-800 mt-0.5 line-clamp-2">
                      {segment.sampleModels}
                    </p>
                  </div>

                  {/* Features Pills */}
                  {segment.highlights && (
                    <div className="mt-3 flex flex-wrap gap-1">
                      {segment.highlights.slice(0, 2).map((hl, i) => (
                        <span
                          key={i}
                          className="text-[10px] font-medium text-slate-600 bg-slate-100/90 px-2 py-0.5 rounded-md"
                        >
                          ✓ {hl}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Footer: Starting Tariff & Action Link */}
                <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 font-medium block">Tariff from</span>
                    <span className="text-sm sm:text-base font-black text-emerald-700">
                      ₹{segment.startingPerKm}
                      <span className="text-xs text-slate-500 font-normal"> / km</span>
                    </span>
                  </div>

                  <div className="flex items-center gap-1 text-xs font-bold text-primary group-hover:translate-x-1 transition-transform">
                    <span>View Fleet</span>
                    <ArrowRight size={13} />
                  </div>
                </div>
              </TiltCard>
            </BlurRevealItem>
          );
        })}
        </div>

        {/* Bottom CTA to Full Catalog */}
        <div className="text-center mt-12 sm:mt-16">
          <button
            type="button"
            onClick={() => {
              navigate('/cars');
              window.scrollTo(0, 0);
            }}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs sm:text-sm font-bold shadow-lg hover:shadow-xl transition-all cursor-pointer"
          >
            <span>Explore All 78 Vehicles & Live Tariff Calculator</span>
            <ArrowRight size={15} className="text-blue-400" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default FleetSegmentsShowcase;
