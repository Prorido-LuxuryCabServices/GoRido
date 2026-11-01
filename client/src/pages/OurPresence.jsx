import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, MessageCircle, Plane, Search } from 'lucide-react';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';
import { ROUTE_CITIES_BY_STATE, cityName, cityPagePath, routesFrom } from '../data/routeCatalog';
import { AIRPORTS, airportPath } from '../data/airportPages';
import { SEDAN, inr } from '../data/fares';
import { allCitiesData } from '../data/citiesData';
import { fallbackOnce } from '../utils/imageFallback';

const FALLBACK_CITY_IMG = 'https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=800';
// Photo cards: featured hubs first. Each links to the city's route page, else its airport page.
const PHOTO_CITIES = [...allCitiesData].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
const cityLink = (c) => (routesFrom(c.id).length ? cityPagePath(c.id) : `/airports/${String(c.airportCode || '').slice(0, 3).toLowerCase()}`);

// "Cities we serve": India → state → city, the way the client asked for it. Every city and airport
// is a link to its own page (outstation routes from that city, or the airport page).

const STATE_ALIASES = { 'Delhi NCR': 'Delhi', 'Punjab & Haryana': 'Punjab' };
const NORTH_FIRST = ['Delhi', 'Uttarakhand', 'Uttar Pradesh', 'Rajasthan', 'Chandigarh', 'Punjab', 'Haryana', 'Himachal Pradesh'];

const DIRECTORY = (() => {
  const byState = {};
  const get = (state) => (byState[state] = byState[state] || { state, cities: [], airports: [] });
  Object.entries(ROUTE_CITIES_BY_STATE).forEach(([state, keys]) => {
    get(state).cities.push(...keys.map((key) => ({ key, name: cityName(key), routes: routesFrom(key).length })));
  });
  AIRPORTS.forEach((a) => get(STATE_ALIASES[a.state] || a.state).airports.push(a));
  return Object.values(byState)
    .map((s) => ({ ...s, airports: s.airports.sort((x, y) => x.city.localeCompare(y.city)) }))
    .sort((a, b) => {
      const ra = NORTH_FIRST.includes(a.state) ? NORTH_FIRST.indexOf(a.state) : 100;
      const rb = NORTH_FIRST.includes(b.state) ? NORTH_FIRST.indexOf(b.state) : 100;
      return ra - rb || a.state.localeCompare(b.state);
    });
})();

const CITY_TOTAL = new Set([...DIRECTORY.flatMap((s) => s.cities.map((c) => c.name)), ...AIRPORTS.map((a) => a.city)]).size;
// Shown as "100+" to match the rest of the site
const CITY_COUNT = CITY_TOTAL >= 100 ? 100 : CITY_TOTAL;

const OurPresence = () => {
  const [query, setQuery] = useState('');
  const [photoCount, setPhotoCount] = useState(12);
  const states = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DIRECTORY;
    return DIRECTORY.map((s) =>
      s.state.toLowerCase().includes(q)
        ? s
        : {
            ...s,
            cities: s.cities.filter((c) => c.name.toLowerCase().includes(q)),
            airports: s.airports.filter((a) => `${a.city} ${a.code} ${a.name}`.toLowerCase().includes(q)),
          }
    ).filter((s) => s.cities.length || s.airports.length);
  }, [query]);
  const breadcrumbs = [{ name: 'Cities we serve', url: '/our-presence' }];

  return (
    <main className="relative bg-light/30 pb-20">
      <SEO
        title="Cities We Serve: Cabs with Driver in 100+ Indian Cities | GoRido"
        description={`GoRido cabs with driver in ${CITY_COUNT}+ cities and ${AIRPORTS.length} airports across India. Outstation round trips from ${inr(SEDAN.perKm)}/km, airport cabs and hourly rentals.`}
        breadcrumbs={breadcrumbs}
      />

      <section className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto pt-8">
        <Breadcrumbs items={breadcrumbs} />
        <p className="mt-4 text-xs font-bold uppercase tracking-widest text-primary">Cities we serve</p>
        <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight">
          Cabs with driver in <span className="text-primary">{CITY_COUNT}+ cities</span>
        </h1>
        <p className="mt-3 max-w-2xl text-sm sm:text-base text-gray-600">
          Pick your state, then your city. Each city has its own page with outstation routes and fares, and each airport has its own pickup and drop page.
        </p>
        <div className="mt-6 grid grid-cols-3 gap-3 max-w-xl">
          {[
            [`${CITY_COUNT}+`, 'Cities'],
            [`${AIRPORTS.length}`, 'Airports'],
            [`${inr(SEDAN.perKm)}/km`, 'Sedan outstation'],
          ].map(([v, l]) => (
            <div key={l} className="rounded-2xl border border-borderColor bg-white p-3 text-center">
              <p className="text-xl sm:text-2xl font-extrabold text-primary">{v}</p>
              <p className="text-[11px] sm:text-xs font-semibold text-gray-500">{l}</p>
            </div>
          ))}
        </div>
        <label className="relative mt-6 block max-w-md">
          <Search size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a city, state or airport code"
            className="w-full rounded-xl border border-borderColor bg-white py-3 pl-10 pr-3 text-sm outline-none focus:border-primary"
          />
        </label>
      </section>

      <section id="city-photos" className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto pt-8">
        <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">Top {PHOTO_CITIES.length} cities</h2>
        <div className="mt-4 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {PHOTO_CITIES.slice(0, photoCount).map((c) => (
            <Link key={c.id} to={cityLink(c)} className="group overflow-hidden rounded-2xl border border-borderColor bg-white shadow-2xs hover:border-primary hover:shadow-lg transition">
              <div className="relative h-28 sm:h-40 overflow-hidden bg-slate-100">
                <img src={c.image} alt={`${c.displayName || c.name} cabs`} loading="lazy" onError={fallbackOnce(FALLBACK_CITY_IMG)} className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-transparent" />
                {c.badge && <span className="absolute left-2 top-2 rounded-full bg-white/90 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-primary">{c.badge}</span>}
                <h3 className="absolute bottom-2 left-3 right-3 text-base sm:text-lg font-extrabold text-white line-clamp-1">{c.displayName || c.name}</h3>
              </div>
              <div className="p-3 text-xs text-gray-600">
                <p className="line-clamp-1">{c.airportName}</p>
                <p className="mt-1.5 flex items-center justify-between font-bold text-gray-900">
                  <span className="text-gray-900"><span className="text-[11px] font-normal text-gray-500">Starting from </span>{inr(SEDAN.airport)}</span>
                  <span className="text-primary flex items-center gap-0.5">View <ArrowRight size={12} className="inline" /></span>
                </p>
              </div>
            </Link>
          ))}
        </div>
        {photoCount < PHOTO_CITIES.length && (
          <div className="mt-5 text-center">
            <button type="button" onClick={() => setPhotoCount((n) => n + 24)} className="rounded-xl border border-borderColor bg-white px-6 py-2.5 text-xs font-bold text-gray-800 hover:border-primary hover:text-primary cursor-pointer">
              Show more cities ({PHOTO_CITIES.length - photoCount} more)
            </button>
          </div>
        )}
      </section>

      <section id="cities-by-state" className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto pt-8">
        <div className="columns-1 md:columns-2 xl:columns-3 gap-4 [&>*]:mb-4">
          {states.map((s) => (
            <div key={s.state} className="break-inside-avoid rounded-2xl border border-borderColor bg-white p-5">
              <h2 className="text-lg font-extrabold text-gray-900">{s.state}</h2>
              {s.cities.length > 0 && (
                <ul className="mt-3 space-y-1">
                  {s.cities.map((c) => (
                    <li key={c.key}>
                      <Link
                        to={cityPagePath(c.key)}
                        className="flex items-center justify-between gap-2 rounded-lg px-2 py-2 -mx-2 text-sm hover:bg-slate-50"
                      >
                        <span className="inline-flex items-center gap-2 font-semibold text-gray-800">
                          <MapPin size={14} className="text-primary" /> {c.name}
                        </span>
                        <span className="text-xs text-gray-500">
                          {c.routes} route{c.routes > 1 ? 's' : ''} <ArrowRight size={12} className="inline" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              {s.airports.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {s.airports.map((a) => (
                    <Link
                      key={a.code}
                      to={airportPath(a.code)}
                      className="inline-flex items-center gap-1 rounded-full border border-borderColor bg-slate-50 px-2.5 py-1 text-[11px] font-semibold text-gray-700 hover:border-primary hover:text-primary"
                    >
                      <Plane size={11} /> {a.city} ({a.code})
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
        {states.length === 0 && <p className="text-sm text-gray-500">No city matches “{query}”. Ask us on WhatsApp: we may still serve it.</p>}
      </section>

      <section className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto pt-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-3xl border border-blue-200 bg-blue-50/60 p-6">
          <div>
            <h2 className="text-xl font-extrabold text-gray-900">Don't see your city?</h2>
            <p className="mt-1 text-sm text-gray-600">Send us your pickup and drop on WhatsApp and we will tell you if we can serve it.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/booking" className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white hover:bg-primary-dull">
              Book a cab <ArrowRight size={16} />
            </Link>
            <a
              href={`https://api.whatsapp.com/send?phone=919873041678&text=${encodeURIComponent('Hi GoRido, do you serve my city?')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-5 py-3 text-sm font-bold text-emerald-800 hover:bg-emerald-100"
            >
              <MessageCircle size={16} /> WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default OurPresence;
