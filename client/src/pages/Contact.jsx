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
import { ScrollBlurReveal, BlurRevealItem } from '../components/animations/ScrollBlurReveal';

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
const MotionArticle = ({ children, className = '', style = {}, delay = 0, yOffset = 20, blur = '10px', ...props }) => (
  <ScrollBlurReveal as="article" className={className} style={style} delay={delay} yOffset={yOffset} blur={blur} {...props}>
    {children}
  </ScrollBlurReveal>
);

const contactCards = [
  {
    icon: MapPin,
    title: 'Headquarters',
    lines: ['A202 Maxvel Residency, Sahastradhara Road', 'Dehradun, Uttarakhand 248001'],
    accent: 'from-blue-500/10 to-indigo-500/10 text-blue-600 border-blue-200',
    glow: 'from-blue-500/20 to-indigo-500/10'
  },
  {
    icon: Mail,
    title: 'Email Support',
    lines: ['cs@gorido.in', 'support@gorido.in'],
    accent: 'from-emerald-500/10 to-teal-500/10 text-emerald-600 border-emerald-200',
    glow: 'from-emerald-500/20 to-teal-500/10'
  },
  {
    icon: PhoneCall,
    title: '24/7 Helpline',
    lines: ['+91 9873041678', 'Toll-Free Available 24/7'],
    accent: 'from-amber-500/10 to-orange-500/10 text-amber-600 border-amber-200',
    glow: 'from-amber-500/20 to-orange-500/10'
  },
  {
    icon: Clock,
    title: 'Operational Hours',
    lines: ['Cab Dispatches: 24/7/365', 'Coordination Desk: Always On'],
    accent: 'from-purple-500/10 to-indigo-500/10 text-purple-600 border-purple-200',
    glow: 'from-purple-500/20 to-indigo-500/10'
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

      {/* Hero Header - Thematic Communication & 24/7 Connectivity Patterns */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50/70 text-slate-900 py-16 md:py-24 border-b border-borderColor/60">
        {/* Glowing Ambient Backdrop Orbs */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[340px] bg-gradient-to-tr from-primary/10 via-blue-400/10 to-indigo-500/10 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute -top-24 right-10 w-96 h-96 bg-primary/5 blur-3xl rounded-full pointer-events-none" />
        <div className="absolute -bottom-20 left-10 w-80 h-80 bg-emerald-500/5 blur-3xl rounded-full pointer-events-none" />

        {/* GPS Coordinate & Crosshair Navigation Grid Pattern */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.06]"
          style={{
            backgroundImage: `
              linear-gradient(to right, #1D61F2 1px, transparent 1px),
              linear-gradient(to bottom, #1D61F2 1px, transparent 1px)
            `,
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(ellipse 75% 65% at 50% 50%, black 30%, transparent 80%)',
            WebkitMaskImage: 'radial-gradient(ellipse 75% 65% at 50% 50%, black 30%, transparent 80%)'
          }}
        />

        {/* Thematic Concentric Communication & Radar Signal Waves */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] pointer-events-none opacity-[0.12]">
          <svg viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
            <circle cx="300" cy="300" r="100" stroke="#1D61F2" strokeWidth="1.2" strokeDasharray="4 4" />
            <circle cx="300" cy="300" r="170" stroke="#1D61F2" strokeWidth="1" />
            <circle cx="300" cy="300" r="240" stroke="#1D61F2" strokeWidth="1" strokeDasharray="6 6" />
            <circle cx="300" cy="300" r="295" stroke="#1D61F2" strokeWidth="0.8" opacity="0.6" />
            {/* Crosshair axis lines */}
            <line x1="300" y1="20" x2="300" y2="580" stroke="#1D61F2" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.4" />
            <line x1="20" y1="300" x2="580" y2="300" stroke="#1D61F2" strokeWidth="0.8" strokeDasharray="3 3" opacity="0.4" />
          </svg>
        </div>

        <div className="relative px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto text-center">
          <MotionDiv initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            <span className="inline-flex items-center gap-2 text-primary text-xs uppercase tracking-widest font-bold px-3.5 py-1.5 bg-blue-50/90 border border-blue-200/80 rounded-full shadow-xs backdrop-blur-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <Headphones size={14} className="text-primary" />
              24/7 Customer Assistance & Helpdesk
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 mt-4 tracking-tight">
              Let Us <span className="text-[#1D61F2]">Help You</span>
            </h1>
            <p className="text-slate-600 mt-3 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
              Have a question about an outstation rental, customized corporate fleet, or need urgent dispatch assistance? Our mobility coordinators are on duty 24/7.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 mt-6 text-xs text-slate-600 font-medium">
              <span className="flex items-center gap-1.5 bg-white/90 backdrop-blur-xs border border-slate-200 px-3 py-1.5 rounded-full shadow-xs">
                <CheckCircle2 size={13} className="text-emerald-500" /> Average Response: 15 Mins
              </span>
              <span className="flex items-center gap-1.5 bg-white/90 backdrop-blur-xs border border-slate-200 px-3 py-1.5 rounded-full shadow-xs">
                <CheckCircle2 size={13} className="text-emerald-500" /> Direct Phone Assistance
              </span>
              <span className="flex items-center gap-1.5 bg-white/90 backdrop-blur-xs border border-slate-200 px-3 py-1.5 rounded-full shadow-xs">
                <CheckCircle2 size={13} className="text-emerald-500" /> Pan-India Coverage
              </span>
            </div>
          </MotionDiv>
        </div>
      </section>

      {/* Main Content Area with Thematic Route & Node Connectivity Pattern */}
      <div className="relative overflow-hidden">
        {/* Subtle Route Network & Coordinate Dot Lattice */}
        <div
          className="absolute inset-0 pointer-events-none opacity-[0.035]"
          style={{
            backgroundImage: `
              radial-gradient(#1D61F2 1.2px, transparent 1.2px),
              linear-gradient(to right, rgba(29, 97, 242, 0.04) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(29, 97, 242, 0.04) 1px, transparent 1px)
            `,
            backgroundSize: '32px 32px, 96px 96px, 96px 96px'
          }}
        />

        <div className="relative px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto py-14 sm:py-20">
          {/* Contact Cards Grid with Connecting Route Path */}
          <div className="relative">
            {/* Horizontal Waypoint Track Line connecting cards on large screens */}
            <div className="hidden lg:block absolute top-12 left-16 right-16 h-0.5 border-t-2 border-dashed border-slate-200/80 pointer-events-none z-0" />

            <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative z-10">
              {contactCards.map((card, index) => {
                const CardIcon = card.icon;
                return (
                  <MotionArticle
                    key={card.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: index * 0.1 }}
                    className="bg-white/95 backdrop-blur-xs border border-slate-200/80 rounded-3xl p-6 text-center shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col items-center group relative overflow-hidden before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-gradient-to-r before:from-transparent before:via-primary/40 before:to-transparent before:opacity-0 hover:before:opacity-100 before:transition-opacity"
                  >
                    {/* Corner Micro-Dot Pattern Watermark Inside Card */}
                    <div
                      className="absolute top-2 right-2 w-16 h-16 pointer-events-none opacity-[0.07] group-hover:opacity-[0.14] transition-opacity"
                      style={{
                        backgroundImage: 'radial-gradient(#1D61F2 1.2px, transparent 1.2px)',
                        backgroundSize: '8px 8px'
                      }}
                    />

                    {/* Interactive Spotlight Ambient Glow on Hover */}
                    <div className={`absolute -top-10 -left-10 w-32 h-32 bg-gradient-to-br ${card.glow} blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none`} />

                    <div className={`w-13 h-13 rounded-2xl bg-gradient-to-br flex items-center justify-center border shadow-xs group-hover:scale-110 transition-transform relative z-10 ${card.accent}`}>
                      <CardIcon size={22} />
                    </div>
                    <h2 className="text-base font-extrabold text-gray-900 mt-4 relative z-10">{card.title}</h2>
                    <div className="text-gray-500 text-xs sm:text-sm leading-relaxed mt-2 relative z-10">
                      {card.lines.map((line) => (
                        <p key={line}>{line}</p>
                      ))}
                    </div>
                  </MotionArticle>
                );
              })}
            </section>
          </div>

          {/* Split Layout: Contact Form & Value Highlights with Ambient Frame */}
          <div className="relative mt-16">
            {/* Outside Frame: Ambient Backing Glow Cushion */}
            <div className="absolute -inset-2 sm:-inset-4 bg-gradient-to-r from-blue-500/5 via-indigo-500/5 to-emerald-500/5 rounded-[36px] blur-2xl -z-10 pointer-events-none" />

            {/* Outside Frame: Architectural Coordinate Crosshairs */}
            <span className="hidden sm:block absolute -top-3 -left-3 text-primary/40 font-mono text-xs select-none pointer-events-none font-bold">⎡ + ⎤</span>
            <span className="hidden sm:block absolute -top-3 -right-3 text-primary/40 font-mono text-xs select-none pointer-events-none font-bold">⎡ + ⎤</span>
            <span className="hidden sm:block absolute -bottom-3 -left-3 text-primary/40 font-mono text-xs select-none pointer-events-none font-bold">⎣ + ⎦</span>
            <span className="hidden sm:block absolute -bottom-3 -right-3 text-primary/40 font-mono text-xs select-none pointer-events-none font-bold">⎣ + ⎦</span>

            <div id="contact-form" className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch relative">
              {/* Left Light Info Panel */}
              <div className="lg:col-span-4 bg-gradient-to-br from-blue-50/90 via-white to-slate-50 text-slate-900 rounded-3xl p-8 sm:p-10 border border-slate-200/90 shadow-md flex flex-col justify-between relative overflow-hidden group">
                {/* Animated Radar Beacon in Corner */}
                <div className="absolute -top-10 -right-10 w-36 h-36 pointer-events-none opacity-20">
                  <div className="absolute inset-0 rounded-full border border-primary animate-ping" style={{ animationDuration: '3s' }} />
                  <div className="absolute inset-4 rounded-full border border-primary/50" />
                  <div className="absolute inset-8 rounded-full border border-primary/30" />
                </div>

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-primary text-xs font-bold uppercase tracking-wider px-3 py-1 bg-blue-50 rounded-full border border-blue-100">
                      Direct Contact
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold rounded-full shadow-2xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      Live Dispatch Desk
                    </span>
                  </div>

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

                <div className="relative mt-8 pt-6 border-t border-slate-200 z-10">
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
                className="lg:col-span-8 bg-gradient-to-br from-white via-white to-blue-50/20 border border-slate-200/90 rounded-3xl p-6 sm:p-10 shadow-lg relative overflow-hidden"
              >
                {/* Inside Form Card: Decorative Watermark Wave Contours (Top Right) */}
                <div className="absolute top-0 right-0 w-64 h-64 pointer-events-none opacity-[0.045] overflow-hidden">
                  <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                    <path d="M20 20 C 70 10, 130 70, 190 40" stroke="#1D61F2" strokeWidth="2.5" />
                    <path d="M40 50 C 90 40, 140 100, 200 80" stroke="#1D61F2" strokeWidth="2" />
                    <path d="M10 80 C 70 70, 150 130, 200 120" stroke="#1D61F2" strokeWidth="1.5" />
                    <circle cx="160" cy="45" r="32" stroke="#1D61F2" strokeWidth="1.2" strokeDasharray="4 4" />
                    <circle cx="160" cy="45" r="16" stroke="#1D61F2" strokeWidth="1" />
                  </svg>
                </div>

                {/* Inside Form Card: Delicate Corner Micro-Dot Pattern (Bottom Left) */}
                <div
                  className="absolute bottom-2 left-2 w-32 h-32 pointer-events-none opacity-[0.035]"
                  style={{
                    backgroundImage: 'radial-gradient(#1D61F2 1px, transparent 1px)',
                    backgroundSize: '12px 12px'
                  }}
                />

                <div className="relative z-10">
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
    </div>
  </MotionMain>
  );
};

export default Contact;
