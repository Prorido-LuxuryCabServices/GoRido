import React, { useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';
import { cityRoutes } from '../data/cityRoutesData';
import { useAppContext } from '../context/AppContext';
import { RouteCorridorPattern } from '../components/ContextualBgPatterns';

const RouteLandingPage = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { currency } = useAppContext();

  const route = useMemo(() => {
    return cityRoutes.find((r) => r.slug === slug) || cityRoutes[0];
  }, [slug]);

  const breadcrumbs = [
    { name: 'Services', url: '/services' },
    { name: `${route.fromCity} to ${route.toCity} Cab`, url: `/route/${route.slug}` },
  ];

  // Dynamic Schema Generation: Service + FAQPage
  const schemas = useMemo(() => {
    const serviceSchema = {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: `${route.fromCity} to ${route.toCity} Cab Rental Service`,
      provider: {
        '@type': 'AutoRental',
        name: 'GoRido Mobility',
      },
      areaServed: [route.fromCity, route.toCity],
      description: route.overview,
      offers: {
        '@type': 'Offer',
        price: route.startingPrice,
        priceCurrency: 'INR',
        availability: 'https://schema.org/InStock',
      },
    };

    const faqSchema = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: route.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a,
        },
      })),
    };

    return [serviceSchema, faqSchema];
  }, [route]);

  const handleBookNow = (categoryName) => {
    navigate(
      `/booking?serviceType=outstation_roundtrip&from=${encodeURIComponent(
        route.fromCity
      )}&to=${encodeURIComponent(route.toCity)}`
    );
  };

  return (
    <main className="relative overflow-hidden bg-light/30 pb-20">
      <RouteCorridorPattern />
      <SEO
        title={`${route.fromCity} to ${route.toCity} Cab Booking from ${currency}${route.startingPrice} | GoRido`}
        description={`Book verified one-way and round-trip cabs from ${route.fromCity} to ${route.toCity} via ${route.expressway}. Guaranteed lowest per-km rates, zero return penalty, and AC cars.`}
        breadcrumbs={breadcrumbs}
        schema={schemas}
      />

      {/* Hero Banner with Route Stats */}
      <section className="bg-gradient-to-b from-primary/10 via-light to-transparent pt-8 pb-16 px-6 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto">
        <Breadcrumbs items={breadcrumbs} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mt-6">
          <div className="lg:col-span-7">
            <span className="text-primary text-xs font-bold uppercase tracking-widest px-3 py-1 bg-primary/10 rounded-full inline-block">
              Expressway Outstation Corridor
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-gray-900 mt-3 leading-tight">
              {route.fromCity} to <span className="text-primary">{route.toCity} Cab</span>
            </h1>
            <p className="text-gray-600 text-sm sm:text-base mt-3 leading-relaxed max-w-2xl">
              {route.overview}
            </p>

            {/* Quick Metrics Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8">
              <div className="p-3.5 bg-white rounded-2xl border border-borderColor shadow-sm">
                <span className="text-xs text-gray-400 block font-medium">Highway Distance</span>
                <span className="text-base font-extrabold text-gray-900">{route.distanceKm} KM</span>
              </div>
              <div className="p-3.5 bg-white rounded-2xl border border-borderColor shadow-sm">
                <span className="text-xs text-gray-400 block font-medium">Estimated Time</span>
                <span className="text-base font-extrabold text-gray-900">{route.duration}</span>
              </div>
              <div className="p-3.5 bg-white rounded-2xl border border-borderColor shadow-sm">
                <span className="text-xs text-gray-400 block font-medium">Starting Fare</span>
                <span className="text-base font-extrabold text-primary">{currency}{route.startingPrice}</span>
              </div>
              <div className="p-3.5 bg-white rounded-2xl border border-borderColor shadow-sm">
                <span className="text-xs text-gray-400 block font-medium">Dead Mileage</span>
                <span className="text-base font-extrabold text-green-600">ZERO (0)</span>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                onClick={() => handleBookNow()}
                className="px-7 py-3.5 bg-primary hover:bg-primary-dull text-white text-sm font-bold rounded-xl shadow-lg transition duration-200 cursor-pointer"
              >
                Instant Book This Route ➔
              </button>
              <Link
                to="/services"
                className="px-6 py-3.5 bg-white border border-borderColor hover:border-primary text-gray-700 hover:text-primary text-sm font-semibold rounded-xl transition"
              >
                Explore Other Cities
              </Link>
            </div>
          </div>

          {/* Highlights Card */}
          <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-3xl border border-borderColor shadow-lg">
            <h3 className="text-base font-bold text-gray-900 mb-4">Route Highlights & Expressway Info</h3>
            <ul className="space-y-3.5 text-xs sm:text-sm text-gray-600">
              <li className="flex items-start gap-2.5">
                <span className="text-primary font-bold">🛣️</span>
                <span><strong>Expressway:</strong> {route.expressway}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-primary font-bold">🏷️</span>
                <span><strong>Toll Estimate:</strong> {route.tollEstimate}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-primary font-bold">⭐</span>
                <span><strong>Chauffeurs:</strong> Highway certified & GPS tracked 24/7</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="text-primary font-bold">🛡️</span>
                <span><strong>Safety:</strong> Commercial yellow-plate fleet with full passenger insurance</span>
              </li>
            </ul>

            <div className="mt-6 pt-4 border-t border-borderColor">
              <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block mb-2">
                Popular Sightseeing Stops Along Route
              </span>
              <div className="flex flex-wrap gap-1.5">
                {route.popularStops.map((stop, i) => (
                  <span
                    key={i}
                    className="text-xs bg-light px-3 py-1 rounded-lg text-gray-700 border border-borderColor"
                  >
                    📍 {stop}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tariff Comparison Matrix */}
      <section className="px-6 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto py-12">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
            {route.fromCity} to {route.toCity} <span className="text-primary">Taxi Fare Card</span>
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-2">
            Deterministic, transparent fares with zero hidden surcharges or dead-mileage return fees.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {route.tariffs.map((t, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl border border-borderColor/80 p-6 shadow-sm hover:shadow-xl hover:border-primary transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center gap-1.5 mb-2">
                  <span className="text-xs font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-md">
                    {t.perKm}
                  </span>
                  {t.dayDA && (
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200/60">
                      Day DA: {currency}{t.dayDA}
                    </span>
                  )}
                  {t.nightDA && (
                    <span className="text-[10px] font-bold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-200/60">
                      Night DA: {currency}{t.nightDA}
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mt-2">{t.category}</h3>
                <p className="text-xs text-gray-500 mt-0.5">{t.capacity}</p>
                <div className="my-4 border-y border-borderColor/50 py-2.5 text-xs text-gray-600">
                  {t.features}
                </div>
                <div className="text-2xl font-extrabold text-primary">
                  {currency}{t.fare}
                  <span className="text-xs font-normal text-gray-400"> / package base</span>
                </div>
              </div>

              <button
                onClick={() => handleBookNow(t.category)}
                className="mt-6 w-full py-2.5 bg-light hover:bg-primary hover:text-white border border-borderColor hover:border-primary text-gray-800 text-xs font-bold rounded-xl transition cursor-pointer"
              >
                Select & Book ➔
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="px-6 md:px-16 lg:px-24 xl:px-32 max-w-5xl mx-auto py-12">
        <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 text-center mb-8">
          Frequently Asked Questions ({route.fromCity} to {route.toCity})
        </h2>

        <div className="space-y-4">
          {route.faqs.map((faq, i) => (
            <div key={i} className="p-6 rounded-2xl bg-white border border-borderColor shadow-sm">
              <h3 className="font-bold text-gray-900 text-sm sm:text-base">{faq.q}</h3>
              <p className="text-xs sm:text-sm text-gray-600 mt-2 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
};

export default RouteLandingPage;
