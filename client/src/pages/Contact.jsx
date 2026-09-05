import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import toast from 'react-hot-toast';
import {
  MapPin,
  Mail,
  PhoneCall,
  Clock,
  Send,
  Sparkles,
  Headphones,
  CheckCircle2,
  ExternalLink,
  ShieldCheck,
  Building
} from 'lucide-react';
import SEO from '../components/SEO';
import { useAppContext } from '../context/AppContext';

const MotionMain = motion.main;
const MotionSection = motion.section;
const MotionDiv = motion.div;
const MotionArticle = motion.article;

const contactCards = [
  {
    icon: MapPin,
    title: 'Headquarters',
    lines: ['A202 Maxvel Residency, Sahastradhara Road', 'Dehradun, Uttarakhand 248001'],
    accent: 'from-blue-500/10 to-indigo-500/10 text-blue-600 border-blue-200'
  },
  {
    icon: Mail,
    title: 'Email Support',
    lines: ['cs@gorido.in', 'support@gorido.in'],
    accent: 'from-emerald-500/10 to-teal-500/10 text-emerald-600 border-emerald-200'
  },
  {
    icon: PhoneCall,
    title: '24/7 Helpline',
    lines: ['+91 9873041678', 'Toll-Free Available 24/7'],
    accent: 'from-amber-500/10 to-orange-500/10 text-amber-600 border-amber-200'
  },
  {
    icon: Clock,
    title: 'Operational Hours',
    lines: ['Cab Dispatches: 24/7/365', 'Coordination Desk: Always On'],
    accent: 'from-purple-500/10 to-indigo-500/10 text-purple-600 border-purple-200'
  },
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
    <MotionMain initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.45 }} className="bg-slate-50/50">
      <SEO
        title="Contact Us & 24/7 Support Desk"
        description="Have questions regarding your GoRido car rental or need help booking an outstation cab? Contact our 24/7 customer support desk."
        schema={schema}
      />

      {/* Hero Header - Clean Light Theme */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50/50 text-slate-900 py-16 md:py-24 border-b border-borderColor/60">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-primary/5 blur-3xl rounded-full pointer-events-none" />

        <div className="relative px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto text-center">
          <MotionDiv initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-flex items-center gap-2 text-primary text-xs uppercase tracking-widest font-bold px-3.5 py-1.5 bg-blue-50 border border-blue-100 rounded-full">
              <Headphones size={14} className="text-emerald-500" />
              24/7 Customer Assistance & Helpdesk
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 mt-4 tracking-tight">
              Let Us <span className="text-[#1D61F2]">Help You</span>
            </h1>
            <p className="text-slate-600 mt-3 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
              Have a question about an outstation rental, customized corporate fleet, or need urgent dispatch assistance? Our mobility coordinators are on duty 24/7.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 mt-6 text-xs text-slate-600 font-medium">
              <span className="flex items-center gap-1.5 bg-white border border-slate-200 px-3 py-1.5 rounded-full shadow-xs">
                <CheckCircle2 size={13} className="text-emerald-500" /> Average Response: 15 Mins
              </span>
              <span className="flex items-center gap-1.5 bg-white border border-slate-200 px-3 py-1.5 rounded-full shadow-xs">
                <CheckCircle2 size={13} className="text-emerald-500" /> Direct Phone Assistance
              </span>
              <span className="flex items-center gap-1.5 bg-white border border-slate-200 px-3 py-1.5 rounded-full shadow-xs">
                <CheckCircle2 size={13} className="text-emerald-500" /> Pan-India Coverage
              </span>
            </div>
          </MotionDiv>
        </div>
      </section>

      <div className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto py-14 sm:py-20">
        {/* Contact Cards Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {contactCards.map((card, index) => {
            const CardIcon = card.icon;
            return (
              <MotionArticle
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                className="bg-white border border-slate-200/80 rounded-3xl p-6 text-center shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col items-center group"
              >
                <div className={`w-13 h-13 rounded-2xl bg-gradient-to-br flex items-center justify-center border shadow-xs group-hover:scale-110 transition-transform ${card.accent}`}>
                  <CardIcon size={22} />
                </div>
                <h2 className="text-base font-extrabold text-gray-900 mt-4">{card.title}</h2>
                <div className="text-gray-500 text-xs sm:text-sm leading-relaxed mt-2">
                  {card.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </MotionArticle>
            );
          })}
        </section>

        {/* Split Layout: Contact Form & Value Highlights */}
        <div id="contact-form" className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-8 mt-16 items-stretch">
          {/* Left Light Info Panel */}
          <div className="lg:col-span-4 bg-gradient-to-br from-blue-50/80 via-white to-slate-50 text-slate-900 rounded-3xl p-8 sm:p-10 border border-slate-200/80 shadow-md flex flex-col justify-between relative overflow-hidden">
            <div className="relative">
              <span className="text-primary text-xs font-bold uppercase tracking-wider px-3 py-1 bg-blue-50 rounded-full border border-blue-100">
                Direct Contact
              </span>
              <h3 className="text-2xl font-extrabold mt-4 tracking-tight text-slate-900">
                Need urgent cab booking assistance?
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm mt-3 leading-relaxed">
                If your trip is within the next 4 hours or you require immediate flight coordination, reach us directly via telephone.
              </p>

              <div className="mt-8 space-y-4 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-blue-100 text-primary flex items-center justify-center shrink-0">
                    <PhoneCall size={16} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Direct Dispatch Line</p>
                    <a href="tel:+919873041678" className="text-primary hover:underline font-semibold">
                      +91 9873041678
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                    <ShieldCheck size={16} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Instant Confirmation</p>
                    <p className="text-slate-500 text-xs">Driver details dispatched 2 hrs before pickup</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
                    <Building size={16} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-900">Corporate Inquiries</p>
                    <p className="text-slate-500 text-xs">Monthly billing & dedicated account managers</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative mt-8 pt-6 border-t border-slate-200">
              <p className="text-[11px] text-slate-500">
                GoRido guarantees 100% data privacy. Your contact info is never shared with third-party telemarketers.
              </p>
            </div>
          </div>

          {/* Right Form Panel */}
          <MotionSection
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-8 bg-white border border-slate-200/90 rounded-3xl p-6 sm:p-10 shadow-lg"
          >
            <div>
              <span className="text-primary font-bold uppercase text-xs tracking-wider">
                Send an Enquiry
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
                Tell Us About Your Journey
              </h2>
              <p className="text-gray-500 text-sm mt-1">
                Fill out the details below and an assigned mobility specialist will respond promptly.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">First Name *</label>
                <input
                  name="firstName"
                  value={form.firstName}
                  onChange={updateField}
                  placeholder="John"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Last Name *</label>
                <input
                  name="lastName"
                  value={form.lastName}
                  onChange={updateField}
                  placeholder="Doe"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Email Address *</label>
                <input
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={updateField}
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">Mobile / Phone Number</label>
                <input
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={updateField}
                  placeholder="+91 98765 43210"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-700 mb-1">Interested Service</label>
                <select
                  name="serviceType"
                  value={form.serviceType}
                  onChange={updateField}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 bg-white transition"
                >
                  <option value="outstation_oneway">Outstation One-Way Cab</option>
                  <option value="outstation_roundtrip">Outstation Round-Trip</option>
                  <option value="local_hourly">Hourly City Rental</option>
                  <option value="airport_transfer">Airport Transfer (Pick / Drop)</option>
                  <option value="corporate">Corporate / Business Mobility</option>
                  <option value="wedding">Weddings & Luxury Fleet</option>
                  <option value="general">General Enquiry</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-700 mb-1">Subject *</label>
                <input
                  name="subject"
                  value={form.subject}
                  onChange={updateField}
                  placeholder="e.g. Outstation cab quote from Delhi to Dehradun..."
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-700 mb-1">Your Message *</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={updateField}
                  placeholder="Describe your travel dates, passenger count, luggage requirements, or specific requests..."
                  rows="4"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 resize-y transition"
                  required
                />
              </div>

              <div className="md:col-span-2 mt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto px-10 py-3.5 bg-primary hover:bg-primary-dull text-white rounded-xl font-bold text-sm transition shadow-lg shadow-primary/30 cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <Send size={15} />
                  <span>{loading ? 'Submitting Enquiry...' : 'Submit Enquiry ➔'}</span>
                </button>
              </div>
            </form>
          </MotionSection>
        </div>

        {/* Google Maps Location Section */}
        <MotionSection
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-16 bg-white border border-slate-200/90 rounded-3xl overflow-hidden shadow-lg"
        >
          <div className="p-6 sm:p-8 bg-slate-50/70 border-b border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-primary text-xs font-bold uppercase tracking-wider">
                Visit Our Headquarters & Service Hubs
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900 mt-1">
                GoRido Mobility Hub
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                A202 Maxvel Residency, Sahastradhara Road, Dehradun, Uttarakhand 248001
              </p>
            </div>

            <a
              href="https://maps.google.com/?q=Sahastradhara+Road+Dehradun"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 bg-primary hover:bg-primary-dull text-white text-xs font-bold rounded-xl transition shadow-md inline-flex items-center gap-1.5 self-start sm:self-auto"
            >
              <ExternalLink size={14} />
              <span>Open in Google Maps</span>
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
              src="https://maps.google.com/maps?q=Sahastradhara+Road+Dehradun&t=&z=13&ie=UTF8&iwloc=&output=embed"
            />
          </div>
        </MotionSection>
      </div>
    </MotionMain>
  );
};

export default Contact;
