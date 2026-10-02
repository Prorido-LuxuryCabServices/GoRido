import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Briefcase, Clock, MessageCircle, Plane, Users } from 'lucide-react';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';
import NotFound from './NotFound';
import { AIRPORTS_BY_STATE, airportPath, findAirport } from '../data/airportPages';
import { cityName, cityPagePath, roundTripDays, routesFrom } from '../data/routeCatalog';
import { AIRPORT_INCLUDED, SEDAN, inr, roundTripEstimate } from '../data/fares';

const WHATSAPP = '919873041678';

// /airports/:code — one page per airport: fares by car, the airport's own charges, and links to the
// city's outstation routes and the other airports in the same state.
const AirportPage = () => {
  const { code = '' } = useParams();
  const airport = findAirport(code);
  if (!airport) return <NotFound />;

  const { city, name, state } = airport;
  const label = `${city} (${airport.code}) — ${name}`;
  const bookLink = `/booking?serviceType=airport_transfer&airport=${encodeURIComponent(label)}`;
  const breadcrumbs = [
    { name: 'Airports', url: '/airports' },
    { name: `${city} (${airport.code})`, url: airportPath(airport.code) },
  ];
  const charges = [
    ['Airport entry fee', airport.entryFee],
    ['Parking (first 30 min)', airport.parking],
    ['Toll on the way', airport.toll],
  ].filter(([, v]) => v);
  const routes = airport.cityKey ? routesFrom(airport.cityKey).slice(0, 6) : [];
  const sameState = (AIRPORTS_BY_STATE[state] || []).filter((a) => a.code !== airport.code);

  const faqs = [
    {
      q: `How much is a cab from ${city} airport?`,
      a: `A sedan costs ${inr(SEDAN.airport)} for a pickup or drop at ${name}, covering ${AIRPORT_INCLUDED.label}. Extra kilometres are charged at ${inr(SEDAN.perKm)}/km. Airport parking and tolls are added at actuals.`,
    },
    {
      q: 'What happens if my flight is late?',
      a: `Share your flight number when you book and the driver plans the pickup around your landing time.${
        airport.freeWait ? ` Waiting time up to ${airport.freeWait.toLowerCase()} is free.` : ''
      } After that, waiting is charged per hour at the rate shown in your booking.`,
    },
    {
      q: 'When do I get the driver details?',
      a: "You get the driver's name, mobile number and car number before the pickup.",
    },
  ];
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <main className="relative bg-light/30 pb-20">
      <SEO
        title={`${city} Airport Cab (${airport.code}): Pickup & Drop from ${inr(SEDAN.airport)} | GoRido`}
        description={`Cab to or from ${name}, ${city}. Sedan ${inr(SEDAN.airport)} for ${AIRPORT_INCLUDED.label}, SUV and Innova Crysta too. Verified driver, parking and tolls at actuals.`}
        breadcrumbs={breadcrumbs}
        schema={schema}
      />

      <section className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto pt-8">
        <Breadcrumbs items={breadcrumbs} />
        <p className="mt-4 text-xs font-bold uppercase tracking-widest text-primary">
          India · {state} · {city}
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight">
          {city} airport cab <span className="text-primary">({airport.code})</span>
        </h1>
        <p className="mt-2 text-sm sm:text-base text-gray-600">{name}</p>
        <p className="mt-3 max-w-2xl text-sm sm:text-base text-gray-600">
          Pickup from or drop to the airport at one flat fare covering {AIRPORT_INCLUDED.label}. You get the driver's details before pickup.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to={bookLink}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white shadow-md hover:bg-primary-dull"
          >
            Book {city} airport cab <ArrowRight size={16} />
          </Link>
          <a
            href={`https://api.whatsapp.com/send?phone=${WHATSAPP}&text=${encodeURIComponent(`Hi GoRido, I need a cab for ${city} airport (${airport.code}).`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-6 py-3 text-sm font-bold text-emerald-800 hover:bg-emerald-100"
          >
            <MessageCircle size={16} /> Chat on WhatsApp
          </a>
        </div>
      </section>

      <section className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto py-10">
        <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">Fares for {city} airport</h2>
        <p className="mt-1 text-xs text-gray-500">Pickup from or drop to the airport, {AIRPORT_INCLUDED.label} included. 5% GST extra.</p>
        <div className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3">
          {airport.fares.map((f) => (
            <Link
              key={f.label}
              to={`${bookLink}&tier=${encodeURIComponent(f.label)}`}
              className="rounded-2xl border border-borderColor bg-white p-4 shadow-2xs hover:border-primary"
            >
              <p className="font-bold text-gray-900">{f.label}</p>
              <p className="text-xs text-gray-500">{f.cars}</p>
              <p className="mt-3 text-2xl font-extrabold text-gray-900">{inr(f.fare)}</p>
              <p className="mt-2 flex items-center gap-3 text-xs text-gray-600">
                <span className="inline-flex items-center gap-1">
                  <Users size={13} /> {f.seats}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Briefcase size={13} /> {f.bags} bags
                </span>
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary">
                Book <ArrowRight size={13} />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-borderColor bg-white p-5">
            <h2 className="flex items-center gap-2 font-extrabold text-gray-900">
              <Plane size={18} className="text-primary" /> Airport charges
            </h2>
            <p className="mt-1 text-xs text-gray-500">Paid at actuals and shown as separate lines on your bill.</p>
            {charges.length > 0 ? (
              <dl className="mt-3 divide-y divide-slate-100 text-sm">
                {charges.map(([k, v]) => (
                  <div key={k} className="flex justify-between py-2">
                    <dt className="text-gray-600">{k}</dt>
                    <dd className="font-semibold text-gray-900">{v}</dd>
                  </div>
                ))}
              </dl>
            ) : (
              <p className="mt-3 text-sm text-gray-600">No separate entry fee or parking charge for pickups at this airport.</p>
            )}
          </div>
          <div className="rounded-2xl border border-borderColor bg-white p-5">
            <h2 className="flex items-center gap-2 font-extrabold text-gray-900">
              <Clock size={18} className="text-primary" /> Pickup details
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-gray-600">
              {airport.terminals && (
                <li>
                  <span className="font-semibold text-gray-900">Terminals:</span> {airport.terminals}
                </li>
              )}
              {airport.freeWait && (
                <li>
                  <span className="font-semibold text-gray-900">Free waiting:</span> {airport.freeWait}
                </li>
              )}
              <li>Share your flight number so the pickup is planned around your landing.</li>
              <li>Driver name, mobile and car number reach you before pickup.</li>
            </ul>
          </div>
        </div>
      </section>

      {routes.length > 0 && (
        <section className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto pt-10">
          <h2 className="text-lg sm:text-xl font-extrabold text-gray-900">Going further from {city}?</h2>
          <p className="mt-1 text-xs text-gray-500">Round trips from {city}, sedan estimate with GST. Tolls extra.</p>
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {routes.map((r) => (
              <Link
                key={r.slug}
                to={`/route/${r.slug}`}
                className="flex items-center justify-between rounded-2xl border border-borderColor bg-white px-4 py-3 text-sm hover:border-primary"
              >
                <span className="font-semibold text-gray-900">
                  {city} to {cityName(r.to)}
                </span>
                <span className="text-xs text-gray-500">{inr(roundTripEstimate(r.km, roundTripDays(r.km)))}</span>
              </Link>
            ))}
          </div>
          <Link to={cityPagePath(airport.cityKey)} className="mt-3 inline-block text-sm font-bold text-primary">
            All cabs from {city} →
          </Link>
        </section>
      )}

      <section className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto pt-10">
        <h2 className="text-lg sm:text-xl font-extrabold text-gray-900">Questions</h2>
        <div className="mt-4 space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="rounded-2xl border border-borderColor bg-white p-4">
              <summary className="cursor-pointer font-semibold text-gray-900">{f.q}</summary>
              <p className="mt-2 text-sm text-gray-600">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {sameState.length > 0 && (
        <section className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto pt-10">
          <h2 className="text-lg font-extrabold text-gray-900">Other airports in {state}</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {sameState.map((a) => (
              <Link
                key={a.code}
                to={airportPath(a.code)}
                className="rounded-full border border-borderColor bg-white px-3.5 py-1.5 text-xs font-semibold text-gray-700 hover:border-primary hover:text-primary"
              >
                {a.city} ({a.code})
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
};

export default AirportPage;
