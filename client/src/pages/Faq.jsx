import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import SEO from '../components/SEO';
import { assets } from '../assets/assets';

const MotionMain = motion.main;
const MotionSection = motion.section;
const MotionDiv = motion.div;

const faqGroups = [
  {
    title: 'Booking & Vehicle Reservations',
    questions: [
      ['How do I book an outstation cab or rental with GoRido?', 'Simply select your desired service (Outstation One-Way/Round-Trip, Hourly City Rental, or Airport Transfer), enter your pickup location and dates, choose your preferred vehicle category, and complete your reservation with instant confirmation.'],
      ['Can I book a one-way outstation cab without paying return fare?', 'Yes! GoRido specializes in dedicated one-way intercity cabs. You pay only for the one-way distance travelled with zero dead-mileage or return fare charges.'],
      ['Are the vehicles sanitized and air-conditioned?', 'All GoRido vehicles undergo a comprehensive 40-point safety check, regular mechanical servicing, and sanitization before every trip. Working air conditioning is guaranteed.'],
      ['Can I choose a specific car model like Innova Crysta or Honda City?', 'Yes, during Step 3 of our booking wizard, you can select the exact car model and view its seating capacity, baggage allowance, fuel type, and photos.'],
    ],
  },
  {
    title: 'Dynamic Pricing Engine & Tariffs',
    questions: [
      ['How does the GoRido Dynamic Pricing Engine calculate fares?', 'Our dynamic pricing engine calculates your fare transparently based on base fare, per-km distance rate for your vehicle category, included package hours/kms, night driving allowances (10 PM – 6 AM), and statutory 5% GST tax.'],
      ['Are tolls, parking fees, and state taxes included?', 'Driver allowance is included in outstation fares. Toll taxes, state border entry taxes, and parking fees are either itemized transparently or payable directly at actuals.'],
      ['Are there any hidden fees or surge multipliers during peak hours?', 'No. We pride ourselves on 100% price transparency. Your complete itemized fare breakdown is presented before you pay, with zero surprise surge markups.'],
      ['How do I apply promotional coupon codes?', 'Enter your promo code (e.g. GORIDO10) in Step 4 of the booking wizard. The discount is calculated and deducted immediately from your total fare.'],
    ],
  },
  {
    title: 'Airport Transfers & Punctuality',
    questions: [
      ['What happens if my flight is delayed?', 'Our operations system automatically tracks your flight number in real time. Your chauffeur will adjust their arrival time accordingly, and we include 45 minutes of complimentary waiting time from the actual flight touch-down.'],
      ['Where will I meet my chauffeur at the airport terminal?', 'Your driver will meet you at the designated arrival terminal pickup zone with a digital or physical nameboard. Driver contact details and live tracking links are SMSed 2 hours before pickup.'],
      ['Is there sufficient luggage space in airport cabs?', 'Yes. Our Sedan models accommodate 2-3 standard suitcases, while our SUV and Innova models easily hold 4-6 large suitcases.'],
    ],
  },
  {
    title: 'Payments, Razorpay & Invoices',
    questions: [
      ['What payment methods does GoRido accept?', 'We accept all major Credit/Debit Cards, UPI (Google Pay, PhonePe, Paytm), Netbanking, and Wallets via secure Razorpay checkout. We also offer "Pay on Pickup" cash options.'],
      ['Will I receive an official GST Tax Invoice for business reimbursement?', 'Yes! Immediately after booking confirmation, you can view and download or print a compliant GST tax invoice from your confirmation page or "My Bookings" portal.'],
      ['Is my online payment secure?', 'All transactions are processed through Razorpay with 256-bit SSL encryption and strict PCI-DSS compliance.'],
    ],
  },
  {
    title: 'Cancellation & Refund Policies',
    questions: [
      ['Can I cancel or reschedule my booking?', 'Yes. You can cancel or reschedule anytime from your "My Bookings" dashboard or by calling our 24/7 helpline.'],
      ['What is the cancellation and refund policy?', 'Cancellations made up to 4 hours prior to the scheduled pickup time receive a 100% full refund with zero cancellation penalty. Refunds are credited back to your original payment method within 5-7 business days via Razorpay.'],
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
    <MotionMain initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }} className="bg-light/30">
      <SEO
        title="Frequently Asked Questions & Help Center"
        description="Find answers to common questions about GoRido outstation cab bookings, dynamic pricing, airport flight tracking, Razorpay payments, and cancellation refunds."
        schema={schema}
      />

      {/* Header Banner */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/10 via-light to-transparent py-16 md:py-20">
        <div className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto text-center">
          <MotionDiv initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="text-primary text-xs uppercase tracking-widest font-bold px-3 py-1 bg-primary/10 rounded-full">
              GoRido Help Center
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 mt-3">
              Frequently Asked <span className="text-primary">Questions</span>
            </h1>
            <p className="text-gray-600 mt-4 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
              Everything you need to know about our services, pricing engine, airport pickups, and payment policies.
            </p>

            {/* Search Input */}
            <div className="flex items-center bg-white px-4 mt-6 max-w-lg mx-auto h-12 rounded-2xl shadow-sm border border-borderColor">
              <img src={assets.search_icon} alt="" className="w-4 h-4 mr-3 opacity-60" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search FAQ (e.g. outstation, refund, flight delay, GST)..."
                className="w-full h-full outline-none text-gray-700 text-sm"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="text-xs text-gray-400 font-semibold cursor-pointer">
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
        className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto py-12 md:py-16"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-10 gap-y-12">
          {filteredGroups.map((group, groupIndex) => (
            <section key={group.title} className="bg-white rounded-3xl p-6 sm:p-8 border border-borderColor shadow-sm">
              <h2 className="text-lg font-bold text-gray-900 mb-6 flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-primary" />
                {group.title}
              </h2>
              <div className="space-y-3">
                {group.questions.map(([question, answer], questionIndex) => {
                  const id = `${groupIndex}-${questionIndex}`;
                  const isOpen = openQuestion === id;
                  return (
                    <div
                      key={question}
                      className={`border rounded-2xl transition duration-200 ${
                        isOpen ? 'border-primary/40 bg-primary/5 shadow-2xs' : 'border-borderColor/70 bg-light/30'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => toggleQuestion(id)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-4 px-4 py-3.5 text-left text-sm font-semibold text-gray-800 cursor-pointer"
                      >
                        <span>{question}</span>
                        <span
                          className={`text-primary text-xl font-bold transition-transform duration-200 ${
                            isOpen ? 'rotate-45 text-primary' : ''
                          }`}
                        >
                          +
                        </span>
                      </button>
                      {isOpen && (
                        <div className="px-4 pb-4 text-xs sm:text-sm leading-relaxed text-gray-600 border-t border-primary/10 pt-2">
                          {answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        {filteredGroups.length === 0 && (
          <div className="text-center py-16 bg-white rounded-3xl border border-borderColor p-8">
            <span className="text-3xl">❓</span>
            <p className="text-gray-600 font-bold mt-2">No matching questions found</p>
            <p className="text-xs text-gray-400 mt-1">Please try searching with different keywords or contact our support team.</p>
          </div>
        )}
      </MotionSection>

      {/* Support Banner CTA */}
      <MotionSection
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="px-6 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto pb-16"
      >
        <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-10 md:px-12 md:py-12 flex flex-col md:flex-row items-center justify-between gap-6 text-white shadow-xl">
          <div className="relative">
            <span className="text-white/80 text-xs font-bold uppercase tracking-wider">Still Need Assistance?</span>
            <h2 className="text-2xl sm:text-3xl font-bold mt-1">Our 24/7 support desk is here for you.</h2>
            <p className="text-white/80 text-sm mt-2">Get direct answers from our mobility coordinators in minutes.</p>
          </div>
          <Link
            to="/contact"
            className="relative shrink-0 px-8 py-3.5 rounded-xl bg-white text-primary hover:bg-gray-100 transition font-bold text-sm shadow"
          >
            Contact 24/7 Desk ➔
          </Link>
        </div>
      </MotionSection>
    </MotionMain>
  );
};

export default Faq;
