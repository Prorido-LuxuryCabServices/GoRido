import weddingCarImg from '../services-media/wedding/luxury-wedding-car-rentals-in-mumbai.webp';
import luxuryCarImg from '../services-media/chauffeur-luxury/ozghtg5pfz.webp';
import vanRentalImg from '../services-media/sd_6976b246170e6.webp';
import charterCoachImg from '../services-media/tour-bus-charter-family-sight-seeing-e1778080295948-1024x611.webp';
import airportCabImg from '../services-media/airport-transfer/airport_cab_transfer_clean.webp';

import fleetDzire from '../assets/fleet_uniform_sedan.webp';
import fleetErtiga from '../assets/fleet_uniform_suv.webp';
import fleetHycross from '../assets/fleet_uniform_hycross.webp';
import fleetLuxury from '../assets/fleet_uniform_luxury.webp';

import carCamry from '../CarImages/ToyotaCamry_SideView.webp';
import carCarnival from '../CarImages/KiaCarnival_F3QV.webp';
import carCommuter from '../CarImages/ToyotaVipCommuter_F3QV.webp';
import carVellfire from '../CarImages/ToyotaVellfire_F3QV.webp';
import carTempo from '../CarImages/TempoTraveller_F3QV.webp';
import carUrbania from '../CarImages/ForceUrbania_F3QV.webp';
const carVClass = 'https://ik.imagekit.io/8ey1bwidl/gorido/fleet/MercedesVClass-1.png';

import { getCloudinaryUrl } from '../utils/cloudinary';
import { TIERS, GROUP_TIERS, LUXURY_VAN_TIERS, COACH_TIERS, LUXURY_TIERS, SEDAN, AIRPORT_INCLUDED, inr } from './fares';

// The 8 service pages. Every price is read from the client's rate sheet (fares.js), so the pages
// always agree with the booking engine. Copy rules from the client: practical, measurable claims
// only; no "chauffeur", "VIP", "all-inclusive" or 100% promises; outstation is always a round trip.

const [ECONOMY, SPACIOUS, CRYSTA, PREMIUM] = TIERS;
const [TEMPO9, TEMPO12, URBANIA] = GROUP_TIERS;
const [VAN_CARNIVAL, VAN_COMMUTER, VAN_VCLASS, VAN_VELLFIRE] = LUXURY_VAN_TIERS;
const [BUS_SMALL, BUS_BIG] = COACH_TIERS;
const [LUX_CAMRY, LUX_ECLASS, LUX_SCLASS] = LUXURY_TIERS;
const FLEET_IMAGE = { economy: fleetDzire, spacious: fleetErtiga, crysta: fleetHycross, premium: fleetHycross, luxury: fleetLuxury };

// Fleet card helpers: one card per vehicle tier, priced for the service
const outstationCard = (t, tag) => ({
  name: t.label,
  models: t.cars,
  seats: `${t.seats} passengers`,
  luggage: `${t.bags} bags`,
  tag,
  image: FLEET_IMAGE[t.id],
  features: ['AC car', 'Verified driver', 'Same car both ways'],
  priceLabel: 'Per km',
  price: `${inr(t.rate.perKm)}/km`,
  lines: [
    ['Minimum', '300 km/day'],
    ['Driver allowance', `${inr(t.rate.dayDA)}/day`],
  ],
});
const airportCard = (t, tag) => ({
  name: t.label,
  models: t.cars,
  seats: `${t.seats} passengers`,
  luggage: `${t.bags} bags`,
  tag,
  image: FLEET_IMAGE[t.id],
  features: ['AC car', 'Verified driver', 'Driver details 1 hr prior to the trip'],
  priceLabel: 'Airport fare',
  price: inr(t.rate.airport),
  lines: [
    ['Covers', AIRPORT_INCLUDED.label],
    ['Extra km', `${inr(t.rate.perKm)}/km`],
  ],
});
const hourlyCard = (t, tag, image) => ({
  name: t.label,
  models: t.cars || '',
  seats: `${t.seats} passengers`,
  luggage: t.bags ? `${t.bags} bags` : 'Room for luggage',
  tag,
  image: image || FLEET_IMAGE[t.id],
  features: ['Up to 8 hrs, up to 12 hrs or full day', 'Stops anywhere in the city', 'Verified driver'],
  priceLabel: 'Up to 8 hrs / 80 km',
  price: inr(t.rate.h8),
  lines: [
    ['12 hrs / 120 km', inr(t.rate.h12)],
    ['Extra hour / km', `${inr(t.rate.extraHour)} / ${inr(t.rate.perKm)}`],
  ],
});
const groupCard = (t, tag, image) => ({
  name: t.label,
  models: '',
  seats: `${t.seats} passengers`,
  luggage: t.bags ? `${t.bags}+ bags` : 'Large boot',
  tag,
  image,
  features: ['Pushback seats', 'AC', 'Experienced highway driver'],
  priceLabel: 'Outstation',
  price: `${inr(t.rate.perKm)}/km`,
  lines: [
    ['In the city (up to 8 hrs / 80 km)', inr(t.rate.h8)],
    ['Driver allowance', `${inr(t.rate.dayDA)}/day`],
  ],
});

const COMMON_OUTSTATION_FAQ = {
  q: "Why is every outstation trip a round trip?",
  a: "The car and driver have to return to the city they started from, so the way back is part of every outstation fare. Your car and driver stay with you and bring you home, and you see the kilometres and the rate before you pay. How kilometres are counted is explained in our Terms."
};

export const servicePageList = [
  {
    id: "intercity-outstation-cabs",
    slug: "intercity-outstation-cabs",
    aliases: ["outstation-cabs", "outstation", "intercity-cabs"],
    serviceType: "outstation_roundtrip",
    bookingType: "outstation_roundtrip",
    name: "Outstation Round-Trip Cabs",
    categoryBadge: "Outstation · Round trip",
    tagline: "Go to another city and come back in the same car, with the same driver",
    heroTitle: "Outstation Cabs with Driver, Round Trip",
    heroDescription:
      `The car and driver stay with you for the whole trip and bring you home. You pay ${inr(SEDAN.perKm)}/km for a sedan on a minimum of 300 km a day, plus a fixed driver allowance per day. Tolls and state permits are paid at actuals, with receipts.`,
    startingPrice: `${inr(SEDAN.perKm)}/km`,
    pricingUnit: "sedan · minimum 300 km/day",
    bgPatternType: "outstation",
    theme: {
      primary: "violet-600",
      accent: "purple-500",
      border: "border-violet-200",
      badgeBg: "bg-violet-50",
      badgeText: "text-violet-700",
      buttonBg: "bg-violet-600 hover:bg-violet-700",
      lightGradient: "from-violet-50 via-white to-purple-50/40",
      pillBorder: "border-violet-300/40",
      accentGlow: "rgba(139,92,246,0.15)",
    },
    heroImage: "/story-journey/step3-roundtrip.webp",
    heroVideo: getCloudinaryUrl("/videos/intercity_outstation.mp4"),
    heroStats: [
      { label: "Sedan rate", value: `${inr(ECONOMY.rate.perKm)}/km` },
      { label: "SUV rate", value: `${inr(SPACIOUS.rate.perKm)}/km` },
      { label: "Minimum per day", value: "300 km" },
      { label: "Cities served", value: "100+" },
    ],
    features: [
      "Same car and driver for the whole trip",
      "Pickup from your home, office or hotel",
      `Driver allowance ${inr(ECONOMY.rate.dayDA)}/day for a sedan`,
      "Tolls and state permits at actuals, with receipts",
      "GST invoice for every trip",
    ],
    fleet: [
      outstationCard(ECONOMY, "Budget option"),
      outstationCard(SPACIOUS, "Families"),
      outstationCard(CRYSTA, "Long trips"),
      outstationCard(PREMIUM, "More comfort"),
    ],
    whyChooseUs: [
      { title: "Per-km fare, shown upfront", desc: "Kilometres × rate, driver allowance and GST appear as separate lines before you pay.", icon: "badgePercent" },
      { title: "Driver details 1 hr prior to the trip", desc: "You get the driver's name, mobile number and car number 1 hour before pickup.", icon: "shieldCheck" },
      { title: "Stops when you need them", desc: "Tell the driver where to stop for food or rest. It is your car for the trip.", icon: "coffee" },
      { title: "Help on WhatsApp, 24x7", desc: "Change a pickup time or ask about the bill on WhatsApp, day or night.", icon: "wrench" },
    ],
    faqs: [
      { q: "How is the outstation fare calculated?", a: `Round-trip kilometres × the per-km rate (sedan ${inr(ECONOMY.rate.perKm)}, SUV ${inr(SPACIOUS.rate.perKm)}), with a minimum of 300 km for each day of the trip, plus the driver allowance for each day and 5% GST. Tolls, parking and state permits are added at actuals.` },
      COMMON_OUTSTATION_FAQ,
      { q: "What is the driver allowance?", a: `A fixed amount for each day the driver is with you: ${inr(ECONOMY.rate.dayDA)} a day for a sedan and ${inr(SPACIOUS.rate.dayDA)} for an SUV. A night allowance applies if the driver drives between 10 PM and 6 AM.` },
      { q: "Can I stop on the way or visit more places?", a: "Yes. Stop for meals and rest whenever you like. Extra places add kilometres, which are charged at the same per-km rate." },
      { q: "Are tolls and permits included?", a: "No. They are paid at actuals as per the receipts, so you never pay a padded estimate." },
    ],
  },
  {
    id: "premium-airport-transfer",
    slug: "airport-cab-transfer",
    aliases: ["airport-transfer", "airport", "airport-transfers", "premium-airport-transfer"],
    serviceType: "airport_transfer",
    bookingType: "airport_transfer",
    name: "Airport Cab Transfer",
    categoryBadge: "Airport pickup and drop",
    tagline: "Pickup from or drop to the airport at one flat fare",
    heroTitle: "Airport Cabs at One Flat Fare",
    heroDescription:
      `One fare covers ${AIRPORT_INCLUDED.label}, enough for most airport runs. Share your flight number and the driver plans the pickup around your landing time. Airport parking and tolls are added at actuals.`,
    startingPrice: inr(SEDAN.airport),
    pricingUnit: `sedan · ${AIRPORT_INCLUDED.label}`,
    bgPatternType: "airport",
    theme: {
      primary: "blue-600",
      accent: "sky-500",
      border: "border-blue-200",
      badgeBg: "bg-blue-50",
      badgeText: "text-blue-700",
      buttonBg: "bg-blue-600 hover:bg-blue-700",
      lightGradient: "from-blue-50 via-white to-sky-50/40",
      pillBorder: "border-blue-300/40",
      accentGlow: "rgba(37,99,235,0.15)",
    },
    heroImage: airportCabImg,
    heroVideo: null,
    heroStats: [
      { label: "Sedan", value: inr(ECONOMY.rate.airport) },
      { label: "SUV", value: inr(SPACIOUS.rate.airport) },
      { label: "Included", value: AIRPORT_INCLUDED.label },
      { label: "Airports", value: "100+" },
    ],
    features: [
      `One fare for ${AIRPORT_INCLUDED.label}`,
      "Driver plans around your flight time",
      "Help with loading your bags",
      "Airport parking and tolls at actuals",
      "Early-morning and late-night pickups",
    ],
    fleet: [
      airportCard(ECONOMY, "Budget option"),
      airportCard(SPACIOUS, "More bags"),
      airportCard(CRYSTA, "Families"),
      airportCard(PREMIUM, "More comfort"),
    ],
    whyChooseUs: [
      { title: "Planned around your flight", desc: "Share your flight number and the pickup is planned for your landing time.", icon: "radar" },
      { title: "Driver details in advance", desc: "Name, mobile number and car number reach you before the pickup.", icon: "userCheck" },
      { title: "One clear fare", desc: `${AIRPORT_INCLUDED.label} included. Parking and tolls are shown as separate lines.`, icon: "shield" },
      { title: "Any time of day", desc: "Book a 4 AM drop or a midnight pickup. We take airport bookings 24x7.", icon: "clock" },
    ],
    faqs: [
      { q: "What if my flight is late?", a: "Share your flight number when you book. The driver plans the pickup around the actual landing time. Waiting beyond the free time is charged per hour at the rate shown in your booking." },
      { q: "Where do I meet the driver?", a: "You get the driver's name, mobile number and car number 1 hour before pickup. Call or message the driver when you reach the pickup point." },
      { q: "Are parking and tolls included?", a: "No. Airport parking and tolls are added at actuals and shown as separate lines on your bill." },
      { q: "How many bags fit?", a: "A sedan takes 2 large suitcases and 2 small bags. For 3 or more large suitcases, choose an SUV or Innova Crysta." },
    ],
  },
  {
    id: "hourly-cabs",
    slug: "hourly-city-cabs",
    aliases: ["hourly", "local-hourly", "hourly-rental", "hourly-rentals", "hourly-cabs"],
    serviceType: "local_hourly",
    bookingType: "local_hourly",
    name: "Hourly City Cabs",
    categoryBadge: "Hourly rental in the city",
    tagline: "A car and driver for your day in the city",
    heroTitle: "Hourly Cab Rental with Driver",
    heroDescription:
      "Meetings, shopping, hospital visits or a family day out. Keep the car for up to 8 hours, up to 12 hours or a full day and stop wherever you need inside the city.",
    startingPrice: inr(SEDAN.h8),
    pricingUnit: "sedan · up to 8 hrs / 80 km",
    bgPatternType: "hourly",
    theme: {
      primary: "amber-600",
      accent: "orange-500",
      border: "border-amber-200",
      badgeBg: "bg-amber-50",
      badgeText: "text-amber-700",
      buttonBg: "bg-amber-600 hover:bg-amber-700",
      lightGradient: "from-amber-50 via-white to-orange-50/40",
      pillBorder: "border-amber-300/40",
      accentGlow: "rgba(245,158,11,0.15)",
    },
    heroImage: "/story-journey/step2-comfort.webp",
    heroVideo: null,
    heroStats: [
      { label: "Up to 8 hrs / 80 km", value: inr(SEDAN.h8) },
      { label: "Up to 12 hrs / 120 km", value: inr(SEDAN.h12) },
      { label: "Full day / 300 km", value: inr(SEDAN.fullDay) },
      { label: "Extra hour", value: inr(SEDAN.extraHour) },
    ],
    features: [
      "Up to 8 hours, up to 12 hours or full day",
      "As many stops as you need in the city",
      "Driver waits while you finish your work",
      `Extra km ${inr(SEDAN.perKm)}, extra hour ${inr(SEDAN.extraHour)} (sedan)`,
    ],
    fleet: [
      hourlyCard(ECONOMY, "Budget option"),
      hourlyCard(SPACIOUS, "Families"),
      hourlyCard(CRYSTA, "More room"),
      hourlyCard(PREMIUM, "More comfort"),
    ],
    whyChooseUs: [
      { title: "Stops anywhere in the city", desc: "Office, bank, hospital, market: the car waits at each stop.", icon: "mapPin" },
      { title: "Clear package limits", desc: "Hours and kilometres are stated on the booking, with the rate for anything extra.", icon: "badgeCheck" },
      { title: "Verified driver", desc: "Driver name, mobile and car number reach you 1 hour before pickup.", icon: "steering" },
    ],
    faqs: [
      { q: "Which hourly packages are there?", a: `Up to 8 hrs / 80 km (${inr(SEDAN.h8)}), up to 12 hrs / 120 km (${inr(SEDAN.h12)}) and full day / 300 km (${inr(SEDAN.fullDay)}) for a sedan. Bigger cars cost more; see the fleet cards above.` },
      { q: "What if I use more time or kilometres?", a: `Extra hours and kilometres are charged at the listed rate: ${inr(SEDAN.extraHour)} per hour and ${inr(SEDAN.perKm)} per km for a sedan.` },
      { q: "Can I go outside the city on an hourly package?", a: "Hourly packages are for use within the city. For another city, book an outstation round trip." },
    ],
  },
  {
    id: "private-group-van-rental",
    slug: "private-group-van-rental",
    aliases: ["van-rental", "tempo-traveller", "group-travel", "group-van-rental"],
    serviceType: "van_rental",
    bookingType: "outstation_roundtrip",
    name: "Group Travel Van",
    categoryBadge: "Groups of 8 to 18",
    tagline: "One vehicle for the whole family or group",
    heroTitle: "Group Travel Van Hire with Driver",
    heroDescription:
      `Tempo Travellers and Force Urbania vans for 8 to 18 Passengers. Outstation from ${inr(TEMPO9.rate.perKm)}/km for an 8-seater, or ${inr(TEMPO9.rate.h8)} for up to 8 hrs / 80 km in the city.`,
    startingPrice: `${inr(TEMPO9.rate.perKm)}/km`,
    pricingUnit: "8-seater · outstation",
    bgPatternType: "van",
    theme: {
      primary: "teal-600",
      accent: "emerald-500",
      border: "border-teal-200",
      badgeBg: "bg-teal-50",
      badgeText: "text-teal-700",
      buttonBg: "bg-teal-600 hover:bg-teal-700",
      lightGradient: "from-teal-50 via-white to-emerald-50/40",
      pillBorder: "border-teal-300/40",
      accentGlow: "rgba(13,148,136,0.15)",
    },
    heroImage: vanRentalImg,
    heroVideo: getCloudinaryUrl("/videos/private_group_van.mp4"),
    heroStats: [
      { label: "8-seater", value: `${inr(TEMPO9.rate.perKm)}/km` },
      { label: "11–18 seater", value: `${inr(TEMPO12.rate.perKm)}/km` },
      { label: "City 8 hrs", value: inr(TEMPO9.rate.h8) },
      { label: "Seats", value: "8 to 18" },
    ],
    features: [
      "Tempo Traveller, Urbania & Luxury Vans",
      "Kia Carnival, Commuter, V-Class, Vellfire",
      "Pushback luxury captain seats and dual AC",
      "Room for the whole group's bags",
      "Round trips and hourly city packages",
    ],
    fleet: [
      groupCard(TEMPO9, "Small groups", carTempo),
      groupCard(TEMPO12, "Big families", carTempo),
      groupCard(URBANIA, "More comfort", carUrbania),
      groupCard(VAN_CARNIVAL, "Luxury MPV", carCarnival),
      groupCard(VAN_COMMUTER, "Executive Van", carCommuter),
      groupCard(VAN_VCLASS, "VIP Executive", carVClass),
      groupCard(VAN_VELLFIRE, "Ultra Luxury Lounge", carVellfire),
    ],
    whyChooseUs: [
      { title: "Everyone in one vehicle", desc: "No convoy of cars to coordinate. One driver, one vehicle, one bill.", icon: "users" },
      { title: "Clear per-km fare", desc: "Kilometres × rate plus driver allowance, shown before you book.", icon: "award" },
      { title: "Good for pilgrimages and tours", desc: "Char Dham, Vaishno Devi, hill stations and family functions.", icon: "briefcase" },
    ],
    faqs: [
      { q: "How is a Tempo Traveller priced?", a: `Outstation trips are charged per km (${inr(TEMPO9.rate.perKm)}/km for an 8-seater, ${inr(TEMPO12.rate.perKm)}/km for 11 to 18 seats) plus driver allowance per day. In the city, an 8-seater costs ${inr(TEMPO9.rate.h8)} for up to 8 hrs / 80 km.` },
      COMMON_OUTSTATION_FAQ,
      { q: "How much luggage fits?", a: "Each passenger can bring a suitcase; larger vans have a separate luggage space at the back. Tell us about extra luggage when you book." },
    ],
  },
  {
    id: "corporate-cab-service",
    slug: "corporate-cab-service",
    aliases: ["corporate", "corporate-cabs", "business-travel", "corporate-cab-booking"],
    serviceType: "corporate",
    bookingType: "local_hourly",
    name: "Corporate Cab Service",
    categoryBadge: "For companies",
    tagline: "Cabs for your team, billed to your company",
    heroTitle: "Corporate Cabs with Driver",
    heroDescription:
      "Airport runs, client visits and outstation travel for your employees, on the same published rates. GST invoices carry your company name and GSTIN.",
    startingPrice: inr(SEDAN.h8),
    pricingUnit: "sedan · up to 8 hrs / 80 km",
    bgPatternType: "corporate",
    theme: {
      primary: "purple-600",
      accent: "indigo-500",
      border: "border-purple-200",
      badgeBg: "bg-purple-50",
      badgeText: "text-purple-700",
      buttonBg: "bg-purple-600 hover:bg-purple-700",
      lightGradient: "from-purple-50 via-white to-indigo-50/40",
      pillBorder: "border-purple-300/40",
      accentGlow: "rgba(147,51,234,0.15)",
    },
    heroImage: "/story-journey/step1-arrival.webp",
    heroVideo: null,
    heroStats: [
      { label: "City 8 hrs", value: inr(SEDAN.h8) },
      { label: "Airport", value: inr(SEDAN.airport) },
      { label: "Outstation", value: `${inr(SEDAN.perKm)}/km` },
      { label: "Invoice", value: "GST" },
    ],
    features: [
      "Same published rates as retail",
      "GST invoice with your company GSTIN",
      "Monthly billing on request",
      "One WhatsApp number for every booking",
    ],
    fleet: [
      hourlyCard(ECONOMY, "Daily use"),
      hourlyCard(SPACIOUS, "Teams"),
      hourlyCard(CRYSTA, "Client visits"),
      hourlyCard(PREMIUM, "Senior staff"),
    ],
    whyChooseUs: [
      { title: "GST invoices", desc: "Every trip has a GST invoice with your company name and GSTIN.", icon: "fileText" },
      { title: "Published rates", desc: "No special pricing games: the rates on this website apply.", icon: "shieldCheck" },
      { title: "One contact", desc: "Book and change trips for your whole team on WhatsApp.", icon: "headset" },
      { title: "Trip records", desc: "Every booking and invoice stays in your account for expense claims.", icon: "lock" },
    ],
    faqs: [
      { q: "Do you offer monthly billing?", a: "Yes, for companies with regular bookings. Fill in the business enquiry form and we will set it up." },
      { q: "Can invoices carry our GSTIN?", a: "Yes. Add your company name and GSTIN while booking and it appears on the invoice." },
      { q: "Are corporate rates different?", a: "Corporate bookings use the same published rates. For large regular volumes, ask us through the business enquiry form." },
    ],
  },
  {
    id: "wedding-car-rental",
    slug: "wedding-car-rental",
    aliases: ["wedding", "wedding-car", "event-fleet", "bridal-car"],
    serviceType: "wedding",
    bookingType: "local_hourly",
    name: "Wedding Car Rental",
    categoryBadge: "Weddings and family functions",
    tagline: "Cars for guests, family and the couple",
    heroTitle: "Wedding Car Rental with Driver",
    heroDescription:
      "Book several cars together for guest pickups, family movement and the wedding car. Each car is priced on the hourly package, so you know the cost of every vehicle.",
    startingPrice: inr(SEDAN.h8),
    pricingUnit: "per sedan · up to 8 hrs / 80 km",
    bgPatternType: "wedding",
    theme: {
      primary: "rose-600",
      accent: "pink-500",
      border: "border-rose-200",
      badgeBg: "bg-rose-50",
      badgeText: "text-rose-700",
      buttonBg: "bg-rose-600 hover:bg-rose-700",
      lightGradient: "from-rose-50 via-white to-pink-50/40",
      pillBorder: "border-rose-300/40",
      accentGlow: "rgba(244,63,94,0.15)",
    },
    heroImage: weddingCarImg,
    heroVideo: getCloudinaryUrl("/videos/wedding_car_rental.mp4"),
    heroStats: [
      { label: "Sedan 8 hrs", value: inr(SEDAN.h8) },
      { label: "SUV 8 hrs", value: inr(SPACIOUS.rate.h8) },
      { label: "Tempo 8 hrs", value: inr(TEMPO9.rate.h8) },
      { label: "Cars", value: "Any number" },
    ],
    features: [
      "Several cars on one booking",
      "Tempo Travellers and buses for guests",
      "Luxury cars for the couple",
      "Decoration arranged at extra cost",
    ],
    fleet: [
      hourlyCard(ECONOMY, "Guest pickups"),
      hourlyCard(SPACIOUS, "Family"),
      hourlyCard({ ...LUX_CAMRY, cars: 'Toyota Camry / Fortuner', bags: 3 }, "Couple", carCamry),
      hourlyCard({ ...LUX_ECLASS, cars: 'Mercedes / BMW / Audi', bags: 3 }, "Couple", fleetLuxury),
    ],
    whyChooseUs: [
      { title: "Price per car", desc: "Every car is on a clear package: up to 8 hrs, up to 12 hrs or full day.", icon: "clock" },
      { title: "All vehicles on one booking", desc: "Sedans, SUVs, Tempo Travellers and buses together.", icon: "sparkles" },
      { title: "Cars for every budget", desc: "Economy sedans for guests, luxury cars for the couple.", icon: "award" },
      { title: "One coordinator", desc: "Share the guest schedule on WhatsApp and we plan the pickups.", icon: "users" },
    ],
    faqs: [
      { q: "How are wedding cars priced?", a: "Each car is on an hourly package (up to 8 hrs, up to 12 hrs or full day). Extra hours and kilometres are charged at the listed rate for that car." },
      { q: "Can you decorate the car?", a: "Yes, flower decoration can be arranged at extra cost. Tell us when you book." },
      { q: "Can we book cars for guests in another city?", a: "Yes. Outstation guest travel is booked as a round trip on per-km rates." },
    ],
  },
  {
    id: "luxury-group-charter-coach",
    slug: "luxury-group-charter-coach",
    aliases: ["charter-coach", "luxury-coach", "bus-rental", "group-charter-coach"],
    serviceType: "charter_coach",
    bookingType: "outstation_roundtrip",
    name: "Bus & Coach Hire",
    categoryBadge: "Groups of 20 to 54",
    tagline: "Buses for 20 to 54 Passengers",
    heroTitle: "Bus Hire with Driver",
    heroDescription:
      `For weddings, school and college trips, pilgrimages and office offsites. A 20 to 24 seater costs ${inr(BUS_SMALL.rate.h8)} for up to 8 hrs / 80 km in the city, or ${inr(BUS_SMALL.rate.perKm)}/km on outstation trips.`,
    startingPrice: inr(BUS_SMALL.rate.h8),
    pricingUnit: "20-seater · up to 8 hrs / 80 km",
    bgPatternType: "coach",
    theme: {
      primary: "sky-600",
      accent: "blue-500",
      border: "border-sky-200",
      badgeBg: "bg-sky-50",
      badgeText: "text-sky-700",
      buttonBg: "bg-sky-600 hover:bg-sky-700",
      lightGradient: "from-sky-50 via-white to-blue-50/40",
      pillBorder: "border-sky-300/40",
      accentGlow: "rgba(2,132,199,0.15)",
    },
    heroImage: charterCoachImg,
    heroVideo: getCloudinaryUrl("/videos/group_charter_coach.mp4"),
    heroStats: [
      { label: "20–24 seater", value: `${inr(BUS_SMALL.rate.perKm)}/km` },
      { label: "32–54 seater", value: `${inr(BUS_BIG.rate.perKm)}/km` },
      { label: "City 8 hrs", value: inr(BUS_SMALL.rate.h8) },
      { label: "Seats", value: "20 to 54" },
    ],
    features: [
      "Buses from 20 to 54 seats",
      "Sleeper coaches for overnight trips",
      "Luggage space for the whole group",
      "Drivers experienced on long highway runs",
    ],
    fleet: [
      groupCard(BUS_SMALL, "20–24 Passengers", charterCoachImg),
      groupCard(BUS_BIG, "32–54 Passengers", charterCoachImg),
    ],
    whyChooseUs: [
      { title: "One booking for the group", desc: "Move everyone together, with one driver and one bill.", icon: "shieldCheck" },
      { title: "Clear per-km fare", desc: "Kilometres × rate plus driver allowance, shown upfront.", icon: "briefcase" },
      { title: "Good for events and tours", desc: "Weddings, school trips, pilgrimages and office offsites.", icon: "gauge" },
    ],
    faqs: [
      { q: "How is bus hire priced?", a: `Outstation trips are charged per km (${inr(BUS_SMALL.rate.perKm)}/km for 20 to 24 seats, ${inr(BUS_BIG.rate.perKm)}/km for 32 to 54 seats) plus driver allowance per day. City use is on Up to 8 hrs, up to 12 hrs or full day.` },
      COMMON_OUTSTATION_FAQ,
      { q: "How early should we book?", a: "Buses are limited, so book at least a week ahead for weddings and long weekends." },
    ],
  },
  {
    id: "driver-luxury-rental",
    slug: "driver-luxury-rental",
    aliases: ["luxury-fleet", "luxury", "luxury-rental", "luxury-car-rental"],
    serviceType: "luxury",
    bookingType: "local_hourly",
    name: "Luxury Car",
    categoryBadge: "For special occasions",
    tagline: "For the occasional special day",
    heroTitle: "Luxury Car Rental with Driver",
    heroDescription:
      `Camry, Fortuner, Mercedes and BMW with a driver, for a wedding, an important guest or a family celebration. A Camry starts at ${inr(LUX_CAMRY.rate.h8)} for up to 8 hrs / 80 km.`,
    startingPrice: inr(LUX_CAMRY.rate.h8),
    pricingUnit: "Camry · up to 8 hrs / 80 km",
    bgPatternType: "luxury",
    theme: {
      primary: "indigo-600",
      accent: "purple-500",
      border: "border-indigo-200",
      badgeBg: "bg-indigo-50",
      badgeText: "text-indigo-700",
      buttonBg: "bg-indigo-600 hover:bg-indigo-700",
      lightGradient: "from-indigo-50 via-white to-purple-50/40",
      pillBorder: "border-indigo-300/40",
      accentGlow: "rgba(99,102,241,0.15)",
    },
    heroImage: luxuryCarImg,
    heroVideo: null,
    heroStats: [
      { label: "Camry / Fortuner", value: inr(LUX_CAMRY.rate.h8) },
      { label: "Mercedes E / BMW 5", value: inr(LUX_ECLASS.rate.h8) },
      { label: "Mercedes S", value: inr(LUX_SCLASS.rate.h8) },
      { label: "Package", value: "Up to 8 hrs / 80 km" },
    ],
    features: [
      "Up to 8 hrs, up to 12 hrs or full day",
      "Outstation on per-km rates",
      "Verified, experienced driver",
      "Booked like any other GoRido car",
    ],
    fleet: [
      hourlyCard({ ...LUX_CAMRY, cars: 'Toyota Camry / Fortuner', bags: 3 }, "Entry luxury", carCamry),
      hourlyCard({ ...LUX_ECLASS, cars: 'Mercedes E / BMW 5 / Audi A4', bags: 3 }, "Luxury", fleetLuxury),
      hourlyCard({ ...LUX_SCLASS, cars: 'Mercedes S-Class', bags: 3 }, "Top end", fleetLuxury),
    ],
    whyChooseUs: [
      { title: "Clear packages", desc: "Same up to 8 hrs, up to 12 hrs and full day packages as the rest of the fleet.", icon: "shieldCheck" },
      { title: "Experienced drivers", desc: "Drivers who handle these cars regularly.", icon: "sparkles" },
      { title: "Driver details 1 hr prior", desc: "Name, mobile and car number 1 hour before pickup.", icon: "userCheck" },
    ],
    faqs: [
      { q: "How are luxury cars priced?", a: `On hourly packages, the same as other cars. A Camry or Fortuner costs ${inr(LUX_CAMRY.rate.h8)} and a Mercedes E-Class or BMW 5 Series ${inr(LUX_ECLASS.rate.h8)} for up to 8 hrs / 80 km.` },
      { q: "Can I take a luxury car outstation?", a: "Yes, as a round trip on the per-km rate for that car, with a minimum of 300 km a day." },
    ],
  },
];

export const getServiceBySlug = (slug) => {
  if (!slug) return null;
  const clean = slug.toLowerCase().trim();
  return (
    servicePageList.find(
      (s) =>
        s.slug === clean ||
        s.id === clean ||
        (s.aliases && s.aliases.includes(clean))
    ) || null
  );
};
