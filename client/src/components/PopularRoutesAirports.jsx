import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Plane, ArrowRight, Car } from 'lucide-react';
import { ScrollBlurReveal, BlurRevealItem } from './animations/ScrollBlurReveal';
import TiltCard from './animations/TiltCard';
import { ALL_ROUTES, cityName, cityPagePath, cityState } from '../data/routeCatalog';
import { AIRPORTS, airportPath } from '../data/airportPages';

// Homepage: popular outstation routes and the main airports. This is the section the client liked
// (look and feel unchanged). Routes are grouped India → state → city → route, every card opens its
// own page, and no rates are shown here (fares are on the pages themselves).

// [from, to] pairs that have a route page
const POPULAR_PAIRS = [
  ['delhi', 'agra'], ['delhi', 'jaipur'], ['delhi', 'dehradun'], ['delhi', 'haridwar'], ['dehradun', 'haridwar'],
  ['lucknow', 'varanasi'], ['chandigarh', 'shimla'], ['chandigarh', 'manali'], ['jaipur', 'udaipur'], ['amritsar', 'chandigarh'],
  ['mumbai', 'pune'], ['mumbai', 'nashik'], ['mumbai', 'shirdi'], ['pune', 'shirdi'], ['ahmedabad', 'vadodara'],
  ['ahmedabad', 'rajkot'], ['surat', 'mumbai'], ['bengaluru', 'mysore'], ['bengaluru', 'ooty'], ['chennai', 'puducherry'],
  ['chennai', 'tirupati'], ['hyderabad', 'vijayawada'], ['kochi', 'munnar'], ['kolkata', 'siliguri'], ['indore', 'bhopal'],
];

const REGIONS = [
  { id: 'all', label: 'All India' },
  { id: 'north', label: 'North' },
  { id: 'west', label: 'West' },
  { id: 'south', label: 'South' },
  { id: 'central', label: 'Central & East' },
];

const REGION_OF_STATE = {
  Delhi: 'north', Uttarakhand: 'north', 'Uttar Pradesh': 'north', Rajasthan: 'north', Chandigarh: 'north', Punjab: 'north',
  'Himachal Pradesh': 'north', Haryana: 'north',
  Maharashtra: 'west', Gujarat: 'west', Goa: 'west',
  Karnataka: 'south', 'Tamil Nadu': 'south', Kerala: 'south', Telangana: 'south', 'Andhra Pradesh': 'south', Puducherry: 'south',
};
const regionOf = (state) => REGION_OF_STATE[state] || 'central';
const STATE_ORDER = [
  'Delhi', 'Uttarakhand', 'Uttar Pradesh', 'Rajasthan', 'Chandigarh', 'Punjab', 'Himachal Pradesh',
  'Maharashtra', 'Gujarat', 'Goa', 'Karnataka', 'Tamil Nadu', 'Kerala', 'Telangana', 'Andhra Pradesh', 'Puducherry',
];

const TOP_AIRPORT_CODES = ['DEL', 'BOM', 'BLR', 'HYD', 'MAA', 'CCU', 'MOA', 'AMD', 'JAI', 'COK', 'PNQ', 'LKO'];

// About 55 km/h on highways, rounded to the nearest half hour
const driveTime = (km) => {
  const h = Math.max(1, Math.round((km / 55) * 2) / 2);
  return `${h} hrs`;
};

const ROUTES = POPULAR_PAIRS.map(([from, to]) => ALL_ROUTES.find((r) => r.from === from && r.to === to))
  .filter(Boolean)
  .map((r) => ({ ...r, state: cityState(r.from), region: regionOf(cityState(r.from)) }));

const PopularRoutesAirports = () => {
  const [selectedRegion, setSelectedRegion] = useState('all');

  // Visible routes in a fixed north-to-south order (state order, then the order above)
  const { routes, cities } = useMemo(() => {
    const visible = ROUTES.filter((r) => selectedRegion === 'all' || r.region === selectedRegion)
      .map((r, i) => ({ r, i }))
      .sort((x, y) => {
        const ia = STATE_ORDER.indexOf(x.r.state);
        const ib = STATE_ORDER.indexOf(y.r.state);
        return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib) || x.i - y.i;
      })
      .map(({ r }) => r);
    return { routes: visible, cities: [...new Set(visible.map((r) => r.from))] };
  }, [selectedRegion]);

  const airports = useMemo(() => TOP_AIRPORT_CODES.map((c) => AIRPORTS.find((a) => a.code === c)).filter(Boolean), []);

  return (
    <section
      id="routes"
      className="relative scroll-mt-24 py-16 sm:py-22 bg-gradient-to-b from-slate-50 via-blue-50/20 to-slate-50 border-t border-slate-200/80 overflow-hidden transition-colors"
    >
      <div className="absolute inset-0 bg-dot-matrix-subtle opacity-30 pointer-events-none" />
      <div className="absolute top-1/4 left-1/12 w-96 h-96 bg-blue-500/[0.04] blur-3xl rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/12 w-96 h-96 bg-indigo-500/[0.04] blur-3xl rounded-full pointer-events-none" />

      <div className="hidden sm:block absolute top-0 left-0 w-80 sm:w-96 md:w-[460px] h-full pointer-events-none select-none z-0 overflow-hidden">
        <svg viewBox="0 0 460 600" fill="none" className="w-full h-full text-[#1D61F2]">
          <circle cx="40" cy="90" r="80" stroke="currentColor" strokeWidth="1" strokeOpacity="0.08" />
          <circle cx="40" cy="90" r="160" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" strokeOpacity="0.12" />
          <circle cx="40" cy="90" r="250" stroke="currentColor" strokeWidth="1" strokeOpacity="0.06" />
          <path d="M -30 240 C 90 180, 160 140, 260 70 C 310 35, 360 25, 430 15" stroke="currentColor" strokeWidth="2" strokeDasharray="5 7" strokeOpacity="0.18" />
          <circle cx="100" cy="180" r="3" fill="currentColor" fillOpacity="0.25" />
          <circle cx="210" cy="110" r="4" fill="currentColor" fillOpacity="0.3" />
          <circle cx="320" cy="45" r="3" fill="currentColor" fillOpacity="0.2" />
        </svg>
      </div>
      <div className="hidden sm:block absolute bottom-0 right-0 w-80 sm:w-96 md:w-[480px] h-full pointer-events-none select-none z-0 overflow-hidden">
        <svg viewBox="0 0 480 600" fill="none" className="w-full h-full text-[#1D61F2]">
          <path d="M 480 340 C 370 410, 290 320, 180 430 C 100 510, 40 480, -20 540" stroke="currentColor" strokeWidth="2.5" strokeDasharray="8 6" strokeOpacity="0.15" />
          <path d="M 480 440 C 390 490, 330 420, 230 520" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.1" />
          <circle cx="410" cy="480" r="90" stroke="currentColor" strokeWidth="1" strokeOpacity="0.08" />
          <circle cx="410" cy="480" r="170" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" strokeOpacity="0.1" />
        </svg>
      </div>

      <div className="relative px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto z-10">
        <ScrollBlurReveal className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/80 text-[#1D61F2] text-xs font-bold uppercase tracking-wider mb-2.5">
            <Car size={13} />
            Where we go
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            Top Intercity Cabs &amp; <span className="text-[#1D61F2]">Airport Transfers</span>
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm md:text-base mt-2 leading-relaxed">
            The top {ROUTES.length} intercity routes and top {airports.length} airports across India in 100+ cities. Tap one to see its page and the full fare breakup.
          </p>
        </ScrollBlurReveal>

        {/* Popular intercity routes, grouped by state */}
        <div className="mb-14">
          <ScrollBlurReveal yOffset={16} blur="8px" className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <div>
              <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
                <MapPin size={16} className="text-[#1D61F2]" />
                <span>Top {ROUTES.length} Intercity Routes</span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">India &gt; state &gt; city &gt; route</p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {REGIONS.map((reg) => (
                <button
                  key={reg.id}
                  type="button"
                  onClick={() => setSelectedRegion(reg.id)}
                  className={`px-3.5 py-2 sm:py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    selectedRegion === reg.id
                      ? 'bg-[#1D61F2] text-white shadow-xs'
                      : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200'
                  }`}
                >
                  {reg.label}
                </button>
              ))}
            </div>
          </ScrollBlurReveal>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2 sm:gap-3">
            {routes.map((route, idx) => (
              <BlurRevealItem key={route.slug} index={idx} stagger={0.04} className="w-full h-full">
                <TiltCard
                  scale={1.03}
                  maxTilt={8}
                  innerClassName="bg-white rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-200 group h-full"
                >
                  <Link to={`/route/${route.slug}`} className="flex flex-col justify-between h-full p-2.5 sm:p-3">
                    <div>
                      <div className="flex items-center justify-between text-[11px] text-slate-400 font-medium mb-1.5 pb-1 border-b border-slate-100">
                        <span>about {driveTime(route.km)}</span>
                        <span>{route.km} km</span>
                      </div>
                      <div className="text-xs sm:text-[13px] font-extrabold text-slate-900 group-hover:text-[#1D61F2] transition-colors leading-snug mb-0.5 sm:truncate">
                        {cityName(route.from)} ➔ {cityName(route.to)}
                      </div>
                      <div className="hidden sm:block text-[11px] text-slate-400">AC Sedan / SUV</div>
                    </div>
                    <div className="mt-2 pt-1.5 border-t border-slate-100 flex items-center justify-between">
                      <span className="text-[10.5px] text-slate-400 font-medium truncate pr-1"><span className="sm:hidden">{route.state}</span><span className="hidden sm:inline">{route.state} · 2-Way Round-Trip</span></span>
                      <span className="w-6 h-6 rounded-full bg-blue-50 text-[#1D61F2] group-hover:bg-[#1D61F2] group-hover:text-white transition-colors flex items-center justify-center shrink-0">
                        <ArrowRight size={11} />
                      </span>
                    </div>
                  </Link>
                </TiltCard>
              </BlurRevealItem>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5">
            {cities.map((c) => (
              <Link key={c} to={cityPagePath(c)} className="inline-block py-2 sm:py-0.5 text-[11px] font-bold text-[#1D61F2] hover:underline">
                All cabs from {cityName(c)} →
              </Link>
            ))}
          </div>
          <p className="mt-5 text-xs text-slate-500">
            <Link to="/our-presence" className="inline-block py-2 font-bold text-[#1D61F2] hover:underline">
              All cities we serve →
            </Link>
          </p>
        </div>

        {/* Top Indian airports */}
        <div>
          <ScrollBlurReveal yOffset={16} blur="8px" className="flex items-center justify-between mb-4">
            <h3 className="text-sm sm:text-base font-bold text-slate-900 flex items-center gap-2">
              <Plane size={16} className="text-[#1D61F2]" />
              <span>Top {airports.length} Indian Airports</span>
            </h3>
            <Link to="/airports" className="text-xs text-[#1D61F2] font-bold hover:underline py-2 pl-2">
              All {AIRPORTS.length} airports →
            </Link>
          </ScrollBlurReveal>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3">
            {airports.map((airport, idx) => (
              <BlurRevealItem key={airport.code} index={idx} stagger={0.05} className="w-full h-full">
                <TiltCard
                  scale={1.03}
                  maxTilt={8}
                  innerClassName="bg-white rounded-xl border border-slate-200 hover:border-blue-300 hover:shadow-lg transition-all duration-200 group h-full"
                >
                  <Link to={airportPath(airport.code)} className="flex flex-col justify-between h-full p-2.5 sm:p-3">
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="px-1.5 py-0.5 rounded bg-blue-50 text-[#1D61F2] font-black text-[10.5px] border border-blue-100">
                          {airport.code}
                        </span>
                        <Plane size={13} className="text-slate-400 group-hover:text-[#1D61F2] transition-colors" />
                      </div>
                      <h4 className="font-bold text-xs text-slate-900 line-clamp-1 leading-snug">{airport.city}</h4>
                      <p className="text-[10.5px] text-slate-400 line-clamp-1">{airport.name}</p>
                    </div>
                    <div className="mt-2 pt-1.5 border-t border-slate-100 flex items-center justify-between text-[10.5px] text-slate-400">
                      <span className="truncate">{airport.state}</span>
                      <ArrowRight size={11} className="text-slate-400 group-hover:text-[#1D61F2] shrink-0" />
                    </div>
                  </Link>
                </TiltCard>
              </BlurRevealItem>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PopularRoutesAirports;
