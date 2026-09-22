import React, { Suspense, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'motion/react';
import { ShieldCheck, Users, MapPinCheck, ArrowRight } from 'lucide-react';
import RoadScene3D from './RoadScene3D';

const STEPS = [
  {
    label: 'Pickup',
    title: 'A clean car, a verified driver',
    desc: 'Your driver arrives on time in a sanitized, well-maintained vehicle — background-checked and ready before you are.',
    icon: ShieldCheck,
  },
  {
    label: 'On the way',
    title: 'The whole family travels together',
    desc: 'One car, one driver, the entire trip — no transfers, no splitting up, no waiting around at stops.',
    icon: Users,
  },
  {
    label: 'Drop-off',
    title: 'A safe, on-time arrival',
    desc: 'Live GPS tracking and a full price breakup shown before you pay, so there are no surprises at the end of the trip.',
    icon: MapPinCheck,
  },
];

const StoryBeat = ({ step, index, onActivate }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { margin: '-40% 0px -40% 0px' });

  React.useEffect(() => {
    if (inView) onActivate(index);
  }, [inView, index, onActivate]);

  const Icon = step.icon;

  return (
    <div ref={ref} className="min-h-[85vh] flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 40, rotateX: 8 }}
        animate={inView ? { opacity: 1, y: 0, rotateX: 0 } : { opacity: 0.15, y: 40, rotateX: 8 }}
        transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
        style={{ perspective: 1000 }}
        className="w-full max-w-lg bg-white/[0.06] backdrop-blur-xl border border-white/10 rounded-[28px] p-8 sm:p-10 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]"
      >
        <span className="block text-7xl sm:text-8xl font-black leading-none text-white/[0.08] select-none -mb-4">
          0{index + 1}
        </span>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/15 border border-blue-400/25 text-blue-200 text-[11px] font-bold uppercase tracking-wider mb-4">
          <Icon size={13} />
          <span>{step.label}</span>
        </div>
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-white tracking-tight leading-[1.1]">
          {step.title}
        </h3>
        <p className="text-sm sm:text-base text-slate-300/90 mt-4 leading-relaxed">
          {step.desc}
        </p>
      </motion.div>
    </div>
  );
};

const HomeJourneyStory = () => {
  const [active, setActive] = useState(0);

  return (
    <section className="relative bg-[#050810]">
      {/* Sticky 3D canvas backdrop, pinned for the height of the scroll story */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <Suspense fallback={<div className="absolute inset-0 bg-[#050810]" />}>
          <RoadScene3D className="absolute inset-0" />
        </Suspense>

        <div className="absolute inset-0 flex flex-col items-center justify-start pt-14 sm:pt-20 pointer-events-none px-4">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-slate-200 text-xs font-bold uppercase tracking-[0.15em] backdrop-blur-sm">
            How your trip goes
          </span>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight mt-5 leading-[1.05] text-center">
            From pickup to drop,<br className="hidden sm:block" /> one driver the whole way
          </h2>

          <div className="flex gap-2 mt-8">
            {STEPS.map((_, i) => (
              <span
                key={i}
                className={`h-1 rounded-full transition-all duration-500 ${active === i ? 'w-10 bg-white' : 'w-4 bg-white/25'}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Scrolling story beats, rendered above the pinned canvas */}
      <div className="relative -mt-[100vh]">
        <div className="h-[38vh]" aria-hidden="true" />
        {STEPS.map((step, i) => (
          <StoryBeat key={step.label} step={step} index={i} onActivate={setActive} />
        ))}

        <div className="flex justify-center pb-24 sm:pb-32">
          <Link
            to="/booking"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white hover:bg-slate-100 text-slate-900 font-bold text-sm sm:text-base shadow-[0_16px_40px_-12px_rgba(255,255,255,0.3)] transition-all duration-300 hover:-translate-y-0.5 group"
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
