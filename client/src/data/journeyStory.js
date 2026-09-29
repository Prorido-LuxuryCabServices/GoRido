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
