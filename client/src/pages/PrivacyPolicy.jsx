import React from 'react';
import SEO from '../components/SEO';

const PrivacyPolicy = () => {
  return (
    <main className="bg-light/30 min-h-screen py-16 px-6 md:px-16 lg:px-24 xl:px-32">
      <SEO
        title="Privacy Policy & Data Security"
        description="Learn how GoRido collects, protects, and handles your personal information, booking records, and payment security."
      />

      <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-borderColor shadow-sm">
        <span className="text-primary text-xs font-bold uppercase tracking-wider">Legal Document</span>
        <h1 className="text-3xl font-extrabold text-gray-900 mt-2">Privacy Policy</h1>
        <p className="text-xs text-gray-400 mt-1">Last Updated: August 2026</p>

        <div className="mt-8 space-y-6 text-sm text-gray-700 leading-relaxed border-t border-borderColor/60 pt-6">
          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-2">1. Information We Collect</h2>
            <p>
              When you reserve a journey with GoRido, we collect personal information necessary to deliver exceptional mobility services. This includes your full name, email address, mobile contact number, pickup and drop-off coordinates, travel dates, and optional special travel requirements.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-2">2. How We Use Your Information</h2>
            <ul className="list-disc pl-5 space-y-1 text-gray-600">
              <li>To dispatch assigned vehicles and send live chauffeur GPS tracking links via SMS/Email.</li>
              <li>To compute dynamic fares, process secure payments, and issue official GST Tax Invoices.</li>
              <li>To provide customer support and emergency roadside assistance.</li>
              <li>To prevent fraudulent bookings and ensure driver and passenger safety.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-2">3. Payment & Data Security</h2>
            <p>
              All online payment transactions are processed through Razorpay using industry-standard 256-bit SSL encryption. GoRido does not store your raw credit/debit card numbers or bank account credentials on our internal servers.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-2">4. Information Sharing & Third Parties</h2>
            <p>
              We only share relevant contact and route details with your assigned driver solely for the purpose of completing your trip. We do not sell, rent, or trade your personal information to third-party advertisers.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-gray-900 mb-2">5. Your Data Rights & Contact</h2>
            <p>
              You may review, update, or request the deletion of your account and booking history at any time by contacting our Data Protection Officer at <span className="text-primary font-semibold">privacy@gorido.com</span>.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
};

export default PrivacyPolicy;
