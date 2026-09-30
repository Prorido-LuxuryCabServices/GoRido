import React from 'react';
import SEO from '../components/SEO';

const CancellationRefund = () => {
  return (
    <main className="bg-light/30 min-h-screen py-16 px-6 md:px-16 lg:px-24 xl:px-32">
      <SEO
        title="Cancellation & Refund Policy"
        description="Understand GoRido's transparent booking cancellation rules, refund eligibility, Razorpay processing timelines, and no-show policies."
      />

      <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-borderColor shadow-sm">
        <span className="text-primary text-xs font-bold uppercase tracking-wider">Customer Assurance</span>
        <h1 className="text-3xl font-extrabold text-gray-900 mt-2">Cancellation & Refund Policy</h1>
        <p className="text-xs text-gray-400 mt-1">Last Updated: August 2026</p>

        <div className="mt-8 space-y-6 text-sm text-gray-700 leading-relaxed border-t border-borderColor/60 pt-6">
          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-2">1. Cancellation Timelines & Refund Matrix</h2>
            <div className="overflow-x-auto mt-3">
              <table className="w-full text-left text-xs sm:text-sm border-collapse border border-borderColor rounded-xl">
                <thead>
                  <tr className="bg-light text-gray-900 font-bold border-b border-borderColor">
                    <th className="p-3">Cancellation Window</th>
                    <th className="p-3">Refund Eligibility</th>
                    <th className="p-3">Cancellation Fee</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-borderColor/60 text-gray-700">
                  <tr>
                    <td className="p-3 font-semibold">&gt; 4 Hours Before Scheduled Pickup</td>
                    <td className="p-3 text-green-600 font-bold">100% Full Refund</td>
                    <td className="p-3">Zero (₹0)</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold">2 to 4 Hours Before Pickup</td>
                    <td className="p-3 text-amber-600 font-bold">80% Refund</td>
                    <td className="p-3">20% of Base Fare</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold">&lt; 2 Hours Before Pickup or Driver Dispatched</td>
                    <td className="p-3 text-red-600 font-bold">50% Refund</td>
                    <td className="p-3">50% of Booking Amount</td>
                  </tr>
                  <tr>
                    <td className="p-3 font-semibold">Passenger No-Show (After 45 Mins Airport / 30 Mins City)</td>
                    <td className="p-3 text-red-600 font-bold">No Refund</td>
                    <td className="p-3">100% Driver Standby Fee</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-2">2. Flight Delays & Missed Flights</h2>
            <p>
              For airport transfers, if your flight is delayed or rescheduled, GoRido automatically synchronizes with live airport radar. No cancellation fees apply for airline-induced delays provided your flight number was supplied at booking.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-2">3. Refund Processing Time (Razorpay SLA)</h2>
            <p>
              All approved refunds are initiated immediately by our automated system. Depending on your bank or card issuer, funds typically reflect in your account within <strong className="text-primary">5 to 7 business days</strong> via Razorpay.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-2">4. How to Request a Cancellation</h2>
            <p>
              You can cancel your booking directly from your <strong>My Bookings</strong> dashboard with a single click, or message us on <a href="https://api.whatsapp.com/send?phone=919873041678&text=Hi%20GoRido%2C%20I%20want%20to%20cancel%20my%20booking." target="_blank" rel="noopener noreferrer" className="text-primary font-semibold hover:underline">WhatsApp</a> (24x7) or email <span className="text-primary font-semibold">cs@gorido.in</span>.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
};

export default CancellationRefund;
