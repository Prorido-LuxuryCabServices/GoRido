import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'motion/react';
import { ShieldCheck, Users, MapPinCheck, ArrowRight } from 'lucide-react';
import { assets } from '../assets/assets';

const STEPS = [
  {
    label: 'Pickup',
    title: 'A clean car, a verified driver',
    desc: 'Your driver arrives on time in a sanitized, well-maintained vehicle — background-checked and ready before you are.',
    image: assets.fleet_uniform_sedan,
    icon: ShieldCheck,
  },
  {
    label: 'On the way',
    title: 'The whole family travels together',
    desc: 'One car, one driver, the entire trip — no transfers, no splitting up, no waiting around at stops.',
    image: assets.blog_family_roadtrip,
    icon: Users,
  },
  {
    label: 'Drop-off',
    title: 'A safe, on-time arrival',
    desc: 'Live GPS tracking and a full price breakup shown before you pay, so there are no surprises at the end of the trip.',
    image: assets.fleet_uniform_suv,
    icon: MapPinCheck,
  },
];

const StoryBeat = ({ step, index, onActivate }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '-45% 0px -45% 0px' });

  React.useEffect(() => {
    if (inView) onActivate(index);
  }, [inView, index, onActivate]);

  const Icon = step.icon;

  return (
    <div ref={ref} className="min-h-[62vh] md:min-h-[70vh] flex flex-col justify-center py-10">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0.25, y: 24 }}
        transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
      >
        <span className="block text-[13vw] sm:text-8xl md:text-9xl font-black leading-none text-white/[0.06] select-none -mb-6 md:-mb-10">
          0{index + 1}
        </span>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white text-[11px] font-bold uppercase tracking-wider mb-4 backdrop-blur-sm">
          <Icon size={13} />
          <span>{step.label}</span>
        </div>
        <h3 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-[1.05]">
          {step.title}
        </h3>
        <p className="text-sm sm:text-base text-slate-400 mt-5 leading-relaxed max-w-md">
          {step.desc}
        </p>
      </motion.div>

      {/* Mobile-only inline image (desktop uses the sticky panel instead) */}
      <div className="md:hidden mt-8 rounded-3xl overflow-hidden aspect-[4/3] bg-slate-900">
        <img src={step.image} alt={step.title} loading="lazy" decoding="async" className="w-full h-full object-cover" />
      </div>
    </div>
  );
};

const HomeJourneyStory = () => {
  const [active, setActive] = useState(0);

  return (
    <section className="relative bg-slate-950 py-20 sm:py-28 overflow-hidden">
      {/* Ambient glow accents */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/10 blur-[140px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-indigo-600/10 blur-[140px] rounded-full pointer-events-none" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-8">
        <div className="text-center mb-14 sm:mb-20">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs font-bold uppercase tracking-[0.15em]">
            How your trip goes
          </span>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight mt-5 leading-[1.05]">
            From pickup to drop,<br className="hidden sm:block" /> one driver the whole way
          </h2>
        </div>

        <div className="md:grid md:grid-cols-2 md:gap-16 lg:gap-20">
          {/* Sticky image panel (desktop only) */}
          <div className="hidden md:block md:sticky md:top-28 h-[70vh] self-start">
            <div className="relative w-full h-full rounded-[32px] overflow-hidden shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)] ring-1 ring-white/10">
              {STEPS.map((step, i) => (
                <motion.img
                  key={step.label}
                  src={step.image}
                  alt={step.title}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover"
                  initial={false}
                  animate={{ opacity: active === i ? 1 : 0, scale: active === i ? 1 : 1.05 }}
                  transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/20 pointer-events-none" />
              <div className="absolute bottom-6 left-6 right-6 flex gap-2">
                {STEPS.map((_, i) => (
                  <span
                    key={i}
                    className={`h-1 rounded-full transition-all duration-500 ${active === i ? 'w-10 bg-white' : 'w-4 bg-white/30'}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Scrolling story beats */}
          <div>
            {STEPS.map((step, i) => (
              <StoryBeat key={step.label} step={step} index={i} onActivate={setActive} />
            ))}
          </div>
        </div>

        <div className="text-center mt-6 md:mt-10">
          <Link
            to="/booking"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white hover:bg-slate-100 text-slate-900 font-bold text-sm sm:text-base shadow-[0_16px_40px_-12px_rgba(255,255,255,0.25)] transition-all duration-300 hover:-translate-y-0.5 group"
          >
            <span>Book Now</span>
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HomeJourneyStory;
