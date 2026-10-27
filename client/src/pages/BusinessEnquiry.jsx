import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import toast from 'react-hot-toast';
import {
  Building2,
  Briefcase,
  ShieldCheck,
  Clock,
  CreditCard,
  Users,
  Send,
  CheckCircle2,
  PhoneCall,
  Mail,
  ArrowRight,
  FileSpreadsheet,
  Headphones,
  Award
} from 'lucide-react';
import SEO from '../components/SEO';
import ContactBgPattern from '../components/ContactBgPattern';
import { CorporateFleetPattern, HotlineCardPattern, CorporateFaqPattern } from '../components/ContextualBgPatterns';
import { useAppContext } from '../context/AppContext';
import { ScrollBlurReveal, BlurRevealItem } from '../components/animations/ScrollBlurReveal';
import { getCloudinaryUrl } from '../utils/cloudinary';

const corporatePillars = [
  {
    icon: Briefcase,
    title: 'Airport runs and client visits',
    desc: 'Sedans and SUVs with a verified driver, on the same published per-km and package rates.',
    accent: 'text-blue-600 bg-blue-50 border-blue-100'
  },
  {
    icon: Users,
    title: 'Regular staff travel',
    desc: 'Cabs booked by the day or month for teams that travel often. Ask us for a monthly arrangement.',
    accent: 'text-indigo-600 bg-indigo-50 border-indigo-100'
  },
  {
    icon: Building2,
    title: 'Offsites and events',
    desc: 'Tempo Travellers and buses for 8 to 54 Passengers, on one booking and one bill.',
    accent: 'text-sky-600 bg-sky-50 border-sky-100'
  },
  {
    icon: FileSpreadsheet,
    title: 'GST invoices',
    desc: 'Every trip has a GST invoice with your company name and GSTIN. Monthly billing on request.',
    accent: 'text-purple-600 bg-purple-50 border-purple-100'
  },
];

const corporateFaqs = [
  {
    q: 'Can we get monthly billing?',
    a: 'Yes, for companies that book regularly. Send this form and we will discuss billing terms with you.'
  },
  {
    q: 'Can we book cabs in different cities?',
    a: 'Yes. GoRido serves 100+ cities and 100 airports, and all bookings can be billed to the same company account.'
  },
  {
    q: 'Who are the drivers?',
    a: 'Every driver is verified before they drive for GoRido, and every cab is a commercially registered (yellow plate) vehicle. You get the driver\'s name, mobile number and car number before each pickup.'
  },
  {
    q: 'Can you handle a large event?',
    a: 'Yes. Tell us the dates, number of guests and pickup points, and we send one quote for all the cars, Tempo Travellers and buses.'
  }
];

const initialForm = {
  companyName: '',
  contactName: '',
  email: '',
  phone: '',
  city: '',
  monthlyBudget: 'Under ₹1 Lakh',
  fleetRequirement: 'Executive Sedans & Airport Transfers',
  message: ''
};

const BusinessEnquiry = () => {
  const { axios } = useAppContext();
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.companyName.trim() || !form.contactName.trim() || !form.email.trim() || !form.phone.trim() || !form.city.trim()) {
      toast.error('Please complete all required corporate fields');
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      toast.error('Please enter a valid business email');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        firstName: form.contactName.split(' ')[0] || form.contactName,
        lastName: form.contactName.split(' ').slice(1).join(' ') || `(from ${form.companyName})`,
        email: form.email,
        phone: form.phone,
        serviceType: 'business_enquiry',
        subject: `Corporate Enquiry: ${form.companyName} (${form.city})`,
        message: `Company: ${form.companyName} | City: ${form.city} | Monthly Budget: ${form.monthlyBudget} | Fleet Requirement: ${form.fleetRequirement} | Requirements: ${form.message || 'N/A'}`
      };

      const { data } = await axios.post('/api/enquiry/create', { ...payload, sourcePage: window.location.pathname });
      if (data.success) {
        toast.success(data.message || 'Corporate enquiry received! Our account manager will contact you within 2 business hours.');
        setForm(initialForm);
        navigate(`/thank-you?type=corporate&ref=CORP-${Math.random().toString(36).substring(2, 8).toUpperCase()}`);
      } else {
        toast.error(data.message || 'Failed to submit corporate enquiry');
      }
    } catch (err) {
      toast.error(err.message || 'Network error occurred while submitting');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F4F8FF] via-white to-[#F8FAFC] relative overflow-x-hidden text-slate-800">
      <SEO
        title="Corporate Cab Booking & Car Rental with Driver for Business | GoRido Premium Cabs"
        description="Connect with GoRido for enterprise cab rentals, daily employee commute fleets, CXO airport transfers, and GST-compliant corporate travel accounts."
      />

      {/* Decorative Non-Overlapping Background Pattern */}
      <ContactBgPattern variant="business" />
      <CorporateFleetPattern />

      {/* Foreground Content Stack */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        
        {/* Header Breadcrumb & Title */}
        <ScrollBlurReveal className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 border border-blue-200/80 text-blue-700 text-xs font-bold uppercase tracking-wider mb-4 shadow-2xs">
            <Building2 size={14} className="text-blue-600" />
            <span>GoRido for companies</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Corporate Cab Rentals &amp; <span className="text-primary bg-clip-text">Business Travel</span>
          </h1>

          <p className="mt-4 text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed">
            Cabs with a verified driver for your team, on our published rates, with GST invoices in your company's name. 100+ cities and 100 airports.
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8 pt-6 border-t border-slate-200/60">
            <div className="bg-white/80 backdrop-blur-xs rounded-xl p-3 border border-slate-100 shadow-2xs">
              <span className="block text-2xl font-black text-primary">100+</span>
              <span className="text-xs text-slate-500 font-medium">Cities</span>
            </div>
            <div className="bg-white/80 backdrop-blur-xs rounded-xl p-3 border border-slate-100 shadow-2xs">
              <span className="block text-2xl font-black text-slate-900">100</span>
              <span className="text-xs text-slate-500 font-medium">Airports</span>
            </div>
            <div className="bg-white/80 backdrop-blur-xs rounded-xl p-3 border border-slate-100 shadow-2xs">
              <span className="block text-2xl font-black text-emerald-600">GST</span>
              <span className="text-xs text-slate-500 font-medium">Invoice every trip</span>
            </div>
            <div className="bg-white/80 backdrop-blur-xs rounded-xl p-3 border border-slate-100 shadow-2xs">
              <span className="block text-2xl font-black text-indigo-600">24/7</span>
              <span className="text-xs text-slate-500 font-medium">WhatsApp help</span>
            </div>
          </div>
        </ScrollBlurReveal>

        {/* Main 2-Column Section: Corporate Form + Value Propositions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Interactive Business Enquiry Form (7 Cols) */}
          <ScrollBlurReveal className="lg:col-span-7 bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 md:p-10 border border-blue-100/90 shadow-xl shadow-blue-500/5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-5 mb-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Tell us what your company needs
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  We reply with a quote and billing options.
                </p>
              </div>
              <div className="hidden sm:flex w-12 h-12 rounded-2xl bg-blue-50 border border-blue-100 items-center justify-center text-primary shrink-0">
                <Briefcase size={22} />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Company / Organization Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Acme Technologies Pvt Ltd"
                    value={form.companyName}
                    onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Contact Person Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Priya Sharma"
                    value={form.contactName}
                    onChange={(e) => setForm({ ...form, contactName: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Corporate Email ID <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="contact@company.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Direct Phone / Mobile <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Primary Operational City <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Bangalore, Delhi NCR, Mumbai"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Estimated Monthly Travel Spend
                  </label>
                  <select
                    value={form.monthlyBudget}
                    onChange={(e) => setForm({ ...form, monthlyBudget: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition outline-none cursor-pointer"
                  >
                    <option value="Under ₹1 Lakh">Under ₹1 Lakh / month</option>
                    <option value="₹1 Lakh - ₹5 Lakhs">₹1 Lakh - ₹5 Lakhs / month</option>
                    <option value="₹5 Lakhs - ₹15 Lakhs">₹5 Lakhs - ₹15 Lakhs / month</option>
                    <option value="₹15 Lakhs+ Enterprise">₹15 Lakhs+ Enterprise Scale</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Main Requirement
                </label>
                <select
                  value={form.fleetRequirement}
                  onChange={(e) => setForm({ ...form, fleetRequirement: e.target.value })}
                  className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition outline-none cursor-pointer"
                >
                  <option value="Executive Sedans & Airport Transfers">Sedans and airport transfers (Dzire, Ciaz)</option>
                  <option value="Premium MPVs & SUVs">Premium MPVs & SUVs (Innova Crysta, Hycross, Fortuner)</option>
                  <option value="Daily Employee Commute Vans & Buses">Daily Employee Commute Vans & Buses (Urbania, Tempo, Coaches)</option>
                  <option value="Event Delegations & On-Demand Outstation">Event Delegations & On-Demand Outstation Cabs</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Additional Notes or Specific SLAs
                </label>
                <textarea
                  rows={3}
                  placeholder="Share details like pickup locations, flight timing requirements, or custom billing structures..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-primary focus:ring-2 focus:ring-primary/20 transition outline-none resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 px-6 rounded-xl bg-primary hover:bg-primary-dull text-white font-bold text-sm shadow-md hover:shadow-lg transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  <Send size={16} />
                  <span>{loading ? 'Submitting Corporate Request...' : 'Submit Business Enquiry'}</span>
                </button>
                <p className="text-center text-[11px] text-slate-400 mt-2">
                  🔒 We use these details only to reply to your enquiry.
                </p>
              </div>
            </form>
          </ScrollBlurReveal>

          {/* Right Column: Key Pillars, Direct Contact & Assurance (5 Cols) */}
          <ScrollBlurReveal delay={0.15} className="lg:col-span-5 space-y-6">
            
            {/* Executive Commercial Showcase Video */}
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-slate-900 aspect-video group">
              <video
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              >
                <source src={getCloudinaryUrl('/videos/executive_commercial.mp4')} type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 text-white">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-blue-600 text-[10px] font-bold uppercase tracking-wider mb-1">
                  Executive Standard
                </span>
                <p className="text-xs font-semibold text-white/95 leading-snug">
                  Clean cabs and verified drivers for your team
                </p>
              </div>
            </div>

            {/* Why GoRido Corporate Grid */}
            <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-7 border border-slate-100 shadow-xl shadow-blue-500/5">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Award size={18} className="text-primary" />
                <span>What we can do for you</span>
              </h3>

              <div className="space-y-4">
                {corporatePillars.map((item, idx) => {
                  const IconComponent = item.icon;
                  return (
                    <div key={idx} className="flex items-start gap-3.5 p-3 rounded-2xl bg-slate-50/70 border border-slate-100/80">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border ${item.accent}`}>
                        <IconComponent size={18} strokeWidth={2} />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-slate-900">{item.title}</h4>
                        <p className="text-[12px] text-slate-500 mt-0.5 leading-relaxed">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Direct Corporate Hotline Card */}
            <div className="relative overflow-hidden bg-gradient-to-br from-slate-900 to-blue-950 text-white rounded-3xl p-6 sm:p-7 shadow-xl">
              <HotlineCardPattern />
              <span className="relative z-10 inline-block px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-[11px] font-bold uppercase tracking-wider mb-3">
                Talk to us
              </span>
              <h4 className="relative z-10 text-base sm:text-lg font-bold">Need a quote quickly?</h4>
              <p className="relative z-10 text-xs text-slate-300 mt-1 leading-relaxed">
                Send us the details on WhatsApp or email and we will reply with a quote.
              </p>

              <div className="relative z-10 mt-5 space-y-3 pt-4 border-t border-white/10 text-xs">
                <a
                  href="https://api.whatsapp.com/send?phone=919873041678&text=Hi%20GoRido%2C%20I%20need%20help%20with%20a%20cab%20booking."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-2.5 rounded-xl bg-white/5 hover:bg-white/10 transition text-slate-200"
                >
                  <PhoneCall size={16} className="text-emerald-400 shrink-0" />
                  <div>
                    <span className="block text-[10px] text-slate-400">Business Desk</span>
                    <span className="font-bold text-sm text-white">Chat on WhatsApp</span>
                  </div>
                </a>

                <a
                  href="mailto:cs@gorido.in"
                  className="flex items-center gap-3 p-2.5 rounded-xl bg-white/5 hover:bg-white/10 transition text-slate-200"
                >
                  <Mail size={16} className="text-sky-400 shrink-0" />
                  <div>
                    <span className="block text-[10px] text-slate-400">Corporate RFP &amp; Contracts</span>
                    <span className="font-bold text-sm text-white">cs@gorido.in</span>
                  </div>
                </a>
              </div>
            </div>

          </ScrollBlurReveal>

        </div>

        {/* Corporate FAQ Section */}
        <ScrollBlurReveal className="relative overflow-hidden rounded-3xl p-6 sm:p-8 mt-16 sm:mt-20 max-w-4xl mx-auto">
          <CorporateFaqPattern />
          <div className="text-center mb-10">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Frequently Asked Questions by Enterprise Clients
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-2">
              Everything you need to know about GoRido corporate accounts, billing, and safety protocols.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {corporateFaqs.map((faq, index) => (
              <BlurRevealItem
                key={index}
                index={index}
                stagger={0.06}
                className="bg-white/90 backdrop-blur-xs rounded-2xl p-5 border border-slate-100 shadow-xs"
              >
                <h4 className="text-sm font-bold text-slate-900 flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-primary shrink-0 mt-0.5" />
                  <span>{faq.q}</span>
                </h4>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed pl-6">
                  {faq.a}
                </p>
              </BlurRevealItem>
            ))}
          </div>
        </ScrollBlurReveal>

      </div>
    </div>
  );
};

export default BusinessEnquiry;
