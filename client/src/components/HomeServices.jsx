import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import airportCabImg from '../services-media/airport-transfer/airport_cab_transfer_clean.webp';
import vanRentalImg from '../services-media/sd_6976b246170e6.webp';
import { GROUP_TIERS, SEDAN, inr } from '../data/fares';

// Homepage services: the four everyday services, each a whole-card link to its page
const SERVICES = [
  {
    to: '/services/intercity-outstation-cabs',
    image: '/story-journey/step3-roundtrip.webp',
    title: 'Outstation round trip',
    who: 'Family trips, weddings in another city, weekend getaways',
    price: `${inr(SEDAN.perKm)}/km`,
    unit: 'sedan, min 300 km/day',
  },
  {
    to: '/services/airport-cab-transfer',
    image: airportCabImg,
    title: 'Airport pickup & drop',
    who: 'Early flights, late landings, family with luggage',
    price: inr(SEDAN.airport),
    unit: 'sedan, 50 km / 2 hrs',
  },
  {
    to: '/services/hourly-city-cabs',
    image: '/story-journey/step2-comfort.webp',
    title: 'Hourly in the city',
    who: 'Meetings, hospital visits, shopping, a day out',
    price: inr(SEDAN.h8),
    unit: 'sedan, 8 hrs / 80 km',
  },
  {
    to: '/services/private-group-van-rental',
    image: vanRentalImg,
    title: 'Tempo Traveller',
    who: 'Groups of 8 to 18, pilgrimages, office outings',
    price: `${inr(GROUP_TIERS[0].rate.perKm)}/km`,
    unit: '8-seater, outstation',
  },
];

const HomeServices = () => (
  <section id="services" className="scroll-mt-24 py-12 lg:py-16 bg-slate-50/60">
    <div className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-primary">Our services</p>
          <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            One cab and driver, for the trip you have in mind
          </h2>
        </div>
        <Link to="/services" className="text-sm font-bold text-primary inline-flex items-center gap-1 shrink-0">
          All services and fares <ArrowRight size={15} />
        </Link>
      </div>
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {SERVICES.map((s) => (
          <Link
            key={s.to}
            to={s.to}
            className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs hover:border-primary hover:shadow-md transition"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
              <img
                src={s.image}
                alt={s.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute bottom-2 left-2 rounded-lg bg-white/95 px-2.5 py-1 text-sm font-extrabold text-slate-900 shadow">
                {s.price} <span className="text-[10px] font-medium text-slate-500">{s.unit}</span>
              </span>
            </div>
            <div className="p-4">
              <h3 className="font-extrabold text-slate-900 group-hover:text-primary">{s.title}</h3>
              <p className="mt-1 text-xs text-slate-500">{s.who}</p>
              <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary">
                See fares <ArrowRight size={13} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

export default HomeServices;
