import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import toast from 'react-hot-toast';
import {
  Car,
  ShieldCheck,
  TrendingUp,
  Wallet,
  Clock,
  CheckCircle2,
  PhoneCall,
  Mail,
  Send,
  ArrowRight,
  Sparkles,
  Users,
  MapPin,
  HelpCircle
} from 'lucide-react';
import SEO from '../components/SEO';
import ContactBgPattern from '../components/ContactBgPattern';
import { useAppContext } from '../context/AppContext';
import { ScrollBlurReveal, BlurRevealItem } from '../components/animations/ScrollBlurReveal';

const partnerBenefits = [
  {
    icon: Wallet,
    title: 'Guaranteed Weekly Payouts',
    desc: 'Direct electronic bank settlement every Tuesday with detailed transparent trip earnings summaries.',
    accent: 'text-emerald-600 bg-emerald-50 border-emerald-100'
  },
  {
    icon: TrendingUp,
    title: 'High-Ticket Intercity Trips',
    desc: 'Focus on profitable outstation round-trip and airport transfers without low-fare city traffic hassle.',
    accent: 'text-blue-600 bg-blue-50 border-blue-100'
  },
  {
    icon: ShieldCheck,
    title: '0% Platform Fee for 30 Days',
    desc: 'Welcome onboarding incentive: Keep 100% of your trip tariff for the first full month on the platform.',
    accent: 'text-amber-600 bg-amber-50 border-amber-100'
  },
  {
    icon: Clock,
    title: 'Fuel & Toll Advance Support',
    desc: 'Convenient instant digital FASTag & fuel advances on confirmed long-distance intercity booking dispatches.',
    accent: 'text-indigo-600 bg-indigo-50 border-indigo-100'
  }
];

const partnerSteps = [
  {
    step: '01',
    title: 'Submit Application',
    desc: 'Provide your vehicle details, commercial permit type, and city of operation.'
  },
  {
    step: '02',
    title: 'Digital Verification',
    desc: 'Quick online KYC verification of RC, Insurance, Fitness certificate, and Driver DL.'
  },
  {
    step: '03',
    title: 'Fleet Onboarding',
    desc: 'Driver briefing on GoRido guest service standards and partner portal credentials.'
  },
  {
    step: '04',
    title: 'Accept Rides & Earn',
    desc: 'Receive trip assignments with upfront route fares and guaranteed weekly bank payouts.'
  }
];

const partnerFaqs = [
  {
    q: 'Which vehicles are eligible to attach with GoRido?',
    a: 'We accept commercially registered vehicles (Yellow Plate / Commercial Permit) in excellent condition: Compact Sedans (Dzire, Etios), Executive Sedans (Ciaz, Camry), MPVs (Ertiga, Innova Crysta, Hycross), Luxury SUVs, and Force Urbania / Tempo Travellers.'
  },
  {
    q: 'How does GoRido allocate trips to fleet partners?',
    a: 'Trips are matched dynamically based on vehicle category, operator rating, proximity to the pickup hub, and driver availability, ensuring fair and consistent order volume.'
  },
  {
    q: 'What documents are required to complete onboarding?',
    a: 'Vehicle RC, Commercial Insurance, Fitness Certificate, State/National Tourist Permit, Driver Driving License, and Driver Police Verification Certificate.'
  },
  {
    q: 'Can travel agents or multi-vehicle fleet operators partner?',
    a: 'Absolutely! We offer dedicated Fleet Vendor Dashboards where operators with 5 to 50+ vehicles can manage multiple drivers, view centralized daily earnings, and dispatch trips.'
  }
];

const initialForm = {
  partnerName: '',
  phone: '',
  email: '',
  city: '',
  operatorType: 'Individual Cab Owner (1-2 Vehicles)',
  fleetType: 'Innova Crysta / Hycross (MPV)',
  fleetCount: '1-2 Vehicles',
  hasCommercialPermit: 'Yes, All Valid Commercial Permits',
  notes: ''
};

const PartnerWithUs = () => {
  const { axios } = useAppContext();
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.partnerName.trim() || !form.phone.trim() || !form.email.trim() || !form.city.trim()) {
      toast.error('Please complete all required partner details');
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        firstName: form.partnerName.split(' ')[0] || form.partnerName,
        lastName: form.partnerName.split(' ').slice(1).join(' ') || '(Fleet Partner)',
        email: form.email,
        phone: form.phone,
        serviceType: 'partner_with_us',
        subject: `Fleet Partner Application: ${form.partnerName} (${form.city})`,
        message: `Partner Type: ${form.operatorType} | Fleet: ${form.fleetType} (${form.fleetCount}) | City: ${form.city} | Permit: ${form.hasCommercialPermit} | Notes: ${form.notes || 'N/A'}`
      };

      const { data } = await axios.post('/api/enquiry/create', { ...payload, sourcePage: window.location.pathname });
      if (data.success) {
        toast.success(data.message || 'Partner application submitted! Our fleet relations team will reach out within 24 hours.');
        setForm(initialForm);
        navigate(`/thank-you?type=partner&ref=PTR-${Math.random().toString(36).substring(2, 8).toUpperCase()}`);
      } else {
        toast.error(data.message || 'Failed to submit partner application');
      }
    } catch (err) {
      toast.error(err.message || 'Network error occurred while submitting');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F0FDF4] via-white to-[#F8FAFC] relative overflow-x-hidden text-slate-800">
      <SEO
        title="Partner With GoRido | Attach Your Cab & Fleet Operator Program"
        description="Attach your commercial car, Innova, tempo traveller, or coach with GoRido. Enjoy guaranteed weekly payouts, high-margin outstation trips, and 0% commission for the first 30 days."
      />

      {/* Decorative Non-Overlapping Background Pattern */}
      <ContactBgPattern variant="partner" />

      {/* Foreground Content Stack */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        
        {/* Header Breadcrumb & Title */}
        <ScrollBlurReveal className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-700 text-xs font-bold uppercase tracking-wider mb-4 shadow-2xs">
            <Car size={14} className="text-emerald-600" />
            <span>GoRido Fleet Vendor &amp; Driver Network</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Grow Your Fleet Business with <span className="text-emerald-600">GoRido</span>
          </h1>

          <p className="mt-4 text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed">
            Attach your commercial sedans, SUVs, and luxury vans with India's premier intercity mobility network. Maximize your earnings with guaranteed weekly payouts and 0% commission in your first month.
          </p>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8 pt-6 border-t border-slate-200/60">
            <div className="bg-white/80 backdrop-blur-xs rounded-xl p-3 border border-slate-100 shadow-2xs">
              <span className="block text-2xl font-black text-emerald-600">₹85,000+</span>
              <span className="text-xs text-slate-500 font-medium">Avg Monthly Earning / Cab</span>
            </div>
            <div className="bg-white/80 backdrop-blur-xs rounded-xl p-3 border border-slate-100 shadow-2xs">
              <span className="block text-2xl font-black text-slate-900">Weekly</span>
              <span className="text-xs text-slate-500 font-medium">Direct Bank Payouts</span>
            </div>
            <div className="bg-white/80 backdrop-blur-xs rounded-xl p-3 border border-slate-100 shadow-2xs">
              <span className="block text-2xl font-black text-blue-600">100+</span>
              <span className="text-xs text-slate-500 font-medium">Active Operating Hubs</span>
            </div>
            <div className="bg-white/80 backdrop-blur-xs rounded-xl p-3 border border-slate-100 shadow-2xs">
              <span className="block text-2xl font-black text-amber-600">0%</span>
              <span className="text-xs text-slate-500 font-medium">Fee for First 30 Days</span>
            </div>
          </div>
        </ScrollBlurReveal>

        {/* 2-Column Section: Onboarding Form + Partner Perks */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Partner Application Form (7 Cols) */}
          <ScrollBlurReveal className="lg:col-span-7 bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 md:p-10 border border-emerald-100/90 shadow-xl shadow-emerald-500/5">
            <div className="flex items-center justify-between border-b border-slate-100 pb-5 mb-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Attach Your Vehicle / Fleet
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Complete the quick application form below to begin receiving GoRido outstation orders.
                </p>
              </div>
              <div className="hidden sm:flex w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-100 items-center justify-center text-emerald-600 shrink-0">
                <Car size={22} />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Owner / Partner Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rajesh Kumar"
                    value={form.partnerName}
                    onChange={(e) => setForm({ ...form, partnerName: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Primary Phone (WhatsApp Enabled) <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Email Address <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="rajesh@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Operating City / Base Hub <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dehradun, Delhi, Bangalore"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Partner Category
                  </label>
                  <select
                    value={form.operatorType}
                    onChange={(e) => setForm({ ...form, operatorType: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition outline-none cursor-pointer"
                  >
                    <option value="Individual Cab Owner (1-2 Vehicles)">Individual Cab Owner (1-2 Vehicles)</option>
                    <option value="Fleet Operator / Travel Agency (3-10 Vehicles)">Fleet Operator / Travel Agency (3-10 Vehicles)</option>
                    <option value="Large Transport Enterprise (10+ Vehicles)">Large Transport Enterprise (10+ Vehicles)</option>
                    <option value="Luxury Bus & Van Operator">Luxury Bus & Van Operator</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Primary Vehicle Model
                  </label>
                  <select
                    value={form.fleetType}
                    onChange={(e) => setForm({ ...form, fleetType: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition outline-none cursor-pointer"
                  >
                    <option value="Innova Crysta / Hycross (MPV)">Toyota Innova Crysta / Hycross</option>
                    <option value="Maruti Dzire / Honda Amaze (Sedan)">Maruti Dzire / Honda Amaze (Sedan)</option>
                    <option value="Maruti Ertiga / XL6 (SUV/MPV)">Maruti Ertiga / XL6 (SUV/MPV)</option>
                    <option value="Toyota Fortuner / Luxury SUV">Toyota Fortuner / Luxury SUV</option>
                    <option value="Force Urbania / Tempo Traveller (12-26 Seats)">Force Urbania / Tempo Traveller (12-26 Seats)</option>
                    <option value="Luxury Coach / Volvo Bus (35-55 Seats)">Luxury Coach / Volvo Bus (35-55 Seats)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Commercial Permit &amp; Fitness Status
                </label>
                <select
                  value={form.hasCommercialPermit}
                  onChange={(e) => setForm({ ...form, hasCommercialPermit: e.target.value })}
                  className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition outline-none cursor-pointer"
                >
                  <option value="Yes, All Valid Commercial Permits">Yes, All Valid Commercial Permits (Yellow Plate, All-India Tourist Permit)</option>
                  <option value="State Permit Only (Applied for All-India)">State Permit Only (Applied for All-India Permit)</option>
                  <option value="Brand New Vehicle (In Process of Registration)">Brand New Vehicle (In Process of Registration)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Additional Details or Existing Routes
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell us about your preferred highway routes, driver experience, or total number of cars ready for dispatch..."
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition outline-none resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md hover:shadow-lg transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  <Send size={16} />
                  <span>{loading ? 'Submitting Application...' : 'Submit Fleet Partner Application'}</span>
                </button>
                <p className="text-center text-[11px] text-slate-400 mt-2">
                  🔒 Zero registration fee. Our partner relations manager will call you for document onboarding.
                </p>
              </div>
            </form>
          </ScrollBlurReveal>

          {/* Right Column: Key Benefits & Dedicated Helpline (5 Cols) */}
          <ScrollBlurReveal delay={0.15} className="lg:col-span-5 space-y-6">
            
            {/* Why Partner Grid */}
            <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-7 border border-slate-100 shadow-xl shadow-emerald-500/5">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Sparkles size={18} className="text-emerald-600" />
                <span>The GoRido Partner Advantage</span>
              </h3>

              <div className="space-y-4">
                {partnerBenefits.map((item, idx) => {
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

            {/* Direct Partner Help Card */}
            <div className="bg-gradient-to-br from-slate-900 to-emerald-950 text-white rounded-3xl p-6 sm:p-7 shadow-xl">
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold uppercase tracking-wider mb-3">
                Fleet Partner Helpdesk
              </span>
              <h4 className="text-base sm:text-lg font-bold">Need Help Onboarding Your Cabs?</h4>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                Speak directly with our Fleet Relationship Executives for instant document check and rapid onboarding within 24 hours.
              </p>

              <div className="mt-5 space-y-3 pt-4 border-t border-white/10 text-xs">
                <a
                  href="https://api.whatsapp.com/send?phone=919873041678&text=Hi%20GoRido%2C%20I%20need%20help%20with%20a%20cab%20booking."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-2.5 rounded-xl bg-white/5 hover:bg-white/10 transition text-slate-200"
                >
                  <PhoneCall size={16} className="text-emerald-400 shrink-0" />
                  <div>
                    <span className="block text-[10px] text-slate-400">Driver &amp; Partner Desk</span>
                    <span className="font-bold text-sm text-white">Chat on WhatsApp</span>
                  </div>
                </a>

                <a
                  href="mailto:support@gorido.in"
                  className="flex items-center gap-3 p-2.5 rounded-xl bg-white/5 hover:bg-white/10 transition text-slate-200"
                >
                  <Mail size={16} className="text-teal-400 shrink-0" />
                  <div>
                    <span className="block text-[10px] text-slate-400">Fleet Operations Email</span>
                    <span className="font-bold text-sm text-white">support@gorido.in</span>
                  </div>
                </a>
              </div>
            </div>

          </ScrollBlurReveal>

        </div>

        {/* 4-Step Onboarding Roadmap */}
        <ScrollBlurReveal className="mt-16 sm:mt-20">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Simple 4-Step Onboarding Journey
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-2">
              From application to your first outstation ride in under 24 hours.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {partnerSteps.map((step, idx) => (
              <BlurRevealItem
                key={idx}
                index={idx}
                stagger={0.06}
                className="bg-white/90 backdrop-blur-xs rounded-2xl p-5 border border-slate-100 shadow-xs relative overflow-hidden group hover:border-emerald-200 transition"
              >
                <div className="text-3xl font-black text-emerald-600/20 group-hover:text-emerald-600/30 transition mb-3">
                  {step.step}
                </div>
                <h4 className="text-sm font-bold text-slate-900">{step.title}</h4>
                <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{step.desc}</p>
              </BlurRevealItem>
            ))}
          </div>
        </ScrollBlurReveal>

        {/* Partner FAQs */}
        <ScrollBlurReveal className="mt-16 sm:mt-20 max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Frequently Asked Partner Questions
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-2">
              Clear answers regarding payment cycles, trip allocation, and commercial compliance.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {partnerFaqs.map((faq, index) => (
              <BlurRevealItem
                key={index}
                index={index}
                stagger={0.06}
                className="bg-white/90 backdrop-blur-xs rounded-2xl p-5 border border-slate-100 shadow-xs"
              >
                <h4 className="text-sm font-bold text-slate-900 flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-emerald-600 shrink-0 mt-0.5" />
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

export default PartnerWithUs;
