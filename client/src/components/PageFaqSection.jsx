import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle, Phone, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ScrollBlurReveal, BlurRevealItem } from './animations/ScrollBlurReveal';
import { PageFaqPattern } from './ContextualBgPatterns';

const PageFaqSection = ({
  badge = "Frequently Asked Questions",
  title = "Got Questions? We Have Answers",
  subtitle = "Everything you need to know about GoRido's booking policies, tariffs, and fleet.",
  faqs = [],
  ctaLink = "/faq",
  ctaText = "Visit Complete Help Center",
  patternContext = "general"
}) => {
  const [openIdx, setOpenIdx] = useState(0);

  if (!faqs || faqs.length === 0) return null;

  return (
    <section className="relative z-10 w-full py-16 sm:py-20 overflow-hidden">
      <PageFaqPattern context={patternContext} />
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollBlurReveal className="text-center mb-10">
        <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1D61F2] bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-200/60 mb-3 shadow-2xs">
          <HelpCircle className="w-3.5 h-3.5 text-[#1D61F2]" />
          <span>{badge}</span>
        </span>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="mt-3 text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            {subtitle}
          </p>
        )}
      </ScrollBlurReveal>

      <div className="space-y-3">
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <BlurRevealItem
              key={idx}
              index={idx}
              stagger={0.06}
              className="bg-white/95 backdrop-blur-sm rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-md transition-all duration-200"
            >
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                className="w-full text-left p-5 flex items-center justify-between gap-4 font-bold text-slate-900 hover:text-blue-600 transition cursor-pointer"
              >
                <span className="text-sm sm:text-base leading-snug">{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 flex-shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-blue-600' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3.5">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </BlurRevealItem>
          );
        })}
      </div>

      {/* Direct Concierge & Help Center Bar */}
      <ScrollBlurReveal delay={0.1} className="mt-8 p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-blue-50 via-indigo-50/40 to-blue-50 border border-blue-200/70 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="font-bold text-sm text-slate-900">Still have questions?</p>
          <p className="text-xs text-slate-500 mt-0.5">
            Our booking team is on WhatsApp 24x7.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href="https://api.whatsapp.com/send?phone=919873041678&text=Hi%20GoRido%2C%20I%20need%20help%20with%20a%20cab%20booking."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-slate-200 text-slate-800 text-xs font-bold hover:bg-slate-50 hover:border-emerald-300 transition shadow-2xs"
          >
            <Phone className="w-3.5 h-3.5 text-emerald-600" />
            <span>Chat on WhatsApp</span>
          </a>
          <Link
            to={ctaLink}
            className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700 transition shadow-sm"
          >
            <span>{ctaText}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </ScrollBlurReveal>
    </div>
  </section>
  );
};

export default PageFaqSection;
