import React, { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { motion } from 'motion/react';
import {
  User,
  Mail,
  Phone,
  MapPin,
  Award,
  Gift,
  KeyRound,
  ShieldCheck,
  CalendarCheck,
  Share2,
  Copy,
  Check,
  Car,
  ChevronRight,
  Sparkles,
  Globe,
  Lock,
  Eye,
  EyeOff,
  Camera,
  Upload,
  Trash2,
  Loader2
} from 'lucide-react';
import SEO from '../components/SEO';
import { TravelLogPattern } from '../components/ContextualBgPatterns';
import { getCloudinaryUrl } from '../utils/cloudinary';

const PRESET_AVATARS = [
  { id: 'aarav', name: 'Aarav', url: getCloudinaryUrl('/testimonials/customer_aarav.jpg') },
  { id: 'priya', name: 'Priya', url: getCloudinaryUrl('/testimonials/customer_priya.jpg') },
  { id: 'rohit', name: 'Rohit', url: getCloudinaryUrl('/testimonials/customer_rohit.jpg') },
  { id: 'ananya', name: 'Ananya', url: getCloudinaryUrl('/testimonials/customer_ananya.jpg') },
  { id: 'vikram', name: 'Vikram', url: getCloudinaryUrl('/testimonials/customer_vikram.jpg') },
  { id: 'sneha', name: 'Sneha', url: getCloudinaryUrl('/testimonials/customer_sneha.jpg') },
];

const Profile = () => {
  const { user, setUser, currency, setShowLogin, token, axios: api } = useAppContext();
  const navigate = useNavigate();

  // Never block the screen if user data is already in context
  const [loading, setLoading] = useState(() => !user && !localStorage.getItem('token'));
  const [profileData, setProfileData] = useState(() => user || null);
  const [stats, setStats] = useState({
    totalBookings: 0,
    completedTrips: 0,
    activeBookings: 0,
    totalSpent: 0,
    loyaltyPoints: user?.loyaltyPoints || 100,
    loyaltyTier: user?.loyaltyTier || 'Bronze',
    referralCode: user?.referralCode || ''
  });

  // Edit Profile Form State
  const [name, setName] = useState(() => user?.name || '');
  const [phone, setPhone] = useState(() => user?.phone || '');
  const [address, setAddress] = useState(() => user?.address || '');
  const [bio, setBio] = useState(() => user?.bio || '');
  const [isPublicProfile, setIsPublicProfile] = useState(() => user?.isPublicProfile !== false);
  const [isSaving, setIsSaving] = useState(false);
  const [profileUrlCopied, setProfileUrlCopied] = useState(false);

  // Password Change State
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [isChangingPass, setIsChangingPass] = useState(false);

  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('profile'); // 'profile' | 'security' | 'rewards'
  const [isUploadingImage, setIsUploadingImage] = useState(false);

  // Upload custom file avatar
  const handleImageFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      return toast.error('Please select a valid image file (JPG, PNG, WebP)');
    }

    if (file.size > 5 * 1024 * 1024) {
      return toast.error('Image size must be less than 5MB');
    }

    try {
      setIsUploadingImage(true);
      const activeToken = token || localStorage.getItem('token');
      const formData = new FormData();
      formData.append('image', file);

      const { data } = await api.post('/api/user/upload-avatar', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          Authorization: `Bearer ${activeToken}`
        }
      });

      if (data.success) {
        toast.success(data.message || 'Profile photo updated successfully!');
        const newImg = data.image || data.user?.image;
        setProfileData((prev) => ({ ...prev, image: newImg }));
        if (setUser) {
          setUser((prev) => ({ ...prev, image: newImg }));
        }
      } else {
        toast.error(data.message || 'Failed to upload photo');
      }
    } catch (err) {
      console.error('Photo upload error:', err);
      toast.error(err.response?.data?.message || 'Error updating profile photo');
    } finally {
      setIsUploadingImage(false);
      e.target.value = '';
    }
  };

  // Select a preset verified avatar
  const handleSelectPresetAvatar = async (avatarUrl) => {
    try {
      setIsUploadingImage(true);
      const activeToken = token || localStorage.getItem('token');
      const { data } = await api.post('/api/user/upload-avatar', { imageUrl: avatarUrl }, {
        headers: {
          Authorization: `Bearer ${activeToken}`
        }
      });

      if (data.success) {
        toast.success('Profile avatar updated!');
        const newImg = data.image || data.user?.image;
        setProfileData((prev) => ({ ...prev, image: newImg }));
        if (setUser) {
          setUser((prev) => ({ ...prev, image: newImg }));
        }
      } else {
        toast.error(data.message || 'Failed to update avatar');
      }
    } catch (err) {
      toast.error('Error updating avatar');
    } finally {
      setIsUploadingImage(false);
    }
  };

  // Remove profile photo
  const handleRemovePhoto = async () => {
    try {
      setIsUploadingImage(true);
      const activeToken = token || localStorage.getItem('token');
      const { data } = await api.put('/api/user/profile', { image: '' }, {
        headers: {
          Authorization: `Bearer ${activeToken}`
        }
      });

      if (data.success) {
        toast.success('Profile photo removed');
        setProfileData((prev) => ({ ...prev, image: '' }));
        if (setUser) {
          setUser((prev) => ({ ...prev, image: '' }));
        }
      }
    } catch (err) {
      toast.error('Failed to remove photo');
    } finally {
      setIsUploadingImage(false);
    }
  };

  // Sync state if user loads into context after initial mount
  useEffect(() => {
    if (user) {
      setProfileData((prev) => prev || user);
      setName((prev) => (prev === '' ? (user.name || '') : prev));
      setPhone((prev) => (prev === '' ? (user.phone || '') : prev));
      setAddress((prev) => (prev === '' ? (user.address || '') : prev));
      setStats((prev) => ({
        ...prev,
        loyaltyPoints: user.loyaltyPoints ?? prev.loyaltyPoints,
        loyaltyTier: user.loyaltyTier || prev.loyaltyTier,
        referralCode: user.referralCode || prev.referralCode
      }));
    }
  }, [user]);

  // Fetch full profile data
  const fetchProfile = async () => {
    const activeToken = token || localStorage.getItem('token');
    if (!activeToken) {
      setLoading(false);
      setShowLogin(true);
      navigate('/');
      return;
    }

    try {
      const { data } = await api.get('/api/user/profile', {
        headers: {
          Authorization: `Bearer ${activeToken}`
        }
      });

      if (data.success) {
        setProfileData(data.user);
        setName(data.user.name || '');
        setPhone(data.user.phone || '');
        setAddress(data.user.address || '');
        if (data.stats) {
          setStats(data.stats);
        }
        if (setUser) {
          setUser((prev) => ({ ...prev, ...data.user }));
        }
      } else {
        toast.error(data.message || 'Failed to load profile');
      }
    } catch (error) {
      console.error('Fetch profile error:', error);
      if (error.response?.status === 401) {
        localStorage.removeItem('token');
        setShowLogin(true);
        navigate('/');
      } else {
        toast.error(error.response?.data?.message || 'Error loading profile details');
      }
    } finally {
      setLoading(false);
    }
  };

  // Run fetchProfile when token is available. DO NOT include user to prevent infinite loop.
  useEffect(() => {
    const activeToken = token || localStorage.getItem('token');
    if (!activeToken) {
      setShowLogin(true);
      navigate('/');
      return;
    }
    fetchProfile();
  }, [token]);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      return toast.error('Name cannot be empty');
    }

    try {
      setIsSaving(true);
      const activeToken = token || localStorage.getItem('token');
      const { data } = await api.put('/api/user/profile', {
        name,
        phone,
        address
      }, {
        headers: {
          Authorization: `Bearer ${activeToken}`
        }
      });

      if (data.success) {
        toast.success('Profile updated successfully!');
        setUser(data.user);
        setProfileData(data.user);
      } else {
        toast.error(data.message || 'Failed to update profile');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error updating profile');
    } finally {
      setIsSaving(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (!currentPassword || !newPassword) {
      return toast.error('Please enter all required password fields');
    }

    if (newPassword.length < 8) {
      return toast.error('New password must be at least 8 characters long');
    }

    if (newPassword !== confirmPassword) {
      return toast.error('New passwords do not match');
    }

    try {
      setIsChangingPass(true);
      const activeToken = token || localStorage.getItem('token');
      const { data } = await api.post('/api/user/change-password', {
        currentPassword,
        newPassword
      }, {
        headers: {
          Authorization: `Bearer ${activeToken}`
        }
      });

      if (data.success) {
        toast.success('Password changed successfully!');
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      } else {
        toast.error(data.message || 'Failed to change password');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || 'Error changing password');
    } finally {
      setIsChangingPass(false);
    }
  };

  const copyReferralCode = () => {
    const code = stats.referralCode || user?.referralCode || 'GORIDO2026';
    navigator.clipboard.writeText(code);
    setCopied(true);
    toast.success('Referral code copied to clipboard!');
    setTimeout(() => setCopied(false), 2500);
  };

  const shareReferralWhatsApp = () => {
    const code = stats.referralCode || user?.referralCode || 'GORIDO2026';
    const text = `Hey! Use my GoRido referral code *${code}* to get ₹250 off on your first outstation cab or airport ride with GoRido! Book online here: ${window.location.origin}/booking`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  const getTierColor = (tier) => {
    switch (tier) {
      case 'Platinum':
        return 'from-slate-700 via-slate-900 to-indigo-900 text-purple-200 border-purple-400/40';
      case 'Gold':
        return 'from-amber-500 via-amber-600 to-yellow-600 text-amber-50 border-amber-300/40';
      case 'Silver':
        return 'from-slate-400 via-slate-500 to-zinc-600 text-slate-100 border-slate-300/40';
      default:
        return 'from-amber-700 via-orange-800 to-amber-900 text-amber-100 border-amber-600/40';
    }
  };

  if (loading && !profileData && !user) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-3">
        <div className="w-10 h-10 border-4 border-primary border-t-transparent rounded-full animate-spin" />
        <p className="text-sm font-semibold text-slate-500">Loading your GoRido profile...</p>
      </div>
    );
  }

  return (
    <main className="relative overflow-hidden min-h-screen bg-gradient-to-b from-slate-50 via-white to-blue-50/30 pt-8 pb-24 sm:pb-12 px-4 sm:px-6 md:px-12 lg:px-24">
      <TravelLogPattern />
      <SEO
        title="My Profile & Loyalty Rewards - GoRido"
        description="Manage your GoRido account, view booking history statistics, access referral rewards and update your preferences."
      />

      <div className="max-w-5xl mx-auto space-y-6">
        {/* Top Header Card */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-8"
        >
          <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none" />

          <div className="relative flex flex-col sm:flex-row items-center sm:items-start gap-6">
            {/* Avatar with Camera Button & Upload State */}
            <div className="relative group">
              <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-slate-100 shadow-md flex items-center justify-center overflow-hidden border-2 border-white ring-2 ring-primary/20">
                {profileData?.image ? (
                  <img
                    src={profileData.image}
                    alt={profileData.name}
                    className="w-full h-full object-cover object-center block"
                  />
                ) : (
                  <div className="w-full h-full bg-primary/10 flex items-center justify-center text-primary font-black text-3xl">
                    {profileData?.name?.charAt(0)?.toUpperCase() || 'U'}
                  </div>
                )}

                {/* Upload Spinner Overlay */}
                {isUploadingImage && (
                  <div className="absolute inset-0 bg-slate-900/70 flex flex-col items-center justify-center text-white gap-1 z-20 backdrop-blur-xs">
                    <Loader2 size={22} className="animate-spin text-white" />
                    <span className="text-[10px] font-bold">Uploading...</span>
                  </div>
                )}
              </div>

              {/* Verified Badge */}
              <div className="absolute -bottom-2 -right-2 bg-emerald-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full border-2 border-white shadow-xs flex items-center gap-0.5 z-10">
                <ShieldCheck size={12} />
                <span>Verified</span>
              </div>

              {/* Camera Trigger Button */}
              <label
                htmlFor="header-avatar-input"
                className="absolute -top-2 -left-2 bg-white hover:bg-slate-50 text-slate-700 hover:text-primary p-2 rounded-xl border border-slate-200 shadow-md cursor-pointer hover:scale-110 active:scale-95 transition-all z-10 flex items-center justify-center"
                title="Change Profile Photo"
              >
                <Camera size={15} className="stroke-[2.5]" />
                <input
                  id="header-avatar-input"
                  type="file"
                  accept="image/png, image/jpeg, image/webp"
                  className="hidden"
                  onChange={handleImageFileUpload}
                  disabled={isUploadingImage}
                />
              </label>
            </div>

            {/* Profile Info */}
            <div className="flex-1 text-center sm:text-left space-y-1.5">
              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900">
                  {profileData?.name}
                </h1>
                <span
                  className={`bg-gradient-to-r ${getTierColor(
                    stats.loyaltyTier
                  )} text-[11px] font-bold px-3 py-0.5 rounded-full border shadow-xs inline-flex items-center gap-1`}
                >
                  <Award size={12} />
                  <span>{stats.loyaltyTier} Club Member</span>
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs font-semibold text-slate-500 pt-1">
                <span className="flex items-center gap-1">
                  <Mail size={14} className="text-slate-400" />
                  {profileData?.email}
                </span>
                {profileData?.phone && (
                  <span className="flex items-center gap-1">
                    <Phone size={14} className="text-slate-400" />
                    {profileData.phone}
                  </span>
                )}
                {profileData?.address && (
                  <span className="flex items-center gap-1">
                    <MapPin size={14} className="text-slate-400" />
                    {profileData.address}
                  </span>
                )}
              </div>

              <div className="pt-3 flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                <Link
                  to="/my-bookings"
                  className="px-4 py-2 bg-primary hover:bg-primary-dull text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-sm active:scale-95"
                >
                  <CalendarCheck size={14} />
                  <span>View All Bookings ({stats.totalBookings})</span>
                </Link>
                {profileData?._id && (
                  <Link
                    to={`/u/${profileData._id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-2 bg-blue-50 hover:bg-blue-100 text-blue-700 border border-blue-200/80 rounded-xl text-xs font-bold transition flex items-center gap-1.5 active:scale-95"
                  >
                    <Globe size={14} />
                    <span>View Public Profile</span>
                  </Link>
                )}
                <Link
                  to="/booking"
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition flex items-center gap-1.5 active:scale-95"
                >
                  <Car size={14} />
                  <span>Book New Trip</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Quick Metrics Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8 pt-6 border-t border-slate-100 text-center">
            <div className="p-3 bg-slate-50/80 rounded-2xl border border-slate-100">
              <span className="block text-2xl font-black text-slate-900">{stats.totalBookings}</span>
              <span className="text-[11px] font-semibold text-slate-500">Total Bookings</span>
            </div>
            <div className="p-3 bg-slate-50/80 rounded-2xl border border-slate-100">
              <span className="block text-2xl font-black text-emerald-600">{stats.completedTrips}</span>
              <span className="text-[11px] font-semibold text-slate-500">Completed Trips</span>
            </div>
            <div className="p-3 bg-slate-50/80 rounded-2xl border border-slate-100">
              <span className="block text-2xl font-black text-amber-600 flex items-center justify-center gap-1">
                <Sparkles size={18} />
                {stats.loyaltyPoints}
              </span>
              <span className="text-[11px] font-semibold text-slate-500">GoRido Points</span>
            </div>
            <div className="p-3 bg-slate-50/80 rounded-2xl border border-slate-100">
              <span className="block text-2xl font-black text-primary">
                {currency}{stats.totalSpent?.toLocaleString('en-IN') || 0}
              </span>
              <span className="text-[11px] font-semibold text-slate-500">Total Spent</span>
            </div>
          </div>
        </motion.div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto no-scrollbar scroll-smooth">
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'profile'
                ? 'bg-primary text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-100'
            }`}
          >
            <User size={14} />
            <span>Profile Details</span>
          </button>

          <button
            onClick={() => setActiveTab('rewards')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'rewards'
                ? 'bg-primary text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Gift size={14} />
            <span>Rewards & Referrals</span>
          </button>

          <button
            onClick={() => setActiveTab('security')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
              activeTab === 'security'
                ? 'bg-primary text-white shadow-xs'
                : 'bg-white text-slate-600 hover:bg-slate-100'
            }`}
          >
            <KeyRound size={14} />
            <span>Security & Password</span>
          </button>
        </div>

        {/* TAB 1: Edit Profile Details */}
        {activeTab === 'profile' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-5 sm:p-7 md:p-8"
          >
            <div className="mb-6">
              <h2 className="text-lg font-bold text-slate-900">Personal Information</h2>
              <p className="text-xs text-slate-500">
                Update your profile photo and contact details for faster checkout and driver dispatches.
              </p>
            </div>

            {/* Profile Photo Manager Card */}
            <div className="mb-8 p-4 sm:p-5 bg-gradient-to-r from-blue-50/80 via-slate-50 to-indigo-50/50 rounded-2xl border border-blue-100 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3.5 sm:gap-4 w-full lg:w-auto">
                <div className="relative w-16 h-16 rounded-2xl bg-slate-100 shrink-0 shadow-sm overflow-hidden border-2 border-white ring-1 ring-primary/20">
                  {profileData?.image ? (
                    <img
                      src={profileData.image}
                      alt={profileData.name}
                      className="w-full h-full object-cover object-center block"
                    />
                  ) : (
                    <div className="w-full h-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl">
                      {profileData?.name?.charAt(0)?.toUpperCase() || 'U'}
                    </div>
                  )}
                  {isUploadingImage && (
                    <div className="absolute inset-0 bg-slate-900/70 flex items-center justify-center text-white z-10 backdrop-blur-xs">
                      <Loader2 size={18} className="animate-spin text-white" />
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-bold text-slate-900">Profile Picture</h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Upload your own photo or pick a verified avatar.
                  </p>
                  <div className="flex flex-wrap items-center gap-2 mt-2.5">
                    <label
                      htmlFor="form-avatar-upload"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-xs cursor-pointer transition active:scale-95 select-none"
                    >
                      <Upload size={13} />
                      <span>{isUploadingImage ? 'Saving...' : 'Upload Photo'}</span>
                      <input
                        id="form-avatar-upload"
                        type="file"
                        accept="image/png, image/jpeg, image/webp"
                        className="hidden"
                        onChange={handleImageFileUpload}
                        disabled={isUploadingImage}
                      />
                    </label>

                    {profileData?.image && (
                      <button
                        type="button"
                        onClick={handleRemovePhoto}
                        disabled={isUploadingImage}
                        className="inline-flex items-center gap-1 px-3 py-1.5 bg-white hover:bg-rose-50 text-rose-600 hover:text-rose-700 border border-slate-200 hover:border-rose-200 rounded-xl text-xs font-bold transition cursor-pointer active:scale-95"
                      >
                        <Trash2 size={13} />
                        <span>Remove</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Quick Select Preset Avatars */}
              <div className="w-full lg:w-auto border-t lg:border-t-0 lg:border-l border-slate-200/80 pt-3.5 lg:pt-0 lg:pl-5">
                <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider block mb-2">
                  Or Choose Avatar
                </span>
                <div className="flex items-center gap-2 flex-wrap">
                  {PRESET_AVATARS.map((av) => (
                    <button
                      key={av.id}
                      type="button"
                      onClick={() => handleSelectPresetAvatar(av.url)}
                      disabled={isUploadingImage}
                      className={`relative w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden border-2 transition hover:scale-110 cursor-pointer shadow-2xs shrink-0 ${
                        profileData?.image === av.url
                          ? 'border-primary ring-2 ring-primary/40 scale-105'
                          : 'border-white hover:border-blue-400'
                      }`}
                      title={`Select ${av.name}`}
                    >
                      <img
                        src={av.url}
                        alt={av.name}
                        className="w-full h-full object-cover object-center"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <form onSubmit={handleUpdateProfile} className="space-y-4 max-w-xl">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Full Name</label>
                <div className="relative">
                  <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:bg-white focus:border-primary focus:outline-hidden transition"
                    placeholder="Your Full Name"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Email Address</label>
                <div className="relative">
                  <Mail size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    value={profileData?.email || ''}
                    disabled
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-100 border border-slate-200 rounded-xl text-sm text-slate-500 cursor-not-allowed"
                  />
                </div>
                <span className="text-[10px] text-slate-400 mt-1 block">
                  Email is locked to your account ID for security verification.
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Phone Number</label>
                <div className="relative">
                  <Phone size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:bg-white focus:border-primary focus:outline-hidden transition"
                    placeholder="+91 98765 43210"
                  />
                </div>
                <span className="text-[10px] text-slate-400 mt-1 block">
                  Used for instant trip updates and live driver tracking links via SMS & WhatsApp.
                </span>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Short Bio / Travel Note</label>
                <textarea
                  rows={2}
                  maxLength={300}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:bg-white focus:border-primary focus:outline-hidden transition resize-none"
                  placeholder="e.g. Frequent business traveler between Delhi and Jaipur. Passionate about road trips!"
                />
                <span className="text-[10px] text-slate-400 mt-1 block">
                  Displayed on your public profile if enabled.
                </span>
              </div>

              {/* Public Profile Settings Card */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                      <Globe size={14} className="text-primary" />
                      <span>Public Traveler Profile</span>
                    </h4>
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Allow others to view your verified member badge, tier status, and completed trips via link.
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isPublicProfile}
                      onChange={(e) => setIsPublicProfile(e.target.checked)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                  </label>
                </div>

                {profileData?._id && (
                  <div className="pt-2 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="text-slate-500 font-mono text-[11px] truncate max-w-xs">
                      {window.location.origin}/u/{profileData._id}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        const url = `${window.location.origin}/u/${profileData._id}`;
                        navigator.clipboard.writeText(url).then(() => {
                          setProfileUrlCopied(true);
                          toast.success('Public profile link copied!');
                          setTimeout(() => setProfileUrlCopied(false), 2000);
                        });
                      }}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-lg font-semibold text-xs transition cursor-pointer"
                    >
                      {profileUrlCopied ? <Check size={12} className="text-emerald-600" /> : <Copy size={12} />}
                      <span>{profileUrlCopied ? 'Copied' : 'Copy Link'}</span>
                    </button>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Home / Office Address</label>
                <div className="relative">
                  <MapPin size={16} className="absolute left-3.5 top-3 text-slate-400" />
                  <textarea
                    rows={2}
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:bg-white focus:border-primary focus:outline-hidden transition resize-none"
                    placeholder="Enter default pickup address or home landmark"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-6 py-2.5 bg-primary hover:bg-primary-dull text-white rounded-xl text-xs font-bold transition shadow-sm disabled:opacity-50 cursor-pointer active:scale-95"
                >
                  {isSaving ? 'Saving Changes...' : 'Save Profile Changes'}
                </button>
              </div>
            </form>
          </motion.div>
        )}

        {/* TAB 2: Rewards & Referral Program */}
        {activeTab === 'rewards' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Referral Hero Card */}
            <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-primary rounded-3xl p-6 sm:p-8 text-white shadow-md relative overflow-hidden">
              <div className="absolute top-0 right-0 -mr-10 -mt-10 w-48 h-48 bg-white/10 rounded-full blur-2xl" />

              <div className="relative max-w-xl space-y-3">
                <div className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-yellow-300">
                  <Gift size={14} />
                  <span>GoRido Referral & Rewards Program</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-black">
                  Invite Friends & Earn ₹250 Ride Credits!
                </h3>
                <p className="text-xs sm:text-sm text-blue-100 leading-relaxed">
                  Share your unique referral code. When your friend registers and takes their first trip, they get ₹250 instant discount, and you get 200 GoRido points credited directly to your wallet!
                </p>

                {/* Referral Code Box */}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-3 flex items-center gap-3">
                    <div>
                      <span className="block text-[10px] uppercase font-bold text-blue-200">Your Referral Code</span>
                      <span className="text-lg font-black tracking-wider text-yellow-300">
                        {stats.referralCode || user?.referralCode || 'GORIDO2026'}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={copyReferralCode}
                      className="p-2 bg-white text-primary hover:bg-yellow-300 hover:text-slate-900 rounded-xl transition cursor-pointer"
                      title="Copy Code"
                    >
                      {copied ? <Check size={16} /> : <Copy size={16} />}
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={shareReferralWhatsApp}
                    className="px-4 py-3 bg-emerald-500 hover:bg-emerald-600 text-white rounded-2xl text-xs font-bold transition flex items-center gap-2 shadow-sm cursor-pointer"
                  >
                    <Share2 size={16} />
                    <span>Share on WhatsApp</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Loyalty Tier Explainer */}
            <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-8">
              <h3 className="text-base font-bold text-slate-900 mb-2">GoRido Membership Benefits</h3>
              <p className="text-xs text-slate-500 mb-6">
                Earn 1 point for every ₹100 spent on completed rides. Redeem points for flat discounts at checkout!
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 rounded-2xl border border-amber-200/80 bg-amber-50/50 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-amber-600 text-white text-xs font-bold flex items-center justify-center">
                      B
                    </span>
                    <h4 className="text-xs font-bold text-amber-900">Bronze Tier (0-3 Trips)</h4>
                  </div>
                  <ul className="text-[11px] text-amber-800/80 space-y-1">
                    <li>✓ 100 Welcome Points</li>
                    <li>✓ Standard Cancellation Policies</li>
                    <li>✓ 24/7 Support Desk Access</li>
                  </ul>
                </div>

                <div className="p-4 rounded-2xl border border-slate-300 bg-slate-50 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-slate-500 text-white text-xs font-bold flex items-center justify-center">
                      S
                    </span>
                    <h4 className="text-xs font-bold text-slate-900">Silver Tier (3-8 Trips)</h4>
                  </div>
                  <ul className="text-[11px] text-slate-700 space-y-1">
                    <li>✓ 5% Points Earning Multiplier</li>
                    <li>✓ Priority Driver Dispatch</li>
                  </ul>
                </div>

                <div className="p-4 rounded-2xl border border-yellow-300 bg-yellow-50/60 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-yellow-500 text-white text-xs font-bold flex items-center justify-center">
                      G
                    </span>
                    <h4 className="text-xs font-bold text-yellow-900">Gold & Platinum Tier</h4>
                  </div>
                  <ul className="text-[11px] text-yellow-800 space-y-1">
                    <li>✓ 10% Points Multiplier</li>
                    <li>✓ Free Airport Toll & Waiting Perks</li>
                    <li>✓ Dedicated VIP Account Manager</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* TAB 3: Security & Password */}
        {activeTab === 'security' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-8"
          >
            <div className="mb-6">
              <h2 className="text-lg font-bold text-slate-900">Change Password</h2>
              <p className="text-xs text-slate-500">
                Ensure your account is protected with a strong password (at least 8 characters).
              </p>
            </div>

            <form onSubmit={handleChangePassword} className="space-y-4 max-w-md">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Current Password</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    required
                    className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:bg-white focus:border-primary focus:outline-hidden transition"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">New Password</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                    minLength={8}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:bg-white focus:border-primary focus:outline-hidden transition"
                    placeholder="Min 8 characters"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">Confirm New Password</label>
                <div className="relative">
                  <Lock size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                    minLength={8}
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-800 focus:bg-white focus:border-primary focus:outline-hidden transition"
                    placeholder="Repeat new password"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isChangingPass}
                  className="px-6 py-2.5 bg-primary hover:bg-primary-dull text-white rounded-xl text-xs font-bold transition shadow-sm disabled:opacity-50 cursor-pointer active:scale-95"
                >
                  {isChangingPass ? 'Updating Password...' : 'Update Password'}
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </div>
    </main>
  );
};

export default Profile;
