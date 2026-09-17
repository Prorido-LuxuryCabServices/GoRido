import React, { useState, useEffect } from 'react';
import Title from '../../components/owner/Title';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';
import { 
  User, 
  ShieldCheck, 
  KeyRound, 
  Lock, 
  Camera, 
  CheckCircle2, 
  Clock, 
  Mail, 
  Phone, 
  MapPin, 
  Shield, 
  Save, 
  Activity,
  Car,
  FileText,
  BadgeCheck,
  AlertTriangle
} from 'lucide-react';

const ManageProfile = () => {
  const { user, axios, fetchUser } = useAppContext();

  const [activeTab, setActiveTab] = useState('account');
  const [loading, setLoading] = useState(false);

  // Profile Form state
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: ''
  });

  // Avatar upload
  const [avatarPreview, setAvatarPreview] = useState('');
  const [avatarFile, setAvatarFile] = useState(null);
  const [uploadingAvatar, setUploadingAvatar] = useState(false);

  // Password state
  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [passwordLoading, setPasswordLoading] = useState(false);

  // Recent system activity log state
  const [activities, setActivities] = useState([]);
  const [loadingActivity, setLoadingActivity] = useState(false);

  // Initialize form when user data loads
  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        phone: user.phone || '',
        address: user.address || ''
      });
      setAvatarPreview(user.image || '');
    }
  }, [user]);

  // Fetch recent system events for audit log tab
  useEffect(() => {
    const fetchRecentActivity = async () => {
      setLoadingActivity(true);
      try {
        const { data } = await axios.get('/api/owner/dashboard');
        if (data.success && data.dashboardData?.recentBookings) {
          const events = data.dashboardData.recentBookings.map((b) => ({
            id: b._id,
            action: `Trip Reservation #${b._id.slice(-6).toUpperCase()}`,
            detail: `${b.car?.brand || 'Car'} ${b.car?.model || ''} booked by ${b.user?.name || 'Customer'}`,
            time: new Date(b.createdAt || Date.now()).toLocaleDateString('en-IN', {
              month: 'short',
              day: 'numeric',
              hour: '2-digit',
              minute: '2-digit'
            }),
            status: b.status,
            type: 'booking'
          }));
          setActivities(events);
        }
      } catch (error) {
        // silent
      } finally {
        setLoadingActivity(false);
      }
    };

    fetchRecentActivity();
  }, [axios]);

  // Handle Profile Update
  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await axios.put('/api/user/profile', formData);
      if (data.success) {
        toast.success(data.message || 'Profile updated successfully');
        fetchUser();
      } else {
        toast.error(data.message || 'Failed to update profile');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  // Handle Avatar Change
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setAvatarFile(file);
      setAvatarPreview(URL.createObjectURL(file));
    }
  };

  const handleSaveAvatar = async () => {
    if (!avatarFile) return;
    setUploadingAvatar(true);
    try {
      const form = new FormData();
      form.append('image', avatarFile);
      const { data } = await axios.post('/api/owner/update-image', form);
      if (data.success) {
        toast.success(data.message || 'Photo updated successfully');
        setAvatarFile(null);
        fetchUser();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setUploadingAvatar(false);
    }
  };

  // Handle Password Change
  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (passwords.newPassword.length < 8) {
      toast.error('New password must be at least 8 characters long');
      return;
    }
    if (passwords.newPassword !== passwords.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }

    setPasswordLoading(true);
    try {
      const { data } = await axios.post('/api/user/change-password', {
        currentPassword: passwords.currentPassword,
        newPassword: passwords.newPassword
      });

      if (data.success) {
        toast.success(data.message || 'Password changed successfully');
        setPasswords({ currentPassword: '', newPassword: '', confirmPassword: '' });
      } else {
        toast.error(data.message || 'Failed to change password');
      }
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    } finally {
      setPasswordLoading(false);
    }
  };

  const staffId = user?._id ? `ADM-${user._id.slice(-6).toUpperCase()}` : 'ADM-001';

  return (
    <div className="px-4 py-8 md:px-10 flex-1 bg-light/20 min-h-screen">
      <Title
        title="Admin Profile & Access"
        subTitle="Manage your administrative credentials, access permissions, security keys, and platform activity."
      />

      {/* Profile Banner Card */}
      <div className="mt-8 bg-white border border-borderColor rounded-3xl p-6 sm:p-8 shadow-xs relative overflow-hidden">
        <div className="absolute -right-16 -top-16 w-60 h-60 bg-amber-500/5 rounded-full pointer-events-none" />
        
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 relative z-10">
          {/* Avatar with edit overlay */}
          <div className="relative group">
            <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-2 border-primary/20 shadow-sm bg-slate-100 flex items-center justify-center">
              {avatarPreview ? (
                <img
                  src={avatarPreview}
                  alt={user?.name || 'Admin'}
                  className="w-full h-full object-cover"
                />
              ) : (
                <User size={48} className="text-slate-400" />
              )}
            </div>

            <label
              htmlFor="avatar-upload"
              className="absolute -bottom-2 -right-2 p-2 bg-primary text-white rounded-xl shadow-md cursor-pointer hover:bg-primary-dull transition"
              title="Change Photo"
            >
              <Camera size={14} />
              <input
                id="avatar-upload"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileChange}
              />
            </label>
          </div>

          {/* Details */}
          <div className="flex-1 text-center sm:text-left space-y-1.5">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                {user?.name || 'Administrator'}
              </h2>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-200">
                <ShieldCheck size={13} className="text-amber-600" />
                <span>Super Admin</span>
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>Active</span>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-500 font-medium">
              {user?.email || 'admin@gorido.com'}
            </p>

            <div className="pt-2 flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-slate-600 font-semibold">
              <span className="bg-slate-50 px-3 py-1 rounded-lg border border-slate-200/80">
                Staff ID: <strong className="text-slate-900 font-mono">{staffId}</strong>
              </span>
              <span className="bg-slate-50 px-3 py-1 rounded-lg border border-slate-200/80">
                Authority: <strong className="text-slate-900">Root / Full Platform</strong>
              </span>
            </div>

            {avatarFile && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleSaveAvatar}
                  disabled={uploadingAvatar}
                  className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl bg-primary text-white text-xs font-bold shadow-sm hover:bg-primary-dull transition cursor-pointer"
                >
                  <Save size={14} />
                  <span>{uploadingAvatar ? 'Uploading...' : 'Save New Photo'}</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="mt-8 flex items-center gap-2 border-b border-borderColor overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setActiveTab('account')}
          className={`flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold rounded-t-xl transition cursor-pointer whitespace-nowrap ${
            activeTab === 'account'
              ? 'border-b-2 border-primary text-primary bg-primary/5'
              : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <User size={16} />
          <span>Account Information</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('security')}
          className={`flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold rounded-t-xl transition cursor-pointer whitespace-nowrap ${
            activeTab === 'security'
              ? 'border-b-2 border-primary text-primary bg-primary/5'
              : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <Lock size={16} />
          <span>Security &amp; Password</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('permissions')}
          className={`flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold rounded-t-xl transition cursor-pointer whitespace-nowrap ${
            activeTab === 'permissions'
              ? 'border-b-2 border-primary text-primary bg-primary/5'
              : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <Shield size={16} />
          <span>Access &amp; Permissions</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('activity')}
          className={`flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-bold rounded-t-xl transition cursor-pointer whitespace-nowrap ${
            activeTab === 'activity'
              ? 'border-b-2 border-primary text-primary bg-primary/5'
              : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          <Activity size={16} />
          <span>Recent Platform Log</span>
        </button>
      </div>

      {/* Tab 1: Account Information */}
      {activeTab === 'account' && (
        <form onSubmit={handleUpdateProfile} className="mt-6 bg-white border border-borderColor rounded-3xl p-6 sm:p-8 shadow-xs max-w-3xl space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-base font-bold text-slate-900">Personal &amp; Contact Details</h3>
            <p className="text-xs text-slate-500 mt-0.5">Keep your administrative profile up to date for communications and support alerts.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Full Name</label>
              <div className="relative">
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary font-medium"
                  placeholder="e.g. John Doe"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Phone Number</label>
              <div className="relative">
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary font-medium"
                  placeholder="e.g. +91 98765 43210"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Admin Email Address (Read-only)</label>
              <input
                type="email"
                value={user?.email || ''}
                readOnly
                disabled
                className="w-full px-3.5 py-2.5 text-sm bg-slate-100 border border-slate-200 rounded-xl text-slate-500 cursor-not-allowed font-medium"
              />
              <span className="text-[11px] text-slate-400 mt-1 block">Managed by root authentication provider.</span>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Designation / Role</label>
              <input
                type="text"
                value="Super Administrator / Operations Head"
                readOnly
                disabled
                className="w-full px-3.5 py-2.5 text-sm bg-slate-100 border border-slate-200 rounded-xl text-slate-500 cursor-not-allowed font-medium"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Office / Base Location</label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary font-medium"
                placeholder="e.g. Central Operations Hub, New Delhi, India"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-end">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary hover:bg-primary-dull text-white rounded-xl text-xs sm:text-sm font-bold shadow-sm transition hover:shadow cursor-pointer"
            >
              <Save size={15} />
              <span>{loading ? 'Saving Changes...' : 'Save Profile Details'}</span>
            </button>
          </div>
        </form>
      )}

      {/* Tab 2: Security & Password */}
      {activeTab === 'security' && (
        <form onSubmit={handleChangePassword} className="mt-6 bg-white border border-borderColor rounded-3xl p-6 sm:p-8 shadow-xs max-w-2xl space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-base font-bold text-slate-900">Change Admin Password</h3>
            <p className="text-xs text-slate-500 mt-0.5">Ensure your administrator account uses a strong, unique password.</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Current Password</label>
              <input
                type="password"
                value={passwords.currentPassword}
                onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary font-medium"
                placeholder="Enter current password"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">New Password</label>
              <input
                type="password"
                value={passwords.newPassword}
                onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary font-medium"
                placeholder="Minimum 8 characters"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">Confirm New Password</label>
              <input
                type="password"
                value={passwords.confirmPassword}
                onChange={(e) => setPasswords({ ...passwords, confirmPassword: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary font-medium"
                placeholder="Re-type new password"
                required
              />
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200/80 flex items-start gap-3">
            <AlertTriangle size={18} className="text-amber-600 shrink-0 mt-0.5" />
            <div className="text-xs text-amber-900 leading-relaxed">
              <strong className="block font-bold">Important Security Note</strong>
              Changing your admin password will invalidate active sessions on other devices. Keep your credentials confidential.
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-end">
            <button
              type="submit"
              disabled={passwordLoading}
              className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary hover:bg-primary-dull text-white rounded-xl text-xs sm:text-sm font-bold shadow-sm transition hover:shadow cursor-pointer"
            >
              <KeyRound size={15} />
              <span>{passwordLoading ? 'Updating Password...' : 'Update Password'}</span>
            </button>
          </div>
        </form>
      )}

      {/* Tab 3: Access & Permissions */}
      {activeTab === 'permissions' && (
        <div className="mt-6 bg-white border border-borderColor rounded-3xl p-6 sm:p-8 shadow-xs max-w-4xl space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-base font-bold text-slate-900">Assigned Platform Privileges</h3>
            <p className="text-xs text-slate-500 mt-0.5">Your account is granted high-privilege access across the complete GoRido ecosystem.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                module: "Fleet & Inventory Management",
                desc: "Create, modify, toggle active status, and decommission vehicles.",
                access: "Full Access (Read/Write/Delete)",
                badge: "Active"
              },
              {
                module: "Trips & Bookings Engine",
                desc: "View all reservations, confirm/cancel trips, override pricing, print tax invoices.",
                access: "Full Access (Read/Write)",
                badge: "Active"
              },
              {
                module: "Dynamic Pricing & Multipliers",
                desc: "Configure per-km rates, night charges, state permits, and airport surcharges.",
                access: "Full Access (Read/Write)",
                badge: "Active"
              },
              {
                module: "Promotions & Coupon CMS",
                desc: "Create percentage/flat discounts, set redemption caps, activate/expire codes.",
                access: "Full Access (Read/Write)",
                badge: "Active"
              },
              {
                module: "Customer Directory & Documents",
                desc: "Review user contact details, verification documents, and rental history.",
                access: "Full Access (Read/Write)",
                badge: "Active"
              },
              {
                module: "B2B Enquiries & Corporate Leads",
                desc: "Review inbound leads, corporate accounts, driver applications, update status.",
                access: "Full Access (Read/Write)",
                badge: "Active"
              },
              {
                module: "Payment & Financial Reconciliation",
                desc: "Monitor Razorpay/Stripe transactions, payment settlement status, and refunds.",
                access: "Full Access (Read/Write)",
                badge: "Active"
              },
              {
                module: "Blog & Content Management",
                desc: "Publish SEO articles, update travel guides, and manage public knowledge base.",
                access: "Full Access (Read/Write)",
                badge: "Active"
              }
            ].map((item, idx) => (
              <div key={idx} className="p-4 rounded-2xl border border-slate-200/80 bg-slate-50/50 flex items-start gap-3">
                <BadgeCheck size={20} className="text-emerald-600 shrink-0 mt-0.5" />
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs sm:text-sm font-bold text-slate-900">{item.module}</h4>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                      {item.badge}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                  <p className="text-[11px] text-primary font-semibold mt-2">{item.access}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Recent Activity Log */}
      {activeTab === 'activity' && (
        <div className="mt-6 bg-white border border-borderColor rounded-3xl p-6 sm:p-8 shadow-xs max-w-4xl space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h3 className="text-base font-bold text-slate-900">Platform Activity Stream</h3>
            <p className="text-xs text-slate-500 mt-0.5">Latest bookings and operations recorded by the system.</p>
          </div>

          {loadingActivity ? (
            <div className="py-8 text-center text-xs text-slate-400">Loading activity feed...</div>
          ) : activities.length > 0 ? (
            <div className="space-y-3">
              {activities.map((act, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 rounded-2xl border border-slate-200/70 bg-slate-50/40 hover:bg-slate-50 transition"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                      <Car size={16} />
                    </div>
                    <div>
                      <p className="text-xs sm:text-sm font-bold text-slate-900">{act.action}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{act.detail}</p>
                    </div>
                  </div>

                  <div className="text-right">
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full capitalize ${
                      act.status === 'confirmed' ? 'bg-emerald-100 text-emerald-800' :
                      act.status === 'pending' ? 'bg-amber-100 text-amber-800' :
                      act.status === 'completed' ? 'bg-blue-100 text-blue-800' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {act.status}
                    </span>
                    <p className="text-[11px] text-slate-400 mt-1 flex items-center justify-end gap-1">
                      <Clock size={11} />
                      <span>{act.time}</span>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-12 text-center text-slate-400">
              <CheckCircle2 size={32} className="mx-auto text-slate-300 mb-2" />
              <p className="text-sm font-bold text-slate-700">No Recent Activity Recorded</p>
              <p className="text-xs text-slate-400">New bookings and enquiries will automatically appear here.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ManageProfile;
