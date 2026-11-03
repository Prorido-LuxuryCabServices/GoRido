import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Search,
  HelpCircle,
  Calendar,
  CreditCard,
  RefreshCw,
  Plane,
  Coins,
  ArrowRight,
  Sparkles,
  ChevronDown,
  MessageSquare
} from 'lucide-react';
import SEO from '../components/SEO';
import { ScrollBlurReveal, BlurRevealItem } from '../components/animations/ScrollBlurReveal';
import { HelpCenterPattern, FaqGroupsPattern, SupportCtaPattern } from '../components/ContextualBgPatterns';

const MotionMain = motion.main;
const MotionSection = ({ children, className = '', style = {}, delay = 0, yOffset = 24, blur = '12px', as = 'section', ...props }) => (
  <ScrollBlurReveal as={as} className={className} style={style} delay={delay} yOffset={yOffset} blur={blur} {...props}>
    {children}
  </ScrollBlurReveal>
);
const MotionDiv = ({ children, className = '', style = {}, delay = 0, yOffset = 20, blur = '10px', ...props }) => (
  <ScrollBlurReveal className={className} style={style} delay={delay} yOffset={yOffset} blur={blur} {...props}>
    {children}
  </ScrollBlurReveal>
);

const faqGroups = [
  {
    title: 'Booking & Vehicle Reservations',
    icon: Calendar,
    accent: 'border-blue-500 text-blue-600 bg-blue-50',
    tag: 'Reservations',
    questions: [
      ['How do I book an outstation cab or rental with GoRido?', 'Pick the service (outstation round trip, hourly city rental or airport transfer), enter your pickup, destination and dates, choose a car and check the fare breakup. You pay online while confirming. Your driver\'s details reach you on WhatsApp 1 hour before the trip.'],
      ['How does GoRido calculate outstation road trip pricing?', 'Outstation trips are calculated on a transparent round-trip basis with a 300 km daily minimum, charged per km. Driver allowance is transparently itemized upfront with zero hidden surcharges.'],
      ['Are the cabs clean and air-conditioned?', 'All GoRido vehicles undergo a comprehensive 40-point safety check, regular mechanical servicing, and cleaning before every trip. Working air conditioning is guaranteed.'],
      ['Can I choose a specific car model like Innova Crysta or Honda City?', 'Yes, during Step 3 of our booking wizard, you can select the exact car model and view its seating capacity, baggage allowance, fuel type, and photos.'],
    ],
  },
  {
    title: 'Dynamic Pricing Engine & Fares',
    icon: Coins,
    accent: 'border-emerald-500 text-emerald-600 bg-emerald-50',
    tag: 'Pricing & Fares',
    questions: [
      ['How does the GoRido Dynamic Pricing Engine calculate fares?', 'Our dynamic pricing engine calculates your fare transparently based on base fare, per-km distance rate for your vehicle category, included package hours/kms, night driving allowances (10 PM – 6 AM), and statutory 5% GST tax.'],
      ['Are tolls, parking fees, and state taxes included?', 'Driver allowance is included in outstation fares. Toll taxes, state border entry taxes, and parking fees are either itemized transparently or payable directly at actuals.'],
      ['Does the fare go up at busy times?', 'The per-km rate does not change with rain or rush hour. On a few festival dates a peak charge may apply, and it is always shown in your fare breakup before you pay.'],
      ['How do I apply promotional coupon codes?', 'Enter your promo code (e.g. GORIDO5) in the booking wizard. The discount is calculated and deducted immediately from your total fare.'],
    ],
  },
  {
    title: 'Airport Transfers & Punctuality',
    icon: Plane,
    accent: 'border-indigo-500 text-indigo-600 bg-indigo-50',
    tag: 'Airport Flights',
    questions: [
      ['What happens if my flight is delayed?', 'Our operations system automatically tracks your flight number in real time. Your driver will adjust their arrival time accordingly, and we include 15 minutes of complimentary waiting time from the actual flight touch-down.'],
      ['Where will I meet my driver at the airport terminal?', 'Your driver will meet you at the designated arrival terminal pickup zone with a digital or physical nameboard. Driver contact details are sent on WhatsApp 1 hour before pickup.'],
      ['Is there sufficient luggage space in airport cabs?', 'Yes. Our Sedan models accommodate 2-3 standard suitcases, while our SUV and Innova models easily hold 4-6 large suitcases.'],
    ],
  },
  {
    title: 'Payments, Razorpay & Invoices',
    icon: CreditCard,
    accent: 'border-purple-500 text-purple-600 bg-purple-50',
    tag: 'Payments & GST',
    questions: [
      ['What payment methods does GoRido accept?', 'We accept credit and debit cards (Visa, Mastercard, Amex, Diners, RuPay), UPI and NetBanking through a secure online checkout. All payments are made online.'],
      ['Will I receive an official GST Tax Invoice for business reimbursement?', 'Yes! Immediately after booking confirmation, you can view and download or print a compliant GST tax invoice from your confirmation page or "My Bookings" portal.'],
      ['Is my online payment secure?', 'All transactions are processed through Razorpay with 256-bit SSL encryption and strict PCI-DSS compliance.'],
    ],
  },
  {
    title: 'Cancellation & Refund Policies',
    icon: RefreshCw,
    accent: 'border-rose-500 text-rose-600 bg-rose-50',
    tag: 'Refunds & Policy',
    questions: [
      ['Can I cancel or reschedule my booking?', 'Yes. You can cancel or reschedule anytime from your "My Bookings" dashboard or by messaging us on WhatsApp (24x7).'],
      ['What is the cancellation and refund policy?', 'Cancellations made >72 hours before pickup receive a full refund (0% penalty). Between 48–72 hours incurs a 25% charge; between 24–48 hours incurs a 50% charge. Cancellations within 24 hours of pickup are non-refundable. Rescheduling is permitted up to 24 hours prior for a nominal ₹250 fee. Approved refunds are credited to your original payment method within 5–7 business days via Razorpay.'],
    ],
  },
];

const Faq = () => {
  const [openQuestion, setOpenQuestion] = useState('0-0');
  const [searchQuery, setSearchQuery] = useState('');

  const toggleQuestion = (id) => setOpenQuestion((current) => (current === id ? '' : id));

  const filteredGroups = useMemo(() => {
    if (!searchQuery.trim()) return faqGroups;
    const q = searchQuery.toLowerCase();
    return faqGroups
      .map((group) => ({
        ...group,
        questions: group.questions.filter(
          ([question, answer]) =>
            question.toLowerCase().includes(q) || answer.toLowerCase().includes(q)
        ),
      }))
      .filter((group) => group.questions.length > 0);
  }, [searchQuery]);

  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqGroups.flatMap((group) =>
      group.questions.map(([q, a]) => ({
        "@type": "Question",
        "name": q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": a
        }
      }))
    )
  };

  return (
    <MotionMain initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }} className="relative overflow-hidden bg-slate-50/50">
      <HelpCenterPattern />
      <SEO
        title="Frequently Asked Questions & Help Center"
        description="Find answers to common questions about GoRido outstation cab bookings, dynamic pricing, airport flight tracking, Razorpay payments, and cancellation refunds."
        schema={schema}
      />

      {/* Header Banner - Clean Light Theme */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50/50 text-slate-900 py-16 md:py-24 border-b border-borderColor/60">
        <HelpCenterPattern />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/5 blur-3xl rounded-full pointer-events-none" />

        <div className="relative px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto text-center">
          <MotionDiv initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-flex items-center gap-2 text-primary text-xs uppercase tracking-widest font-bold px-3.5 py-1.5 bg-blue-50 border border-blue-100 rounded-full">
              <Sparkles size={14} className="text-amber-500" />
              GoRido Help Center & FAQs
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 mt-4 tracking-tight">
              Frequently Asked <span className="text-[#1D61F2]">Questions</span>
            </h1>
            <p className="text-slate-600 mt-3 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
              Everything you need to know about our dynamic pricing engine, airport pickups, payment security, and vehicle standards.
            </p>

            {/* Glowing Search Bar */}
            <div className="flex items-center bg-white px-4 mt-8 max-w-lg mx-auto h-13 rounded-2xl border border-slate-200 focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 shadow-md transition-all">
              <Search size={18} className="text-slate-400 mr-3 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search FAQ (e.g. outstation, refund, flight delay, GST)..."
                className="w-full h-full outline-none text-slate-900 placeholder-slate-400 text-sm bg-transparent"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-xs text-slate-500 hover:text-slate-800 font-semibold cursor-pointer px-2 py-1 rounded bg-slate-100 ml-2"
                >
                  Clear
                </button>
              )}
            </div>
          </MotionDiv>
        </div>
      </section>

      {/* FAQ Groups Section */}
      <MotionSection
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto py-14 md:py-20"
      >
        <FaqGroupsPattern />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 gap-y-10">
          {filteredGroups.map((group, groupIndex) => {
            const GroupIcon = group.icon;
            const groupId = group.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
            return (
              <BlurRevealItem as="section" id={groupId} key={group.title} index={groupIndex} stagger={0.08} className="scroll-mt-28 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-2xl flex items-center justify-center border shadow-2xs ${group.accent}`}>
                      <GroupIcon size={18} />
                    </div>
                    <h2 className="text-base sm:text-lg font-extrabold text-gray-900">
                      {group.title}
                    </h2>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 bg-slate-100 px-2.5 py-1 rounded-full">
                    {group.tag}
                  </span>
                </div>

                <div className="space-y-3">
                  {group.questions.map(([question, answer], questionIndex) => {
                    const id = `${groupIndex}-${questionIndex}`;
                    const isOpen = openQuestion === id;
                    return (
                      <div
                        key={question}
                        className={`border rounded-2xl transition duration-200 ${
                          isOpen
                            ? 'border-primary/40 bg-gradient-to-r from-blue-50/60 to-transparent shadow-xs'
                            : 'border-slate-200/80 bg-slate-50/50 hover:bg-slate-50 hover:border-slate-300'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => toggleQuestion(id)}
                          aria-expanded={isOpen}
                          className="w-full flex items-center justify-between gap-4 px-4 py-3.5 text-left text-sm font-bold text-gray-800 cursor-pointer"
                        >
                          <span className={isOpen ? 'text-primary' : ''}>{question}</span>
                          <span
                            className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ${
                              isOpen ? 'rotate-180 bg-primary text-white' : 'bg-slate-200/80 text-gray-600'
                            }`}
                          >
                            <ChevronDown size={14} strokeWidth={2.5} />
                          </span>
                        </button>

                        {isOpen && (
                          <div className="px-4 pb-4 text-xs sm:text-sm leading-relaxed text-gray-600 border-t border-primary/10 pt-2.5">
                            {answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </BlurRevealItem>
            );
          })}
        </div>

        {filteredGroups.length === 0 && (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 p-8 max-w-lg mx-auto shadow-xs">
            <span className="text-4xl">❓</span>
            <p className="text-gray-800 font-extrabold text-base mt-3">No matching questions found</p>
            <p className="text-xs text-gray-500 mt-1">Please try searching with different keywords or reach out to our 24/7 help desk.</p>
          </div>
        )}
      </MotionSection>

      {/* Support Banner CTA */}
      <MotionSection
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto pb-20"
      >
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-50/80 via-white to-slate-50 px-8 py-10 md:px-12 md:py-12 flex flex-col md:flex-row items-center justify-between gap-6 text-slate-900 shadow-xl border border-slate-200/80">
          <SupportCtaPattern />
          <div className="relative">
            <span className="text-primary text-xs font-bold uppercase tracking-wider px-3 py-1 bg-blue-50 rounded-full border border-blue-100">
              Still Need Assistance?
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-3 tracking-tight text-slate-900">Our 24/7 support desk is here for you.</h2>
            <p className="text-slate-600 text-sm mt-2">Get direct answers from our support team in minutes.</p>
          </div>
          <Link
            to="/contact"
            className="relative shrink-0 px-8 py-3.5 rounded-xl bg-primary hover:bg-primary-dull transition font-bold text-sm text-white shadow-lg shadow-primary/20 inline-flex items-center gap-2 group"
          >
            <MessageSquare size={16} />
            <span>Contact 24/7 Desk</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </MotionSection>
    </MotionMain>
  );
};

export default Faq;
