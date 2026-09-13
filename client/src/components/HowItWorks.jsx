import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Navigation, Car, CheckCircle2, ArrowRight } from 'lucide-react';
import { ScrollBlurReveal, BlurRevealItem } from './animations/ScrollBlurReveal';

const steps = [
  {
    number: '01',
    title: 'Choose Your Trip',
    desc: 'Pick your ride type: Outstation Cabs, Airport Taxi, or Local Hourly Rental.',
    icon: MapPin,
    badgeColor: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    borderHover: 'hover:border-emerald-300',
    numColor: 'text-emerald-500',
    waveFill: 'fill-emerald-100/80',
    glow: 'bg-emerald-200/40',
    tag: 'Step 1',
    tagColor: 'text-emerald-600',
    arrowBg: 'bg-emerald-500',
  },
  {
    number: '02',
    title: 'Enter Pickup & Drop',
    desc: 'Type your pickup location, destination, travel date, and preferred time.',
    icon: Navigation,
    badgeColor: 'bg-blue-50 text-blue-600 border-blue-100',
    borderHover: 'hover:border-blue-300',
    numColor: 'text-blue-500',
    waveFill: 'fill-blue-100/80',
    glow: 'bg-blue-200/40',
    tag: 'Step 2',
    tagColor: 'text-blue-600',
    arrowBg: 'bg-blue-500',
  },
  {
    number: '03',
    title: 'Pick Your Cab',
    desc: 'Choose from clean Dzire, Etios, Ertiga, or spacious Innova Crysta at honest fares.',
    icon: Car,
    badgeColor: 'bg-amber-50 text-amber-600 border-amber-100',
    borderHover: 'hover:border-amber-300',
    numColor: 'text-amber-500',
    waveFill: 'fill-amber-100/80',
    glow: 'bg-amber-200/40',
    tag: 'Step 3',
    tagColor: 'text-amber-600',
    arrowBg: 'bg-amber-500',
  },
  {
    number: '04',
    title: 'Enjoy Your Journey',
    desc: 'Receive your driver details on SMS & WhatsApp before pickup. Travel comfortably.',
    icon: CheckCircle2,
    badgeColor: 'bg-violet-50 text-violet-600 border-violet-100',
    borderHover: 'hover:border-violet-300',
    numColor: 'text-violet-500',
    waveFill: 'fill-violet-100/80',
    glow: 'bg-violet-200/40',
    tag: 'Book Cab',
    tagColor: 'text-violet-600',
    arrowBg: 'bg-violet-500',
    isLink: true,
    link: '/booking',
  },
];

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="relative scroll-mt-24 py-16 sm:py-24 bg-gradient-to-b from-[#F8FAFC] via-[#F0F6FF]/40 to-white border-y border-slate-200/70 overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 bg-dot-matrix-subtle opacity-30 pointer-events-none" />

      {/* Sweeping Orbit Rings */}
      <div className="absolute -left-36 -top-36 w-[500px] h-[500px] rounded-full border border-blue-200/40 pointer-events-none" />
      <div className="absolute -right-36 -bottom-36 w-[550px] h-[550px] rounded-full border border-indigo-200/30 pointer-events-none" />

      <div className="relative px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 max-w-7xl mx-auto z-10">
        {/* Header Section */}
        <ScrollBlurReveal className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-[#1D61F2] text-xs font-bold uppercase tracking-wider mb-3 shadow-2xs">
            Simple 4-Step Booking
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight">
            How It <span className="text-[#1D61F2]">Works</span>
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm md:text-base mt-2.5 leading-relaxed">
            Booking a cab on GoRido takes less than a minute. No complicated forms, no hidden charges.
          </p>
        </ScrollBlurReveal>

        {/* 4 Cards Grid */}
        <div className="relative">
          {/* Connector Line on Desktop */}
          <svg
            className="hidden lg:block absolute top-[44%] left-0 w-full h-12 pointer-events-none z-0"
            preserveAspectRatio="none"
            viewBox="0 0 1000 60"
            fill="none"
          >
            <path
              d="M 120 30 C 230 18, 270 42, 375 30 C 485 18, 520 42, 625 30 C 735 18, 770 42, 875 30"
              stroke="#CBD5E1"
              strokeWidth="2"
              strokeDasharray="4 6"
              strokeLinecap="round"
            />
          </svg>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 relative z-10">
            {steps.map((step, idx) => {
              const StepIcon = step.icon;
              return (
                <BlurRevealItem
                  key={idx}
                  index={idx}
                  stagger={0.1}
                  className={`bg-white rounded-2xl sm:rounded-3xl p-6 border border-slate-200/80 shadow-xs hover:shadow-xl ${step.borderHover} transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between relative overflow-hidden group text-left`}
                >
                  {/* Step Numeral */}
                  <span className={`absolute right-4 top-3 text-2xl sm:text-3xl font-black select-none pointer-events-none tracking-tight z-10 transition-transform duration-300 group-hover:scale-105 ${step.numColor}`}>
                    {step.number}
                  </span>

                  {/* Card Content */}
                  <div className="relative z-10">
                    <div className={`w-12 h-12 rounded-2xl ${step.badgeColor} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform shadow-xs`}>
                      <StepIcon size={22} strokeWidth={2} />
                    </div>
                    <h4 className="font-bold text-slate-900 text-base">{step.title}</h4>
                    <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                      {step.desc}
                    </p>
                  </div>

                  {/* Bottom Action */}
                  <div className="mt-6 pt-3 flex items-center justify-between border-t border-slate-100 relative z-10">
                    {step.isLink ? (
                      <Link
                        to={step.link}
                        className="text-xs font-bold text-violet-600 hover:text-violet-700 inline-flex items-center gap-1"
                      >
                        <span>{step.tag}</span>
                      </Link>
                    ) : (
                      <span className={`text-[10px] font-bold ${step.tagColor} uppercase tracking-wider`}>
                        {step.tag}
                      </span>
                    )}
                    <div className={`w-7 h-7 rounded-full ${step.arrowBg} text-white flex items-center justify-center transition-transform group-hover:scale-110 shadow-xs`}>
                      <ArrowRight size={13} strokeWidth={2.5} />
                    </div>
                  </div>
                </BlurRevealItem>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
