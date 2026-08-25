import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import toast from 'react-hot-toast';
import SEO from '../components/SEO';
import { useAppContext } from '../context/AppContext';

const MotionMain = motion.main;
const MotionSection = motion.section;
const MotionArticle = motion.article;

const contactCards = [
  { icon: '⌖', title: 'Headquarters', lines: ['#9, B7, Local Shopping Complex, D6', 'Sector D, Vasant Kunj, New Delhi 110070'] },
  { icon: '✉', title: 'Email Support', lines: ['rshekhar418@gmail.com', 'support@gorido.in'] },
  { icon: '☎', title: '24/7 Helpline', lines: ['+91 9108670001'] },
  { icon: '◷', title: 'Operational Hours', lines: ['Cabs: 24 Hours / 7 Days', 'Support Desk: Mon – Sun (24/7)'] },
];

const initialForm = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  serviceType: 'outstation_oneway',
  subject: '',
  message: ''
};

const Contact = () => {
  const { axios } = useAppContext();
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!form.firstName.trim() || !form.lastName.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      toast.error('Please complete all required fields');
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    setLoading(true);

    try {
      const { data } = await axios.post('/api/enquiry/create', form);
      if (data.success) {
        toast.success(data.message || 'Thanks for reaching out! Our team will get back to you shortly.');
        setForm(initialForm);
        navigate(`/thank-you?type=contact&ref=ENQ-${Math.random().toString(36).substring(2, 8).toUpperCase()}`);
      } else {
        toast.error(data.message || 'Failed to submit enquiry');
      }
    } catch (error) {
      toast.error(error.message || 'Network error occurred');
    } finally {
      setLoading(false);
    }
  };

  const updateField = (event) => {
    const { name, value } = event.target;
    setForm((currentForm) => ({ ...currentForm, [name]: value }));
  };

  const schema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "name": "Contact GoRido Support",
    "description": "Get in touch with GoRido customer support, outstation cab reservations, and corporate mobility inquiries."
  };

  return (
    <MotionMain initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }} className="bg-light/30 py-16 md:py-20">
      <SEO
        title="Contact Us & 24/7 Support Desk"
        description="Have questions regarding your GoRido car rental or need help booking an outstation cab? Contact our 24/7 customer support desk."
        schema={schema}
      />

      <div className="px-6 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto">
        <MotionSection
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <span className="text-primary font-bold tracking-wider uppercase text-xs">
            24/7 Customer Assistance
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-gray-900 mt-2">
            Let Us <span className="text-primary">Help You</span>
          </h1>
          <p className="text-gray-600 mt-4 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Have a question about a rental, customized corporate packages, or need instant booking assistance? Our dedicated mobility team is here for you 24 hours a day.
          </p>
        </MotionSection>

        {/* Contact Cards Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
          {contactCards.map((card, index) => (
            <MotionArticle
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="bg-white border border-borderColor/80 rounded-3xl p-6 text-center shadow-sm hover:shadow-md transition"
            >
              <span className="w-12 h-12 mx-auto rounded-2xl bg-primary/10 text-primary text-2xl flex items-center justify-center" aria-hidden="true">
                {card.icon}
              </span>
              <h2 className="text-base font-bold text-gray-900 mt-4">{card.title}</h2>
              <div className="text-gray-500 text-xs sm:text-sm leading-6 mt-2">
                {card.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </MotionArticle>
          ))}
        </section>

        {/* Enquiry Form */}
        <MotionSection
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto mt-16 bg-white border border-borderColor/80 rounded-3xl p-6 sm:p-10 shadow-lg"
        >
          <div className="text-center">
            <span className="text-primary font-bold uppercase text-xs tracking-wider">Send a Message</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-1">
              Get in <span className="text-primary">Touch</span>
            </h2>
            <p className="text-gray-500 text-sm mt-2">
              Fill out the form below and an assigned support agent will respond within 15 minutes.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">First Name *</label>
              <input
                name="firstName"
                value={form.firstName}
                onChange={updateField}
                placeholder="John"
                className="w-full px-4 py-3 rounded-xl border border-borderColor text-sm outline-none focus:border-primary"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Last Name *</label>
              <input
                name="lastName"
                value={form.lastName}
                onChange={updateField}
                placeholder="Doe"
                className="w-full px-4 py-3 rounded-xl border border-borderColor text-sm outline-none focus:border-primary"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Email Address *</label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={updateField}
                placeholder="john@example.com"
                className="w-full px-4 py-3 rounded-xl border border-borderColor text-sm outline-none focus:border-primary"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Mobile / Phone Number</label>
              <input
                name="phone"
                type="tel"
                value={form.phone}
                onChange={updateField}
                placeholder="+1 (555) 019-2834"
                className="w-full px-4 py-3 rounded-xl border border-borderColor text-sm outline-none focus:border-primary"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-gray-700 mb-1">Interested Service</label>
              <select
                name="serviceType"
                value={form.serviceType}
                onChange={updateField}
                className="w-full px-4 py-3 rounded-xl border border-borderColor text-sm outline-none focus:border-primary bg-white"
              >
                <option value="outstation_oneway">Outstation One-Way</option>
                <option value="outstation_roundtrip">Outstation Round-Trip</option>
                <option value="local_hourly">Hourly City Rental</option>
                <option value="airport_transfer">Airport Transfer</option>
                <option value="corporate">Corporate / Business Fleet</option>
                <option value="wedding">Weddings & Special Events</option>
                <option value="general">General Enquiry</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-gray-700 mb-1">Subject *</label>
              <input
                name="subject"
                value={form.subject}
                onChange={updateField}
                placeholder="e.g. Outstation quote from New York to Boston..."
                className="w-full px-4 py-3 rounded-xl border border-borderColor text-sm outline-none focus:border-primary"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-gray-700 mb-1">Your Message *</label>
              <textarea
                name="message"
                value={form.message}
                onChange={updateField}
                placeholder="Describe your travel requirements, dates, passenger count, or questions..."
                rows="5"
                className="w-full px-4 py-3 rounded-xl border border-borderColor text-sm outline-none focus:border-primary resize-y"
                required
              />
            </div>

            <div className="md:col-span-2 text-center mt-2">
              <button
                type="submit"
                disabled={loading}
                className="px-10 py-3.5 bg-primary hover:bg-primary-dull text-white rounded-xl font-bold text-sm transition shadow-md hover:shadow-lg cursor-pointer"
              >
                {loading ? 'Submitting Enquiry...' : 'Submit Enquiry ➔'}
              </button>
            </div>
          </form>
        </MotionSection>

        {/* Google Maps Location Section */}
        <MotionSection
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-16 bg-white border border-borderColor/80 rounded-3xl overflow-hidden shadow-lg"
        >
          <div className="p-6 sm:p-8 bg-light/40 border-b border-borderColor flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-primary text-xs font-bold uppercase tracking-wider">
                Visit Our Headquarters & Service Hubs
              </span>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mt-1">
                GoRido Mobility Hub
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                #9, B7, Local Shopping Complex, D6, Sector D, Vasant Kunj, New Delhi 110070
              </p>
            </div>

            <a
              href="https://maps.google.com/?q=Sector+D+Vasant+Kunj+New+Delhi"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-primary hover:bg-primary-dull text-white text-xs font-bold rounded-xl transition shadow-sm inline-flex items-center gap-1.5 self-start sm:self-auto"
            >
              <span>🗺️</span> Open in Google Maps ↗
            </a>
          </div>

          <div className="w-full h-80 sm:h-96 relative bg-gray-100">
            <iframe
              title="GoRido Headquarters Map"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              src="https://maps.google.com/maps?q=San+Francisco+Financial+District&t=&z=13&ie=UTF8&iwloc=&output=embed"
            />
          </div>
        </MotionSection>
      </div>
    </MotionMain>
  );
};

export default Contact;
