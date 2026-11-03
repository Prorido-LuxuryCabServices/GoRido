import React from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, Clock, ShieldCheck, Wallet, CalendarCheck, PhoneCall, Mail } from 'lucide-react';
import SEO from '../components/SEO';

const CancellationRefund = () => {
  return (
    <main className="bg-light/30 min-h-screen py-16 px-6 md:px-16 lg:px-24 xl:px-32">
      <SEO
        title="Cancellation & Refund Policy | GoRido"
        description="Understand GoRido's clear and transparent booking cancellation rules, wallet refund timelines, 72h/48h/24h refund tiers, and reschedule policies."
      />

      <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-borderColor shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full uppercase tracking-wider">
            Customer Assurance
          </span>
          <span className="text-xs text-gray-400">Effective Date: August 2026</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
          Cancellation & Refund Policy
        </h1>
        <p className="text-sm text-gray-500 mt-2 leading-relaxed">
          At GoRido, we maintain complete transparency in our pricing, advance preauthorizations, and trip cancellations. Please review our comprehensive cancellation and refund schedule below.
        </p>

        <div className="mt-8 space-y-8 text-sm text-gray-700 leading-relaxed border-t border-borderColor/60 pt-6">

          {/* Section 1: Cancellation Matrix */}
          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
              <span className="text-primary font-mono text-base">01.</span> Cancellation Timelines & Refund Schedule
            </h2>
            <p className="text-gray-600 mb-4">
              All cancellations must be intimated in writing over phone, email, or WhatsApp against the official booking confirmation number provided at the time of reserving the cab.
            </p>

            <div className="overflow-x-auto rounded-2xl border border-borderColor shadow-sm">
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="bg-light text-gray-900 font-bold border-b border-borderColor">
                    <th className="p-3.5">Cancellation Window</th>
                    <th className="p-3.5">Cancellation Fee</th>
                    <th className="p-3.5">Refund to Company Wallet</th>
                    <th className="p-3.5">Processing SLA</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-borderColor/60 text-gray-700">
                  <tr className="hover:bg-slate-50/60 transition">
                    <td className="p-3.5 font-semibold text-gray-900">&gt; 72 Hours Prior to Scheduled Pickup</td>
                    <td className="p-3.5 text-emerald-600 font-bold">0% (Zero Fee)</td>
                    <td className="p-3.5 text-emerald-600 font-bold">100% of Rental Price</td>
                    <td className="p-3.5 text-gray-500">Within 72 Working Hours</td>
                  </tr>
                  <tr className="hover:bg-slate-50/60 transition">
                    <td className="p-3.5 font-semibold text-gray-900">48 to 72 Hours Prior to Pickup</td>
                    <td className="p-3.5 text-amber-600 font-bold">25% Cancellation Fee</td>
                    <td className="p-3.5 text-amber-600 font-bold">75% of Rental Price</td>
                    <td className="p-3.5 text-gray-500">Within 72 Working Hours</td>
                  </tr>
                  <tr className="hover:bg-slate-50/60 transition">
                    <td className="p-3.5 font-semibold text-gray-900">24 to 48 Hours Prior to Pickup</td>
                    <td className="p-3.5 text-amber-700 font-bold">50% Cancellation Fee</td>
                    <td className="p-3.5 text-amber-700 font-bold">50% of Rental Price</td>
                    <td className="p-3.5 text-gray-500">Within 72 Working Hours</td>
                  </tr>
                  <tr className="hover:bg-slate-50/60 transition bg-red-50/30">
                    <td className="p-3.5 font-semibold text-gray-900">&lt; 24 Hours Prior to Pickup</td>
                    <td className="p-3.5 text-red-600 font-bold">100% Cancellation Fee</td>
                    <td className="p-3.5 text-red-600 font-bold">No Refund (0%)</td>
                    <td className="p-3.5 text-gray-400">N/A</td>
                  </tr>
                  <tr className="hover:bg-slate-50/60 transition bg-red-50/30">
                    <td className="p-3.5 font-semibold text-gray-900">Unutilized / Passenger &apos;No Show&apos; (&lt; 24h)</td>
                    <td className="p-3.5 text-red-600 font-bold">100% Forfeiture</td>
                    <td className="p-3.5 text-red-600 font-bold">No Refund (0%)</td>
                    <td className="p-3.5 text-gray-400">N/A</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-3 p-3 bg-slate-50 rounded-xl border border-borderColor text-xs text-gray-600 flex items-start gap-2">
              <AlertCircle size={16} className="text-amber-600 shrink-0 mt-0.5" />
              <span>
                <strong>Convenience Fee Note:</strong> A standard <strong>5% convenience charge</strong> is deducted from the preauthorization / advance booking amount under all circumstances to cover banking payment gateway and administrative handling costs.
              </span>
            </div>
          </section>

          {/* Section 2: Reschedule Policy */}
          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
              <span className="text-primary font-mono text-base">02.</span> Date, Time & Itinerary Modifications
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-600">
              <li>
                <strong>Changes Over a Gap of 1 Hour:</strong> Any changes in Day, Date, or Time over a gap of 1 hour from the originally confirmed schedule incur a nominal fee of <strong>Rs 250</strong> per change. All rescheduling requests must be intimated before the actual cab reporting time.
              </li>
              <li>
                <strong>Subject to Vehicle Availability:</strong> Rescheduling is subject to chauffeur and fleet category availability in the departure city.
              </li>
            </ul>
          </section>

          {/* Section 3: Peak Dates & Festive Periods */}
          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
              <span className="text-primary font-mono text-base">03.</span> Peak Dates, Festive Periods & Public Holidays
            </h2>
            <p className="text-gray-600">
              Cancellations for reservations made during peak demand dates, festive periods (e.g., Diwali, New Year, Dussehra, Pongal), major regional holidays, or national public holidays are <strong>non-refundable under all circumstances</strong> due to advance chauffeur and fleet hold reservations.
            </p>
          </section>

          {/* Section 4: Refund Mode & Company Wallet SLA */}
          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
              <span className="text-primary font-mono text-base">04.</span> Refund Processing & Company Wallet
            </h2>
            <ul className="list-disc pl-5 space-y-2 text-gray-600">
              <li>
                <strong>Company Wallet Credit:</strong> Eligible refunds are credited directly to your GoRido Company Wallet within <strong>72 working hours</strong> of confirmed cancellation, which can be instantly redeemed against any future GoRido booking across India with zero expiry.
              </li>
              <li>
                <strong>Bank Account / Card Reversal:</strong> If you explicitly opt for refund to original payment source (via Razorpay), bank settlements typically reflect within <strong>5 to 7 business days</strong> subject to your bank&apos;s processing cycles.
              </li>
              <li>
                <strong>Unclaimed Requests:</strong> No refund requests are payable after the expiry of 24 hours from the scheduled departure time; all unclaimed balances shall be deemed forfeited.
              </li>
            </ul>
          </section>

          {/* Section 5: How to Cancel */}
          <section className="bg-light p-6 rounded-2xl border border-borderColor">
            <h2 className="text-base font-bold text-gray-900 mb-3 flex items-center gap-2">
              <Clock className="text-primary shrink-0" size={18} />
              How to Submit a Cancellation Request
            </h2>
            <p className="text-xs text-gray-600 mb-4">
              To cancel or reschedule, please provide your <strong>Booking Confirmation ID</strong> via any of the following channels:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <a
                href="https://api.whatsapp.com/send?phone=919873041678&text=Hi%20GoRido%2C%20I%20want%20to%20cancel%20my%20booking."
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white rounded-xl border border-borderColor hover:border-emerald-500 hover:shadow-sm transition flex flex-col justify-between"
              >
                <span className="font-bold text-emerald-700">WhatsApp (24x7)</span>
                <span className="text-gray-500 mt-1">+91 98730 41678</span>
              </a>

              <a
                href="mailto:cs@gorido.in"
                className="p-3 bg-white rounded-xl border border-borderColor hover:border-primary hover:shadow-sm transition flex flex-col justify-between"
              >
                <span className="font-bold text-primary">Email Desk</span>
                <span className="text-gray-500 mt-1">cs@gorido.in</span>
              </a>

              <Link
                to="/my-bookings"
                className="p-3 bg-white rounded-xl border border-borderColor hover:border-primary hover:shadow-sm transition flex flex-col justify-between"
              >
                <span className="font-bold text-gray-900">My Bookings</span>
                <span className="text-gray-500 mt-1">Manage Dashboard &rarr;</span>
              </Link>
            </div>
          </section>

          <div className="pt-4 border-t border-borderColor/60 flex items-center justify-between text-xs text-gray-500">
            <span>Also read our complete terms and driver policies:</span>
            <Link to="/terms-of-service" className="text-primary font-bold hover:underline">
              Terms of Service &rarr;
            </Link>
          </div>

        </div>
      </div>
    </main>
  );
};

export default CancellationRefund;
