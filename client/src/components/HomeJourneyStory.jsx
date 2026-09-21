import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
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

const StoryStep = ({ step, index }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'start 0.35'],
  });
  const opacity = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [28, 0]);
  const Icon = step.icon;
  const reversed = index % 2 === 1;

  return (
    <motion.div
      ref={ref}
      style={{ opacity, y }}
      className={`flex flex-col ${reversed ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-6 md:gap-10 py-8 md:py-10`}
    >
      <div className="w-full md:w-1/2 shrink-0">
        <div className="relative rounded-3xl overflow-hidden bg-slate-100 aspect-[4/3] shadow-[0_16px_40px_-12px_rgba(15,23,42,0.18)]">
          <img
            src={step.image}
            alt={step.title}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
      <div className="w-full md:w-1/2">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200/70 text-[#1D61F2] text-[11px] font-bold uppercase tracking-wider mb-3">
          <Icon size={13} />
          <span>Step {index + 1} · {step.label}</span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight">
          {step.title}
        </h3>
        <p className="text-sm sm:text-[15px] text-slate-500 mt-3 leading-relaxed max-w-md">
          {step.desc}
        </p>
      </div>
    </motion.div>
  );
};

const HomeJourneyStory = () => {
  return (
    <section className="relative py-16 sm:py-20 bg-white overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-8">
        <div className="text-center mb-4 sm:mb-6">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-slate-600 text-xs font-bold uppercase tracking-wider">
            How your trip goes
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mt-4">
            From pickup to drop, one driver the whole way
          </h2>
        </div>

        <div className="relative">
          {/* Connecting line for larger screens */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-slate-200 to-transparent -translate-x-1/2" />
          {STEPS.map((step, i) => (
            <StoryStep key={step.label} step={step} index={i} />
          ))}
        </div>

        <div className="text-center mt-8 sm:mt-10">
          <Link
            to="/booking"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1D61F2] hover:bg-blue-700 text-white font-bold text-sm sm:text-base shadow-lg shadow-blue-600/25 hover:shadow-xl hover:shadow-blue-600/35 transition-all duration-300 hover:-translate-y-0.5 group"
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
