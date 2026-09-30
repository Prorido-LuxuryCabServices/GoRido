import React, { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, MapPin, Plane, Clock, MessageCircle } from 'lucide-react';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';
import { ROUTE_CITIES_BY_STATE, cityName, cityState, cityPagePath, roundTripDays, routesFrom } from '../data/routeCatalog';
import NotFound from './NotFound';

// Sedan estimate for a round trip: per-km with the 300 km/day minimum, driver allowance, 5% GST
const sedanEstimate = (oneWayKm) => {
  const days = roundTripDays(oneWayKm);
  const km = Math.max(oneWayKm * 2 + 30, 300 * days);
  const subtotal = km * 18 + 500 * days;
  return subtotal + Math.round(subtotal * 0.05);
};

// /cabs-from/:cityKey: every outstation round trip that starts in one city, plus links to the
// other cities in the same state (India → state → city → route)
const CityLandingPage = () => {
  const { cityKey = '' } = useParams();
  const key = cityKey.toLowerCase();
  const routes = useMemo(() => routesFrom(key), [key]);
  if (routes.length === 0) return <NotFound />;

  const name = cityName(key);
  const state = cityState(key);
  const sameState = (ROUTE_CITIES_BY_STATE[state] || []).filter((k) => k !== key);
  const breadcrumbs = [
    { name: 'Cities we serve', url: '/our-presence' },
    { name: `Cabs from ${name}`, url: cityPagePath(key) },
  ];
  const bookLink = `/booking?serviceType=outstation_roundtrip&from=${encodeURIComponent(name)}`;

  return (
    <main className="relative bg-light/30 pb-20">
      <SEO
        title={`Cabs from ${name}: Outstation Round Trips from ₹18/km | GoRido`}
        description={`Outstation cabs with driver from ${name} to ${routes
          .slice(0, 4)
          .map((r) => cityName(r.to))
          .join(', ')} and more. Round trips, per-km fares, driver allowance shown upfront, tolls at actuals.`}
        breadcrumbs={breadcrumbs}
      />

      <section className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto pt-8">
        <Breadcrumbs items={breadcrumbs} />
        <p className="mt-4 text-xs font-bold uppercase tracking-widest text-primary">
          {state && state !== name ? `India · ${state} · ${name}` : `India · ${name}`}
        </p>
        <h1 className="mt-2 text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight">
          Cabs from <span className="text-primary">{name}</span>
        </h1>
        <p className="mt-3 max-w-2xl text-sm sm:text-base text-gray-600">
          Round trips with a verified driver: the same car takes you there and brings you back. Sedans from ₹18/km with a 300 km/day
          minimum, plus driver allowance. Tolls are paid at actuals.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link to={bookLink} className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white shadow-md hover:bg-primary-dull">
            Book a cab from {name} <ArrowRight size={16} />
          </Link>
          <a
            href={`https://api.whatsapp.com/send?phone=919873041678&text=${encodeURIComponent(`Hi GoRido, I need a cab from ${name}.`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-6 py-3 text-sm font-bold text-emerald-800 hover:bg-emerald-100"
          >
            <MessageCircle size={16} /> Chat on WhatsApp
          </a>
        </div>
      </section>

      <section className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto py-10">
        <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900">Popular routes from {name}</h2>
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {routes.map((r) => (
            <Link
              key={r.slug}
              to={`/route/${r.slug}`}
              className="group flex items-center justify-between rounded-2xl border border-borderColor bg-white p-4 shadow-2xs transition hover:border-primary"
            >
              <div>
                <p className="font-bold text-gray-900 group-hover:text-primary">
                  {name} to {cityName(r.to)} cab
                </p>
                <p className="mt-0.5 text-xs text-gray-500">
                  {r.km} km each way · sedan est. ₹{sedanEstimate(r.km).toLocaleString('en-IN')} round trip
                </p>
              </div>
              <ArrowRight size={16} className="text-gray-400 group-hover:text-primary" />
            </Link>
          ))}
        </div>
      </section>

      <section className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link to="/airports" className="rounded-2xl border border-borderColor bg-white p-5 hover:border-primary">
            <Plane className="text-primary" size={20} />
            <p className="mt-2 font-bold text-gray-900">Airport cabs</p>
            <p className="text-xs text-gray-500">Pickup and drop at 100+ airports</p>
          </Link>
          <Link to="/services/hourly-city-cabs" className="rounded-2xl border border-borderColor bg-white p-5 hover:border-primary">
            <Clock className="text-primary" size={20} />
            <p className="mt-2 font-bold text-gray-900">Hourly rentals in {name}</p>
            <p className="text-xs text-gray-500">4, 8 and 12 hour packages with driver</p>
          </Link>
          <Link to="/our-presence" className="rounded-2xl border border-borderColor bg-white p-5 hover:border-primary">
            <MapPin className="text-primary" size={20} />
            <p className="mt-2 font-bold text-gray-900">All cities we serve</p>
            <p className="text-xs text-gray-500">State by state</p>
          </Link>
        </div>
      </section>

      {sameState.length > 0 && (
        <section className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto pt-10">
          <h2 className="text-lg font-extrabold text-gray-900">More cities in {state}</h2>
          <div className="mt-3 flex flex-wrap gap-2">
            {sameState.map((k) => (
              <Link key={k} to={cityPagePath(k)} className="rounded-full border border-borderColor bg-white px-3.5 py-1.5 text-xs font-semibold text-gray-700 hover:border-primary hover:text-primary">
                Cabs from {cityName(k)}
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
};

export default CityLandingPage;
