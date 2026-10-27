import React from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, MessageCircle, Plane } from 'lucide-react';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';
import NotFound from './NotFound';
import { CITY_META, ROUTE_CITIES_BY_STATE, cityName, cityPagePath, cityState, roundTripDays, routesFrom } from '../data/routeCatalog';
import { airportPath, airportsForCity } from '../data/airportPages';
import { GROUP_TIERS, HOURLY_PACKAGES, SEDAN, TIERS, inr, roundTripEstimate } from '../data/fares';
import { cityServicePath } from '../data/cityServices';

const WHATSAPP = '919873041678';

// City + service pages: /services/<service>/<city>. Two services get a page per city (hourly
// rental and Tempo Traveller); outstation already has /cabs-from/<city>.
const CITY_SERVICES = {
  'hourly-city-cabs': {
    name: 'Hourly cab rental',
    short: 'Hourly cabs',
    bookingType: 'local_hourly',
    title: (c) => `Hourly Cab Rental in ${c} with Driver: 8 hrs from ${inr(SEDAN.h8)} | GoRido`,
    description: (c) =>
      `Book a cab with driver in ${c} for up to 8 hours, up to 12 hours or a full day. Sedan from ${inr(SEDAN.h8)} for up to 8 hrs / 80 km, SUV and Innova Crysta too. Stops anywhere in the city.`,
    h1: (c) => `Hourly cab rental in ${c}`,
    intro: (c) =>
      `A car and driver for your day in ${c}: meetings, shopping, hospital visits or a family day out. Keep the car for the whole package and stop wherever you need inside the city.`,
  },
  'private-group-van-rental': {
    name: 'Tempo Traveller hire',
    short: 'Tempo Traveller',
    bookingType: 'outstation_roundtrip',
    title: (c) => `Tempo Traveller in ${c} with Driver: ${inr(GROUP_TIERS[0].rate.perKm)}/km | GoRido`,
    description: (c) =>
      `Hire a Tempo Traveller or Force Urbania in ${c} for 8 to 18 Passengers. Outstation from ${inr(GROUP_TIERS[0].rate.perKm)}/km, city use from ${inr(GROUP_TIERS[0].rate.h8)} for up to 8 hrs / 80 km.`,
    h1: (c) => `Tempo Traveller in ${c}`,
    intro: (c) =>
      `One vehicle for the whole family or group from ${c}, for pilgrimages, hill trips, weddings and office outings. Pushback seats, AC and room for everyone's bags.`,
  },
};

const CityServicePage = () => {
  const { serviceSlug = '', cityKey = '' } = useParams();
  const key = cityKey.toLowerCase();
  if (serviceSlug === 'intercity-outstation-cabs' && CITY_META[key]) return <Navigate to={cityPagePath(key)} replace />;
  const svc = CITY_SERVICES[serviceSlug];
  if (!svc || !CITY_META[key] || routesFrom(key).length === 0) return <NotFound />;

  const city = cityName(key);
  const state = cityState(key);
  const hourly = serviceSlug === 'hourly-city-cabs';
  const path = cityServicePath(serviceSlug, key);
  const breadcrumbs = [
    { name: 'Services', url: '/services' },
    { name: svc.short, url: `/services/${serviceSlug}` },
    { name: city, url: path },
  ];
  const bookLink = `/booking?serviceType=${svc.bookingType}&pickupLocation=${encodeURIComponent(city)}`;
  const airports = airportsForCity(key);
  const routes = routesFrom(key).slice(0, 6);
  const nearby = (ROUTE_CITIES_BY_STATE[state] || []).filter((k) => k !== key);
  const otherSlug = hourly ? 'private-group-van-rental' : 'hourly-city-cabs';

  const faqs = hourly
    ? [
        {
          q: `How much is an hourly cab in ${city}?`,
          a: `A sedan costs ${inr(SEDAN.h8)} for up to 8 hrs / 80 km, ${inr(SEDAN.h12)} for up to 12 hrs / 120 km and ${inr(SEDAN.fullDay)} for a full day / 300 km. 5% GST is extra.`,
        },
        {
          q: 'What if I need more time or kilometres?',
          a: `Extra hours are ${inr(SEDAN.extraHour)} each and extra kilometres ${inr(SEDAN.perKm)} each for a sedan, shown on your bill as separate lines.`,
        },
        {
          q: `Can I go outside ${city} on an hourly package?`,
          a: `Hourly packages are for use inside the city. For another city, book an outstation round trip from ${city}.`,
        },
      ]
    : [
        {
          q: `How much does a Tempo Traveller cost in ${city}?`,
          a: `Outstation trips are ${inr(GROUP_TIERS[0].rate.perKm)}/km for an 8-seater and ${inr(GROUP_TIERS[1].rate.perKm)}/km for 11 to 18 seats, on a minimum of 300 km a day plus driver allowance. In the city, an 8-seater costs ${inr(GROUP_TIERS[0].rate.h8)} for up to 8 hrs / 80 km.`,
        },
        {
          q: 'Is it always a round trip?',
          a: 'Yes. The vehicle and driver stay with your group and bring you back, so the return distance is part of the fare.',
        },
        {
          q: 'Are tolls and permits included?',
          a: 'No. Tolls, parking and state permits are paid at actuals, with receipts.',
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
      <SEO title={svc.title(city)} description={svc.description(city)} breadcrumbs={breadcrumbs} schema={schema} />

      <section className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto pt-8">
        <Breadcrumbs items={breadcrumbs} />
        <p className="mt-4 text-xs font-bold uppercase tracking-widest text-primary">
          {state && state !== city ? `India · ${state} · ${city}` : `India · ${city}`}
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight">{svc.h1(city)}</h1>
        <p className="mt-3 max-w-2xl text-sm sm:text-base text-gray-600">{svc.intro(city)}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to={bookLink}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white shadow-md hover:bg-primary-dull"
          >
            Book in {city} <ArrowRight size={16} />
          </Link>
          <a
            href={`https://api.whatsapp.com/send?phone=${WHATSAPP}&text=${encodeURIComponent(`Hi GoRido, I need ${svc.short.toLowerCase()} in ${city}.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-6 py-3 text-sm font-bold text-emerald-800 hover:bg-emerald-100"
          >
            <MessageCircle size={16} /> Chat on WhatsApp
          </a>
        </div>
      </section>

      <section className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto py-10">
        <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">Fares in {city}</h2>
        <p className="mt-1 text-xs text-gray-500">From our published rate card. 5% GST extra; tolls and parking at actuals.</p>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-borderColor bg-white">
          {hourly ? (
            <table className="w-full min-w-[560px] text-sm">
              <thead className="bg-slate-50 text-left text-xs text-gray-500">
                <tr>
                  <th className="px-4 py-3 font-semibold">Car</th>
                  {HOURLY_PACKAGES.map((p) => (
                    <th key={p.key} className="px-4 py-3 font-semibold">
                      {p.label}
                    </th>
                  ))}
                  <th className="px-4 py-3 font-semibold">Extra hr / km</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {TIERS.slice(0, 4).map((t) => (
                  <tr key={t.id}>
                    <td className="px-4 py-3">
                      <span className="font-semibold text-gray-900">{t.label}</span>
                      <span className="block text-xs text-gray-500">{t.cars}</span>
                    </td>
                    {HOURLY_PACKAGES.map((p) => (
                      <td key={p.key} className="px-4 py-3 font-bold text-gray-900">
                        {inr(t.rate[p.key])}
                      </td>
                    ))}
                    <td className="px-4 py-3 text-gray-600">
                      {inr(t.rate.extraHour)} / {inr(t.rate.perKm)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <table className="w-full min-w-[520px] text-sm">
              <thead className="bg-slate-50 text-left text-xs text-gray-500">
                <tr>
                  <th className="px-4 py-3 font-semibold">Vehicle</th>
                  <th className="px-4 py-3 font-semibold">Outstation</th>
                  <th className="px-4 py-3 font-semibold">Driver allowance</th>
                  <th className="px-4 py-3 font-semibold">City, up to 8 hrs / 80 km</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {GROUP_TIERS.map((t) => (
                  <tr key={t.id}>
                    <td className="px-4 py-3 font-semibold text-gray-900">{t.label}</td>
                    <td className="px-4 py-3 font-bold text-gray-900">{inr(t.rate.perKm)}/km</td>
                    <td className="px-4 py-3 text-gray-600">{inr(t.rate.dayDA)}/day</td>
                    <td className="px-4 py-3 text-gray-900">{inr(t.rate.h8)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </section>

      <section className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto">
        <h2 className="text-lg sm:text-xl font-extrabold text-gray-900">{hourly ? `Leaving ${city}?` : `Group trips from ${city}`}</h2>
        <p className="mt-1 text-xs text-gray-500">
          {hourly ? 'Round trips by sedan, estimate with GST.' : 'Round trips by 8-seater Tempo Traveller, estimate with GST.'} Tolls extra.
        </p>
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
              <span className="text-xs text-gray-500">
                {inr(roundTripEstimate(r.km, roundTripDays(r.km), hourly ? SEDAN : GROUP_TIERS[0].rate))}
              </span>
            </Link>
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link
            to={cityPagePath(key)}
            className="rounded-full border border-borderColor bg-white px-3.5 py-1.5 text-xs font-semibold text-gray-700 hover:border-primary hover:text-primary"
          >
            Outstation cabs from {city}
          </Link>
          <Link
            to={cityServicePath(otherSlug, key)}
            className="rounded-full border border-borderColor bg-white px-3.5 py-1.5 text-xs font-semibold text-gray-700 hover:border-primary hover:text-primary"
          >
            {CITY_SERVICES[otherSlug].short} in {city}
          </Link>
          {airports.map((a) => (
            <Link
              key={a.code}
              to={airportPath(a.code)}
              className="inline-flex items-center gap-1 rounded-full border border-borderColor bg-white px-3.5 py-1.5 text-xs font-semibold text-gray-700 hover:border-primary hover:text-primary"
            >
              <Plane size={12} /> {a.city} airport ({a.code})
            </Link>
          ))}
        </div>
      </section>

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

      {nearby.length > 0 && (
        <section className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto pt-10">
          <h2 className="text-lg font-extrabold text-gray-900">
            {svc.short} in other {state} cities
          </h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {nearby.map((k) => (
              <Link
                key={k}
                to={cityServicePath(serviceSlug, k)}
                className="rounded-full border border-borderColor bg-white px-3.5 py-1.5 text-xs font-semibold text-gray-700 hover:border-primary hover:text-primary"
              >
                {cityName(k)}
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
};

export default CityServicePage;
