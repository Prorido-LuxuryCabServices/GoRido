import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle, Sparkles, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { ScrollBlurReveal, BlurRevealItem } from './animations/ScrollBlurReveal';

const homeFaqs = [
  {
    question: "Are toll taxes, state border permits, and driver allowance included in outstation fares?",
    answer: "Yes! Driver allowance is 100% included in all outstation fares. Toll taxes and state entry permits are presented transparently before booking with zero hidden surcharges or surprise cash demands by the chauffeur.",
    category: "Pricing & Transparency",
  },
  {
    question: "Can I book a one-way outstation cab without paying return fare?",
    answer: "Absolutely! GoRido specializes in dedicated one-way intercity cabs across 120+ cities. You pay only for the exact distance travelled one-way with zero dead-mileage or return fare penalty.",
    category: "One-Way Outstation",
  },
  {
    question: "What happens if my flight is delayed for an airport pickup?",
    answer: "Our automated flight-tracking system monitors your flight number in real time. Your chauffeur will automatically adjust their arrival time to your actual touchdown, and we provide 15 minutes of complimentary waiting time.",
    category: "Airport Transfers",
  },
  {
    question: "When and how do I receive my chauffeur and vehicle details?",
    answer: "Chauffeur details, vehicle registration number, and a live GPS tracking link are sent directly via SMS and WhatsApp 2 hours prior to your scheduled pickup time. You can call your driver directly at any point.",
    category: "Booking & Chauffeur",
  },
  {
    question: "What is GoRido's cancellation and refund policy?",
    answer: "We offer 100% free cancellation with instant full refund up to 6 hours before your scheduled pickup time. No cancellation fees, no voucher lock-ins, and no questions asked.",
    category: "Cancellations & Refunds",
  },
  {
    question: "Are the vehicles air-conditioned, sanitized, and luggage-friendly?",
    answer: "Every GoRido vehicle undergoes a comprehensive 40-point safety and cleanliness inspection before every trip. Guaranteed working AC, verified polite commercial drivers, and ample boot space for luggage come standard.",
    category: "Safety & Fleet",
  },
];

const HomeFaqSection = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFaq = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  return (
    <section id="faq" className="relative scroll-mt-24 py-20 sm:py-28 overflow-hidden bg-gradient-to-b from-white via-slate-50/50 to-white border-b border-slate-200/70">
      {/* Background Dot Matrix Texture */}
      <div className="absolute inset-0 bg-dot-matrix-subtle opacity-30 pointer-events-none" />

      {/* Ambient Blue Radial Glows */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[350px] bg-blue-500/[0.04] blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[350px] bg-indigo-500/[0.04] blur-[100px] rounded-full pointer-events-none" />

      <div className="relative px-4 sm:px-8 md:px-12 lg:px-16 xl:px-24 max-w-5xl mx-auto z-10">
        {/* Header */}
        <ScrollBlurReveal className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200/70 text-blue-600 text-xs font-bold uppercase tracking-wider mb-3.5 shadow-2xs">
            <HelpCircle size={13} className="text-blue-500" />
            Got Questions? We Have Answers
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight">
            Frequently Asked <span className="text-[#1D61F2]">Questions</span>
          </h2>
          <p className="text-slate-500 text-sm sm:text-base mt-3 leading-relaxed">
            Everything you need to know about pricing, airport flight tracking, vehicle hygiene, and outstation trips.
          </p>
        </ScrollBlurReveal>

        {/* Accordion List */}
        <div className="space-y-4">
          {homeFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <BlurRevealItem
                key={idx}
                index={idx}
                stagger={0.05}
                className={`rounded-2xl transition-all duration-300 border overflow-hidden ${
                  isOpen
                    ? 'bg-white border-blue-300/80 shadow-[0_8px_30px_-6px_rgba(37,99,235,0.1)] ring-1 ring-blue-500/10'
                    : 'bg-white/90 border-slate-200/80 hover:border-slate-300 shadow-2xs hover:shadow-xs'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(idx)}
                  className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-3.5 sm:gap-4">
                    <span
                      className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 font-bold text-xs transition-colors ${
                        isOpen
                          ? 'bg-blue-500 text-white shadow-xs'
                          : 'bg-slate-100 text-slate-500 group-hover:bg-blue-50 group-hover:text-blue-600'
                      }`}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-bold text-slate-900 text-sm sm:text-base leading-snug">
                      {faq.question}
                    </span>
                  </div>
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 bg-blue-50 text-blue-600' : 'bg-slate-100 text-slate-400'
                    }`}
                  >
                    <ChevronDown size={16} strokeWidth={2.5} />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeOut' }}
                    >
                      <div className="px-5 sm:px-6 pb-6 pt-1 border-t border-slate-100 text-slate-600 text-xs sm:text-sm leading-relaxed">
                        <p>{faq.answer}</p>
                        <div className="mt-3.5 flex items-center gap-2">
                          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-100">
                            <CheckCircle2 size={11} />
                            Verified Policy
                          </span>
                          <span className="text-[11px] font-medium text-slate-400">
                            Category: {faq.category}
                          </span>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </BlurRevealItem>
            );
          })}
        </div>

        {/* Footer Support Link */}
        <ScrollBlurReveal yOffset={16} blur="8px" className="mt-10 sm:mt-12 text-center flex flex-col sm:flex-row items-center justify-center gap-3 text-xs sm:text-sm text-slate-500">
          <span>Have a different question or custom route requirement?</span>
          <Link
            to="/faq"
            className="inline-flex items-center gap-1 font-bold text-[#1D61F2] hover:text-blue-700 hover:underline"
          >
            <span>Visit Full FAQ Center</span>
            <ArrowRight size={14} />
          </Link>
        </ScrollBlurReveal>
      </div>
    </section>
  );
};

export default HomeFaqSection;
