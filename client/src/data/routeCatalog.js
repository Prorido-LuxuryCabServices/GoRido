// Every outstation route and city page the site can show, built from the road-distance table.
// A route page exists for each city pair in both directions (pickup city first), and each city page
// links to all routes that start there. The four hand-written routes in cityRoutesData.js keep their
// richer copy. scripts/build-sitemaps.mjs reads this file, so the sitemap always matches the pages.

import cityDistances from './cityDistances.js';
import { cityRoutes } from './cityRoutesData.js';

const { DISTANCE_MATRIX } = cityDistances;

// Shorter hops are local rides, not outstation trips
const MIN_ROUTE_KM = 80;

// City key (as used in the distance table) -> display name and state
export const CITY_META = {
  agra: ['Agra', 'Uttar Pradesh'],
  ahmedabad: ['Ahmedabad', 'Gujarat'],
  ajmer: ['Ajmer', 'Rajasthan'],
  alleppey: ['Alleppey', 'Kerala'],
  amritsar: ['Amritsar', 'Punjab'],
  asansol: ['Asansol', 'West Bengal'],
  aurangabad: ['Aurangabad', 'Maharashtra'],
  ayodhya: ['Ayodhya', 'Uttar Pradesh'],
  bengaluru: ['Bengaluru', 'Karnataka'],
  bhavnagar: ['Bhavnagar', 'Gujarat'],
  bhopal: ['Bhopal', 'Madhya Pradesh'],
  bhubaneswar: ['Bhubaneswar', 'Odisha'],
  calicut: ['Kozhikode', 'Kerala'],
  chandigarh: ['Chandigarh', 'Chandigarh'],
  chennai: ['Chennai', 'Tamil Nadu'],
  coimbatore: ['Coimbatore', 'Tamil Nadu'],
  darjeeling: ['Darjeeling', 'West Bengal'],
  dehradun: ['Dehradun', 'Uttarakhand'],
  delhi: ['Delhi', 'Delhi'],
  dharamshala: ['Dharamshala', 'Himachal Pradesh'],
  durgapur: ['Durgapur', 'West Bengal'],
  faridabad: ['Faridabad', 'Haryana'],
  ghaziabad: ['Ghaziabad', 'Uttar Pradesh'],
  goa: ['Goa', 'Goa'],
  guntur: ['Guntur', 'Andhra Pradesh'],
  gurgaon: ['Gurugram', 'Haryana'],
  gwalior: ['Gwalior', 'Madhya Pradesh'],
  haridwar: ['Haridwar', 'Uttarakhand'],
  hubli: ['Hubballi', 'Karnataka'],
  hyderabad: ['Hyderabad', 'Telangana'],
  indore: ['Indore', 'Madhya Pradesh'],
  jabalpur: ['Jabalpur', 'Madhya Pradesh'],
  jaipur: ['Jaipur', 'Rajasthan'],
  jalandhar: ['Jalandhar', 'Punjab'],
  jamnagar: ['Jamnagar', 'Gujarat'],
  jamshedpur: ['Jamshedpur', 'Jharkhand'],
  jodhpur: ['Jodhpur', 'Rajasthan'],
  kanpur: ['Kanpur', 'Uttar Pradesh'],
  kochi: ['Kochi', 'Kerala'],
  kodaikanal: ['Kodaikanal', 'Tamil Nadu'],
  kolhapur: ['Kolhapur', 'Maharashtra'],
  kolkata: ['Kolkata', 'West Bengal'],
  kollam: ['Kollam', 'Kerala'],
  lonavala: ['Lonavala', 'Maharashtra'],
  lucknow: ['Lucknow', 'Uttar Pradesh'],
  ludhiana: ['Ludhiana', 'Punjab'],
  madurai: ['Madurai', 'Tamil Nadu'],
  mahabaleshwar: ['Mahabaleshwar', 'Maharashtra'],
  manali: ['Manali', 'Himachal Pradesh'],
  mangalore: ['Mangaluru', 'Karnataka'],
  mathura: ['Mathura', 'Uttar Pradesh'],
  mumbai: ['Mumbai', 'Maharashtra'],
  munnar: ['Munnar', 'Kerala'],
  mussoorie: ['Mussoorie', 'Uttarakhand'],
  mysore: ['Mysuru', 'Karnataka'],
  nagpur: ['Nagpur', 'Maharashtra'],
  nainital: ['Nainital', 'Uttarakhand'],
  nashik: ['Nashik', 'Maharashtra'],
  noida: ['Noida', 'Uttar Pradesh'],
  ooty: ['Ooty', 'Tamil Nadu'],
  patna: ['Patna', 'Bihar'],
  prayagraj: ['Prayagraj', 'Uttar Pradesh'],
  puducherry: ['Puducherry', 'Puducherry'],
  pune: ['Pune', 'Maharashtra'],
  puri: ['Puri', 'Odisha'],
  rajkot: ['Rajkot', 'Gujarat'],
  ranchi: ['Ranchi', 'Jharkhand'],
  rishikesh: ['Rishikesh', 'Uttarakhand'],
  salem: ['Salem', 'Tamil Nadu'],
  shimla: ['Shimla', 'Himachal Pradesh'],
  shirdi: ['Shirdi', 'Maharashtra'],
  siliguri: ['Siliguri', 'West Bengal'],
  solapur: ['Solapur', 'Maharashtra'],
  surat: ['Surat', 'Gujarat'],
  thrissur: ['Thrissur', 'Kerala'],
  tirupati: ['Tirupati', 'Andhra Pradesh'],
  trichy: ['Tiruchirappalli', 'Tamil Nadu'],
  trivandrum: ['Thiruvananthapuram', 'Kerala'],
  udaipur: ['Udaipur', 'Rajasthan'],
  ujjain: ['Ujjain', 'Madhya Pradesh'],
  vadodara: ['Vadodara', 'Gujarat'],
  varanasi: ['Varanasi', 'Uttar Pradesh'],
  vijayawada: ['Vijayawada', 'Andhra Pradesh'],
  visakhapatnam: ['Visakhapatnam', 'Andhra Pradesh'],
  warangal: ['Warangal', 'Telangana'],
};

// Old spellings people search and link with -> distance-table key
const CITY_ALIASES = { bangalore: 'bengaluru', gurugram: 'gurgaon', mysuru: 'mysore', mangaluru: 'mangalore', kozhikode: 'calicut' };

export const cityName = (key) => CITY_META[key]?.[0] || key.charAt(0).toUpperCase() + key.slice(1);
export const cityState = (key) => CITY_META[key]?.[1] || '';
const normaliseKey = (k) => CITY_ALIASES[k] || k;

// The tariff the homepage rate card shows (sedan / SUV / Innova Hycross)
export const ROUTE_TARIFFS = [
  { category: 'Sedan (Dzire / Etios / Aura)', capacity: '4 passengers · 2-3 bags', rate: 18, dayDA: 500, nightDA: 500 },
  { category: 'SUV (Ertiga / Carens)', capacity: '6 passengers · 4 bags', rate: 24, dayDA: 600, nightDA: 600 },
  { category: 'Premium SUV (Innova Hycross)', capacity: '7 passengers · 4-5 bags', rate: 30, dayDA: 750, nightDA: 750 },
];

// Road-distance lookup that works in both directions
const distanceBetween = (a, b) => DISTANCE_MATRIX[`${a}-${b}`] || DISTANCE_MATRIX[`${b}-${a}`] || 0;

export const routeSlug = (from, to) => `${from}-to-${to}-cab`;

// Hand-written routes, keyed by "from-to" distance-table keys
const HANDWRITTEN = Object.fromEntries(
  cityRoutes.map((r) => {
    const [from, to] = r.slug.replace(/-cab$/, '').split('-to-').map(normaliseKey);
    return [`${from}-${to}`, r];
  })
);

// Every route pair, both directions, one-way distance at least MIN_ROUTE_KM
export const ALL_ROUTES = (() => {
  const seen = new Set();
  const out = [];
  Object.entries(DISTANCE_MATRIX).forEach(([key, km]) => {
    const [a, b] = key.split('-');
    if (km < MIN_ROUTE_KM) return;
    [[a, b], [b, a]].forEach(([from, to]) => {
      const id = `${from}-${to}`;
      if (seen.has(id)) return;
      seen.add(id);
      out.push({ from, to, km, slug: HANDWRITTEN[id]?.slug || routeSlug(from, to) });
    });
  });
  return out;
})();

export const routesFrom = (cityKey) => ALL_ROUTES.filter((r) => r.from === cityKey).sort((x, y) => x.km - y.km);

// Every pickup city with at least one route, grouped by state (country → state → city)
export const ROUTE_CITIES_BY_STATE = (() => {
  const byState = {};
  [...new Set(ALL_ROUTES.map((r) => r.from))].forEach((key) => {
    const state = cityState(key) || 'Other';
    (byState[state] = byState[state] || []).push(key);
  });
  Object.values(byState).forEach((list) => list.sort((x, y) => cityName(x).localeCompare(cityName(y))));
  return Object.fromEntries(Object.entries(byState).sort(([x], [y]) => x.localeCompare(y)));
})();

export const cityPagePath = (cityKey) => `/cabs-from/${cityKey}`;

// Days a round trip needs, driving at most ~600 km a day
export const roundTripDays = (oneWayKm) => Math.max(1, Math.ceil((oneWayKm * 2 + 30) / 600));

const hoursText = (km) => {
  const h = km / 55;
  const lo = Math.max(1, Math.floor(h * 2) / 2);
  return `${lo} - ${lo + 1} Hours`;
};

/**
 * Resolves /route/:slug. Accepts "a-to-b" or "a-to-b-cab" with old spellings, and returns the page
 * data plus the canonical slug (so the page can redirect), or null when the route does not exist.
 */
export function findRoute(rawSlug = '') {
  const slug = String(rawSlug).toLowerCase().replace(/-cab$/, '');
  const parts = slug.split('-to-');
  if (parts.length !== 2) return null;
  const [from, to] = parts.map(normaliseKey);
  const km = distanceBetween(from, to);
  if (!km || km < MIN_ROUTE_KM) return null;

  const handwritten = HANDWRITTEN[`${from}-${to}`];
  const fromName = cityName(from);
  const toName = cityName(to);
  const base = {
    fromKey: from,
    toKey: to,
    fromCity: fromName,
    toCity: toName,
    distanceKm: km,
    days: roundTripDays(km),
    slug: handwritten?.slug || routeSlug(from, to),
  };
  if (handwritten) {
    // hand-written copy quotes its own distance, so keep it consistent with the page text
    return { ...handwritten, fromKey: from, toKey: to, days: roundTripDays(handwritten.distanceKm), slug: handwritten.slug };
  }

  return {
    ...base,
    duration: hoursText(km),
    expressway: 'National highway route',
    tollEstimate: 'Paid at actuals, with receipts',
    overview: `Book a ${fromName} to ${toName} round-trip cab with driver. The same car and driver take you to ${toName} and bring you back to ${fromName}. You pay per km with a 300 km/day minimum, plus driver allowance; tolls are paid at actuals.`,
    startingPrice: 18 * 300,
    tariffs: ROUTE_TARIFFS.map((t) => ({ ...t, perKm: `₹${t.rate}/km`, features: `AC · fuel and driver included · driver allowance ₹${t.dayDA}/day` })),
    popularStops: [],
    faqs: [
      {
        q: `How is the ${fromName} to ${toName} cab fare calculated?`,
        a: `Outstation trips are round trips. ${fromName} to ${toName} is about ${km} km each way, so you are billed for the round-trip distance at the per-km rate of your car (for example ₹18/km for a sedan), with a minimum of 300 km per day, plus driver allowance and 5% GST.`,
      },
      {
        q: 'Are tolls and state permits included?',
        a: 'Tolls, state permits and parking are paid at actuals as per receipts, so you never pay a padded estimate. Fuel and the driver are included in the fare.',
      },
      {
        q: `Can I book a one-way cab from ${fromName} to ${toName}?`,
        a: 'GoRido outstation trips are round trips only: the car and driver stay with you and bring you back. That is how we keep the per-km fare honest.',
      },
    ],
  };
}
