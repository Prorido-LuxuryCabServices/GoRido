import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Car as CarIcon, Search, X } from 'lucide-react';
import SEO from '../components/SEO';
import CarCard from '../components/CarCard';
import PageFaqSection from '../components/PageFaqSection';
import { useAppContext } from '../context/AppContext';
import { FLEET_SEGMENTS, getSegmentForCar } from '../data/fleetSegmentsData';
import { CarsCatalogPattern } from '../components/ContextualBgPatterns';
import { cleanCarName } from '../data/carUsp';

const perKmOf = (c) => c.extra_km_rate || c.pricePerKm || 18;
const selectClass =
  'px-2.5 py-2 rounded-xl border border-slate-200 text-xs text-slate-700 bg-slate-50/70 focus:bg-white font-medium cursor-pointer outline-none';

// Fleet page: every car in one list, cheapest first (economy at the top, luxury at the bottom), with
// all filters on one line.
const Cars = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const segmentParam = (searchParams.get('segment') || searchParams.get('category') || 'all').toLowerCase();
  const { cars } = useAppContext();

  const [input, setInput] = useState('');
  const [segment, setSegment] = useState(segmentParam);
  const [seats, setSeats] = useState('All');
  const [maxPerKm, setMaxPerKm] = useState(0);
  const [sortBy, setSortBy] = useState('price-low');

  useEffect(() => setSegment(segmentParam), [segmentParam]);

  const segmentCounts = useMemo(() => {
    const map = { all: cars.length };
    cars.forEach((c) => {
      const id = getSegmentForCar(c).id;
      map[id] = (map[id] || 0) + 1;
    });
    return map;
  }, [cars]);

  const chooseSegment = (id) => {
    setSegment(id);
    const next = new URLSearchParams(searchParams);
    next.delete('category');
    if (id === 'all') next.delete('segment');
    else next.set('segment', id);
    setSearchParams(next, { replace: true });
  };

  const filteredCars = useMemo(() => {
    const q = input.trim().toLowerCase();
    const result = cars.filter((c) => {
      if (q && !`${cleanCarName(c)} ${c.category || ''}`.toLowerCase().includes(q)) return false;
      if (segment !== 'all' && getSegmentForCar(c).id !== segment) return false;
      const s = c.seating_capacity || 4;
      if (seats === '4-5' && s > 5) return false;
      if (seats === '6-7' && (s < 6 || s > 7)) return false;
      if (seats === '8+' && s < 8) return false;
      if (maxPerKm > 0 && perKmOf(c) > maxPerKm) return false;
      return true;
    });
    if (sortBy === 'price-high') result.sort((a, b) => perKmOf(b) - perKmOf(a));
    else if (sortBy === 'seats') result.sort((a, b) => (b.seating_capacity || 0) - (a.seating_capacity || 0));
    else result.sort((a, b) => perKmOf(a) - perKmOf(b) || (a.seating_capacity || 0) - (b.seating_capacity || 0));
    return result;
  }, [cars, input, segment, seats, maxPerKm, sortBy]);

  const filtersActive = segment !== 'all' || seats !== 'All' || maxPerKm > 0 || input;
  const resetFilters = () => {
    chooseSegment('all');
    setSeats('All');
    setMaxPerKm(0);
    setInput('');
  };

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'GoRido fleet',
    itemListElement: filteredCars.slice(0, 10).map((c, idx) => ({ '@type': 'ListItem', position: idx + 1, name: cleanCarName(c) })),
  };

  return (
    <div className="relative overflow-hidden bg-light/30 min-h-screen pb-24 sm:pb-16">
      <CarsCatalogPattern />
      <SEO
        title="Our Fleet: Sedans, SUVs, Tempo Travellers and Buses with Driver"
        description="Every GoRido cab with its per-km rate, seats and bags: Dzire and Etios from ₹18/km, Ertiga, Innova Crysta, Tempo Travellers, buses and luxury cars. All with a verified driver."
        schema={schema}
      />

      <div className="relative px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto pt-10 pb-6 text-center">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider">
          <CarIcon size={14} /> Our fleet
        </span>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 mt-4 tracking-tight">
          Pick your <span className="text-[#1D61F2]">cab</span>
        </h1>
        <p className="text-slate-600 mt-3 text-sm sm:text-base max-w-2xl mx-auto">
          Cheapest first. Every car comes with a verified driver; the per-km rate, seats and bags are on each card.
        </p>
      </div>

      <div id="fleet-list" className="relative scroll-mt-24 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto">
        <span id="fleet" className="absolute -top-24 left-0 opacity-0 pointer-events-none" aria-hidden="true" />
        {/* All filters on one line */}
        <div className="bg-white rounded-2xl p-3 sm:p-4 border border-slate-200/80 shadow-xs flex flex-wrap items-center gap-2 sm:gap-3 text-xs">
          <label className="relative flex-1 min-w-[180px]">
            <Search size={15} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              type="search"
              placeholder="Search a car (Dzire, Innova…)"
              className="w-full rounded-xl border border-slate-200 bg-slate-50/70 py-2 pl-8 pr-3 text-xs outline-none focus:border-primary focus:bg-white"
            />
          </label>
          <select value={segment} onChange={(e) => chooseSegment(e.target.value)} className={selectClass} aria-label="Category">
            {FLEET_SEGMENTS.filter((s) => s.id === 'all' || segmentCounts[s.id]).map((s) => (
              <option key={s.id} value={s.id}>
                {s.shortName} ({segmentCounts[s.id] || 0})
              </option>
            ))}
          </select>
          <select value={seats} onChange={(e) => setSeats(e.target.value)} className={selectClass} aria-label="Seats">
            <option value="All">Any seats</option>
            <option value="4-5">4–5 seats</option>
            <option value="6-7">6–7 seats</option>
            <option value="8+">8+ seats</option>
          </select>
          <select value={maxPerKm} onChange={(e) => setMaxPerKm(Number(e.target.value))} className={selectClass} aria-label="Budget">
            <option value="0">Any budget</option>
            <option value="20">Up to ₹20/km</option>
            <option value="30">Up to ₹30/km</option>
            <option value="70">Up to ₹70/km</option>
          </select>
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className={selectClass} aria-label="Sort">
            <option value="price-low">Cheapest first</option>
            <option value="price-high">Most expensive first</option>
            <option value="seats">Most seats first</option>
          </select>
          {filtersActive && (
            <button type="button" onClick={resetFilters} className="inline-flex items-center gap-1 text-primary font-bold cursor-pointer">
              <X size={13} /> Reset
            </button>
          )}
        </div>

        <p className="mt-5 text-sm text-gray-500">
          Showing <strong>{filteredCars.length}</strong> of {cars.length} cabs
        </p>

        {cars.length === 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
            {[1, 2, 3, 4, 5, 6].map((sk) => (
              <div key={sk} className="bg-white rounded-3xl overflow-hidden border border-borderColor/60 shadow-xs animate-pulse">
                <div className="aspect-[16/10] bg-gray-200" />
                <div className="p-5 space-y-3">
                  <div className="h-5 bg-gray-200 rounded-md w-2/3" />
                  <div className="h-3 bg-gray-200 rounded-md w-1/3" />
                  <div className="h-9 bg-gray-200 rounded-xl mt-4" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-4">
            {filteredCars.map((car, index) => (
              <CarCard key={car._id || index} car={car} index={index} />
            ))}
          </div>
        )}

        {cars.length > 0 && filteredCars.length === 0 && (
          <div className="text-center py-16 bg-white rounded-3xl border border-borderColor mt-6 p-8">
            <CarIcon size={40} className="mx-auto text-slate-300" />
            <h3 className="text-lg font-bold text-gray-800 mt-3">No cab matches these filters</h3>
            <button onClick={resetFilters} className="mt-4 px-5 py-2 bg-primary text-white text-xs font-semibold rounded-xl cursor-pointer">
              Show all cabs
            </button>
          </div>
        )}

        <PageFaqSection
          patternContext="cars"
          badge="Fleet FAQs"
          title="Questions about our cars"
          subtitle="Seats, bags and choosing the right car."
          faqs={[
            {
              q: 'Which car should I pick for my luggage?',
              a: 'A sedan (Dzire, Etios) takes 4 people and 2 large suitcases. An SUV (Ertiga, Carens) takes 6 people and 3 bags. For 7 people or lots of luggage, pick an Innova Crysta or a Tempo Traveller.',
            },
            {
              q: 'Is the AC on during hill climbs?',
              a: 'Yes, on plains and highways. On very steep climbs the driver may lower the AC for a short while so the engine does not overheat.',
            },
            {
              q: 'Are the cabs commercially registered?',
              a: 'Yes. Every cab is a commercial (yellow plate) vehicle and every driver is verified before they drive for GoRido.',
            },
            {
              q: 'Can I ask for a specific model?',
              a: 'Yes. Mention it while booking and we will try to send that model. The fare is charged for the category you book.',
            },
            {
              q: 'Do you have Tempo Travellers and buses?',
              a: 'Yes. Tempo Travellers and Force Urbania vans for 8 to 18 people, and buses for 20 to 54 people.',
            },
          ]}
        />
      </div>
    </div>
  );
};

export default Cars;
