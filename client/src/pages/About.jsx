import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, FileText, MessageCircle, Plane, Route, ShieldCheck, Users, Wallet } from 'lucide-react';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';
import { AIRPORTS } from '../data/airportPages';
import { GROUP_TIERS, SEDAN, SUV, inr } from '../data/fares';

// About GoRido. Only facts we can show: the services, how fares are worked out, and what every
// booking includes. No ratings, trip counts or promises that cannot be checked.

const SERVICES = [
  { to: '/services/intercity-outstation-cabs', icon: Route, title: 'Outstation round trips', text: `Same car and driver there and back, ${inr(SEDAN.perKm)}/km for a sedan.` },
  { to: '/services/airport-cab-transfer', icon: Plane, title: 'Airport pickup & drop', text: `${AIRPORTS.length} airports, sedan ${inr(SEDAN.airport)} for up to 50 km or 2 hrs.` },
  { to: '/services/hourly-city-cabs', icon: Clock, title: 'Hourly in the city', text: `up to 8 hrs, up to 12 hrs or full day, sedan from ${inr(SEDAN.h8)}.` },
  { to: '/services/private-group-van-rental', icon: Users, title: 'Tempo Travellers & buses', text: `Groups of 8 to 54, Tempo Traveller from ${inr(GROUP_TIERS[0].rate.perKm)}/km.` },
];

const PROMISES = [
  { icon: FileText, title: 'Fare breakup before you pay', text: 'Kilometres × rate, driver allowance and GST as separate lines. Tolls, parking and permits at actuals, with receipts.' },
  { icon: ShieldCheck, title: 'Driver details 1 hr prior to the trip', text: "Name, mobile number and car number reach you 1 hour before the trip starts." },
  { icon: Wallet, title: 'Pay online, securely', text: 'Pay by credit or debit card, UPI or NetBanking when you confirm your booking.' },
  { icon: MessageCircle, title: 'Real people on WhatsApp, 24x7', text: 'Book, change a pickup time or ask about a bill, day or night.' },
];

const About = () => {
  const breadcrumbs = [{ name: 'About GoRido', url: '/about' }];
  return (
    <main className="relative bg-light/30 pb-20">
      <SEO
        title="About GoRido: Premier Chauffeur-Driven Cabs & Transparent Outstation Travel"
        description={`GoRido is India's trusted chauffeur-driven mobility platform for outstation round trips, airport transfers, and local hourly rentals across 100+ cities. Transparent per-km fares, verified chauffeurs, and 24x7 concierge.`}
        breadcrumbs={breadcrumbs}
      />

      <section className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto pt-8">
        <Breadcrumbs items={breadcrumbs} />
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-primary">About GoRido</p>
            <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight">
              Premier Chauffeur-Driven Mobility with <span className="text-primary">100% Transparent Fares</span>
            </h1>
            <p className="mt-4 text-sm sm:text-base text-gray-700 leading-relaxed font-normal">
              GoRido is India’s trusted chauffeur-driven mobility platform, delivering dependable outstation round trips, flat-fare airport transfers, and flexible hourly city car rentals across 100+ cities and all major airports pan-India. Engineered on the principles of trust, punctuality, and upfront clarity, GoRido eliminates surge pricing and hidden surprises with guaranteed per-kilometre rates and transparent billing.
            </p>
            <p className="mt-3 text-sm sm:text-base text-gray-600 leading-relaxed font-normal">
              Whether you are planning a multi-day family pilgrimage, a time-critical airport run, corporate team mobility, or group events requiring luxury Tempo Travellers, coaches, and executive vans (Kia Carnival, Toyota Commuter, Vellfire), GoRido pairs you with verified, background-checked professional chauffeurs and meticulously maintained vehicles. Our dedicated 24x7 concierge ensures effortless coordination from doorstep pickup to final return.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-700">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 text-slate-800">
                <ShieldCheck size={14} className="text-primary" /> Verified Professional Chauffeurs
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 text-slate-800">
                <Route size={14} className="text-primary" /> 100+ Pan-India Cities & Hubs
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-2.5 py-1 text-slate-800">
                <FileText size={14} className="text-primary" /> Upfront GST Billing & Zero Hidden Costs
              </span>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/booking" className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white shadow-md hover:bg-primary-dull">
                Book a cab <ArrowRight size={16} />
              </Link>
              <Link to="/services" className="inline-flex items-center gap-2 rounded-xl border border-borderColor bg-white px-6 py-3 text-sm font-bold text-gray-800 hover:border-primary">
                Services and fares
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <img src="/story-journey/step1-arrival.webp" alt="GoRido driver loading a family's bags at their door" className="rounded-2xl object-cover aspect-[4/3] w-full" />
            <img src="/story-journey/step2-comfort.webp" alt="Family travelling in a clean GoRido cab" className="rounded-2xl object-cover aspect-[4/3] w-full mt-8" />
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto pt-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            ['100+', 'Cities served'],
            [String(AIRPORTS.length), 'Airports'],
            [`${inr(SEDAN.perKm)}/km`, 'Sedan outstation'],
            ['24x7', 'WhatsApp help'],
          ].map(([v, l]) => (
            <div key={l} className="rounded-2xl border border-borderColor bg-white p-4 text-center">
              <p className="text-2xl font-extrabold text-primary">{v}</p>
              <p className="text-xs font-semibold text-gray-500">{l}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto pt-12">
        <h2 className="text-2xl font-extrabold text-gray-900">What we do</h2>
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {SERVICES.map((s) => {
            const Icon = s.icon;
            return (
              <Link key={s.to} to={s.to} className="rounded-2xl border border-borderColor bg-white p-5 hover:border-primary">
                <Icon size={20} className="text-primary" />
                <p className="mt-2 font-bold text-gray-900">{s.title}</p>
                <p className="mt-1 text-xs text-gray-500">{s.text}</p>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto pt-12">
        <h2 className="text-2xl font-extrabold text-gray-900">How we price a trip</h2>
        <div className="mt-4 rounded-2xl border border-borderColor bg-white p-5 text-sm text-gray-600 leading-relaxed space-y-2">
          <p>
            <strong className="text-gray-900">Outstation:</strong> round-trip kilometres × the per-km rate (sedan {inr(SEDAN.perKm)}, SUV {inr(SUV.perKm)}),
            with a minimum of 300 km for each day, plus the driver allowance for each day ({inr(SEDAN.dayDA)} for a sedan).
          </p>
          <p>
            <strong className="text-gray-900">Airport:</strong> one flat fare for up to 50 km or 2 hrs ({inr(SEDAN.airport)} for a sedan).
          </p>
          <p>
            <strong className="text-gray-900">City:</strong> up to 8 hrs / 80 km, up to 12 hrs / 120 km or full day / 300 km packages.
          </p>
          <p>Tolls, parking and state permits are paid at actuals. 5% GST is added and shown on a proper tax invoice.</p>
        </div>
      </section>

      <section className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto pt-12">
        <h2 className="text-2xl font-extrabold text-gray-900">What every booking includes</h2>
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {PROMISES.map((p) => {
            const Icon = p.icon;
            return (
              <div key={p.title} className="flex gap-3 rounded-2xl border border-borderColor bg-white p-5">
                <Icon size={20} className="text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-gray-900">{p.title}</p>
                  <p className="mt-1 text-sm text-gray-600">{p.text}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto pt-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-600 p-6 sm:p-8 text-white">
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold">Planning a trip?</h2>
            <p className="mt-1 text-sm text-blue-100">See the full fare before you book, or ask us on WhatsApp.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/booking" className="rounded-xl bg-white px-6 py-3 text-sm font-bold text-blue-700 hover:bg-blue-50">
              Book a cab
            </Link>
            <a
              href={`https://api.whatsapp.com/send?phone=919873041678&text=${encodeURIComponent('Hi GoRido, I want to plan a trip.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 text-sm font-bold text-white hover:bg-emerald-600"
            >
              <MessageCircle size={16} /> WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;
