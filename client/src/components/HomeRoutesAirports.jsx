import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Plane } from 'lucide-react';
import { ROUTE_CITIES_BY_STATE, cityName, cityPagePath, roundTripDays, routesFrom } from '../data/routeCatalog';
import { AIRPORTS, airportPath } from '../data/airportPages';
import { SEDAN, inr, roundTripEstimate } from '../data/fares';

// Homepage: popular outstation routes (country → state → city → route, the order the client asked
// for) and the main airports. Every card is a real link to its own page.

const TABS = [
  { key: 'routes', label: 'Outstation routes', icon: MapPin },
  { key: 'airports', label: 'Airports', icon: Plane },
];

const HOME_AIRPORTS = ['DEL', 'BOM', 'BLR', 'HYD', 'MAA', 'CCU', 'PNQ', 'AMD', 'JAI', 'COK', 'LKO', 'DED'];

// North India first (GoRido's home region), then the other states by number of routes
const NORTH_FIRST = ['Delhi', 'Uttarakhand', 'Uttar Pradesh', 'Rajasthan', 'Chandigarh', 'Punjab', 'Himachal Pradesh'];
const STATES = Object.entries(ROUTE_CITIES_BY_STATE)
  .map(([state, cities]) => ({
    state,
    cities: [...cities].sort((x, y) => routesFrom(y).length - routesFrom(x).length),
    count: cities.reduce((n, c) => n + routesFrom(c).length, 0),
    rank: NORTH_FIRST.includes(state) ? NORTH_FIRST.indexOf(state) : 100,
  }))
  .sort((a, b) => a.rank - b.rank || b.count - a.count);

const HomeRoutesAirports = () => {
  const [tab, setTab] = useState('routes');
  const [state, setState] = useState(STATES[0].state);
  const cities = useMemo(() => (STATES.find((s) => s.state === state)?.cities || []).slice(0, 6), [state]);
  const airports = useMemo(() => HOME_AIRPORTS.map((c) => AIRPORTS.find((a) => a.code === c)).filter(Boolean), []);

  return (
    <section id="routes" className="scroll-mt-24 py-12 lg:py-16 bg-white border-y border-slate-100">
      <div className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary">Where we go</p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">Popular routes and airports</h2>
            <p className="mt-2 text-sm text-slate-500 max-w-xl">
              Pick a state, then a city. Each route has its own page with the round-trip fare worked out.
            </p>
          </div>
          <div className="inline-flex rounded-xl bg-slate-100 p-1 self-start md:self-auto" role="tablist">
            {TABS.map(({ key, label, icon }) => {
              const TabIcon = icon;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={tab === key}
                  onClick={() => setTab(key)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs sm:text-sm font-bold transition ${
                    tab === key ? 'bg-white text-primary shadow-sm' : 'text-slate-600'
                  }`}
                >
                  <TabIcon size={15} /> {label}
                </button>
              );
            })}
          </div>
        </div>

        {tab === 'routes' ? (
          <>
            <div
              className="mt-6 -mx-4 px-4 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible"
              role="tablist"
              aria-label="States"
            >
              {STATES.map((s) => (
                <button
                  key={s.state}
                  type="button"
                  role="tab"
                  aria-selected={state === s.state}
                  onClick={() => setState(s.state)}
                  className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                    state === s.state ? 'border-primary bg-primary text-white' : 'border-slate-200 bg-white text-slate-700'
                  }`}
                >
                  {s.state}
                </button>
              ))}
            </div>

            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {cities.map((key) => {
                const routes = routesFrom(key);
                return (
                  <div key={key} className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4">
                    <Link
                      to={cityPagePath(key)}
                      className="flex items-center justify-between gap-2 text-base font-extrabold text-slate-900 hover:text-primary"
                    >
                      <span>Cabs from {cityName(key)}</span>
                      <ArrowRight size={16} className="text-primary shrink-0" />
                    </Link>
                    <ul className="mt-3 space-y-1.5">
                      {routes.slice(0, 4).map((r) => (
                        <li key={r.slug}>
                          <Link
                            to={`/route/${r.slug}`}
                            className="flex items-center justify-between gap-3 rounded-xl bg-white border border-slate-100 px-3 py-2.5 text-sm hover:border-primary"
                          >
                            <span className="font-semibold text-slate-800">
                              {cityName(key)} to {cityName(r.to)}
                            </span>
                            <span className="text-xs text-slate-500 whitespace-nowrap">
                              {r.km} km ·{' '}
                              <span className="font-bold text-slate-900">{inr(roundTripEstimate(r.km, roundTripDays(r.km)))}</span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    {routes.length > 4 && (
                      <Link to={cityPagePath(key)} className="mt-2 inline-block text-xs font-bold text-primary">
                        All {routes.length} routes from {cityName(key)} →
                      </Link>
                    )}
                  </div>
                );
              })}
            </div>
            <p className="mt-4 text-xs text-slate-500">
              Sedan round-trip estimate at {inr(SEDAN.perKm)}/km with the 300 km/day minimum, driver allowance and 5% GST. Tolls and permits
              extra at actuals.{' '}
              <Link to="/our-presence" className="font-bold text-primary">
                All cities we serve →
              </Link>
            </p>
          </>
        ) : (
          <>
            <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
              {airports.map((a) => (
                <Link
                  key={a.code}
                  to={airportPath(a.code)}
                  className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 hover:border-primary"
                >
                  <span className="inline-block rounded-md bg-primary/10 px-2 py-0.5 text-xs font-extrabold text-primary">{a.code}</span>
                  <p className="mt-2 font-extrabold text-slate-900">{a.city}</p>
                  <p className="text-[11px] text-slate-500 line-clamp-1">{a.name}</p>
                  <p className="mt-2 text-xs text-slate-600">
                    Sedan <span className="font-bold text-slate-900">{inr(SEDAN.airport)}</span>
                  </p>
                </Link>
              ))}
            </div>
            <p className="mt-4 text-xs text-slate-500">
              Flat fare for 50 km / 2 hrs. Airport parking and tolls extra at actuals.{' '}
              <Link to="/airports" className="font-bold text-primary">
                All {AIRPORTS.length} airports →
              </Link>
            </p>
          </>
        )}
      </div>
    </section>
  );
};

export default HomeRoutesAirports;
