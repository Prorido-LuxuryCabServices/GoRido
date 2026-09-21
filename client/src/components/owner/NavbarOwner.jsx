import React, { useState, useEffect, useRef } from 'react';
import { assets } from '../../assets/assets';
import { Link } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import { 
  Bell, 
  ExternalLink, 
  User, 
  ShieldCheck, 
  CalendarClock, 
  MessageSquareText, 
  ChevronRight,
  CheckCircle2
} from 'lucide-react';

const NavbarOwner = () => {
  const { user, axios, isOwner } = useAppContext();
  const [counts, setCounts] = useState({ pendingBookings: 0, pendingEnquiries: 0 });
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef(null);

  useEffect(() => {
    const fetchQuickStats = async () => {
      try {
        const { data } = await axios.get('/api/owner/dashboard');
        if (data.success && data.dashboardData) {
          setCounts({
            pendingBookings: data.dashboardData.pendingBookings || 0,
            pendingEnquiries: data.dashboardData.pendingEnquiries || 0
          });
        }
      } catch (err) {
        // silent catch for nav header
      }
    };

    if (isOwner) {
      fetchQuickStats();
    }
  }, [axios, isOwner]);

  // Click outside to close notification dropdown
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notificationRef.current && !notificationRef.current.contains(e.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const totalAlerts = counts.pendingBookings + counts.pendingEnquiries;

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between px-4 sm:px-8 py-3.5 bg-white/95 backdrop-blur-md border-b border-borderColor transition-all">
      {/* Brand & Breadcrumb */}
      <div className="flex items-center gap-3">
        <Link to="/" className="flex items-center gap-2">
          <img src={assets.logo} alt="GoRido" className="h-7 w-auto object-contain rounded-md" />
        </Link>
        <span className="hidden sm:inline-block w-px h-5 bg-slate-200" />
        <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-50 text-amber-800 border border-amber-200/60">
          <ShieldCheck size={13} className="text-amber-600" />
          <span>Admin Portal</span>
        </span>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2 sm:gap-4">
        {/* Live Website Link */}
        <Link
          to="/"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden md:inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-primary px-3 py-1.5 rounded-xl border border-slate-200 hover:border-primary/30 transition bg-slate-50/60 hover:bg-slate-100"
          title="Open live customer website in new tab"
        >
          <ExternalLink size={13} />
          <span>Live Website</span>
        </Link>

        {/* Notifications Bell */}
        <div className="relative" ref={notificationRef}>
          <button
            type="button"
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-xl text-slate-600 hover:text-primary hover:bg-slate-100 transition cursor-pointer"
            aria-label="View notifications"
          >
            <Bell size={18} />
            {totalAlerts > 0 && (
              <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-extrabold text-white animate-pulse">
                {totalAlerts > 9 ? '9+' : totalAlerts}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-slate-200/90 py-3 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="px-4 pb-2 border-b border-slate-100 flex items-center justify-between">
                <p className="text-xs font-bold text-slate-900">Admin Notifications</p>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                  {totalAlerts} Action Required
                </span>
              </div>

              <div className="py-2 px-2 space-y-1 text-xs">
                {counts.pendingBookings > 0 && (
                  <Link
                    to="/owner/manage-bookings"
                    onClick={() => setShowNotifications(false)}
                    className="flex items-center justify-between p-2.5 rounded-xl hover:bg-amber-50/70 text-slate-700 transition group"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                        <CalendarClock size={16} />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{counts.pendingBookings} Pending Bookings</p>
                        <p className="text-[10px] text-slate-400">Needs driver & car assignment</p>
                      </div>
                    </div>
                    <ChevronRight size={14} className="text-slate-300 group-hover:text-amber-600 transition" />
                  </Link>
                )}

                {counts.pendingEnquiries > 0 && (
                  <Link
                    to="/owner/manage-enquiries"
                    onClick={() => setShowNotifications(false)}
                    className="flex items-center justify-between p-2.5 rounded-xl hover:bg-blue-50/70 text-slate-700 transition group"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center shrink-0">
                        <MessageSquareText size={16} />
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{counts.pendingEnquiries} New Enquiries</p>
                        <p className="text-[10px] text-slate-400">Corporate & partner leads waiting</p>
                      </div>
                    </div>
                    <ChevronRight size={14} className="text-slate-300 group-hover:text-blue-600 transition" />
                  </Link>
                )}

                {totalAlerts === 0 && (
                  <div className="py-6 text-center text-slate-400">
                    <CheckCircle2 size={24} className="mx-auto text-emerald-500 mb-1.5" />
                    <p className="text-xs font-semibold text-slate-700">All caught up!</p>
                    <p className="text-[10px]">No pending bookings or unanswered enquiries.</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Profile Chip */}
        <Link
          to="/owner/profile"
          className="flex items-center gap-2.5 pl-1.5 pr-3 py-1 rounded-full border border-slate-200 hover:border-primary/40 bg-white hover:bg-slate-50 transition shadow-2xs"
          title="Open Admin Profile & Settings"
        >
          {user?.image ? (
            <img
              src={user.image}
              alt={user.name || "Admin"}
              className="w-7 h-7 rounded-full object-cover ring-1 ring-primary/30"
            />
          ) : (
            <div className="w-7 h-7 rounded-full bg-primary/10 text-primary font-bold text-xs flex items-center justify-center">
              {user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
            </div>
          )}
          <div className="hidden sm:flex flex-col items-start leading-none text-left">
            <span className="text-xs font-bold text-slate-800 max-w-[100px] truncate">
              {user?.name || 'Administrator'}
            </span>
            <span className="text-[10px] text-primary font-semibold mt-0.5 capitalize">
              {user?.role || 'Admin'}
            </span>
          </div>
        </Link>
      </div>
    </header>
  );
};

export default NavbarOwner;
