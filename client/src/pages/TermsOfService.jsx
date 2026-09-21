import React from 'react';
import SEO from '../components/SEO';

const TermsOfService = () => {
  return (
    <main className="bg-light/30 min-h-screen py-16 px-6 md:px-16 lg:px-24 xl:px-32">
      <SEO
        title="Terms of Service & Rental Agreement"
        description="Review the terms, driver policies, luggage restrictions, and customer responsibilities for renting with GoRido."
      />

      <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-borderColor shadow-sm">
        <span className="text-primary text-xs font-bold uppercase tracking-wider">Legal Document</span>
        <h1 className="text-3xl font-extrabold text-gray-900 mt-2">Terms of Service</h1>
        <p className="text-xs text-gray-400 mt-1">Last Updated: August 2026</p>

        <div className="mt-8 space-y-6 text-sm text-gray-700 leading-relaxed border-t border-borderColor/60 pt-6">
          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-2">1. Acceptance of Terms</h2>
            <p>
              By accessing the GoRido web application, booking an outstation cab, airport taxi, or hourly city rental, you agree to be bound by these Terms of Service and all applicable national and local transportation laws.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-2">2. Booking & Dynamic Fare Rules</h2>
            <ul className="list-disc pl-5 space-y-1 text-gray-600">
              <li><strong>Outstation (Round-Trip Only):</strong> GoRido does not offer one-way outstation bookings. All outstation trips are round-trip: distance is billed as double the one-way distance, subject to a minimum billing distance per calendar day.</li>
              <li><strong>Garage-to-Garage Buffer:</strong> Every outstation booking includes an additional 30 KM and 2 hours (15 KM / 1 hour on each side) for the vehicle's pickup and drop journey, included in your fare.</li>
              <li><strong>Hourly City Packages:</strong> Extra kilometers and hours beyond the chosen package duration will be charged at statutory rates displayed during booking.</li>
              <li><strong>Tolls and Parking:</strong> State border permits, toll booth charges, and airport parking fees must be paid directly or as itemized on your booking summary.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-2">3. User Responsibilities & Code of Conduct</h2>
            <p>
              Passengers must adhere to standard safety guidelines, wear seatbelts, and treat chauffeurs with dignity and respect. Smoking, illegal substances, and hazardous materials are strictly prohibited inside all GoRido vehicles.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-2">4. Luggage & Seating Capacity</h2>
            <p>
              Vehicle seating and luggage capacities are strictly regulated by regional transport authorities. Passengers must not exceed the vehicle capacity specified on the booking confirmation.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-2">5. Limitation of Liability</h2>
            <p>
              While GoRido maintains the highest standards of punctuality and vehicle maintenance, we are not liable for unavoidable delays caused by adverse weather, road closures, or traffic congestion beyond reasonable control.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
};

export default TermsOfService;
