import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { motion } from 'motion/react';
import {
  User,
  Award,
  ShieldCheck,
  Calendar,
  Car,
  Share2,
  Copy,
  Check,
  Lock,
  ArrowRight,
  Sparkles,
  MapPin,
  CheckCircle2,
  Clock
} from 'lucide-react';
import SEO from '../components/SEO';
import { TravelLogPattern } from '../components/ContextualBgPatterns';
import toast from 'react-hot-toast';

const PublicProfile = () => {
  const { id } = useParams();
  const { axios: api } = useAppContext();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorStatus, setErrorStatus] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const fetchPublicProfile = async () => {
      try {
        setLoading(true);
        setErrorStatus(null);
        const { data } = await api.get(`/api/user/public-profile/${id}`);
        if (data.success && data.profile) {
          setProfile(data.profile);
        } else {
          setErrorStatus(404);
          setErrorMessage(data.message || 'Profile not found');
        }
      } catch (err) {
        console.error('Failed to load public profile:', err);
        const status = err.response?.status || 500;
        setErrorStatus(status);
        setErrorMessage(
          err.response?.data?.message || 'Unable to display this profile right now.'
        );
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchPublicProfile();
    }
  }, [id, api]);

  const handleCopyShareLink = () => {
    const shareUrl = window.location.href;
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopied(true);
      toast.success('Profile link copied to clipboard!');
      setTimeout(() => setCopied(false), 2500);
    });
  };

  const getTierColor = (tier) => {
    switch (tier?.toLowerCase()) {
      case 'platinum':
        return 'from-slate-800 to-indigo-900 text-purple-200 border-purple-400/40 bg-purple-950/80';
      case 'gold':
        return 'from-amber-500 to-yellow-600 text-yellow-900 border-yellow-300 bg-yellow-50';
      case 'silver':
        return 'from-slate-400 to-slate-600 text-slate-800 border-slate-300 bg-slate-100';
      case 'bronze':
      default:
        return 'from-amber-600 to-amber-800 text-amber-900 border-amber-300 bg-amber-50';
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen pt-12 pb-24 bg-slate-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-3 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-xs font-semibold text-slate-500">Loading GoRido verified profile...</p>
        </div>
      </main>
    );
  }

  if (errorStatus === 403) {
    return (
      <main className="min-h-screen pt-12 pb-24 bg-slate-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-200 text-center shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-slate-100 text-slate-500 flex items-center justify-center mx-auto mb-4">
            <Lock size={28} />
          </div>
          <h1 className="text-xl font-bold text-slate-900 mb-2">Private Profile</h1>
          <p className="text-xs text-slate-500 mb-6 leading-relaxed">
            {errorMessage || 'This GoRido member has chosen to keep their profile private.'}
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl text-xs font-bold hover:bg-primary-dull transition"
          >
            <span>Return to GoRido Home</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </main>
    );
  }

  if (errorStatus || !profile) {
    return (
      <main className="min-h-screen pt-12 pb-24 bg-slate-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-slate-200 text-center shadow-sm">
          <div className="w-16 h-16 rounded-2xl bg-rose-50 text-rose-500 flex items-center justify-center mx-auto mb-4">
            <User size={28} />
          </div>
          <h1 className="text-xl font-bold text-slate-900 mb-2">Member Not Found</h1>
          <p className="text-xs text-slate-500 mb-6 leading-relaxed">
            The profile you are looking for does not exist or may have been updated.
          </p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-primary text-white rounded-xl text-xs font-bold hover:bg-primary-dull transition"
          >
            <span>Go to Homepage</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </main>
    );
  }

  const memberYear = profile.memberSince
    ? new Date(profile.memberSince).getFullYear()
    : new Date().getFullYear();

  return (
    <main className="min-h-screen pt-6 pb-20 bg-slate-50/70 relative">
      <SEO
        title={`${profile.name}'s Verified Traveler Profile | GoRido`}
        description={`View ${profile.name}'s verified GoRido profile, club membership status, and travel badges.`}
        canonical={`https://gorido.in/u/${profile._id}`}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Profile Card Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-8 md:p-10 relative overflow-hidden mb-6"
        >
          <TravelLogPattern className="opacity-40" />

          <div className="relative z-10 flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
            {/* Avatar with Verified Ring */}
            <div className="relative shrink-0">
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-slate-100 overflow-hidden border-4 border-white shadow-md ring-2 ring-blue-500/20">
                {profile.image ? (
                  <img
                    src={profile.image}
                    alt={profile.name}
                    className="w-full h-full object-cover object-center block"
                  />
                ) : (
                  <div className="w-full h-full bg-primary/10 flex items-center justify-center text-primary font-black text-3xl">
                    {profile.name?.charAt(0)?.toUpperCase() || 'U'}
                  </div>
                )}
              </div>
              <div
                className="absolute -bottom-2 -right-2 bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full border-2 border-white shadow-xs flex items-center gap-1"
                title="Verified GoRido Member"
              >
                <ShieldCheck size={13} />
                <span>Verified</span>
              </div>
            </div>

            {/* Main Info */}
            <div className="flex-1 min-w-0 space-y-2">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  {profile.name}
                </h1>
                <span
                  className={`text-[11px] font-bold px-3 py-1 rounded-full border shadow-2xs inline-flex items-center gap-1 ${getTierColor(
                    profile.loyaltyTier
                  )}`}
                >
                  <Award size={13} />
                  <span>{profile.loyaltyTier || 'Bronze'} Club Member</span>
                </span>
              </div>

              {profile.bio && (
                <p className="text-xs sm:text-sm text-slate-600 max-w-xl leading-relaxed">
                  "{profile.bio}"
                </p>
              )}

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs font-semibold text-slate-500 pt-1">
                <span className="flex items-center gap-1.5">
                  <Calendar size={14} className="text-slate-400" />
                  <span>Member since {memberYear}</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-emerald-500" />
                  <span>Verified Commercial Rider</span>
                </span>
              </div>

              {/* Share profile button */}
              <div className="pt-3 flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                <button
                  type="button"
                  onClick={handleCopyShareLink}
                  className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer active:scale-95"
                >
                  {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                  <span>{copied ? 'Link Copied!' : 'Share Public Profile'}</span>
                </button>

                <Link
                  to="/booking"
                  className="px-4 py-2 bg-primary hover:bg-primary-dull text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-sm active:scale-95"
                >
                  <Car size={14} />
                  <span>Book with GoRido</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Metrics summary */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-8 pt-6 border-t border-slate-100 text-center relative z-10">
            <div className="p-3.5 bg-slate-50/80 rounded-2xl border border-slate-100">
              <span className="block text-2xl font-black text-emerald-600">
                {profile.completedTrips || 0}
              </span>
              <span className="text-[11px] font-semibold text-slate-500">Completed Trips</span>
            </div>
            <div className="p-3.5 bg-slate-50/80 rounded-2xl border border-slate-100">
              <span className="block text-2xl font-black text-primary">
                {profile.loyaltyTier || 'Bronze'}
              </span>
              <span className="text-[11px] font-semibold text-slate-500">Tier Status</span>
            </div>
            <div className="col-span-2 sm:col-span-1 p-3.5 bg-slate-50/80 rounded-2xl border border-slate-100">
              <span className="block text-2xl font-black text-amber-600 flex items-center justify-center gap-1">
                <Sparkles size={18} />
                <span>100%</span>
              </span>
              <span className="text-[11px] font-semibold text-slate-500">Verified Identity</span>
            </div>
          </div>
        </motion.div>

        {/* Trust & Safety Banner */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 rounded-2xl p-4 sm:p-5 flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
            <ShieldCheck size={20} />
          </div>
          <div className="text-xs text-slate-600">
            <strong className="text-slate-800 block text-xs sm:text-sm">GoRido Verified Member Badge</strong>
            This public profile confirms that this user is a registered member of the GoRido network with verified commercial cab trip history.
          </div>
        </div>
      </div>
    </main>
  );
};

export default PublicProfile;

