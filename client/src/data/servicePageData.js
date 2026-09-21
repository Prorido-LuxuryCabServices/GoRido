import hourlyCabImg from '../services-media/daily-hour-cabs/pexels-pavel-danilyuk-8425420-scaled-1.jpg.webp';
import weddingCarImg from '../services-media/wedding/luxury-wedding-car-rentals-in-mumbai.webp';
import luxuryCarImg from '../services-media/chauffeur-luxury/ozghtg5pfz.webp';
import vanRentalImg from '../services-media/sd_6976b246170e6.webp';
import charterCoachImg from '../services-media/tour-bus-charter-family-sight-seeing-e1778080295948-1024x611.webp';
import airportCabImg from '../services-media/airport-transfer/airport_cab_transfer_clean.webp';
import outstationImg from '../services-media/ooty-2.webp';
// NOTE: previously pointed at an image containing ProRido's logo (Banner-with-ProRido-Logo_Opt-scaled.webp).
// Swapped to the existing neutral stock photo until a dedicated GoRido corporate-travel hero image is supplied.
import corporateImg from '../services-media/daily-hour-cabs/pexels-pavel-danilyuk-8425420-scaled-1.jpg.webp';

import fleetDzire from '../assets/fleet_uniform_sedan.webp';
import fleetErtiga from '../assets/fleet_uniform_suv.webp';
import fleetHycross from '../assets/fleet_uniform_hycross.webp';
import fleetLuxury from '../assets/fleet_uniform_luxury.webp';
import { getCloudinaryUrl } from '../utils/cloudinary';

export const servicePageList = [
  {
    id: "premium-airport-transfer",
    slug: "airport-cab-transfer",
    aliases: ["airport-transfer", "airport", "airport-transfers", "premium-airport-transfer"],
    serviceType: "airport_transfer",
    name: "Airport Cab Transfer",
    categoryBadge: "Flight-Tracked Airport Transfers",
    tagline: "Guaranteed on-time airport pickup and drop-off with automated live flight tracking",
    heroTitle: "Executive Airport Cab & Cab Transfers",
    heroDescription:
      "Never miss a flight or wait at the arrivals terminal again. GoRido monitors your flight in real-time, adjusts pickup schedules for delays, provides complimentary 15 minutes of wait time, and offers personalized Meet & Greet at terminal gates.",
    startingPrice: "₹2,985",
    pricingUnit: "doorstep flat package (50 km / 2 hrs)",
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
    heroVideo: getCloudinaryUrl("/videos/airport_cab_transfer.mp4"),
    heroStats: [
      { label: "On-Time Rate", value: "99.8%" },
      { label: "Complimentary Wait", value: "15 Mins" },
      { label: "Airports Served", value: "100+ Hubs" },
      { label: "Verified Drivers", value: "100% Commercial" },
    ],
    features: [
      "Real-time flight arrival & delay synchronization",
      "Complimentary 15-minute terminal waiting time",
      "Meet & Greet service with personalized passenger placard",
      "Clean, sanitized AC cabin with generous boot space",
      "Assistance with luggage loading and terminal drop-off",
      "Transparent toll & airport parking billing"
    ],
    fleet: [
      {
        name: "Prime Airport Sedan",
        models: "Dzire / Etios / Aura",
        price: "₹2,985 flat (incl 50 km / 2 hrs)",
        perKm: "₹18/extra km • ₹240/extra hr (Day DA ₹500, Night DA ₹500)",
        seats: "4 Passengers",
        luggage: "2 Large + 2 Small Bags",
        ac: "Dual AC Climate Control",
        tag: "Most Popular",
        image: fleetDzire,
        features: ["Flight tracking", "Meet & Greet", "Fastag Tolls Included"]
      },
      {
        name: "Airport Family SUV",
        models: "Ertiga / Carens / Triber",
        price: "₹3,485 flat (incl 50 km / 2 hrs)",
        perKm: "₹24/extra km • ₹300/extra hr (Day DA ₹600, Night DA ₹600)",
        seats: "6 Passengers",
        luggage: "4 Large Bags",
        ac: "Rear AC Vents",
        tag: "Best for Families",
        image: fleetErtiga,
        features: ["Extra legroom", "Ample boot space", "Fastag Tolls Included"]
      },
      {
        name: "Executive Innova Hycross",
        models: "Toyota Innova Crysta / Hycross",
        price: "₹4,285 flat (incl 50 km / 2 hrs)",
        perKm: "₹30/extra km • ₹350/extra hr (Day DA ₹750, Night DA ₹750)",
        seats: "7 Passengers",
        luggage: "5 Large Bags",
        ac: "Individual Captain Lounges",
        tag: "Executive Choice",
        image: fleetHycross,
        features: ["Captain seats", "Water bottles & wipes", "Uniformed Driver"]
      },
      {
        name: "Executive Premium Sedan",
        models: "Mercedes E-Class / BMW 5-Series",
        price: "₹13,185 flat (incl 50 km / 2 hrs)",
        perKm: "₹130/extra km • ₹1,300/extra hr (Day DA ₹1,000, Night DA ₹1,000)",
        seats: "4 Passengers",
        luggage: "3 Large Bags",
        ac: "Four-Zone Climate Control",
        tag: "VIP & Dignitary",
        image: fleetLuxury,
        features: ["Courteous & Verified Driver", "Premium refreshments", "Curbside escort"]
      }
    ],
    whyChooseUs: [
      {
        title: "Automated Flight Delay Tracking",
        desc: "We auto-reschedule your driver arrival if your inbound flight is delayed, with zero penalty fees.",
        icon: "radar"
      },
      {
        title: "Meet & Greet at Arrivals",
        desc: "Your driver awaits at the arrival gate holding a digital or printed nameboard to escort you and your bags.",
        icon: "userCheck"
      },
      {
        title: "Zero Surge & Transparent Tariffs",
        desc: "Late-night landing or peak holiday rush, your booked price stays 100% transparent with itemized airport invoice.",
        icon: "shield"
      },
      {
        title: "24/7 Airport Terminal Dispatch",
        desc: "Round-the-clock ground dispatch coordinators stationed across 100+ Indian airport hubs for swift handoffs.",
        icon: "clock"
      }
    ],
    faqs: [
      {
        q: "What happens if my inbound flight lands late or gets rescheduled?",
        a: "Our dispatch system continuously syncs with live airport flight radar data. We automatically adjust your driver's pickup schedule, and your 15-minute complimentary wait time starts only from the actual wheel-touchdown time."
      },
      {
        q: "Where will I meet my driver at the airport?",
        a: "For terminal arrivals, your driver will await you right at the designated passenger exit gate with a personalized nameboard. You will also receive an SMS and WhatsApp with the driver's live GPS link and phone number 30 minutes before arrival."
      },
      {
        q: "Are airport parking fees and expressway tolls included in the fare?",
        a: "Our flat airport transfer quotes are 100% transparent. Mandatory state/expressway tolls and airport pickup parking charges are clearly outlined in your booking breakdown with no surprise hidden additions."
      },
      {
        q: "Can I book an airport drop-off cab for 3:00 AM?",
        a: "Yes, our airport transfer operations run 24 hours a day, 365 days a year, including late night or early morning flights. We guarantee on-time pickup for every booking."
      },
      {
        q: "How many bags can fit in the Airport Sedan vs SUV?",
        a: "A Sedan comfortably fits 2 check-in suitcases (up to 28-inch) plus 2 cabin bags. For groups with 3 or more large check-in bags, we strongly recommend our 6-seater Ertiga or 7-seater Innova Crysta."
      }
    ]
  },

  {
    id: "intercity-outstation-cabs",
    slug: "intercity-outstation-cabs",
    aliases: ["outstation-cabs", "outstation", "oneway-cabs", "intercity-cabs"],
    serviceType: "outstation_roundtrip",
    name: "Intercity Outstation Round-Trip Cabs",
    categoryBadge: "2-Way Round-Trip Outstation Cabs",
    tagline: "Dedicated 2-way round-trip highway cabs across 100+ cities with 300 km/day base and 30km + 2hr operational buffer",
    heroTitle: "Reliable 2-Way Round-Trip Intercity Cabs",
    heroDescription:
      "Travel between cities in complete peace of mind. Every outstation booking includes a transparent 2-way round-trip tariff with standard 300 km/day base, 30 km garage buffer, 2-hour duty window buffer, and vetted highway drivers who know every highway shortcut and clean food stop.",
    startingPrice: "₹5,400 / day",
    pricingUnit: "2-Way Round-Trip (300 km included)",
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
    heroImage: outstationImg,
    heroVideo: getCloudinaryUrl("/videos/intercity_outstation.mp4"),
    heroStats: [
      { label: "Cities Connected", value: "100+ Hubs" },
      { label: "Operational Buffer", value: "30km + 2hr" },
      { label: "Verified Drivers", value: "10,000+" },
      { label: "Intercity Trips", value: "250K+" },
    ],
    features: [
      "Strictly transparent 2-way round-trip pricing (Min 300 km/day base)",
      "Includes standard 30 km (15 km pickup + 15 km drop) garage travel buffer",
      "Includes 2 hours (1 hr pickup + 1 hr drop) operational duty window buffer",
      "Doorstep pickup and drop to your exact address / flat",
      "Experienced highway drivers with verified commercial credentials",
      "Transparent toll, interstate tax, and driver allowance breakdown (Day DA & Night DA)"
    ],
    fleet: [
      {
        name: "Highway Sedan",
        models: "Maruti Dzire / Honda Amaze / Aura",
        price: "₹5,400 / day (₹18/km)",
        perKm: "Min 300 km/day • 2-Way + 30km & 2h buffer (Day DA: ₹500)",
        seats: "4 Passengers",
        luggage: "2 Large Bags",
        ac: "Efficient AC Cabin",
        tag: "Best Value",
        image: fleetDzire,
        features: ["2-Way Round-Trip", "Music system", "FastTag equipped"]
      },
      {
        name: "Family Comfort SUV",
        models: "Maruti Ertiga / Kia Carens",
        price: "₹7,200 / day (₹24/km)",
        perKm: "Min 300 km/day • 2-Way + 30km & 2h buffer (Day DA: ₹600)",
        seats: "6 Passengers",
        luggage: "4 Large Bags",
        ac: "Roof-mounted AC",
        tag: "Family Favorite",
        image: fleetErtiga,
        features: ["Pushback seats", "Spacious legroom", "Smooth suspension"]
      },
      {
        name: "Grand Cruiser Innova",
        models: "Toyota Innova Crysta / Hycross",
        price: "₹8,400 / day (₹28/km)",
        perKm: "Min 300 km/day • 2-Way + 30km & 2h buffer (Day DA: ₹750)",
        seats: "7 Passengers",
        luggage: "5 Large Bags",
        ac: "Dual AC Climate Control",
        tag: "Highway Benchmark",
        image: fleetHycross,
        features: ["Captain seats", "Whisper-quiet ride", "Superior hill climb"]
      },
      {
        name: "Executive Luxury Tourer",
        models: "Mercedes-Benz E-Class / BMW 5-Series",
        price: "₹39,000 / day (₹130/km)",
        perKm: "Min 300 km/day • 2-Way + 30km & 2h buffer (Day DA: ₹1,000)",
        seats: "4 Passengers",
        luggage: "3 Bags",
        ac: "Multi-Zone Climate Control",
        tag: "Elite Travel",
        image: fleetLuxury,
        features: ["Bespoke driver", "Executive privacy", "High-speed touring"]
      }
    ],
    whyChooseUs: [
      {
        title: "Transparent 2-Way Round-Trip Billing",
        desc: "Clear upfront billing with 300 km/day standard base, 30 km garage buffer, 2-hour duty buffer, and zero hidden markups.",
        icon: "badgePercent"
      },
      {
        title: "Highway-Trained Drivers",
        desc: "All intercity drivers have a minimum of 5+ years interstate highway driving experience with zero-incident records.",
        icon: "shieldCheck"
      },
      {
        title: "Clean Highway Pitstops",
        desc: "Drivers know recommended, hygienic food courts with clean washrooms along all major national expressways.",
        icon: "coffee"
      },
      {
        title: "24/7 Roadside Assistance",
        desc: "Comprehensive pan-India breakdown coverage with instant replacement vehicle dispatch in the rare event of mechanical issues.",
        icon: "wrench"
      }
    ],
    faqs: [
      {
        q: "How is outstation pricing calculated on GoRido?",
        a: "All outstation journeys in India are operated as 2-way round-trips with a minimum billing of 300 km/day. We include a standard 30 km operational garage-to-garage travel buffer (15 km pickup + 15 km drop) and a 2-hour buffer in the operational duty schedule."
      },
      {
        q: "Are toll taxes and state border permits included?",
        a: "Toll charges, parking fees, and interstate permit taxes are calculated transparently. Depending on the route selected, you can either opt for toll-inclusive packages or pay exact FastTag tolls at actuals."
      },
      {
        q: "How is driver allowance calculated for multi-day trips?",
        a: "Driver night allowance is applicable only if the journey continues beyond 10:00 PM or starts before 6:00 AM, typically ₹300-₹500 per night, which is clearly listed on your booking estimate."
      },
      {
        q: "Can I customize intermediate stops during our road trip?",
        a: "Yes! During your outstation journey, you are free to request tea/meal stops, sightseeing photo halts, or temple detours along the approved travel corridor."
      }
    ]
  },

  {
    id: "hourly-cabs",
    slug: "hourly-city-cabs",
    aliases: ["hourly", "local-hourly", "hourly-rental", "hourly-cabs"],
    serviceType: "local_hourly",
    name: "Hourly City Cabs",
    categoryBadge: "Flexible Local Hourly Packages",
    tagline: "Dedicated cab and driver at your disposal for city travel, shopping & business errands",
    heroTitle: "Flexible City Hourly Cab Rentals",
    heroDescription:
      "Need a car on standby for back-to-back meetings, doctor visits, shopping runs, or visiting family? Book GoRido hourly packages with unlimited stops and complete flexibility inside city limits.",
    startingPrice: "₹1,820",
    pricingUnit: "for 4 Hours / 40 KM (₹2,800 for 8h / 80km)",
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
    heroImage: hourlyCabImg,
    heroVideo: getCloudinaryUrl("/videos/hourly_city_cabs.mp4"),
    heroStats: [
      { label: "Starting Package", value: "4h / 40km" },
      { label: "Extended Packages", value: "8h & 12h" },
      { label: "Stops Allowed", value: "Unlimited" },
      { label: "Driver Wait", value: "Always On" },
    ],
    features: [
      "Unlimited stops anywhere within municipal city limits",
      "Available in 4hr/40km, 8hr/80km, and 12hr/120km packages",
      "Dedicated driver stays with you through all stops",
      "Clean air-conditioned car waiting while you attend meetings",
      "Affordable per-km and per-hour extension rates",
      "No surge pricing during rain, rush hour, or festival rush"
    ],
    fleet: [
      {
        name: "City Commute Sedan",
        models: "Dzire / Etios / Aura",
        price: "₹2,800 (8h/80km)",
        perKm: "₹18/km • ₹240/extra hr",
        seats: "4 Passengers",
        luggage: "2 Bags",
        ac: "Chilled AC",
        tag: "City Favorite",
        image: fleetDzire,
        features: ["Clean cabin", "Mobile charger", "Complimentary waiting"]
      },
      {
        name: "City 8-Hour Workhorse",
        models: "Ertiga / Carens",
        price: "₹3,300 (8h/80km)",
        perKm: "₹24/km • ₹300/extra hr",
        seats: "6 Passengers",
        luggage: "4 Bags",
        ac: "Rear AC Blower",
        tag: "Full Day Work",
        image: fleetErtiga,
        features: ["6 comfortable seats", "Extra room for shopping", "Reliable standby"]
      },
      {
        name: "Executive 12-Hour Package",
        models: "Toyota Innova Crysta",
        price: "₹5,820 (12h/120km)",
        perKm: "₹26/km • ₹320/extra hr",
        seats: "7 Passengers",
        luggage: "5 Bags",
        ac: "Dual AC Climate Control",
        tag: "Executive Comfort",
        image: fleetHycross,
        features: ["Captain seating", "Water bottles", "Impeccable driver attire"]
      },
      {
        name: "VIP Luxury Hourly",
        models: "Mercedes E-Class / BMW 5-Series",
        price: "₹13,000 (8h/80km)",
        perKm: "₹130/km • ₹1,300/extra hr",
        seats: "4 Passengers",
        luggage: "3 Bags",
        ac: "Luxury Climate Control",
        tag: "CEO & Delegations",
        image: fleetLuxury,
        features: ["Premium driver", "Curbside protocol", "Executive silence"]
      }
    ],
    whyChooseUs: [
      {
        title: "Unlimited City Halts",
        desc: "Make as many stops as your schedule demands without booking separate rides or stressing over cancellations.",
        icon: "mapPin"
      },
      {
        title: "Deterministic Hourly Billing",
        desc: "Zero surge multipliers regardless of rainfall, peak hour logjams, or local festivals.",
        icon: "badgeCheck"
      },
      {
        title: "Vetted Executive Drivers",
        desc: "Professional drivers who wait patiently at every stop and handle navigation seamlessly.",
        icon: "steering"
      }
    ],
    faqs: [
      {
        q: "What packages are available for local hourly rental?",
        a: "We offer standardized packages: 4 Hours / 40 KM, 8 Hours / 80 KM, 10 Hours / 100 KM, 12 Hours / 120 KM, and 24 Hours / 300 KM Full Day. Extensions are billed per extra km and extra hour."
      },
      {
        q: "Can I take the car outside municipal city limits during an hourly booking?",
        a: "Hourly packages are designated for travel within standard city and metropolitan zones. For intercity highway travel, please book under our Intercity Outstation service."
      },
      {
        q: "How are extra hours and extra kilometers billed?",
        a: "Any extra kilometers or hours beyond your selected package are simply billed at transparent fixed rates (e.g. ₹18 per extra km and ₹240 per extra hour for sedans)."
      },
      {
        q: "Does the driver wait while I attend meetings or appointments?",
        a: "Yes, exactly! The car and driver are exclusively reserved for you for the entire package duration. Whenever you step out, the driver remains on call to pick you up."
      },
      {
        q: "Are toll and parking charges included in hourly packages?",
        a: "City municipal parking fees and electronic toll gates (if any) are paid at actuals based on the locations visited during your itinerary."
      }
    ]
  },

  {
    id: "corporate-cab-service",
    slug: "corporate-cab-service",
    aliases: ["corporate", "corporate-cabs", "business-travel", "corporate-mobility"],
    serviceType: "corporate",
    name: "Corporate Cab Service",
    categoryBadge: "Enterprise Mobility & Employee Commute",
    tagline: "Seamless executive transportation, corporate invoicing, and employee commute solutions",
    heroTitle: "Enterprise Corporate Mobility & Executive Dispatch",
    heroDescription:
      "Empower your enterprise with centralized corporate invoicing, priority fleet dispatch, executive sedans, and dedicated account support for seamless client delegations and employee transit across India.",
    startingPrice: "₹2,499",
    pricingUnit: "per executive day package",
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
    heroImage: corporateImg,
    heroVideo: getCloudinaryUrl("/videos/executive_commercial.mp4"),
    heroStats: [
      { label: "Corporate Clients", value: "250+ Firms" },
      { label: "GST Compliant", value: "100% Digital" },
      { label: "Priority Dispatch", value: "< 15 Mins" },
      { label: "SLA Adherence", value: "99.9%" },
    ],
    features: [
      "Monthly consolidated tax billing with input credit GST invoices",
      "Dedicated corporate SLA desk and 24/7 priority dispatch coordinator",
      "Executive sedans, SUVs, and luxury fleets on instant call",
      "Roster management for employee daily pickup and drop shifts",
      "Full digital trip logging, OTP authorization, and route telemetry",
      "Verified drivers with background checks and NDA compliance"
    ],
    fleet: [
      {
        name: "Corporate Sedan Fleet",
        models: "Honda City / Maruti Ciaz / Dzire",
        price: "Custom Monthly Billing",
        perKm: "SLA Tier Rates",
        seats: "4 Passengers",
        luggage: "3 Bags",
        ac: "Full Automatic AC",
        tag: "Executive Standard",
        image: fleetDzire,
        features: ["WiFi enabled", "Phone chargers", "Daily newspapers"]
      },
      {
        name: "Management SUV",
        models: "Innova Crysta / Hycross",
        price: "Corporate Daily Packages",
        perKm: "Contract Pricing",
        seats: "7 Passengers",
        luggage: "5 Bags",
        ac: "Dual Zone Climate",
        tag: "Client Hospitality",
        image: fleetHycross,
        features: ["Captain chairs", "Corporate billing", "Flight tracking"]
      },
      {
        name: "C-Suite Flagship",
        models: "Mercedes-Benz E-Class / BMW 5-Series",
        price: "Executive Day Retainer",
        perKm: "VIP Corporate Rate",
        seats: "4 Passengers",
        luggage: "3 Bags",
        ac: "Executive Quiet Cabin",
        tag: "Board of Directors",
        image: fleetLuxury,
        features: ["Trained protocol driver", "Sanitized cabin", "Bottled Perrier"]
      },
      {
        name: "Employee Commute Shuttle",
        models: "Force Urbania / Tempo Traveler",
        price: "Monthly Route Contracts",
        perKm: "Per Employee / Shift",
        seats: "12-26 Passengers",
        luggage: "Ample",
        ac: "Ducted Roof AC",
        tag: "Staff Shift Roster",
        image: vanRentalImg,
        features: ["GPS telemetry", "Female safety escort", "Panic SOS buttons"]
      }
    ],
    whyChooseUs: [
      {
        title: "Single Monthly Consolidated Invoice",
        desc: "Consolidated billing with departmental cost-center tagging, GST compliance, and seamless accounting integration.",
        icon: "fileText"
      },
      {
        title: "Strict Corporate Safety Protocol",
        desc: "Triple-layer driver verification including police background checks, drug testing, and defensive driving certification.",
        icon: "shieldCheck"
      },
      {
        title: "Dedicated Account Manager",
        desc: "A direct point of contact for custom travel requests, bulk airport dispatch for conferences, and VIP board meetings.",
        icon: "headset"
      },
      {
        title: "Employee Safety & SOS Monitoring",
        desc: "24/7 central command monitoring all employee drop journeys with automated geo-fencing alerts and drop confirmation.",
        icon: "lock"
      }
    ],
    faqs: [
      {
        q: "How does the corporate billing and invoicing model work?",
        a: "We offer tailored 30-day credit cycles with itemized GST invoices showing trip date, passenger name, department cost code, route, and toll vouchers for 100% audit clarity."
      },
      {
        q: "Can GoRido handle transportation for large corporate conferences and summits?",
        a: "Absolutely. Our corporate events team coordinates airport arrivals, continuous hotel-to-convention shuttle circuits, and VIP delegations with on-ground marshals and digital dispatch boards."
      },
      {
        q: "What safety measures are in place for late-night female employee drops?",
        a: "We follow stringent safety guidelines: live GPS telemetry tracking, automated drop SMS to corporate coordinators, vetted security escorts when mandated, and route deviations trigger instant dispatch alerts."
      },
      {
        q: "How quickly can we onboard our enterprise?",
        a: "Corporate accounts can be set up in under 24 hours. Simply submit your corporate PAN and GST details, and your dedicated account coordinator will provide corporate booking credentials."
      }
    ]
  },

  {
    id: "private-group-van-rental",
    slug: "private-group-van-rental",
    aliases: ["van-rental", "tempo-traveller", "group-travel", "group-van-rental"],
    serviceType: "van_rental",
    name: "Private Group Van Rental",
    categoryBadge: "Luxury Cab with Driver Vans & Urbania",
    tagline: "Spacious vans & tempo travellers for family vacations, pilgrimages, and group tours",
    heroTitle: "Luxury Group Van & Tempo Traveller Rentals",
    heroDescription:
      "Travel together in ultimate comfort without splitting up into multiple cabs. GoRido offers state-of-the-art Force Urbania, Maharaja Tempo Travellers (12 to 26 seats), and Toyota VIP Commuters featuring reclining pushback seats, individual AC vents, and massive luggage space.",
    startingPrice: "₹3,499",
    pricingUnit: "per day package",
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
      { label: "Van Capacities", value: "9 to 26 Seats" },
      { label: "Reclining Comfort", value: "Pushback 2x1" },
      { label: "Fleet Age", value: "< 2 Years Old" },
      { label: "Highway Tours", value: "50,000+" },
    ],
    features: [
      "Pushback reclining seats with individual reading lights & USB ports",
      "Force Urbania, Tempo Traveller (12, 17, 20 & 26 Seaters)",
      "Massive dedicated luggage boot space for group suitcases and gear",
      "Chilled multi-ducted air conditioning with roof blowers",
      "Senior-friendly low entry steps and spacious standing aisle height",
      "Experienced highway drivers certified for ghat and mountain routes"
    ],
    fleet: [
      {
        name: "Toyota VIP Commuter / HiAce",
        models: "Toyota HiAce / Commuter VIP",
        price: "From ₹3,499 / day",
        perKm: "₹24 / km outstation",
        seats: "9-10 Passengers",
        luggage: "6 Large Bags",
        ac: "Individual AC Vents",
        tag: "VIP Small Group",
        image: vanRentalImg,
        features: ["Captain bucket seats", "Whisper quiet", "Privacy curtains"]
      },
      {
        name: "Force Urbania Luxury",
        models: "Force Urbania 12 / 17 Seater",
        price: "From ₹4,999 / day",
        perKm: "₹28 / km outstation",
        seats: "12-17 Passengers",
        luggage: "10+ Large Bags",
        ac: "Dual Ducted AC",
        tag: "Next-Gen Luxury",
        image: vanRentalImg,
        features: ["Monocoque body comfort", "Panoramic windows", "LED mood lighting"]
      },
      {
        name: "Maharaja Tempo Traveller",
        models: "Tempo Traveller 17 Seater (1x1 Seating)",
        price: "From ₹5,499 / day",
        perKm: "₹26 / km outstation",
        seats: "17 Passengers",
        luggage: "12+ Large Bags",
        ac: "Roof Blower AC",
        tag: "Family Vacation Benchmark",
        image: vanRentalImg,
        features: ["Plush leatherette seats", "LCD music system", "Ample aisle room"]
      },
      {
        name: "Executive Grand Traveller",
        models: "Tempo Traveller 20-26 Seater",
        price: "From ₹6,499 / day",
        perKm: "₹32 / km outstation",
        seats: "20-26 Passengers",
        luggage: "16+ Large Bags",
        ac: "Multi-Zone High-Cap AC",
        tag: "Large Family & Pilgrimages",
        image: vanRentalImg,
        features: ["Dedicated rear luggage room", "2-driver crew on long routes", "First aid equipped"]
      }
    ],
    whyChooseUs: [
      {
        title: "Everyone Travels Together",
        desc: "Eliminate the headache of coordinating 3-4 separate cars, differing toll queues, and staggered rest stops.",
        icon: "users"
      },
      {
        title: "Monocoque Ride Quality",
        desc: "Our Force Urbania fleet features car-like independent front suspension with zero body-roll on curvy mountain roads.",
        icon: "award"
      },
      {
        title: "Generous Group Luggage Space",
        desc: "Never compromise on passenger legroom. Dedicated boot cavities easily fit up to 15+ large trolley bags.",
        icon: "briefcase"
      },
      {
        title: "Elder & Child Friendly",
        desc: "Equipped with automatic slide-out footrests, grab handles, and smooth gradual braking for senior travelers.",
        icon: "heart"
      }
    ],
    faqs: [
      {
        q: "What is the difference between a Force Urbania and a traditional Tempo Traveller?",
        a: "Force Urbania is a modern monocoque European-design van offering significantly smoother ride quality, noise insulation, plush car-like suspension, panoramic passenger windows, and higher safety ratings compared to conventional chassis-based travellers."
      },
      {
        q: "Can the 17 or 26-seater Tempo Traveller travel on steep hill stations?",
        a: "Yes! Our drivers are specially trained for high-altitude hill station routes like Ooty, Manali, Shimla, Munnar, and Coorg, and our vans are equipped with high-torque diesel engines and engine retarders."
      },
      {
        q: "Are fuel, driver charges, and state taxes included?",
        a: "We offer customized all-inclusive packages (including fuel, driver beta, and tolls) as well as standardized per-km tariff models based on your exact itinerary."
      },
      {
        q: "Can we connect our phones to play music on board?",
        a: "Yes, all our luxury vans and Urbania vehicles are equipped with Bluetooth audio systems, premium speakers, and multiple USB charging points."
      }
    ]
  },

  {
    id: "wedding-car-rental",
    slug: "wedding-car-rental",
    aliases: ["wedding", "wedding-car", "event-fleet", "bridal-car"],
    serviceType: "wedding",
    name: "Wedding Car Rental",
    categoryBadge: "Bridal Luxury & Wedding Guest Convoys",
    tagline: "Exquisite bridal luxury cars, decorated sedans, and coordinated wedding guest transit",
    heroTitle: "Grand Luxury Wedding Cars & Guest Convoys",
    heroDescription:
      "Make your wedding entrance truly unforgettable. GoRido provides showstopping bridal cars—including Mercedes Maybach, BMW 7-Series, Audi, and classic convertibles—complete with custom floral decorations, uniformed drivers, and coordinated fleets for your wedding guests.",
    startingPrice: "₹7,999",
    pricingUnit: "per wedding event package",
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
      { label: "Weddings Managed", value: "3,500+" },
      { label: "Floral Styling", value: "Custom Fresh" },
      { label: "Driver Attire", value: "Full Suit & Cap" },
      { label: "Punctuality", value: "100% Guaranteed" },
    ],
    features: [
      "Custom fresh floral car decorations designed to match your wedding color palette",
      "Impeccably dressed, uniformed drivers with royal red-carpet manners",
      "Rolls-Royce, Mercedes Maybach, BMW 7-Series, and vintage convertibles",
      "Coordinated guest convoys with fleets of Innova Crystas & luxury vans",
      "On-ground wedding transportation marshal for dispatch timing",
      "Flexible hourly and multi-day packages for Baraat, Reception, and Bidai"
    ],
    fleet: [
      {
        name: "Bridal Luxury Sedan",
        models: "Mercedes-Benz E-Class / BMW 5-Series",
        price: "From ₹9,999 / event",
        perKm: "Includes 8h / 80km",
        seats: "4 Passengers",
        luggage: "Ample",
        ac: "Rear Vanity Climate",
        tag: "Classic Elegance",
        image: fleetLuxury,
        features: ["Floral ribbon decor", "Uniformed Driver", "Complimentary refreshments"]
      },
      {
        name: "Flagship Maybach / S-Class",
        models: "Mercedes S-Class / Maybach S580",
        price: "From ₹24,999 / event",
        perKm: "Bespoke Event Package",
        seats: "4 Passengers",
        luggage: "Ample",
        ac: "Ultra-Quiet Cabin",
        tag: "The Grand Entrance",
        image: fleetLuxury,
        features: ["Royal presence", "Reclining executive ottomans", "Dedicated wedding marshal"]
      },
      {
        name: "VIP Guest Innova Convoy",
        models: "Fleet of 5x Innova Crysta",
        price: "From ₹24,500 / day",
        perKm: "Package Pricing",
        seats: "35 Total Capacity",
        luggage: "Ample",
        ac: "High-Cooling AC",
        tag: "Guest Shuttle Convoy",
        image: fleetHycross,
        features: ["Synchronized arrival", "Coordinated dispatch", "Uniformed drivers"]
      },
      {
        name: "Wedding Guest Urbania Fleet",
        models: "Force Urbania 17-Seater Luxury",
        price: "From ₹7,499 / day",
        perKm: "Includes 8h / 80km",
        seats: "17 Passengers",
        luggage: "Ample",
        ac: "Roof Ducted AC",
        tag: "Baraat & Family Transit",
        image: vanRentalImg,
        features: ["Sound system for wedding music", "Low boarding step for sarees", "Plush interior"]
      }
    ],
    whyChooseUs: [
      {
        title: "Guaranteed Punctuality for Auspicious Timings",
        desc: "We plan vehicle arrival 45 minutes ahead of Muhurat time to ensure stress-free Baraat and Bidai ceremonies.",
        icon: "clock"
      },
      {
        title: "Bespoke Fresh Floral Styling",
        desc: "Our florists curate elegant orchids, roses, and ribbons that accentuate the car without damaging the paintwork.",
        icon: "sparkles"
      },
      {
        title: "Uniformed & Vetted Drivers",
        desc: "Polite, soft-spoken drivers dressed in crisp formal suits, trained in ceremonial courtesies and door-holding etiquette.",
        icon: "award"
      },
      {
        title: "Dedicated Wedding Fleet Marshal",
        desc: "For multi-car weddings, an on-ground coordinator manages driver logistics, parking, and family pick-ups.",
        icon: "users"
      }
    ],
    faqs: [
      {
        q: "How far in advance should we book a wedding car?",
        a: "During the peak Indian wedding season (October to March), luxury bridal cars are booked weeks in advance. We recommend reserving your preferred car at least 3-4 weeks early to ensure vehicle model availability."
      },
      {
        q: "Is floral decoration included in the wedding package price?",
        a: "We offer both options: comprehensive packages that include professionally installed fresh floral bouquets and ribbons, or plain sanitized cars if you wish to have your own decorator style the vehicle."
      },
      {
        q: "Can you manage airport transfers and hotel transit for all outstation wedding guests?",
        a: "Yes! Our events dispatch team can manage complete end-to-end guest logistics—from airport/station arrivals to hotel check-in and venue shuttles using coordinated sedans and tempo travellers."
      },
      {
        q: "Can the bridal car be used for both morning Muhurat and evening Reception?",
        a: "Yes, we offer flexible full-day (12h or 16h) split packages designed specifically to cover morning ceremonies, midday rests, and late evening receptions."
      }
    ]
  },

  {
    id: "driver-luxury-rental",
    slug: "driver-luxury-rental",
    aliases: ["luxury-fleet", "luxury", "luxury-rental", "luxury-car-rental"],
    serviceType: "luxury",
    name: "Cab with Driver Luxury Car Rental",
    categoryBadge: "Flagship Sedans & Ultra-Luxury SUVs",
    tagline: "Premium cab with driver luxury sedans and flagship SUVs for dignitaries and VIPs",
    heroTitle: "Cab with Driver Luxury Sedans & SUVs",
    heroDescription:
      "Experience premier comfort and status with GoRido's distinguished luxury fleet. Travel in immaculate Mercedes-Benz, BMW, Audi, and Toyota Fortuner vehicles piloted by certified, discreet professional drivers.",
    startingPrice: "₹9,999",
    pricingUnit: "per luxury package",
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
    heroVideo: getCloudinaryUrl("/videos/driver_driving.mp4"),
    heroStats: [
      { label: "Luxury Fleet", value: "Mercedes / BMW / Audi" },
      { label: "Driver Vetting", value: "100% Background-Checked" },
      { label: "Cabin Experience", value: "Silent & Sanitized" },
      { label: "VIP Confidentiality", value: "100% Guaranteed" },
    ],
    features: [
      "White-glove executive drivers trained in diplomatic etiquette",
      "Mercedes-Benz E & S-Class, BMW 5 & 7 Series, Audi A6 & Fortuner",
      "Complimentary bottled water, daily mints, and sanitized warm wipes",
      "Total privacy with tinted windows and acoustic sound-dampened cabins",
      "Executive security convoy and armed escort coordination available",
      "Flexible hourly retainers and interstate VIP touring options"
    ],
    fleet: [
      {
        name: "Executive Luxury Sedan",
        models: "BMW 3-Series / Audi A4",
        price: "Starting ₹8,499",
        perKm: "₹45 / extra km",
        seats: "4 Passengers",
        luggage: "2 Bags",
        ac: "3-Zone Climate",
        tag: "Dynamic Executive",
        image: fleetLuxury,
        features: ["Leather upholstery", "Smooth ride", "Discrete driver"]
      },
      {
        name: "Prestige Business Sedan",
        models: "Mercedes-Benz E-Class / BMW 5-Series",
        price: "Starting ₹11,999",
        perKm: "₹65 / extra km",
        seats: "4 Passengers",
        luggage: "3 Bags",
        ac: "Panoramic Acoustic Comfort",
        tag: "The Corporate Benchmark",
        image: fleetLuxury,
        features: ["Reclining rear seats", "Burmester audio", "Air suspension"]
      },
      {
        name: "Flagship Dignitary Sedan",
        models: "Mercedes-Benz S-Class / BMW 7-Series",
        price: "Starting ₹24,999",
        perKm: "₹120 / extra km",
        seats: "4 Passengers",
        luggage: "3 Bags",
        ac: "Executive Wellness Climate",
        tag: "Ultimate Prestige",
        image: fleetLuxury,
        features: ["Hot-stone massage seats", "Executive rear tablet", "Privacy blinds"]
      },
      {
        name: "Flagship Luxury SUV",
        models: "Toyota Fortuner / Land Cruiser / Audi Q7",
        price: "Starting ₹13,999",
        perKm: "₹55 / extra km",
        seats: "6-7 Passengers",
        luggage: "4 Bags",
        ac: "Dual AC Climate Control",
        tag: "Commanding Presence",
        image: fleetHycross,
        features: ["High road stance", "Rugged luxury", "VIP security convoy choice"]
      }
    ],
    whyChooseUs: [
      {
        title: "Discreet, Protocol-Trained Drivers",
        desc: "Our drivers sign non-disclosure agreements, understand privacy boundaries, and follow strict white-glove etiquette.",
        icon: "shieldCheck"
      },
      {
        title: "Meticulous Showroom Detailing",
        desc: "Every luxury car is washed, clay-bar cleaned, and interior-sanitized before every assignment without exception.",
        icon: "sparkles"
      },
      {
        title: "VIP Meet & Greet Included",
        desc: "Guaranteed on-time pickup, with your driver standing by with an umbrella and curbside luggage assistance.",
        icon: "userCheck"
      },
      {
        title: "Comprehensive Commercial Insurance",
        desc: "Full comprehensive passenger liability insurance covering all occupants for complete legal and peace-of-mind security.",
        icon: "lock"
      }
    ],
    faqs: [
      {
        q: "What training and background checks do your luxury drivers undergo?",
        a: "All luxury division drivers undergo rigorous background screening, defensive driving certification, customer hospitality training, and language proficiency tests in English and Hindi."
      },
      {
        q: "Can I inspect the car before confirming the booking?",
        a: "Yes! For high-profile events and executive delegations, you or your representative are welcome to inspect our fleet at our local dispatch hub, or we can share HD 360-degree video walkthroughs."
      },
      {
        q: "Do the luxury cars have commercial yellow license plates and permits?",
        a: "Yes, 100% of our luxury fleet is legally registered as commercial transport vehicles with valid interstate all-India tourist permits, commercial insurance, and fitness certificates."
      },
      {
        q: "Can we request specialized amenities inside the vehicle?",
        a: "Certainly. Upon request, we can arrange specific sparkling/mineral water brands, customized refreshments, daily financial newspapers, or specific music playlists."
      }
    ]
  },

  {
    id: "luxury-group-charter-coach",
    slug: "luxury-group-charter-coach",
    aliases: ["charter-coach", "luxury-coach", "bus-rental", "group-charter-coach"],
    serviceType: "charter_coach",
    name: "Group Charter Coach",
    categoryBadge: "Volvo & BharatBenz Luxury Buses",
    tagline: "Deluxe Volvo & BharatBenz charter coaches for corporate offsites, tours, and large group transit",
    heroTitle: "Premium Volvo & BharatBenz Charter Coaches",
    heroDescription:
      "Comfortably transport large delegations and tourist groups. GoRido offers 30 to 55-seater Volvo and BharatBenz luxury air-suspension coaches featuring pushback ergonomic seating, panoramic tinted windows, and experienced dual-driver highway crews.",
    startingPrice: "₹18,500",
    pricingUnit: "per day coach charter",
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
      { label: "Coach Seating", value: "30 to 55 Seats" },
      { label: "Air Suspension", value: "Glide Comfort" },
      { label: "Driver Crew", value: "2 Certified Drivers" },
      { label: "Highway Tours", value: "10,000+" },
    ],
    features: [
      "Electronically controlled air-suspension for ultra-smooth highway gliding",
      "Volvo 9600 Multi-Axle, BharatBenz, and Tata Starbus luxury coaches",
      "Generous underfloor luggage bays accommodating 40+ large suitcases",
      "Ergonomic reclining seats with calf supports and personal reading lamps",
      "PA audio system with wireless microphone for tour guides and event organizers",
      "Mandatory dual-driver crew for long-distance overnight highway journeys"
    ],
    fleet: [
      {
        name: "Deluxe Mini Coach",
        models: "BharatBenz / Tata 30-35 Seater",
        price: "From ₹18,500 / day",
        perKm: "₹45 / km outstation",
        seats: "30-35 Passengers",
        luggage: "20 Large Bags",
        ac: "Roof High-Capacity AC",
        tag: "Agile Group Transit",
        image: charterCoachImg,
        features: ["Pushback 2x2 seating", "PA audio system", "Easy urban navigation"]
      },
      {
        name: "BharatBenz Luxury Coach",
        models: "BharatBenz 40-45 Seater",
        price: "From ₹23,500 / day",
        perKm: "₹55 / km outstation",
        seats: "40-45 Passengers",
        luggage: "30 Large Bags",
        ac: "Individual Passenger AC Louvers",
        tag: "Corporate Offsite Favorite",
        image: charterCoachImg,
        features: ["Air suspension", "USB chargers at each row", "Curtains & LED mood lighting"]
      },
      {
        name: "Volvo B11R / 9600 Multi-Axle",
        models: "Volvo Multi-Axle 52-55 Seater",
        price: "From ₹29,500 / day",
        perKm: "₹72 / km outstation",
        seats: "52-55 Passengers",
        luggage: "45+ Large Bags",
        ac: "Climate-Controlled Haven",
        tag: "The Gold Standard",
        image: charterCoachImg,
        features: ["Steerable tag axle", "Airplane-style overhead bins", "Whisper-quiet cruising"]
      }
    ],
    whyChooseUs: [
      {
        title: "Dual-Driver Safety Standard",
        desc: "Every coach chartered for long-distance or overnight travel includes two certified drivers who rotate to prevent fatigue.",
        icon: "shieldCheck"
      },
      {
        title: "Cavernous Underfloor Luggage Bays",
        desc: "Baggage stays securely locked in weatherproof lower compartments, keeping the passenger cabin completely clutter-free.",
        icon: "briefcase"
      },
      {
        title: "Tour Guide & Mic Ready",
        desc: "All coaches feature integrated public address systems and wireless microphones for company announcements and tour leaders.",
        icon: "mic"
      },
      {
        title: "GPS Tracking & Speed Limiters",
        desc: "All vehicles are speed-governed at 80 km/h in accordance with national safety norms and live-tracked 24/7.",
        icon: "gauge"
      }
    ],
    faqs: [
      {
        q: "What is the minimum billing kilometer requirement for charter coaches?",
        a: "For outstation coach charters, standard industry billing is based on a minimum of 300 to 350 km per calendar day."
      },
      {
        q: "Are passenger toll taxes, state border road permits, and parking included?",
        a: "Interstate road taxes, toll passes, and parking charges can be compiled into a single consolidated package quote or reimbursed at exact actual receipts."
      },
      {
        q: "Can the coach accommodate passengers with reduced mobility?",
        a: "Yes, our coaches have gradual entryway steps, sturdy safety grab rails, and wide gangways. Driver crews assist passengers with boarding and bags."
      },
      {
        q: "What happens in case of a mechanical breakdown during a multi-day tour?",
        a: "We maintain 24/7 pan-India fleet dispatch support and tier-1 roadside assistance agreements with Volvo and BharatBenz, ensuring priority mechanic dispatch or a backup coach."
      }
    ]
  }
];

// Helper to look up a service config by slug or alias or id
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
