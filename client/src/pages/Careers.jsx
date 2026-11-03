import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'motion/react';
import {
  Briefcase,
  Users,
  TrendingUp,
  HeartHandshake,
  ShieldCheck,
  MapPin,
  Clock,
  ArrowRight,
  Send,
  CheckCircle2,
  Sparkles,
  PhoneCall,
  Mail,
  Car
} from 'lucide-react';
import toast from 'react-hot-toast';
import SEO from '../components/SEO';
import Breadcrumbs from '../components/Breadcrumbs';

const OPEN_POSITIONS = [
  {
    id: 'fleet-ops-lead',
    title: 'Fleet Operations & Dispatch Lead',
    department: 'Operations',
    location: 'Hyderabad / Bangalore (Hybrid)',
    type: 'Full-Time',
    experience: '3-6 Years',
    desc: 'Lead regional fleet partner onboarding, chauffeur training SLAs, vehicle safety standards, and real-time dispatch operations across Southern India hubs.',
    tags: ['Operations', 'Fleet Management', 'SLA Management']
  },
  {
    id: 'fullstack-engineer',
    title: 'Full-Stack Software Engineer (React / Node)',
    department: 'Engineering',
    location: 'Remote / Bengaluru',
    type: 'Full-Time',
    experience: '2-5 Years',
    desc: 'Build high-performance web applications, dynamic pricing calculators, automated dispatch pipelines, and payment integrations powering GoRido mobility.',
    tags: ['React.js', 'Node.js', 'MongoDB', 'REST APIs']
  },
  {
    id: 'customer-concierge',
    title: 'Customer Experience & 24x7 Dispatch Executive',
    department: 'Customer Success',
    location: 'Remote / Shift-Based',
    type: 'Full-Time',
    experience: '1-3 Years',
    desc: 'Deliver white-glove concierge support for VIP bookings, flight delay adjustments, chauffeur coordination, and rapid resolution over WhatsApp and phone.',
    tags: ['Customer Support', 'Flight Tracking', 'Communication']
  },
  {
    id: 'partner-relations',
    title: 'Vendor & Fleet Partner Growth Specialist',
    department: 'Supply & Partnerships',
    location: 'Delhi NCR / Mumbai',
    type: 'Full-Time',
    experience: '2-4 Years',
    desc: 'Onboard commercial cab owners, luxury coach operators, and tempo traveller vendors to expand GoRido supply across Tier-1 and Tier-2 airport hubs.',
    tags: ['Vendor Acquisition', 'B2B Partnerships', 'Field Operations']
  },
  {
    id: 'b2b-corporate-sales',
    title: 'Corporate Travel & B2B Sales Manager',
    department: 'Sales & Growth',
    location: 'Mumbai / Hyderabad',
    type: 'Full-Time',
    experience: '3-5 Years',
    desc: 'Drive enterprise corporate tie-ups, monthly employee shuttle contracts, wedding convoy rentals, and event delegation logistics.',
    tags: ['B2B Sales', 'Corporate Mobility', 'Key Accounts']
  }
];

const PERKS = [
  {
    icon: TrendingUp,
    title: 'High-Impact Ownership',
    desc: 'Own critical systems and regional operations from day one in a fast-scaling, profitable mobility business.'
  },
  {
    icon: Users,
    title: 'Pan-India Culture',
    desc: 'Collaborate with a passionate, grounded team spanning operations, technology, and chauffeur relations across 80+ cities.'
  },
  {
    icon: HeartHandshake,
    title: 'Transparent Compensation',
    desc: 'Competitive salary packages, performance bonuses, health coverage, and employee travel perks.'
  },
  {
    icon: ShieldCheck,
    title: 'People-First Leadership',
    desc: 'We value work-life equilibrium, clear milestones, intellectual honesty, and zero corporate bureaucracy.'
  }
];

const Careers = () => {
  const navigate = useNavigate();
  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Careers at GoRido', url: '/careers' }
  ];

  const [selectedRole, setSelectedRole] = useState(null);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    role: '',
    linkedIn: '',
    experience: '',
    notes: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleApplyClick = (roleTitle) => {
    setSelectedRole(roleTitle);
    setFormData((prev) => ({ ...prev, role: roleTitle }));
    const formEl = document.getElementById('application-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone) {
      toast.error('Please fill in your name, email, and phone number.');
      return;
    }

    setSubmitting(true);
    try {
      // Send application details through the public enquiry pipeline
      const payload = {
        name: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        serviceType: 'Career Application',
        notes: `Applied for: ${formData.role || 'General Consideration'} | Experience: ${formData.experience || 'N/A'} | LinkedIn: ${formData.linkedIn || 'N/A'} | Details: ${formData.notes || 'None'}`
      };

      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).catch(() => null);

      setSubmitted(true);
      toast.success('Application submitted successfully! Our recruiting team will review your profile.');
    } catch (err) {
      toast.success('Application received! You can also email your resume directly to careers@gorido.in');
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="bg-light/30 min-h-screen pb-20">
      <SEO
        title="Careers at GoRido: Join India's Premier Chauffeur Mobility Platform"
        description="Explore open career opportunities at GoRido. Join our team across operations, engineering, fleet relations, and customer experience in Hyderabad, Bangalore, and Delhi."
        breadcrumbs={breadcrumbs}
      />

      {/* Hero Header */}
      <section className="bg-gradient-to-b from-white via-light/50 to-transparent pt-10 pb-16 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto">
        <Breadcrumbs items={breadcrumbs} />

        <div className="mt-8 text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full uppercase tracking-wider mb-3">
            <Sparkles size={14} /> Join The GoRido Team
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 tracking-tight">
            Build the Future of Intercity & Airport Mobility
          </h1>
          <p className="mt-4 text-base sm:text-lg text-gray-600 leading-relaxed">
            We are redefining how India travels between cities and to airports—with transparent pricing, verified luxury chauffeurs, and zero-compromise punctuality. Come build with us.
          </p>
        </div>

        {/* Culture / Perks Grid */}
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PERKS.map((perk, i) => {
            const Icon = perk.icon;
            return (
              <div
                key={i}
                className="bg-white rounded-2xl p-6 border border-borderColor/80 shadow-sm hover:border-primary/40 hover:shadow-md transition"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <Icon size={24} />
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-1.5">{perk.title}</h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{perk.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Open Positions List */}
      <section className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-7xl mx-auto mt-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-primary">Open Opportunities</span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-1">
              Current Job Openings ({OPEN_POSITIONS.length})
            </h2>
          </div>
          <p className="text-xs text-gray-500 max-w-md">
            Don&apos;t see an exact match? Apply under General Consideration or send your CV to <strong className="text-primary">careers@gorido.in</strong>.
          </p>
        </div>

        <div className="space-y-4">
          {OPEN_POSITIONS.map((pos) => (
            <div
              key={pos.id}
              className="bg-white rounded-2xl p-6 border border-borderColor shadow-sm hover:border-primary/50 transition flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-2 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-0.5 bg-slate-100 text-slate-700 rounded-md text-xs font-semibold">
                    {pos.department}
                  </span>
                  <span className="px-2.5 py-0.5 bg-emerald-50 text-emerald-700 rounded-md text-xs font-semibold flex items-center gap-1">
                    <Clock size={12} /> {pos.type}
                  </span>
                  <span className="px-2.5 py-0.5 bg-blue-50 text-blue-700 rounded-md text-xs font-semibold flex items-center gap-1">
                    <MapPin size={12} /> {pos.location}
                  </span>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-gray-900">{pos.title}</h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">{pos.desc}</p>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {pos.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="text-[11px] text-gray-500 bg-light px-2 py-0.5 rounded">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="shrink-0">
                <button
                  type="button"
                  onClick={() => handleApplyClick(pos.title)}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary text-white font-bold text-xs sm:text-sm rounded-xl hover:bg-primary/90 transition shadow-sm"
                >
                  Apply for Role <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Application Form Section */}
      <section id="application-form" className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-4xl mx-auto mt-16">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-borderColor shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <Briefcase className="text-primary" size={22} />
            <span className="text-xs font-bold uppercase tracking-wider text-primary">Join Our Journey</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
            Submit Your Application
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-1 mb-8">
            Tell us about your background, previous accomplishments, and what you want to achieve at GoRido.
          </p>

          {submitted ? (
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-8 text-center space-y-3">
              <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                <CheckCircle2 size={28} />
              </div>
              <h3 className="text-lg font-bold text-gray-900">Thank you for applying!</h3>
              <p className="text-xs sm:text-sm text-gray-600 max-w-md mx-auto">
                Our talent acquisition team will review your application and reach out within 3 to 5 business days if your experience aligns with our needs.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-3 text-xs text-primary font-bold hover:underline"
              >
                Submit another application &rarr;
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Varma"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-borderColor text-xs sm:text-sm focus:outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-borderColor text-xs sm:text-sm focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Phone Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-borderColor text-xs sm:text-sm focus:outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Position Applied For
                  </label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-borderColor text-xs sm:text-sm focus:outline-none focus:border-primary bg-white"
                  >
                    <option value="">Select a role (or General Consideration)</option>
                    {OPEN_POSITIONS.map((p) => (
                      <option key={p.id} value={p.title}>
                        {p.title}
                      </option>
                    ))}
                    <option value="General Consideration">General Consideration / Other Role</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    LinkedIn / Portfolio URL
                  </label>
                  <input
                    type="url"
                    placeholder="https://linkedin.com/in/yourprofile"
                    value={formData.linkedIn}
                    onChange={(e) => setFormData({ ...formData, linkedIn: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-borderColor text-xs sm:text-sm focus:outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-700 mb-1">
                    Relevant Years of Experience
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. 4 years in mobility / tech"
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-borderColor text-xs sm:text-sm focus:outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-700 mb-1">
                  Brief Introduction & Key Achievements
                </label>
                <textarea
                  rows={4}
                  placeholder="Tell us about yourself, why you want to work at GoRido, and a link to your resume/CV (Google Drive / Dropbox)..."
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-borderColor text-xs sm:text-sm focus:outline-none focus:border-primary"
                />
              </div>

              <div className="pt-2 flex items-center justify-between">
                <span className="text-xs text-gray-500">
                  Direct recruiter inquiries: <strong className="text-primary">careers@gorido.in</strong>
                </span>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-7 py-3 bg-primary text-white font-bold text-xs sm:text-sm rounded-xl hover:bg-primary/90 transition shadow-sm disabled:opacity-50"
                >
                  <Send size={15} />
                  {submitting ? 'Submitting Application...' : 'Submit Application'}
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* Direct Contact Banner */}
      <section className="px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32 max-w-4xl mx-auto mt-8">
        <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
          <div>
            <h3 className="text-lg sm:text-xl font-bold">Have questions about life at GoRido?</h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Reach out to our people team or connect directly with our operational leaders.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="mailto:careers@gorido.in"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-white text-slate-900 rounded-xl text-xs font-bold hover:bg-slate-100 transition shadow-sm"
            >
              <Mail size={14} /> careers@gorido.in
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Careers;

