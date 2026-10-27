/**
 * GoRido fleet segments, cheapest first (economy) and luxury last, as the client asked.
 * Labels and copy are plain and practical: no VIP / royal / champagne promises.
 */

export const FLEET_SEGMENTS = [
  {
    id: 'all',
    name: 'All cars',
    shortName: 'All cars',
    badge: 'All cars',
    tagline: 'Every car we offer, cheapest first',
    iconName: 'Layers',
    color: '#1D61F2',
    accentBg: 'bg-blue-50 text-blue-700 border-blue-200/80',
    gradient: 'from-blue-600 to-indigo-700',
    fleetModels: 'Dzire, Ertiga, Innova, Tempo Traveller, buses and luxury cars',
    startingPerKm: 18,
    idealFor: 'Outstation trips, airport runs and city use',
  },
  {
    id: 'standard',
    name: 'Economy sedan / SUV',
    shortName: 'Economy',
    badge: 'Economy',
    tagline: 'Clean, affordable cabs for everyday trips',
    iconName: 'Car',
    color: '#059669',
    accentBg: 'bg-emerald-50 text-emerald-800 border-emerald-200/80',
    gradient: 'from-emerald-600 to-green-700',
    fleetModels: 'Dzire, Amaze, Etios, Aura, Ertiga, Carens, Honda City',
    startingPerKm: 18,
    idealFor: 'Airport runs, family trips and daily travel',
    highlights: ['Budget per-km rate', 'AC car', 'Verified driver', 'Room for 2 to 3 bags'],
  },
  {
    id: 'premium',
    name: 'Premium SUV / sedan',
    shortName: 'Premium',
    badge: 'Premium',
    tagline: 'More room and comfort for long trips',
    iconName: 'Star',
    color: '#E11D48',
    accentBg: 'bg-rose-50 text-rose-800 border-rose-200/80',
    gradient: 'from-rose-600 to-orange-600',
    fleetModels: 'Innova Crysta, Innova Hycross, Camry, Fortuner',
    startingPerKm: 26,
    idealFor: 'Long outstation trips, hill stations and bigger families',
    highlights: ['Captain seats (Innova)', 'More legroom', 'Bigger boot', 'Good on hill roads'],
  },
  {
    id: 'electric-ev',
    name: 'Electric',
    shortName: 'Electric',
    badge: 'Electric',
    tagline: 'Quiet electric cars with a driver',
    iconName: 'Zap',
    color: '#10B981',
    accentBg: 'bg-emerald-50 text-emerald-900 border-emerald-300/80',
    gradient: 'from-emerald-500 via-teal-500 to-cyan-600',
    fleetModels: 'BYD EV, BMW i4 / iX, Mercedes EQS',
    startingPerKm: 30,
    idealFor: 'City use and short outstation trips',
    highlights: ['No fuel smell', 'Quiet ride', 'AC car', 'Verified driver'],
  },
  {
    id: 'luxury-van',
    name: "Group Travel Van's",
    shortName: 'Group Van',
    badge: 'Group Van',
    tagline: 'One vehicle for the whole family or group',
    iconName: 'BusFront',
    color: '#0D9488',
    accentBg: 'bg-teal-50 text-teal-800 border-teal-200/80',
    gradient: 'from-teal-600 to-emerald-700',
    fleetModels: 'Tempo Traveller (9 to 19 seats), Force Urbania, Kia Carnival',
    startingPerKm: 35,
    idealFor: 'Group trips, pilgrimages and weddings',
    highlights: ['8 to 18 seats', 'Pushback seats', 'Room for 6 to 10 bags', 'One driver, one bill'],
  },
  {
    id: 'luxury-coach',
    name: 'Buses',
    shortName: 'Buses',
    badge: 'Bus',
    tagline: 'Buses for 20 to 54 Passengers',
    iconName: 'Bus',
    color: '#0284C7',
    accentBg: 'bg-sky-50 text-sky-800 border-sky-200/80',
    gradient: 'from-sky-600 to-cyan-700',
    fleetModels: 'Mini bus (21 to 25 seats), Volvo (45 to 55 seats), sleeper coach',
    startingPerKm: 60,
    idealFor: 'Weddings, school trips, pilgrimages and office offsites',
    highlights: ['20 to 54 seats', 'Luggage space', 'Experienced highway driver', 'One bill for the group'],
  },
  {
    id: 'executive-luxury',
    name: 'Luxury sedan / SUV',
    shortName: 'Luxury',
    badge: 'Luxury',
    tagline: 'For a wedding or an important guest',
    iconName: 'Briefcase',
    color: '#2563EB',
    accentBg: 'bg-blue-50 text-blue-800 border-blue-200/80',
    gradient: 'from-blue-700 to-slate-900',
    fleetModels: 'Mercedes E-Class, BMW 5 Series, Audi A4, Jaguar XF',
    startingPerKm: 130,
    idealFor: 'Weddings, special occasions and important guests',
    highlights: ['Luxury car', 'Experienced driver', 'Same clear packages', 'GST invoice'],
  },
  {
    id: 'mid-luxury',
    name: 'Luxury plus',
    shortName: 'Luxury plus',
    badge: 'Luxury plus',
    tagline: 'Top-end sedans and SUVs',
    iconName: 'Gem',
    color: '#4F46E5',
    accentBg: 'bg-indigo-50 text-indigo-700 border-indigo-200/80',
    gradient: 'from-indigo-600 via-purple-600 to-blue-700',
    fleetModels: 'Mercedes S-Class, BMW 7 Series, Land Rover Defender',
    startingPerKm: 210,
    idealFor: 'Weddings and special occasions',
    highlights: ['Top-end car', 'Experienced driver', 'Same clear packages', 'GST invoice'],
  },
  {
    id: 'ultra-luxury',
    name: 'Ultra luxury',
    shortName: 'Ultra luxury',
    badge: 'Ultra luxury',
    tagline: 'The most exclusive cars we can arrange',
    iconName: 'Crown',
    color: '#D97706',
    accentBg: 'bg-amber-50 text-amber-800 border-amber-300/80',
    gradient: 'from-amber-600 via-yellow-600 to-amber-700',
    fleetModels: 'Rolls-Royce Ghost and similar',
    startingPerKm: 850,
    idealFor: 'Weddings and once-in-a-lifetime occasions',
    highlights: ['Rare car', 'Experienced driver', 'Book well in advance', 'GST invoice'],
  },
];

/**
 * Lookup segment configuration by segment id
 */
export const getSegmentById = (segmentId) => {
  if (!segmentId) return FLEET_SEGMENTS[0];
  const found = FLEET_SEGMENTS.find((s) => s.id === segmentId.toLowerCase());
  return found || FLEET_SEGMENTS[0];
};

/**
 * Categorize a car object into one of the 8 fleet segments dynamically
 * (Works both when `car.segment` is set in DB or via heuristics fallback)
 */
export const getSegmentForCar = (car) => {
  if (!car) return FLEET_SEGMENTS.find((s) => s.id === 'standard');

  if (car.segment && car.segment !== 'all') {
    const matched = FLEET_SEGMENTS.find((s) => s.id === car.segment);
    if (matched) return matched;
  }

  const nameLower = `${car.brand || ''} ${car.model || ''} ${car.name || ''}`.toLowerCase();
  const catLower = (car.category || '').toLowerCase();
  const fuelLower = (car.fuel_type || '').toLowerCase();

  // 8. Electric
  if (
    fuelLower.includes('electric') ||
    nameLower.includes('electric') ||
    nameLower.includes('ev') ||
    nameLower.includes('eqs') ||
    nameLower.includes('i4') ||
    nameLower.includes('i7') ||
    nameLower.includes('ix') ||
    nameLower.includes('byd') ||
    nameLower.includes('olectra') ||
    nameLower.includes('cyberster')
  ) {
    return getSegmentById('electric-ev');
  }

  // 1. Ultra Luxury
  if (
    nameLower.includes('rolls royce') ||
    nameLower.includes('ghost') ||
    nameLower.includes('phantom') ||
    nameLower.includes('bentley') ||
    nameLower.includes('flying spur') ||
    nameLower.includes('bentayga') ||
    nameLower.includes('lx570') ||
    nameLower.includes('lx600')
  ) {
    return getSegmentById('ultra-luxury');
  }

  // 2. Mid Luxury
  if (
    nameLower.includes('maybach') ||
    nameLower.includes('defender') ||
    nameLower.includes('g 400') ||
    nameLower.includes('g wagon') ||
    nameLower.includes('g-wagon') ||
    nameLower.includes('range rover') ||
    nameLower.includes('velar') ||
    nameLower.includes('evoque') ||
    nameLower.includes('land cruiser')
  ) {
    return getSegmentById('mid-luxury');
  }

  // 4. Luxury Coach / Bus
  if (
    catLower.includes('bus') ||
    catLower.includes('coach') ||
    nameLower.includes('volvo bus') ||
    nameLower.includes('premium bus') ||
    nameLower.includes('coach') ||
    nameLower.includes('scania') ||
    nameLower.includes('seater bus') ||
    nameLower.includes('sleeper')
  ) {
    return getSegmentById('luxury-coach');
  }

  // 3. Luxury Van
  if (
    nameLower.includes('v class') ||
    nameLower.includes('v-class') ||
    nameLower.includes('vellfire') ||
    nameLower.includes('mg m9') ||
    nameLower.includes('alphard') ||
    nameLower.includes('urbania') ||
    nameLower.includes('vip commuter') ||
    nameLower.includes('tempo traveller') ||
    catLower.includes('van') ||
    catLower.includes('tempo')
  ) {
    return getSegmentById('luxury-van');
  }

  // 5. Executive Luxury
  if (
    nameLower.includes('s class') ||
    nameLower.includes('s-class') ||
    nameLower.includes('e class') ||
    nameLower.includes('e-class') ||
    nameLower.includes('c class') ||
    nameLower.includes('c 300') ||
    nameLower.includes('gls') ||
    nameLower.includes('gle') ||
    nameLower.includes('bmw 7') ||
    nameLower.includes('bmw 5') ||
    nameLower.includes('bmw x5') ||
    nameLower.includes('bmw x7') ||
    nameLower.includes('audi a8') ||
    nameLower.includes('audi a6') ||
    nameLower.includes('audi a4') ||
    nameLower.includes('audi q7') ||
    nameLower.includes('audi q8') ||
    nameLower.includes('jaguar') ||
    nameLower.includes('lexus es') ||
    nameLower.includes('volvo s60') ||
    nameLower.includes('maserati') ||
    nameLower.includes('porshe') ||
    nameLower.includes('porsche') ||
    catLower.includes('luxury')
  ) {
    return getSegmentById('executive-luxury');
  }

  // 6. Premium
  if (
    nameLower.includes('fortuner') ||
    nameLower.includes('camry') ||
    nameLower.includes('carnival') ||
    nameLower.includes('hycross') ||
    nameLower.includes('innova') ||
    nameLower.includes('invicto') ||
    nameLower.includes('xuv700') ||
    nameLower.includes('mini cooper')
  ) {
    return getSegmentById('premium');
  }

  // 7. Standard (fallback)
  return getSegmentById('standard');
};
