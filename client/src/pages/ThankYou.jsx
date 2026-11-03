import React, { useMemo } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import SEO from '../components/SEO';
import { assets } from '../assets/assets';

const ThankYou = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const type = searchParams.get('type') || 'contact';
  const customId = searchParams.get('ref') || `GR-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;

  const info = useMemo(() => {
    switch (type) {
      case 'career':
        return {
          title: 'Application Received!',
          subtitle: 'Thank you for your interest in joining the GoRido team.',
          description:
            'Our talent acquisition desk will review your profile, experience, and background. Shortlisted candidates will be contacted within 48–72 business hours.',
          badge: 'Talent Acquisition',
          steps: [
            { title: 'Resume Review', desc: 'Our hiring managers evaluate your background and role fit.' },
            { title: 'Initial Screening', desc: 'Brief conversation to align on expectations and experience.' },
            { title: 'Technical / Leadership Round', desc: 'Deep dive with team leads and founders.' },
          ],
        };
      case 'partner':
      case 'owner':
        return {
          title: 'Partner Application Received!',
          subtitle: 'Thank you for your interest in joining the GoRido Fleet Network.',
          description:
            'Our vendor onboarding team will review your fleet profile and reach out within 24 hours to finalize verification and onboarding documentation.',
          badge: 'Vendor Onboarding',
          steps: [
            { title: 'Profile Review', desc: 'Fleet eligibility and document verification initiated.' },
            { title: 'Telephonic Callback', desc: 'Our onboarding officer will contact you within 24 business hours.' },
            { title: 'Portal Activation', desc: 'Receive your GoRido Fleet Owner dashboard login credentials.' },
          ],
        };
      case 'booking':
        return {
          title: 'Trip Enquiry Confirmed!',
          subtitle: 'Your custom ride reservation request is in process.',
          description:
            'Our dispatch desk is assigning the nearest clean cab and driver. You will receive booking confirmation and driver details shortly via SMS and WhatsApp.',
          badge: 'Reservation Desk',
          steps: [
            { title: 'Fare & Route Locking', desc: 'Your fare is locked once you confirm your reservation.' },
            { title: 'Driver Dispatch', desc: 'Driver & car number shared 1 hour before the trip.' },
            { title: 'Doorstep Pickup', desc: 'Driver arrives promptly at your scheduled time.' },
          ],
        };
      case 'contact':
      default:
        return {
          title: 'Thank You for Reaching Out!',
          subtitle: 'We have received your enquiry and our team is on it.',
          description:
            'A dedicated GoRido customer specialist will review your request and get in touch with you shortly. For immediate help, message us on WhatsApp (24x7).',
          badge: 'Customer Support',
          steps: [
            { title: 'Enquiry Assigned', desc: 'Your ticket has been prioritized to our travel desk.' },
            { title: 'Executive Follow-up', desc: 'Expect a response within 15-30 minutes during business hours.' },
            { title: 'Instant Support', desc: 'Message us on WhatsApp anytime for urgent bookings.' },
          ],
        };
    }
  }, [type]);

  return (
    <main className="min-h-[85vh] bg-light/30 px-6 py-12 md:py-20 flex items-center justify-center">
      <SEO
        title={`${info.title} | GoRido`}
        description={info.description}
        noindex={true}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="max-w-3xl w-full bg-white rounded-3xl border border-borderColor/80 p-8 sm:p-12 shadow-xl relative overflow-hidden"
      >
        {/* Decorative background glow */}
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-green-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Success Icon */}
        <div className="flex flex-col items-center text-center">
          <div className="w-20 h-20 rounded-full bg-green-100 border-4 border-green-200 flex items-center justify-center text-3xl text-green-600 shadow-inner mb-6">
            ✓
          </div>

          <span className="text-primary text-xs font-extrabold uppercase tracking-widest px-3.5 py-1 bg-primary/10 rounded-full">
            {info.badge}
          </span>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-4 tracking-tight">
            {info.title}
          </h1>

          <p className="text-base sm:text-lg font-medium text-gray-700 mt-2">
            {info.subtitle}
          </p>

          <p className="text-xs sm:text-sm text-gray-500 max-w-xl mt-3 leading-relaxed">
            {info.description}
          </p>

          {/* Reference ID Pill */}
          <div className="mt-6 inline-flex items-center gap-2 bg-light px-4 py-2 rounded-xl border border-borderColor text-xs">
            <span className="text-gray-500 font-medium">Reference Ticket:</span>
            <span className="font-mono font-bold text-gray-900">{customId}</span>
          </div>
        </div>

        {/* Next Steps Timeline */}
        <div className="mt-10 pt-8 border-t border-borderColor/70">
          <h2 className="text-xs font-bold text-gray-900 uppercase tracking-wider mb-6 text-center sm:text-left">
            What Happens Next?
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {info.steps.map((step, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-light/50 border border-borderColor/60 flex flex-col justify-between"
              >
                <div>
                  <span className="w-6 h-6 rounded-full bg-primary text-white text-xs font-bold flex items-center justify-center mb-3">
                    {idx + 1}
                  </span>
                  <h3 className="text-xs font-bold text-gray-900">{step.title}</h3>
                  <p className="text-[11px] text-gray-500 mt-1 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Contact & Action Buttons */}
        <div className="mt-10 pt-6 border-t border-borderColor/70 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-gray-500 text-center sm:text-left">
            <span>Need urgent help? </span>
            <a href="https://api.whatsapp.com/send?phone=919873041678&text=Hi%20GoRido%2C%20I%20need%20help%20with%20a%20cab%20booking." target="_blank" rel="noopener noreferrer" className="font-bold text-primary hover:underline">
              Message us on WhatsApp (24x7)
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto justify-center">
            <Link
              to="/cars"
              className="px-5 py-2.5 rounded-xl border border-borderColor hover:border-primary text-gray-700 hover:text-primary text-xs font-semibold transition"
            >
              Browse Fleet
            </Link>
            <Link
              to="/"
              className="px-6 py-2.5 rounded-xl bg-primary hover:bg-primary-dull text-white text-xs font-bold transition shadow-md"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </motion.div>
    </main>
  );
};

export default ThankYou;
