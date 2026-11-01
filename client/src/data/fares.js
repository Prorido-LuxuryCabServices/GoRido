import { FLEET_RATES } from './fleetRates.js';

// Published fares, read from the client's rate sheet (fleetRates.js). Every "starting from" price
// on the website comes from here, so it always matches what the booking engine charges.

export const inr = (n) => `₹${Math.round(Number(n) || 0).toLocaleString('en-IN')}`;

const rate = (name) => {
  const r = FLEET_RATES.find((x) => x.name === name);
  if (!r) throw new Error(`fleetRates.js has no vehicle called "${name}"`);
  return r;
};

/**
 * Vehicle tiers in the order the client asked for: economy first, luxury last.
 * `cars` are the models a customer will recognise; `rate` is the rate-sheet row the prices come from.
 */
export const TIERS = [
  {
    id: 'economy',
    label: 'Economy sedan',
    cars: 'Dzire / Etios / Aura / Amaze',
    seats: 4,
    bags: 2,
    rate: rate('Swift Dzire'),
  },
  {
    id: 'spacious',
    label: 'Spacious SUV',
    cars: 'Ertiga / Carens / Innova',
    seats: 6,
    bags: 3,
    rate: rate('Maruti Suzuki Ertiga'),
  },
  {
    id: 'crysta',
    label: 'Innova Crysta',
    cars: 'Toyota Innova Crysta',
    seats: 7,
    bags: 4,
    rate: rate('Toyota Innova Crysta'),
  },
  {
    id: 'premium',
    label: 'Premium / electric',
    cars: 'Innova Hycross / Invicto / BYD EV',
    seats: 7,
    bags: 4,
    rate: rate('Toyota Hycross'),
  },
  {
    id: 'luxury',
    label: 'Luxury',
    cars: 'Toyota Camry / Fortuner',
    seats: 4,
    bags: 3,
    rate: rate('Toyota Camry'),
  },
];

export const GROUP_TIERS = [
  {
    id: 'tempo9',
    label: 'Tempo Traveller (8 seats)',
    seats: 8,
    bags: 6,
    rate: rate('Tempo Traveller 9 Seater'),
  },
  {
    id: 'tempo12',
    label: 'Tempo Traveller (11–18 seats)',
    seats: 18,
    bags: 10,
    rate: rate('Tempo Traveller 12 Seater'),
  },
  {
    id: 'urbania',
    label: 'Force Urbania (9–15 seats)',
    seats: 15,
    bags: 10,
    rate: rate('Force Urbania 10 Seater'),
  },
];

export const LUXURY_VAN_TIERS = [
  {
    id: 'carnival',
    label: 'Kia Carnival',
    cars: 'Kia Carnival Limousine (6–8 seater)',
    seats: 7,
    bags: 4,
    rate: rate('Kia Carnival'),
  },
  {
    id: 'commuter',
    label: 'Toyota VIP Commuter',
    cars: 'Toyota VIP Commuter / HiAce',
    seats: 9,
    bags: 8,
    rate: rate('Toyota VIP Commuter'),
  },
  {
    id: 'vclass',
    label: 'Mercedes-Benz V-Class',
    cars: 'Mercedes-Benz V-Class Executive',
    seats: 7,
    bags: 6,
    rate: rate('Mercedes V Class Old Shape'),
  },
  {
    id: 'vellfire',
    label: 'Toyota Vellfire',
    cars: 'Toyota Vellfire VIP Lounge',
    seats: 7,
    bags: 6,
    rate: rate('Toyota Vellfire'),
  },
];

export const COACH_TIERS = [
  {
    id: 'bus21',
    label: 'Bus (20–24 seats)',
    seats: 24,
    rate: rate('Premium Bus 21 Seater'),
  },
  {
    id: 'bus33',
    label: 'Bus / sleeper coach (32–54 seats)',
    seats: 54,
    rate: rate('Volvo Bus 45 Seater'),
  },
];

export const LUXURY_TIERS = [
  {
    id: 'camry',
    label: 'Toyota Camry / Fortuner',
    seats: 4,
    rate: rate('Toyota Camry'),
  },
  {
    id: 'eclass',
    label: 'Mercedes E-Class / BMW 5 Series / Audi A4',
    seats: 4,
    rate: rate('Mercedes E Class Old Shape'),
  },
  {
    id: 'sclass',
    label: 'Mercedes S-Class',
    seats: 4,
    rate: rate('Mercedes S Class'),
  },
];

export const SEDAN = TIERS[0].rate;
export const SUV = TIERS[1].rate;

// Package definitions (same for every vehicle; prices differ by vehicle)
export const HOURLY_PACKAGES = [
  { key: 'h8', hours: 8, km: 80, label: 'Up to 8 hrs / 80 km' },
  { key: 'h12', hours: 12, km: 120, label: 'Up to 12 hrs / 120 km' },
  { key: 'fullDay', hours: 24, km: 300, label: 'Full day / 300 km' },
];
export const AIRPORT_INCLUDED = { km: 50, hours: 2, label: 'up to 50 km or 2 hrs' };
export const OUTSTATION_MIN_KM_PER_DAY = 300;
export const GST_RATE = 0.05;

/**
 * Round-trip estimate for a route, the same way the booking engine prices it: both ways plus the
 * 30 km pickup/drop allowance (explained in the Terms), with the 300 km/day minimum, driver allowance
 * per day and 5% GST. Tolls, parking and permits are extra at actuals.
 */
export const roundTripEstimate = (oneWayKm, days, r = SEDAN) => {
  const km = Math.max(oneWayKm * 2 + 30, OUTSTATION_MIN_KM_PER_DAY * days);
  const subtotal = km * r.perKm + r.dayDA * days;
  return Math.round(subtotal * (1 + GST_RATE));
};
