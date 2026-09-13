/**
 * GoRido 8-Segment Luxury & Commercial Fleet Master Configuration
 * Defines segment hierarchy, responsive badges, styling tokens, sample models, and perks.
 */

export const FLEET_SEGMENTS = [
  {
    id: 'all',
    name: 'All Fleet',
    shortName: 'All Fleet',
    badge: 'Full Catalog',
    tagline: 'Explore India’s Most Versatile Chauffeur-Driven Fleet',
    iconName: 'Layers',
    color: '#1D61F2',
    accentBg: 'bg-blue-50 text-blue-700 border-blue-200/80',
    gradient: 'from-blue-600 to-indigo-700',
    sampleModels: 'Dzire to Rolls-Royce & Luxury Coaches',
    startingPerKm: 13,
    idealFor: 'City Errands, Airport Transfers, Outstation Trips & VIP Transit',
  },
  {
    id: 'ultra-luxury',
    name: 'Ultra Luxury Sedan / SUV',
    shortName: 'Ultra Luxury',
    badge: 'Royal Tier',
    tagline: 'The Pinnacle of Automotive Grandeur & Sovereign Comfort',
    iconName: 'Crown',
    color: '#D97706',
    accentBg: 'bg-amber-50 text-amber-800 border-amber-300/80',
    gradient: 'from-amber-600 via-yellow-600 to-amber-700',
    sampleModels: 'Rolls-Royce Ghost, Lexus LX570, Bentley Flying Spur',
    startingPerKm: 85,
    idealFor: 'Celebrity Entrances, Royal Weddings, Dignitary Convoys, Red Carpet Events',
    highlights: ['White-Glove Chauffeur', 'Red Carpet Protocol', 'Champagne Console Ready', 'Bespoke Route Concierge'],
  },
  {
    id: 'mid-luxury',
    name: 'Mid-Range Luxury Sedan / SUV',
    shortName: 'Mid Luxury',
    badge: 'Statement Tier',
    tagline: 'Commanding Road Presence, Dominant Comfort & Modern Prestige',
    iconName: 'Gem',
    color: '#4F46E5',
    accentBg: 'bg-indigo-50 text-indigo-700 border-indigo-200/80',
    gradient: 'from-indigo-600 via-purple-600 to-blue-700',
    sampleModels: 'Maybach, Range Rover Sport/Velar, Mercedes G-Wagon, Defender',
    startingPerKm: 45,
    idealFor: 'VIP Leisure Trips, High-Profile Business Summits, Statement Arrivals',
    highlights: ['Airmatic Suspension', 'Panoramic Vista Roof', 'Executive Rear Reclining', 'Quiet Cabin Acoustic Glass'],
  },
  {
    id: 'luxury-van',
    name: 'Luxury Van & Commuters',
    shortName: 'Luxury Vans',
    badge: 'VIP Commuter',
    tagline: 'First-Class Lounge on Wheels for High-Profile Groups & Delegations',
    iconName: 'BusFront',
    color: '#0D9488',
    accentBg: 'bg-teal-50 text-teal-800 border-teal-200/80',
    gradient: 'from-teal-600 to-emerald-700',
    sampleModels: 'Mercedes V-Class, Toyota Vellfire, MG M9, Force Urbania',
    startingPerKm: 32,
    idealFor: 'Executive Board Roadshows, Family Luxury Holidays, VIP Airport Dispatches',
    highlights: ['Captain Ottoman Seats', 'Onboard Meeting Setup', 'Massive Luggage Capacity', 'Wireless Charging & Screen'],
  },
  {
    id: 'luxury-coach',
    name: 'Luxury Coaches / Bus',
    shortName: 'Luxury Coaches',
    badge: 'Grand Transit',
    tagline: 'Multi-Axle Heavy Cruisers for Destination Weddings & Corporate Offsites',
    iconName: 'Bus',
    color: '#0284C7',
    accentBg: 'bg-sky-50 text-sky-800 border-sky-200/80',
    gradient: 'from-sky-600 to-cyan-700',
    sampleModels: 'Volvo 55-Seater, Scania, Mercedes Multi-Axle, 21-33 Seater Sleeper',
    startingPerKm: 55,
    idealFor: 'Destination Weddings, Global Tech Offsites, Pilgrimage Groups, Event Shuttles',
    highlights: ['Air Suspension Glide', 'Emergency Restroom Available', 'On-Board PA & Entertainment', 'Dedicated Luggage Porter'],
  },
  {
    id: 'executive-luxury',
    name: 'Executive Luxury Sedan / SUV',
    shortName: 'Executive Luxury',
    badge: 'Executive Tier',
    tagline: 'Sublime German Engineering Crafted for Corporate Decision-Makers',
    iconName: 'Briefcase',
    color: '#2563EB',
    accentBg: 'bg-blue-50 text-blue-800 border-blue-200/80',
    gradient: 'from-blue-700 to-slate-900',
    sampleModels: 'Mercedes S-Class / E-Class, BMW 7-Series / X7 / X5, Audi Q8',
    startingPerKm: 28,
    idealFor: 'CXO Daily Commute, Corporate Dignitary Transfers, Premium Airport Pickups',
    highlights: ['Chauffeur in Formal Attire', 'Onboard High-Speed Wi-Fi', 'Complimentary Evian / Snacks', 'Flight Delay Tracking'],
  },
  {
    id: 'premium',
    name: 'Premium Sedan / SUV',
    shortName: 'Premium Fleet',
    badge: 'Premium Comfort',
    tagline: 'Spacious, Reliable, Heavy-Duty Cruisers with Highway Authority',
    iconName: 'Star',
    color: '#E11D48',
    accentBg: 'bg-rose-50 text-rose-800 border-rose-200/80',
    gradient: 'from-rose-600 to-orange-600',
    sampleModels: 'Toyota Fortuner, Camry Hybrid, Kia Carnival, Innova Hycross',
    startingPerKm: 18,
    idealFor: 'Family Vacations, Intercity Expressway Cruising, Multi-Day Hill Station Trips',
    highlights: ['Extra Legroom Captain Seats', '3-Zone Climate Control', 'Large Boot Space', 'Superior Hill Climbing'],
  },
  {
    id: 'standard',
    name: 'Standard Sedan / SUV',
    shortName: 'Standard Prime',
    badge: 'Everyday Smart',
    tagline: 'Reliable, Economical, Sanitized Cabs for Commuters & City Explorers',
    iconName: 'Car',
    color: '#059669',
    accentBg: 'bg-emerald-50 text-emerald-800 border-emerald-200/80',
    gradient: 'from-emerald-600 to-green-700',
    sampleModels: 'Maruti Swift Dzire, Honda Amaze, Honda City, Maruti Ciaz, Ertiga',
    startingPerKm: 13,
    idealFor: 'Point-to-Point City Drops, Budget-Friendly Airport Drops, Daily Office Trips',
    highlights: ['Zero Surge Pricing Guarantee', 'Verified AC Cabs', 'Clean Seat Covers', 'Instant Live Dispatch'],
  },
  {
    id: 'electric-ev',
    name: 'Electric Sedan / SUV / Bus',
    shortName: 'Green EV Fleet',
    badge: 'Zero Emission',
    tagline: 'Sustainable, Silent, Cutting-Edge Eco-Mobility for Green Pioneers',
    iconName: 'Zap',
    color: '#10B981',
    accentBg: 'bg-emerald-50 text-emerald-900 border-emerald-300/80',
    gradient: 'from-emerald-500 via-teal-500 to-cyan-600',
    sampleModels: 'BYD EV / Seal, BMW i4 / i7 / iX, Mercedes EQS S, Olectra X2 Bus',
    startingPerKm: 16,
    idealFor: 'ESG-Compliant Corporate Mobility, Eco-Tourism, Modern Tech Executives',
    highlights: ['100% Zero Tailpipe Emissions', 'Whisper-Quiet Smooth Ride', 'Instant Electric Torque', 'Fast-Charge Green Network'],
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
