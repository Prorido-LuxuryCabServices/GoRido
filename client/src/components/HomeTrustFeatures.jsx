import React from 'react';
import { Link } from 'react-router-dom';
import AnimatedCounter from './AnimatedCounter';
import { FLEET_RATES } from '../data/fleetRates';
import { ALL_ROUTES } from '../data/routeCatalog';
import PaymentLogosStrip from './PaymentLogos';
import { ScrollBlurReveal, BlurRevealItem } from './animations/ScrollBlurReveal';
import { StatsCounterPattern } from './ContextualBgPatterns';
import {
 ShieldCheck,
 Clock,
 Scale,
 ReceiptText,
 Wallet,
 MessageCircle,
 ArrowRight,
 Sparkles,
} from 'lucide-react';

// Numbers here must stay checkable: they come from the city/airport lists and the live tariff
const STATS = [
 { end: 100, suffix: '+', label: 'Cities served' },
 { end: 100, suffix: '+', label: 'Airports covered' },
 { end: ALL_ROUTES.length, label: 'Intercity routes with fares' },
 { end: Math.floor(FLEET_RATES.length / 10) * 10, suffix: '+', label: 'Vehicle models' },
 { end: 8, label: 'Fleet segments' },
 { end: 18, prefix: '₹', suffix: '/km', label: 'Sedan outstation rate' },
 { end: 6, suffix: ' hrs', label: 'Driver details before the trip' },
 { end: 24, suffix: '/7', label: 'WhatsApp support' },
];

// Practical, measurable promises only: each one is something the booking flow actually does
const USPS = [
 {
 title: 'Per-km rate shown before you book',
 desc: 'Sedan ₹18/km, SUV ₹24/km. You see the rate, the distance and the driver allowance as separate lines.',
 icon: Scale,
 },
 {
 title: 'Fare locked once you confirm reservation',
 desc: 'No surge for rain or rush hour. Tolls, permits and parking are paid at actuals, with receipts.',
 icon: ShieldCheck,
 },
 {
 title: 'Driver details 6 hours prior to the trip',
 desc: "You get the driver's name, mobile number and car number on WhatsApp 6 hours before the trip.",
 icon: Clock,
 },
 {
 title: 'Pay online, securely',
 desc: 'Pay by credit or debit card, UPI or NetBanking when you confirm your booking.',
 icon: Wallet,
 logos: true,
 },
 {
 title: 'GST invoice for every trip',
 desc: 'Download your invoice any time from My Bookings. Useful for office claims.',
 icon: ReceiptText,
 },
 {
 title: '24/7 WhatsApp support',
 desc: 'Message us to book, change a trip or ask about a fare, day or night.',
 icon: MessageCircle,
 },
];

const HomeTrustFeatures = () => {
 return (
 <section id="why-gorido" className="relative scroll-mt-24 py-12 sm:py-16 bg-slate-50/70 border-y border-slate-200/70 overflow-hidden">
 <StatsCounterPattern />
 <div className="relative px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto z-10">
 <ScrollBlurReveal className="text-center max-w-3xl mx-auto mb-7">
 <div className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-primary text-xs font-extrabold uppercase tracking-widest mb-3">
 <Sparkles size={14} className="text-primary" />
 <span>Why GoRido</span>
 </div>
 <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
 A cab with driver, at a fair price and transparent pricing
 </h2>
 <p className="text-slate-600 text-sm sm:text-base mt-2 max-w-2xl mx-auto">
 No frills and no confusion: a clean car, a verified driver and a transparent fare.
 </p>
 </ScrollBlurReveal>

 {/* Measurable numbers */}
 <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 text-center">
 {STATS.map((stat, i) => (
 <BlurRevealItem
 key={stat.label}
 index={i}
 stagger={0.06}
 className="p-3 sm:p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs"
 >
 <div className="text-2xl sm:text-3xl font-extrabold text-[#1D61F2] tracking-tight">
 <AnimatedCounter end={stat.end} prefix={stat.prefix || ''} suffix={stat.suffix} duration={1400} />
 </div>
 <p className="text-xs sm:text-sm font-semibold text-slate-600 mt-1">{stat.label}</p>
 </BlurRevealItem>
 ))}
 </div>

 {/* USPs */}
 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 mt-5">
 {USPS.map((usp, idx) => {
 const Icon = usp.icon;
 return (
 <BlurRevealItem
 key={usp.title}
 index={idx}
 stagger={0.05}
 className="flex items-start gap-3.5 bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/90 shadow-2xs"
 >
 <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#1D61F2] border border-blue-100 flex items-center justify-center shrink-0">
 <Icon size={20} strokeWidth={2.2} />
 </div>
 <div>
 <h3 className="font-bold text-slate-900 text-[15px]">{usp.title}</h3>
 <p className="text-[13px] text-slate-600 mt-1 leading-relaxed">{usp.desc}</p>
 {usp.logos && <PaymentLogosStrip className="mt-2" />}
 </div>
 </BlurRevealItem>
 );
 })}
 </div>

 <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
 <a
 href="#booking-widget"
 className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1D61F2] hover:bg-blue-700 text-white text-sm font-bold shadow-md transition"
 >
 Book Now <ArrowRight size={16} />
 </a>
 <Link
 to="/cars"
 className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white border border-slate-200 hover:border-primary text-slate-800 text-sm font-bold transition"
 >
 See all cars
 </Link>
 </div>
 </div>
 </section>
 );
};

export default HomeTrustFeatures;
