import { allAirportsData } from './airportsData.js';
import { CITY_META } from './routeCatalog.js';
import { TIERS } from './fares.js';

// One page per airport at /airports/<code>. Fares come from the rate sheet; parking, entry fee,
// tolls and free waiting time come from the client's airport sheet (airportsData.js).

export const airportPath = (code) => `/airports/${String(code).toLowerCase()}`;

const cityKeyFor = (city = '') => {
  const name = city.toLowerCase().split(/[\s(/,]/)[0];
  const hit = Object.entries(CITY_META).find(([key, [label]]) => key === name || label.toLowerCase() === city.toLowerCase());
  return hit ? hit[0] : null;
};

const money = (v) => (v && v !== 'Included' && v !== '₹0' ? v : null);

export const AIRPORTS = allAirportsData.map((a) => ({
  code: a.code,
  name: a.name,
  city: a.city,
  state: a.state,
  terminals: a.terminal,
  freeWait: a.free_wait || '',
  entryFee: money(a.entry_fee),
  parking: money(a.parking_charge_30),
  toll: money(a.toll_car),
  featured: Boolean(a.featured),
  cityKey: cityKeyFor(a.city),
  fares: TIERS.slice(0, 4).map((t) => ({
    label: t.label,
    cars: t.cars,
    seats: t.seats,
    bags: t.bags,
    fare: t.rate.airport,
  })),
}));

export const findAirport = (code = '') => AIRPORTS.find((a) => a.code.toLowerCase() === String(code).toLowerCase()) || null;

/** Airports grouped by state, states and airports in alphabetical order */
export const AIRPORTS_BY_STATE = (() => {
  const byState = {};
  AIRPORTS.forEach((a) => (byState[a.state] = byState[a.state] || []).push(a));
  Object.values(byState).forEach((list) => list.sort((x, y) => x.city.localeCompare(y.city)));
  return Object.fromEntries(Object.entries(byState).sort(([x], [y]) => x.localeCompare(y)));
})();

export const airportsForCity = (cityKey) => AIRPORTS.filter((a) => a.cityKey === cityKey);
