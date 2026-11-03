import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, FileText, AlertCircle, Clock, CalendarCheck, HelpCircle, PhoneCall, Mail } from 'lucide-react';
import SEO from '../components/SEO';

const TermsOfService = () => {
  return (
    <main className="bg-light/30 min-h-screen py-16 px-6 md:px-16 lg:px-24 xl:px-32">
      <SEO
        title="Terms of Service & Rental Agreement | GoRido"
        description="Comprehensive Terms of Service, rental agreement, booking policies, fare calculations, and cancellation & refund clauses for GoRido car rental and chauffeur services."
      />

      <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-borderColor shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full uppercase tracking-wider">
            Legal Agreement
          </span>
          <span className="text-xs text-gray-400">Effective Date: August 2026</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
          Terms of Service & Rental Agreement
        </h1>
        <p className="text-sm text-gray-500 mt-2 leading-relaxed">
          Please read these Terms of Service carefully before booking or utilizing any transportation, airport transfer, outstation chauffeur-driven cab, or local rental services through GoRido (accessible via gorido.in, mobile platforms, and our customer support desks).
        </p>

        <div className="mt-8 space-y-8 text-sm text-gray-700 leading-relaxed border-t border-borderColor/60 pt-6">

          {/* Section 1 */}
          <section id="section-1">
            <h2 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
              <span className="text-primary font-mono text-base">01.</span> Acceptance of Terms & Definitions
            </h2>
            <p className="mb-2">
              By accessing the GoRido website, booking a vehicle, making an advance payment, or accepting a trip confirmation, you (&quot;User&quot;, &quot;Customer&quot;, or &quot;Passenger&quot;) agree to be legally bound by these Terms of Service and all referenced policies.
            </p>
            <p>
              &quot;GoRido&quot;, &quot;Company&quot;, &quot;We&quot;, or &quot;Us&quot; refers to GoRido Car Rental Services, its parent entity, subsidiaries, and authorized platform operators. If you do not accept these terms in full, you must not use or book through this platform.
            </p>
          </section>

          {/* Section 2 */}
          <section id="section-2">
            <h2 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
              <span className="text-primary font-mono text-base">02.</span> Scope & Nature of Services
            </h2>
            <p className="mb-2">
              GoRido connects verified customers with top-tier, commercial-permit passenger vehicles across India. Services provided include:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-gray-600">
              <li><strong>Airport Transfers:</strong> Point-to-point pickups and drops connecting major Indian airports with city destinations, including flight tracking and terminal meet-and-greet.</li>
              <li><strong>Intercity Outstation Round Trips:</strong> Dedicated chauffeur-driven journeys between cities billed on a round-trip basis.</li>
              <li><strong>Hourly Local City Rentals:</strong> Flexible chauffeur-driven packages (e.g., 4 hrs/40 km, 8 hrs/80 km, 12 hrs/120 km) for urban meetings, sightseeing, and shopping.</li>
              <li><strong>Luxury Fleet & Special Occasions:</strong> Chauffeur services for weddings, delegations, corporate events, and VIP transport.</li>
            </ul>
          </section>

          {/* Section 3 */}
          <section id="section-3">
            <h2 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
              <span className="text-primary font-mono text-base">03.</span> Booking, Preauthorization & Payment Terms
            </h2>
            <p className="mb-2">
              Bookings can be initiated online via gorido.in, over our 24x7 phone desk, or through verified corporate agreements. A booking is confirmed only upon successful preauthorization or receipt of the required advance token amount.
            </p>
            <ul className="list-disc pl-5 space-y-1 text-gray-600">
              <li>All payments are processed securely through certified PCI-DSS compliant gateways (including Razorpay) supporting Credit/Debit Cards, UPI, Net Banking, and Corporate Wallets.</li>
              <li>Any remaining balance beyond the advance must be paid directly to the driver at the conclusion of the trip or settled via online payment link prior to trip completion.</li>
            </ul>
          </section>

          {/* Section 4 */}
          <section id="section-4">
            <h2 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
              <span className="text-primary font-mono text-base">04.</span> Outstation Booking Rules & Minimum Distance
            </h2>
            <ul className="list-disc pl-5 space-y-1 text-gray-600">
              <li><strong>Round-Trip Only:</strong> Unless explicitly confirmed under an exclusive one-way promotion, all outstation bookings are contracted on a round-trip basis. Distance is billed as double the one-way distance between origin and destination cities.</li>
              <li><strong>Calendar Day Billing:</strong> Outstation journeys are billed per calendar day (00:00 hrs to 23:59 hrs), subject to a standard minimum daily billing distance (typically 250 KM to 300 KM per calendar day depending on region and vehicle segment).</li>
              <li><strong>Garage-to-Garage Buffer:</strong> Every outstation booking includes a standardized 30 KM and 2 Hours buffer (15 KM and 1 Hour on each side) to cover the chauffeur's dispatch from and return to the operational base.</li>
            </ul>
          </section>

          {/* Section 5 */}
          <section id="section-5">
            <h2 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
              <span className="text-primary font-mono text-base">05.</span> Statutory Taxes, Tolls & Permits
            </h2>
            <p className="mb-2">
              Unless explicitly itemized as an &quot;All-Inclusive Package&quot; on your official GoRido booking receipt:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-gray-600">
              <li>National Highway FASTag tolls, state border passenger entry taxes, municipal parking fees, and airport entry levies are payable at actuals by the passenger.</li>
              <li>Driver night allowances apply for vehicle usage between 22:00 hrs and 06:00 hrs as specified during booking.</li>
            </ul>
          </section>

          {/* Section 6 */}
          <section id="section-6">
            <h2 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
              <span className="text-primary font-mono text-base">06.</span> Passenger Seating & Luggage Capacity
            </h2>
            <p>
              Vehicle seating and luggage limits are governed strictly by regional Motor Vehicles Act regulations. Passengers must not exceed the stated passenger capacity (including infants/children requiring dedicated seats). GoRido reserves the right to decline travel without refund if luggage or passenger count exceeds safe, legal limits.
            </p>
          </section>

          {/* Section 7 */}
          <section id="section-7">
            <h2 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
              <span className="text-primary font-mono text-base">07.</span> Code of Conduct & Safety
            </h2>
            <p>
              Smoking, alcohol consumption, consumption of illegal substances, and carriage of flammable, contraband, or hazardous goods are strictly prohibited in all GoRido vehicles. Drivers reserve the right to immediately terminate the trip and alert law enforcement in the event of unruly, abusive, or unlawful passenger conduct.
            </p>
          </section>

          {/* Section 8 */}
          <section id="section-8">
            <h2 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
              <span className="text-primary font-mono text-base">08.</span> Punctuality, Flight Delays & Standby Rules
            </h2>
            <p className="mb-2">
              GoRido tracks real-time flight statuses for all airport transfer bookings using provided flight numbers.
            </p>
            <ul className="list-disc pl-5 space-y-1 text-gray-600">
              <li>Complimentary airport waiting time is 45 minutes from actual flight touchdown. Beyond 45 minutes, standard hourly standby charges apply.</li>
              <li>For city and hotel pickups, complimentary waiting time is 15 minutes past the scheduled pickup time.</li>
            </ul>
          </section>

          {/* Section 9 */}
          <section id="section-9">
            <h2 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
              <span className="text-primary font-mono text-base">09.</span> Breakdown & Vehicle Replacement SLA
            </h2>
            <p>
              In the rare event of a mechanical malfunction or accident en route, GoRido will arrange a replacement vehicle in the shortest possible timeframe from our nearest hub. The fare will be adjusted for any uncompleted distance if a mutually acceptable replacement cannot be arranged.
            </p>
          </section>

          {/* Section 10 */}
          <section id="section-10">
            <h2 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
              <span className="text-primary font-mono text-base">10.</span> Third-Party Services & Chauffeurs
            </h2>
            <p>
              All chauffeurs operating under the GoRido network hold valid commercial transport badges, background verifications, and regional police clearances. Chauffeurs operate independently or under verified fleet partner agreements adhering to GoRido service standards.
            </p>
          </section>

          {/* Section 11 */}
          <section id="section-11">
            <h2 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
              <span className="text-primary font-mono text-base">11.</span> Privacy & Data Protection
            </h2>
            <p>
              Customer personal data (name, contact number, itinerary, payment records) is handled strictly according to our{' '}
              <Link to="/privacy-policy" className="text-primary font-semibold hover:underline">
                Privacy Policy
              </Link>. Contact information is shared with the assigned chauffeur strictly for trip coordination purposes.
            </p>
          </section>

          {/* Section 12 */}
          <section id="section-12">
            <h2 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
              <span className="text-primary font-mono text-base">12.</span> Intellectual Property
            </h2>
            <p>
              All content on gorido.in, including vehicle cutouts, route catalogs, pricing matrices, algorithms, brand logos, and interface designs, are the exclusive intellectual property of GoRido and protected under Indian copyright and trademark statutes.
            </p>
          </section>

          {/* Section 13 */}
          <section id="section-13">
            <h2 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
              <span className="text-primary font-mono text-base">13.</span> Limitation of Liability & Force Majeure
            </h2>
            <p>
              GoRido is not liable for indirect, incidental, or consequential damages resulting from force majeure circumstances, including but not limited to severe weather, natural disasters, national strikes, political road blockades, unexpected highway diversions, or civil unrest.
            </p>
          </section>

          {/* Section 14 */}
          <section id="section-14">
            <h2 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
              <span className="text-primary font-mono text-base">14.</span> Governing Law & Jurisdiction
            </h2>
            <p>
              These Terms and all contracts entered into with GoRido shall be construed and governed in accordance with the laws of India. Any legal disputes arising out of or in connection with these terms shall be subject to the exclusive jurisdiction of the competent courts in Hyderabad, Telangana.
            </p>
          </section>

          {/* SECTION 15: CANCELLATIONS & REFUNDS (THE FULL CLAUSE AS SPECIFIED) */}
          <section id="cancellations-refunds" className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-6 sm:p-8">
            <div className="flex items-center gap-2 mb-3">
              <AlertCircle className="text-amber-600 shrink-0" size={22} />
              <h2 className="text-xl font-extrabold text-gray-900">
                15. Cancellations & Refunds
              </h2>
            </div>
            <p className="text-xs text-amber-800 font-medium mb-4">
              Please note the strict timelines and terms governing booking cancellations and refund eligibility below:
            </p>

            <div className="space-y-4 text-gray-800 text-sm">
              <div className="pl-3 border-l-2 border-amber-400">
                <p>
                  <strong>a.</strong> The customer agrees and acknowledge the enclosed cancellation policy under any circumstances. The <strong>5% convenience charge</strong> would be deducted from the amount which has been booked for travel as preauthorization or advance. The cancellation can be done over the phone, email or whatsapp but not later than an <strong>24 hour</strong> of the scheduled pickup. All cancellation to be made against the booking confirmation provided at the time of booking the cab.
                </p>
              </div>

              <div className="pl-3 border-l-2 border-amber-400">
                <p>
                  <strong>b. Cancellations made over 72 hours</strong> with prior written confirmed intimation – <strong>0% cancellation fees</strong> is applicable and customer will be refunded the full rental price within <strong>72 working hours</strong> in their company wallet.
                </p>
              </div>

              <div className="pl-3 border-l-2 border-amber-400">
                <p>
                  <strong>c. Cancellations made less than 72 hours</strong> with prior written confirmed intimation – <strong>25% cancellation fees</strong> is applicable and customer will be refunded the <strong>75% rental price</strong> within 72 working hours in their company wallet.
                </p>
              </div>

              <div className="pl-3 border-l-2 border-amber-400">
                <p>
                  <strong>d. Cancellations made less than 48 hours</strong> with prior written confirmed intimation – <strong>50% cancellation fees</strong> is applicable and customer will be refunded the <strong>50% rental price</strong> within 72 working hours in their company wallet.
                </p>
              </div>

              <div className="pl-3 border-l-2 border-amber-400">
                <p>
                  <strong>e. Cancellations made less than 24 hours</strong> with prior written confirmed intimation – <strong>100% cancellation fees</strong> is applicable and customer will not be refunded on the rental price.
                </p>
              </div>

              <div className="pl-3 border-l-2 border-amber-400">
                <p>
                  <strong>f.</strong> The User will not receive any refund/s against the unutilized or ‘no show’ cab booking for any reasons within 24 hours from the hour of departure. Any applicable refunds would accordingly be processed as per the defined policies of GoRido. No refund would be payable for any requests made after the expiry of 24 hours as mentioned above and all unclaimed amounts for such booking shall be deemed to have been forfeited.
                </p>
              </div>

              <div className="pl-3 border-l-2 border-amber-400">
                <p>
                  <strong>g. Cancellations for reservations made during peak dates, festive periods, or public holidays are non-refundable under all circumstances.</strong> Changes in Day/Date/Time over a gap of 1 hour – <strong>Rs 250</strong> for each change being made to be intimated before the actual cab reporting time.
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-amber-200 flex flex-wrap items-center justify-between gap-4">
              <span className="text-xs text-amber-900 font-semibold">
                For detailed matrix, visit our dedicated policy page:
              </span>
              <Link
                to="/cancellation-refund"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-amber-600 text-white rounded-xl text-xs font-bold hover:bg-amber-700 transition"
              >
                View Cancellation & Refund Policy &rarr;
              </Link>
            </div>
          </section>

          {/* Section 16 */}
          <section id="section-16">
            <h2 className="text-lg font-bold text-gray-900 mb-2 flex items-center gap-2">
              <span className="text-primary font-mono text-base">16.</span> Customer Grievances & Contact Desk
            </h2>
            <p className="mb-3">
              For any questions regarding these Terms, trip disputes, or booking adjustments, reach our 24x7 Support & Concierge team:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-light rounded-xl border border-borderColor flex items-center gap-3">
                <PhoneCall className="text-primary shrink-0" size={18} />
                <div>
                  <p className="text-gray-500">24x7 Customer Support</p>
                  <a href="tel:+919873041678" className="font-bold text-gray-900 hover:text-primary transition">
                    +91 98730 41678
                  </a>
                </div>
              </div>
              <div className="p-3 bg-light rounded-xl border border-borderColor flex items-center gap-3">
                <Mail className="text-primary shrink-0" size={18} />
                <div>
                  <p className="text-gray-500">Customer Support & Grievance</p>
                  <a href="mailto:cs@gorido.in" className="font-bold text-gray-900 hover:text-primary transition">
                    cs@gorido.in
                  </a>
                </div>
              </div>
            </div>
          </section>

        </div>
      </div>
    </main>
  );
};

export default TermsOfService;
