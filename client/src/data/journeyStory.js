// Copy and photos for the customer-journey stories. The homepage story (StoryScroller) and the
// service-page route map (RouteMapStory) tell the same four chapters, so edit them here.

export const JOURNEY_CHAPTERS = [
  {
    step: '01',
    label: 'Arrival',
    title: 'The On-Time Arrival & Chauffeur',
    badgeIcon: '🟢',
    badge: 'Verified Chauffeur • Zero Delay Guarantee',
    heading: 'Your Ride Arrives 15 Mins Early, Stress Arrives Never',
    description:
      'Meet your verified, commercially-licensed driver in a spotless, sanitized cab. Polite greeting, assistance with heavy luggage, and zero cancellation anxiety.',
    image: '/story-journey/step1-arrival.webp',
    alt: 'Uniformed GoRido chauffeur loading a family’s luggage into the boot of a white sedan outside their home',
  },
  {
    step: '02',
    label: 'Journey',
    title: 'The Peaceful Family Journey',
    badgeIcon: '❄️',
    badge: 'Chilled Rapid AC • Safe Highway Driving',
    heading: 'Comfort Designed For The People Who Matter Most',
    description:
      'Smooth, controlled cruising at safe highway speeds. No harsh braking, no unsolicited phone calls, clean cabin air, and family-first comfort all the way.',
    image: '/story-journey/step2-comfort.webp',
    alt: 'Happy Indian family relaxing in the back seat of an air-conditioned cab while the chauffeur drives',
  },
  {
    step: '03',
    label: 'Destination',
    title: 'Reaching The Destination & Return',
    badgeIcon: '✈️',
    badge: 'Automated Radar Flight Sync • Zero Surge',
    heading: 'Right On Schedule, Every Single Mile',
    description:
      'Whether catching an early 5:00 AM flight at Terminal 3 or reaching your outstation getaway, we track flight schedules and traffic telemetry to ensure you never miss a moment.',
    image: '/story-journey/step3-destination.webp',
    alt: 'Family arriving on time at the airport departures terminal while the chauffeur unloads their luggage',
  },
  {
    step: '04',
    label: 'Farewell',
    title: 'The Happy Farewell & Total Peace of Mind',
    badgeIcon: '🛡️',
    badge: '100% Transparent Tariff • Instant GST Invoice',
    heading: 'Honest Billing, Fond Goodbyes',
    description:
      'What you see is exactly what you pay. Tolls, state tax, and driver allowance crystal clear with instant digital receipt. Step out with a smile.',
    image: '/story-journey/step4-farewell.webp',
    alt: 'Passenger shaking hands with the chauffeur while holding a phone that shows a successful payment receipt',
  },
];

export const JOURNEY_WHATSAPP_URL =
  'https://wa.me/919873041678?text=' +
  encodeURIComponent('Hello GoRido! I would like to book a cab. Please share availability and fare.');

// The one sample airport run both stories show (map, readouts, invoice). Priced with GoRido's airport
// rule ("Airport Transfer Standard"): flat package incl. 50 km / 2 hrs, ₹18 per extra km,
// 5% GST on top, tolls and parking at actuals.
export const SAMPLE_TRIP = {
  id: 'GR-2481',
  vehicle: 'Swift Dzire · White',
  km: 41.5, // doorstep → Terminal 3
  driveMin: 52,
  flatFare: 2985,
  includedKm: 50,
  includedHours: 2,
  perExtraKm: 18,
  tolls: 0,
  gstPercent: 5,
};

const rupees = (v) => `₹${Math.round(v).toLocaleString('en-IN')}`;
const extraKmCharge = Math.max(0, Math.ceil(SAMPLE_TRIP.km - SAMPLE_TRIP.includedKm)) * SAMPLE_TRIP.perExtraKm;
const taxable = SAMPLE_TRIP.flatFare + extraKmCharge;
const gst = Math.round((taxable * SAMPLE_TRIP.gstPercent) / 100);

export const SAMPLE_INVOICE = [
  { label: `Airport flat fare · ${SAMPLE_TRIP.includedKm} km / ${SAMPLE_TRIP.includedHours} hrs`, value: SAMPLE_TRIP.flatFare },
  { label: `Extra km · ${SAMPLE_TRIP.km} of ${SAMPLE_TRIP.includedKm} km used`, value: extraKmCharge },
  { label: 'Tolls, parking & state tax', value: SAMPLE_TRIP.tolls },
  { label: 'Driver allowance', value: 0 },
  { label: `GST @ ${SAMPLE_TRIP.gstPercent}% on ${rupees(taxable)}`, value: gst },
  { label: 'Hidden charges', value: 0, highlight: true },
];
export const SAMPLE_INVOICE_TOTAL = SAMPLE_INVOICE.reduce((sum, row) => sum + row.value, 0);
export const SAMPLE_FARE_SUMMARY = `${rupees(taxable)} flat + ${rupees(gst)} GST`;

// Service pages (by slug) that show the route-map story: the services in the navbar's
// "Services & Fares" menu
export const ROUTE_MAP_SERVICE_SLUGS = new Set([
  'airport-cab-transfer',
  'intercity-outstation-cabs',
  'hourly-city-cabs',
  'wedding-car-rental',
  'private-group-van-rental',
  'luxury-group-charter-coach',
]);
