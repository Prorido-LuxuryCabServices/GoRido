// Copy and photos for the customer-journey stories. The homepage story (StoryScroller) and the
// service-page route map (RouteMapStory) tell the same four chapters, so edit them here.
// GoRido is an economy cab-with-driver service focused on outstation round trips: the story follows
// one family's day trip there and back. Keep every line practical and checkable.

export const JOURNEY_CHAPTERS = [
  {
    step: '01',
    label: 'Pickup',
    title: 'Your Driver Arrives',
    badgeIcon: '🟢',
    badge: 'Verified driver • Car number shared 6 hours before',
    heading: 'A Clean Car And A Polite Driver At Your Door',
    description:
      "You get the driver's name, mobile number and car number before the trip. He arrives in uniform, greets the family and loads the bags.",
    image: '/story-journey/step1-arrival.webp',
    mobileImage: '/story-journey/step1-arrival-mobile.webp',
    alt: 'Uniformed GoRido driver loading a family’s luggage into the boot of a white sedan outside their home',
  },
  {
    step: '02',
    label: 'On The Way',
    title: 'The Family Settles In',
    badgeIcon: '❄️',
    badge: 'AC cab • Steady highway driving',
    heading: 'Comfortable All The Way There',
    description:
      'AC on, seatbelts on, steady driving at safe highway speeds, and stops whenever the family needs one.',
    image: '/story-journey/step2-comfort.webp',
    mobileImage: '/story-journey/step2-comfort-mobile.webp',
    alt: 'Happy Indian family relaxing in the back seat of an air-conditioned cab while the driver drives',
  },
  {
    step: '03',
    label: 'There & Back',
    title: 'Same Car, Same Driver, Both Ways',
    badgeIcon: '🔁',
    badge: 'Round trip • Driver waits while you explore',
    heading: 'Your Driver Stays With You And Brings You Home',
    description:
      'Every outstation trip is a round trip. The car and driver stay with you at your destination and drive you back, so there is no second cab to find.',
    image: '/story-journey/step3-roundtrip.webp',
    mobileImage: '/story-journey/step3-roundtrip-mobile.webp',
    alt: 'White sedan driving along a winding hill highway on an outstation round trip',
  },
  {
    step: '04',
    label: 'Back Home',
    title: 'Home Safe, Bill Clear',
    badgeIcon: '🧾',
    badge: 'Per-km fare breakup • GST invoice',
    heading: 'Home Safe, With A Bill That Makes Sense',
    description:
      'Distance × per-km rate, driver allowance, tolls at actuals and GST. Every line is shown before you book, and your invoice matches it.',
    image: '/story-journey/step4-farewell.webp',
    mobileImage: '/story-journey/step4-farewell-mobile.webp',
    alt: 'Passenger shaking hands with the GoRido driver after the trip while holding a phone that shows the payment receipt',
  },
];

export const JOURNEY_WHATSAPP_URL =
  'https://wa.me/919873041678?text=' +
  encodeURIComponent('Hello GoRido! I would like to book a cab. Please share availability and fare.');

// The one sample trip both stories show (readouts, map, invoice). Priced with GoRido's outstation
// rules for a sedan: round trip, ₹18/km, minimum 300 km per day, ₹500 driver allowance per day,
// 5% GST, tolls at actuals. Delhi ⇄ Agra is 230 km each way on the site's distance table; the billed
// distance includes the local pickup and drop (explained in the Terms).
export const SAMPLE_TRIP = {
  id: 'GR-2481',
  route: 'Delhi ⇄ Agra',
  from: 'Delhi',
  to: 'Agra',
  vehicle: 'Sedan · Dzire or similar',
  oneWayKm: 230,
  km: 490, // billed round-trip distance
  hours: 13, // 6 AM pickup, 7 PM back home
  days: 1,
  perKm: 18,
  minKmPerDay: 300,
  driverAllowancePerDay: 500,
  tolls: 830, // Yamuna Expressway, both ways, at actuals
  gstPercent: 5,
};

const rupees = (v) => `₹${Math.round(v).toLocaleString('en-IN')}`;
const billedKm = Math.max(SAMPLE_TRIP.km, SAMPLE_TRIP.minKmPerDay * SAMPLE_TRIP.days);
const distanceFare = billedKm * SAMPLE_TRIP.perKm;
const allowance = SAMPLE_TRIP.driverAllowancePerDay * SAMPLE_TRIP.days;
const taxable = distanceFare + allowance;
const gst = Math.round((taxable * SAMPLE_TRIP.gstPercent) / 100);

export const SAMPLE_INVOICE = [
  { label: `Distance · ${billedKm} km × ₹${SAMPLE_TRIP.perKm}`, value: distanceFare },
  { label: `Driver allowance · ${SAMPLE_TRIP.days} day`, value: allowance },
  { label: `GST @ ${SAMPLE_TRIP.gstPercent}% on ${rupees(taxable)}`, value: gst },
  { label: 'Tolls · at actuals, with receipts', value: SAMPLE_TRIP.tolls },
  { label: 'Hidden charges', value: 0, highlight: true },
];
export const SAMPLE_INVOICE_TOTAL = SAMPLE_INVOICE.reduce((sum, row) => sum + row.value, 0);
export const SAMPLE_FARE_SUMMARY = `${rupees(distanceFare)} distance + ${rupees(allowance)} driver + ${rupees(gst)} GST + tolls at actuals`;
