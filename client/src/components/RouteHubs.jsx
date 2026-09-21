import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  MapPin,
  Route,
  Navigation,
  Building2,
  PlaneTakeoff,
  Flower2,
  Sparkles,
  Compass,
  Palmtree,
  Landmark,
  ArrowRight,
} from 'lucide-react';
import {
  MountainWatermark,
  ExpresswayBridgeWatermark,
  TempleWatermark,
  AirportWatermark,
  BeachWatermark,
  HeritageFortWatermark,
  VineyardWatermark,
  CitySkylineWatermark,
} from './CardWatermarks';
import TiltCard from './animations/TiltCard';

const MotionDiv = motion.div;

const routeHubs = [
  {
    id: 'all-routes',
    title: 'All Routes',
    subtitle: 'Master hub for outstation, local and airport collections.',
    icon: MapPin,
    accentColor: '#2563EB',
    iconBg: 'bg-blue-50 text-blue-600 border-blue-100/80',
    arrowBg: 'bg-blue-500 hover:bg-blue-600 group-hover:bg-blue-600',
    cardBorderHover: 'hover:border-blue-300/80 hover:shadow-blue-500/10',
    watermark: MountainWatermark,
    watermarkColor: '#2563EB',
    link: '/booking?serviceType=outstation_roundtrip',
  },
  {
    id: 'pune-mumbai',
    title: 'Pune to Mumbai Routes',
    subtitle: 'Compare Pune to Mumbai Expressway and alternate corridors.',
    icon: Route,
    accentColor: '#10B981',
    iconBg: 'bg-emerald-50 text-emerald-600 border-emerald-100/80',
    arrowBg: 'bg-emerald-500 hover:bg-emerald-600 group-hover:bg-emerald-600',
    cardBorderHover: 'hover:border-emerald-300/80 hover:shadow-emerald-500/10',
    watermark: ExpresswayBridgeWatermark,
    watermarkColor: '#10B981',
    link: '/booking?pickup=Pune&drop=Mumbai&serviceType=outstation_roundtrip',
  },
  {
    id: 'mumbai-pune',
    title: 'Mumbai to Pune Routes',
    subtitle: 'Compare Mumbai to Pune route options, express cabs and fares.',
    icon: Navigation,
    accentColor: '#6366F1',
    iconBg: 'bg-indigo-50 text-indigo-600 border-indigo-100/80',
    arrowBg: 'bg-indigo-500 hover:bg-indigo-600 group-hover:bg-indigo-600',
    cardBorderHover: 'hover:border-indigo-300/80 hover:shadow-indigo-500/10',
    watermark: ExpresswayBridgeWatermark,
    watermarkColor: '#6366F1',
    link: '/booking?pickup=Mumbai&drop=Pune&serviceType=outstation_roundtrip',
  },
  {
    id: 'all-mumbai',
    title: 'All Mumbai Routes',
    subtitle: 'Mumbai origin corridors — Pune, Shirdi, Nashik, Goa and airport transfers.',
    icon: Building2,
    accentColor: '#8B5CF6',
    iconBg: 'bg-violet-50 text-violet-600 border-violet-100/80',
    arrowBg: 'bg-violet-500 hover:bg-violet-600 group-hover:bg-violet-600',
    cardBorderHover: 'hover:border-violet-300/80 hover:shadow-violet-500/10',
    watermark: CitySkylineWatermark,
    watermarkColor: '#8B5CF6',
    link: '/booking?pickup=Mumbai&serviceType=outstation_roundtrip',
  },
  {
    id: 'all-airports',
    title: 'All Airport Routes',
    subtitle: 'Airport transfer hub for PNQ, BOM, DEL and major pickup corridors.',
    icon: PlaneTakeoff,
    accentColor: '#F97316',
    iconBg: 'bg-orange-50 text-orange-600 border-orange-100/80',
    arrowBg: 'bg-orange-500 hover:bg-orange-600 group-hover:bg-orange-600',
    cardBorderHover: 'hover:border-orange-300/80 hover:shadow-orange-500/10',
    watermark: AirportWatermark,
    watermarkColor: '#F97316',
    link: '/booking?serviceType=airport_transfer',
  },
  {
    id: 'shirdi-routes',
    title: 'All Shirdi Routes',
    subtitle: 'Pilgrimage routes to Shirdi Sai Baba temple from major cities and localities.',
    icon: Flower2,
    accentColor: '#F43F5E',
    iconBg: 'bg-rose-50 text-rose-600 border-rose-100/80',
    arrowBg: 'bg-rose-500 hover:bg-rose-600 group-hover:bg-rose-600',
    cardBorderHover: 'hover:border-rose-300/80 hover:shadow-rose-500/10',
    watermark: TempleWatermark,
    watermarkColor: '#F43F5E',
    link: '/booking?drop=Shirdi&serviceType=outstation_roundtrip',
  },
  {
    id: 'akkalkot-tuljapur',
    title: 'All Akkalkot & Tuljapur',
    subtitle: 'Pilgrimage routes to Swami Samarth and Tulja Bhavani temple shrines.',
    icon: Sparkles,
    accentColor: '#F59E0B',
    iconBg: 'bg-amber-50 text-amber-600 border-amber-100/80',
    arrowBg: 'bg-amber-500 hover:bg-amber-600 group-hover:bg-amber-600',
    cardBorderHover: 'hover:border-amber-300/80 hover:shadow-amber-500/10',
    watermark: TempleWatermark,
    watermarkColor: '#F59E0B',
    link: '/booking?drop=Akkalkot&serviceType=outstation_roundtrip',
  },
  {
    id: 'nashik-routes',
    title: 'All Nashik Routes',
    subtitle: 'Nashik cab corridors for wine tours, Trimbakeshwar and weekend travel.',
    icon: Compass,
    accentColor: '#14B8A6',
    iconBg: 'bg-teal-50 text-teal-600 border-teal-100/80',
    arrowBg: 'bg-teal-500 hover:bg-teal-600 group-hover:bg-teal-600',
    cardBorderHover: 'hover:border-teal-300/80 hover:shadow-teal-500/10',
    watermark: VineyardWatermark,
    watermarkColor: '#14B8A6',
    link: '/booking?drop=Nashik&serviceType=outstation_roundtrip',
  },
  {
    id: 'goa-routes',
    title: 'All Goa Routes',
    subtitle: 'Beach holiday routes to North and South Goa coastal destinations.',
    icon: Palmtree,
    accentColor: '#06B6D4',
    iconBg: 'bg-cyan-50 text-cyan-600 border-cyan-100/80',
    arrowBg: 'bg-cyan-500 hover:bg-cyan-600 group-hover:bg-cyan-600',
    cardBorderHover: 'hover:border-cyan-300/80 hover:shadow-cyan-500/10',
    watermark: BeachWatermark,
    watermarkColor: '#06B6D4',
    link: '/booking?drop=Goa&serviceType=outstation_roundtrip',
  },
  {
    id: 'kolhapur-heritage',
    title: 'All Kolhapur & Heritage',
    subtitle: 'Kolhapur temple, heritage and business travel corridors across Maharashtra.',
    icon: Landmark,
    accentColor: '#D97706',
    iconBg: 'bg-yellow-50 text-yellow-700 border-yellow-200/80',
    arrowBg: 'bg-yellow-500 hover:bg-yellow-600 group-hover:bg-yellow-600',
    cardBorderHover: 'hover:border-yellow-300/80 hover:shadow-yellow-500/10',
    watermark: HeritageFortWatermark,
    watermarkColor: '#D97706',
    link: '/booking?drop=Kolhapur&serviceType=outstation_roundtrip',
  },
];

const RouteHubs = () => {
  return (
    <section className="relative py-16 sm:py-24 overflow-hidden bg-gradient-to-b from-white via-slate-50/40 to-white">
      {/* ────────────────────────────────────────────────────────
          OUTSIDE DECORATIVE BACKGROUND DESIGNS (Matching screenshot)
      ──────────────────────────────────────────────────────── */}
      {/* Top-Left Decorative Dot Matrix Pattern */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-dot-matrix opacity-30 sm:opacity-70 pointer-events-none [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_75%)] transition-opacity" />

      {/* Top-Right Decorative Concentric Rings */}
      <div className="absolute -top-16 -right-16 w-96 h-96 pointer-events-none opacity-20 sm:opacity-40 transition-opacity">
        <div className="absolute inset-0 rounded-full border border-primary/20" />
        <div className="absolute inset-8 rounded-full border border-primary/15" />
        <div className="absolute inset-16 rounded-full border border-primary/10" />
        <div className="absolute inset-24 rounded-full border border-primary/5" />
      </div>

      {/* Subtle ambient blur glow in center background */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-blue-500/5 blur-3xl rounded-full pointer-events-none" />

      {/* Content Container */}
      <div className="relative px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto">
        {/* Header matching screenshot */}
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-16"
        >
          <span className="text-primary text-[11px] sm:text-xs font-black uppercase tracking-[0.2em] inline-block mb-2">
            EXPLORE ROUTE HUBS
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Browse by destination
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-3 max-w-2xl mx-auto leading-relaxed">
            Find the best route hubs for airports, pilgrimages, beaches, business travel and key intercity corridors.
          </p>

          {/* Accent Mini-bar under subtitle */}
          <div className="w-12 h-1 bg-primary rounded-full mx-auto mt-4" />
        </MotionDiv>

        {/* ────────────────────────────────────────────────────────
            CARDS GRID (Inside card designs with watermarks & buttons)
        ──────────────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {routeHubs.map((hub, index) => {
            const Icon = hub.icon;
            const WatermarkComponent = hub.watermark;

            return (
              <MotionDiv
                key={hub.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="h-full"
              >
                <TiltCard
                  scale={1.025}
                  maxTilt={7}
                  innerClassName="h-full"
                >
                  <Link
                    to={hub.link}
                    className={`group relative flex flex-col justify-between bg-white rounded-3xl p-6 sm:p-7 h-full border border-slate-200/80 shadow-xs hover:shadow-2xl transition-all duration-300 overflow-hidden ${hub.cardBorderHover}`}
                  >
                    {/* Subtle top color highlight strip */}
                    <div
                      className="absolute top-0 left-6 right-6 h-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full"
                      style={{ backgroundColor: hub.accentColor }}
                    />

                    {/* ────────────────────────────────────────────────────────
                        INSIDE CARD WATERMARK GHOST ILLUSTRATION (Right Side)
                    ──────────────────────────────────────────────────────── */}
                    <div className="absolute right-1 bottom-6 w-32 h-24 sm:w-36 sm:h-28 opacity-[0.14] group-hover:opacity-[0.24] transition-all duration-500 pointer-events-none group-hover:scale-105 group-hover:-translate-y-1">
                      <WatermarkComponent color={hub.watermarkColor} className="w-full h-full" />
                    </div>

                    {/* Top: Category Icon */}
                    <div>
                      <div
                        className={`w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 shadow-xs ${hub.iconBg}`}
                      >
                        <Icon size={22} strokeWidth={2} />
                      </div>

                      {/* Card Title & Subtitle */}
                      <div className="mt-5 relative z-10">
                        <h3 className="text-base sm:text-[17px] font-bold text-slate-900 leading-snug group-hover:text-primary transition-colors duration-200">
                          {hub.title}
                        </h3>
                        <p className="text-xs text-slate-500 mt-2 leading-relaxed max-w-[210px]">
                          {hub.subtitle}
                        </p>
                      </div>
                    </div>

                    {/* Bottom: Circular Action Button */}
                    <div className="mt-6 pt-2 flex items-center justify-end relative z-10">
                      <span
                        className={`w-8 h-8 rounded-full text-white flex items-center justify-center shadow-xs transition-all duration-300 group-hover:scale-110 group-hover:translate-x-0.5 ${hub.arrowBg}`}
                      >
                        <ArrowRight size={15} strokeWidth={2.5} />
                      </span>
                    </div>
                  </Link>
                </TiltCard>
              </MotionDiv>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default RouteHubs;
