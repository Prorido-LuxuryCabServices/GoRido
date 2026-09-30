import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import toast from 'react-hot-toast';
import {
  Sparkles,
  Camera,
  Share2,
  Gift,
  Award,
  CheckCircle2,
  Send,
  ArrowRight,
  HeartHandshake,
  Compass,
  Star
} from 'lucide-react';
import { assets } from '../assets/assets';
import SEO from '../components/SEO';
import ContactBgPattern from '../components/ContactBgPattern';
import { useAppContext } from '../context/AppContext';
import ScrollBlurReveal, { BlurRevealItem } from '../components/animations/ScrollBlurReveal';
import { CountUpNumber, LineMaskReveal, ShimmerText } from '../components/animations/TextAnimations';

const MotionDiv = motion.div;

const influencerPerks = [
  {
    icon: Gift,
    title: 'Sponsored Luxury Road Trips',
    desc: 'Complimentary premium cabs (Audi, BMW, Mercedes, Innova Hycross, Force Urbania) for your travel vlogs and shoots.',
    accent: 'text-fuchsia-600 bg-fuchsia-50 border-fuchsia-100'
  },
  {
    icon: Share2,
    title: 'Custom Follower Promo Codes',
    desc: 'Offer your audience exclusive 5% discounts on intercity cabs with recurring affiliate earnings for every ride booked.',
    accent: 'text-violet-600 bg-violet-50 border-violet-100'
  },
  {
    icon: Award,
    title: 'VIP Driver & Airport Access',
    desc: 'Zero-stress airport escorts with live flight delay tracking, luxury lounge pickup, and luggage assistance.',
    accent: 'text-pink-600 bg-pink-50 border-pink-100'
  },
  {
    icon: Sparkles,
    title: 'Brand Spotlight & Amplification',
    desc: 'Get featured across GoRido official social handles, travel blogs, newsletters, and press media campaigns.',
    accent: 'text-amber-600 bg-amber-50 border-amber-100'
  }
];

const creatorFaqs = [
  {
    q: 'What are the minimum eligibility criteria to collaborate?',
    a: 'We welcome creators with 5,000+ authentic, engaged followers on Instagram, YouTube, or TikTok, who create high-quality content focused on travel, lifestyle, automotive, culture, or food & road trips.'
  },
  {
    q: 'How does the affiliate revenue share work?',
    a: 'You receive a personalized promo code (e.g. TRAVELWITHPRIYA). Whenever your followers book rides using your code, they get a special fare discount, and you earn an affiliate commission disbursed monthly.'
  },
  {
    q: 'Can GoRido sponsor cabs for destination weddings or multi-day road trips?',
    a: 'Yes! For established creators planning high-production road trips (e.g., Manali, Goa, Rajasthan, Char Dham, Ooty), we sponsor dedicated driver-driven vehicles throughout the itinerary.'
  },
  {
    q: 'What deliverables are expected from partner creators?',
    a: 'Typically, a mix of Instagram Reels/Stories, YouTube travel vlog integrations, or honest driver experience reviews highlighting safety, punctuality, and comfort.'
  }
];

const initialForm = {
  creatorName: '',
  socialHandle: '',
  platform: 'Instagram (@handle)',
  followerCount: '10K - 50K',
  niche: 'Travel & Road Trips',
  city: '',
  email: '',
  phone: '',
  pitch: ''
};

const Influencers = () => {
  const { axios } = useAppContext();
  const navigate = useNavigate();
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.creatorName.trim() || !form.socialHandle.trim() || !form.email.trim() || !form.phone.trim() || !form.city.trim()) {
      toast.error('Please complete all required creator fields');
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        firstName: form.creatorName.split(' ')[0] || form.creatorName,
        lastName: form.creatorName.split(' ').slice(1).join(' ') || '(Creator)',
        email: form.email,
        phone: form.phone,
        serviceType: 'influencer_program',
        subject: `Creator Collab: ${form.creatorName} (${form.socialHandle} - ${form.followerCount})`,
        message: `Creator: ${form.creatorName} | Platform: ${form.platform} | Handle: ${form.socialHandle} | Followers: ${form.followerCount} | Niche: ${form.niche} | City: ${form.city} | Collaboration Pitch: ${form.pitch || 'N/A'}`
      };

      const { data } = await axios.post('/api/enquiry/create', { ...payload, sourcePage: window.location.pathname });
      if (data.success) {
        toast.success(data.message || 'Collaboration request submitted! Our brand partnerships team will review your profile and reach out.');
        setForm(initialForm);
        navigate(`/thank-you?type=creator&ref=CREATOR-${Math.random().toString(36).substring(2, 8).toUpperCase()}`);
      } else {
        toast.error(data.message || 'Failed to submit creator collaboration request');
      }
    } catch (err) {
      toast.error(err.message || 'Network error occurred while submitting');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FAF5FF] via-white to-[#F8FAFC] relative overflow-x-hidden text-slate-800">
      <SEO
        title="GoRido Creator & Influencer Collaboration Program | Drive & Create"
        description="Collaborate with GoRido. Sponsored luxury road trips, VIP driver escorts, custom discount promo codes, and affiliate earnings for travel & lifestyle creators."
      />

      {/* Decorative Non-Overlapping Background Pattern */}
      <ContactBgPattern variant="influencer" />

      {/* Foreground Content Stack */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        
        {/* Header Breadcrumb & Title */}
        <ScrollBlurReveal className="text-center max-w-3xl mx-auto mb-12 sm:mb-16" blurIntensity="md">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-50 border border-violet-200/80 text-violet-700 text-xs font-bold uppercase tracking-wider mb-4 shadow-2xs">
            <Sparkles size={14} className="text-violet-600" />
            <span>GoRido Creator Collaboration Hub</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Drive in Luxury,{' '}
            <ShimmerText gradient="from-violet-600 via-fuchsia-500 to-violet-600">
              Inspire Your World
            </ShimmerText>
          </h1>

          <p className="mt-4 text-slate-600 text-sm sm:text-base md:text-lg leading-relaxed">
            Partner with GoRido for your upcoming travel shoots, road trips, and airport transfers. Enjoy fully sponsored luxury cab rides, dedicated follower promo codes, and affiliate revenue share.
          </p>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8 pt-6 border-t border-slate-200/60">
            <div className="bg-white/80 backdrop-blur-xs rounded-xl p-3 border border-slate-100 shadow-2xs">
              <span className="block text-2xl font-black text-violet-600">
                <CountUpNumber value="100+" duration={1.6} />
              </span>
              <span className="text-xs text-slate-500 font-medium">Creators Partnered</span>
            </div>
            <div className="bg-white/80 backdrop-blur-xs rounded-xl p-3 border border-slate-100 shadow-2xs">
              <span className="block text-2xl font-black text-slate-900">
                <CountUpNumber value="15%" duration={1.6} />
              </span>
              <span className="text-xs text-slate-500 font-medium">Follower Discount</span>
            </div>
            <div className="bg-white/80 backdrop-blur-xs rounded-xl p-3 border border-slate-100 shadow-2xs">
              <span className="block text-2xl font-black text-pink-600">
                <CountUpNumber value="100%" duration={1.6} />
              </span>
              <span className="text-xs text-slate-500 font-medium">Sponsored Road Trips</span>
            </div>
            <div className="bg-white/80 backdrop-blur-xs rounded-xl p-3 border border-slate-100 shadow-2xs">
              <span className="block text-2xl font-black text-amber-500">
                <CountUpNumber value="48h" duration={1.6} />
              </span>
              <span className="text-xs text-slate-500 font-medium">Application Review</span>
            </div>
          </div>
        </ScrollBlurReveal>

        {/* 2-Column Section: Creator Form + Perks */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Creator Application Form (7 Cols) */}
          <ScrollBlurReveal
            blurIntensity="md"
            yOffset={25}
            duration={0.6}
            className="lg:col-span-7 bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 md:p-10 border border-violet-100/90 shadow-xl shadow-violet-500/5"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-5 mb-6">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
                  Join GoRido Creator Circle
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  Tell us about your channels, audience, and your next road trip vision.
                </p>
              </div>
              <div className="hidden sm:flex w-12 h-12 rounded-2xl bg-violet-50 border border-violet-100 items-center justify-center text-violet-600 shrink-0">
                <Camera size={22} />
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Creator / Channel Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Aryan Vlogs / Rhea Travels"
                    value={form.creatorName}
                    onChange={(e) => setForm({ ...form, creatorName: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Social Handle / Profile Link <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. @aryantravels or youtube.com/@rhea"
                    value={form.socialHandle}
                    onChange={(e) => setForm({ ...form, socialHandle: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Primary Platform
                  </label>
                  <select
                    value={form.platform}
                    onChange={(e) => setForm({ ...form, platform: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition outline-none cursor-pointer"
                  >
                    <option value="Instagram (@handle)">Instagram Reels &amp; Stories</option>
                    <option value="YouTube Channel">YouTube Channel</option>
                    <option value="TikTok / Short Video">TikTok / Short Video</option>
                    <option value="Travel Blog / Website">Travel Blog / Website</option>
                    <option value="LinkedIn Creator">LinkedIn Business &amp; Travel</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Follower / Subscriber Count
                  </label>
                  <select
                    value={form.followerCount}
                    onChange={(e) => setForm({ ...form, followerCount: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition outline-none cursor-pointer"
                  >
                    <option value="5K - 10K (Micro Creator)">5K - 10K (Micro Creator)</option>
                    <option value="10K - 50K">10K - 50K Active Community</option>
                    <option value="50K - 200K">50K - 200K Established Creator</option>
                    <option value="200K+ Mega Creator">200K+ Mega Creator / Celebrity</option>
                  </select>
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
                    placeholder="creator@collaborations.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Phone / WhatsApp <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Primary Niche
                  </label>
                  <select
                    value={form.niche}
                    onChange={(e) => setForm({ ...form, niche: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition outline-none cursor-pointer"
                  >
                    <option value="Travel & Road Trips">Travel, Tourism &amp; Road Trips</option>
                    <option value="Luxury & Lifestyle">Luxury Lifestyle &amp; Fashion</option>
                    <option value="Automotive & Car Reviews">Automotive &amp; Car Reviews</option>
                    <option value="Food & Culture Trails">Food, Culture &amp; Heritage Trails</option>
                    <option value="Tech & Digital Nomad">Tech &amp; Digital Nomad Living</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Your Base City <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Mumbai, Delhi, Dehradun"
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                  Collaboration Pitch &amp; Planned Trips
                </label>
                <textarea
                  rows={3}
                  placeholder="Share details about your upcoming road trip or shoot (e.g. Delhi to Rishikesh vlog, destination wedding shoot in Udaipur, etc.)..."
                  value={form.pitch}
                  onChange={(e) => setForm({ ...form, pitch: e.target.value })}
                  className="w-full px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-slate-50/50 focus:bg-white focus:border-violet-500 focus:ring-2 focus:ring-violet-500/20 transition outline-none resize-none"
                />
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 px-6 rounded-xl bg-violet-600 hover:bg-violet-700 text-white font-bold text-sm shadow-md hover:shadow-lg transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                >
                  <Send size={16} />
                  <span>{loading ? 'Submitting Collaboration Pitch...' : 'Apply for Influencer Collab'}</span>
                </button>
                <p className="text-center text-[11px] text-slate-400 mt-2">
                  ✨ Our brand partnerships lead evaluates all submissions and responds within 48 hours.
                </p>
              </div>
            </form>
          </ScrollBlurReveal>

          {/* Right Column: Creator Perks & Social Cards (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Why Collaborate Grid */}
            <ScrollBlurReveal blurIntensity="md" delay={0.1} className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-7 border border-slate-100 shadow-xl shadow-violet-500/5">
              <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Sparkles size={18} className="text-violet-600" />
                <span>Exclusive Creator Privileges</span>
              </h3>

              <div className="space-y-4">
                {influencerPerks.map((item, idx) => {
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
            </ScrollBlurReveal>

            {/* Direct Brand Collab Card */}
            <ScrollBlurReveal blurIntensity="md" delay={0.2} className="bg-gradient-to-br from-slate-900 to-violet-950 text-white rounded-3xl p-6 sm:p-7 shadow-xl">
              <span className="inline-block px-3 py-1 rounded-full bg-violet-500/20 text-violet-300 text-[11px] font-bold uppercase tracking-wider mb-3">
                Media &amp; Talent Relations
              </span>
              <h4 className="text-base sm:text-lg font-bold">Have an Urgent Shoot or Campaign?</h4>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                Connect directly with our creator relations team for immediate vehicle sponsorship requests.
              </p>

              <div className="mt-5 space-y-3 pt-4 border-t border-white/10 text-xs">
                <a
                  href="mailto:cs@gorido.in"
                  className="flex items-center gap-3 p-2.5 rounded-xl bg-white/5 hover:bg-white/10 transition text-slate-200"
                >
                  <Camera size={16} className="text-violet-400 shrink-0" />
                  <div>
                    <span className="block text-[10px] text-slate-400">Creator Partnerships Email</span>
                    <span className="font-bold text-sm text-white">cs@gorido.in</span>
                  </div>
                </a>

                <a
                  href="https://www.instagram.com/gorido_car_rental/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-2.5 rounded-xl bg-white/5 hover:bg-white/10 transition text-slate-200"
                >
                  <img src={assets.instagram_logo} alt="Instagram" className="w-4 h-4 object-contain shrink-0" />
                  <div>
                    <span className="block text-[10px] text-slate-400">Follow &amp; Tag on Instagram</span>
                    <span className="font-bold text-sm text-white">@gorido_car_rental</span>
                  </div>
                </a>
              </div>
            </ScrollBlurReveal>

          </div>

        </div>

        {/* Creator FAQs */}
        <ScrollBlurReveal className="mt-16 sm:mt-20 max-w-4xl mx-auto" staggerChildren={0.08} blurIntensity="md">
          <div className="text-center mb-10">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
              Frequently Asked Creator Questions
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-2">
              Learn how we work with influencers, travel content creators, and agencies.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {creatorFaqs.map((faq, index) => (
              <BlurRevealItem
                key={index}
                className="bg-white/90 backdrop-blur-xs rounded-2xl p-5 border border-slate-100 shadow-xs"
              >
                <h4 className="text-sm font-bold text-slate-900 flex items-start gap-2">
                  <CheckCircle2 size={16} className="text-violet-600 shrink-0 mt-0.5" />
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

export default Influencers;
