import React, { useEffect, useState } from 'react';
import { assets } from '../../assets/assets';
import Title from '../../components/owner/Title';
import { useAppContext } from '../../context/AppContext';
import { getCarDisplayImage } from '../../data/carViewImages';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { axios, isOwner, currency } = useAppContext();

  const [data, setData] = useState({
    totalCars: 0,
    totalBookings: 0,
    totalCustomers: 0,
    totalEnquiries: 0,
    pendingEnquiries: 0,
    pendingBookings: 0,
    confirmedBookings: 0,
    completedBookings: 0,
    cancelledBookings: 0,
    recentBookings: [],
    monthlyRevenue: 0,
    serviceRevenue: {}
  });

  const dashboardCards = [
    { title: "Total Bookings", value: data.totalBookings, sub: "All time reservations", icon: assets.listIconColored, color: "bg-blue-50 text-blue-700" },
    { title: "Total Revenue", value: `${currency}${data.monthlyRevenue}`, sub: "Collected / confirmed", icon: assets.tick_icon, color: "bg-green-50 text-green-700" },
    { title: "Active Fleet", value: data.totalCars, sub: "Listed vehicles", icon: assets.carIconColored, color: "bg-indigo-50 text-indigo-700" },
    { title: "Registered Customers", value: data.totalCustomers, sub: "Customer accounts", icon: assets.users_icon, color: "bg-purple-50 text-purple-700" },
    { title: "Pending Trips", value: data.pendingBookings, sub: "Awaiting confirmation", icon: assets.cautionIconColored, color: "bg-amber-50 text-amber-700" },
    { title: "Pending Enquiries", value: data.pendingEnquiries, sub: "Unanswered messages", icon: assets.listIconColored, color: "bg-rose-50 text-rose-700" },
  ];

  const fetchDashboardData = async () => {
    try {
      const { data: res } = await axios.get('/api/owner/dashboard');
      if (res.success) {
        if (res.dashboardData) setData(res.dashboardData);
      } else {
        toast.error(res.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (isOwner) {
      fetchDashboardData();
    }
  }, [isOwner]);

  // Setup checks: are online payments and the CRM connector switched on?
  const [setup, setSetup] = useState(null);
  useEffect(() => {
    if (!isOwner) return;
    const quiet = (p) => p.catch(() => ({ data: null }));
    Promise.all([
      quiet(axios.get('/api/payment/gateways')),
      quiet(axios.get('/api/owner/crm-status')),
      quiet(axios.get('/api/crm/summary')),
    ]).then(([pay, crm, sum]) =>
      setSetup({
        payments: Boolean(pay.data?.gateways?.find((g) => g.id === 'razorpay')?.isLive),
        external: crm.data?.zoho ? 'Zoho CRM' : crm.data?.webhook ? 'Webhook' : '',
        openLeads: sum.data?.summary?.totals?.open ?? 0,
        overdue: sum.data?.summary?.followUps?.overdue ?? 0,
      })
    );
  }, [axios, isOwner]);

  return (
    <div className="px-4 py-8 md:px-10 flex-1 bg-light/20 min-h-screen">
      <Title
        title="Admin Control Center"
        subTitle="Real-time platform analytics, bookings management, dynamic pricing status, and revenue performance."
      />

      {setup && (
        <div className="mt-5 flex flex-wrap gap-2 text-xs font-semibold">
          <span className={`rounded-full border px-3 py-1 ${setup.payments ? 'border-emerald-200 bg-emerald-50 text-emerald-700' : 'border-amber-200 bg-amber-50 text-amber-800'}`}>
            Online payments: {setup.payments ? 'Live (Razorpay)' : 'Off, add Razorpay keys on the server'}
          </span>
          <Link to="/owner/crm" className={`rounded-full border px-3 py-1 ${setup.overdue ? 'border-red-200 bg-red-50 text-red-700' : 'border-emerald-200 bg-emerald-50 text-emerald-700'}`}>
            CRM: {setup.openLeads} open lead{setup.openLeads === 1 ? '' : 's'}{setup.overdue ? `, ${setup.overdue} follow-up${setup.overdue === 1 ? '' : 's'} overdue` : ''}
          </Link>
          {setup.external && (
            <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-emerald-700">Also syncing to {setup.external}</span>
          )}
        </div>
      )}

      {/* Metrics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 my-8">
        {dashboardCards.map((card, index) => (
          <div
            key={index}
            className="flex items-center justify-between p-6 rounded-2xl border border-borderColor/80 bg-white shadow-xs"
          >
            <div>
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{card.title}</span>
              <p className="text-2xl font-extrabold text-gray-900 mt-1">{card.value}</p>
              <span className="text-[11px] text-gray-500 mt-0.5 block">{card.sub}</span>
            </div>
            <div className={`flex items-center justify-center w-12 h-12 rounded-2xl ${card.color}`}>
              <img src={card.icon} alt="" className="h-5 w-5" />
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-8">
        {/* Recent Bookings Table (Col 8) */}
        <div className="lg:col-span-8 p-6 bg-white border border-borderColor/80 rounded-3xl shadow-xs">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-borderColor/60">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Recent Booking Requests</h2>
              <p className="text-xs text-gray-400">Latest customer reservations across all mobility services</p>
            </div>
            <Link
              to="/owner/manage-bookings"
              className="text-xs font-bold text-primary hover:underline"
            >
              View All ➔
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="text-gray-400 font-bold uppercase border-b border-borderColor/60">
                  <th className="pb-3">Vehicle</th>
                  <th className="pb-3">Customer / Route</th>
                  <th className="pb-3">Fare</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-borderColor/50">
                {data.recentBookings.map((b) => (
                  <tr key={b._id} className="text-gray-700">
                    <td className="py-3 font-semibold text-gray-900 flex items-center gap-2">
                      <div className="w-10 h-8 rounded-lg bg-gradient-to-b from-slate-50 to-slate-100/60 p-0.5 border border-borderColor flex items-center justify-center shrink-0 overflow-hidden">
                        <img
                          src={getCarDisplayImage(b.car)}
                          alt=""
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                      <span>{b.car?.brand} {b.car?.model}</span>
                    </td>
                    <td className="py-3">
                      <div className="font-semibold text-gray-900">{b.customerName || b.user?.name || 'Customer'}</div>
                      <div className="text-gray-400 text-[11px]">{b.pickupLocation} {b.dropLocation && `➔ ${b.dropLocation}`}</div>
                    </td>
                    <td className="py-3 font-bold text-primary">
                      {currency}{b.price}
                    </td>
                    <td className="py-3">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold capitalize ${
                        b.status === 'confirmed'
                          ? 'bg-green-100 text-green-700'
                          : b.status === 'completed'
                          ? 'bg-blue-100 text-blue-700'
                          : b.status === 'cancelled'
                          ? 'bg-red-100 text-red-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}>
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))}

                {data.recentBookings.length === 0 && (
                  <tr>
                    <td colSpan="4" className="py-6 text-center text-gray-400">
                      No recent bookings available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Revenue & Services Distribution (Col 4) */}
        <div className="lg:col-span-4 space-y-6">
          {/* Quick Actions Card */}
          <div className="p-6 bg-white border border-borderColor/80 rounded-3xl shadow-xs">
            <h3 className="font-bold text-gray-900 text-base mb-4">Quick Management</h3>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <Link
                to="/owner/add-car"
                className="p-3.5 rounded-2xl bg-light/70 hover:bg-primary hover:text-white transition font-bold text-center border border-borderColor/60"
              >
                ➕ Add New Car
              </Link>
              <Link
                to="/owner/manage-pricing"
                className="p-3.5 rounded-2xl bg-light/70 hover:bg-primary hover:text-white transition font-bold text-center border border-borderColor/60"
              >
                ⚙️ Pricing Rules
              </Link>
              <Link
                to="/owner/manage-enquiries"
                className="p-3.5 rounded-2xl bg-light/70 hover:bg-primary hover:text-white transition font-bold text-center border border-borderColor/60"
              >
                ✉️ View Enquiries
              </Link>
              <Link
                to="/owner/manage-payments"
                className="p-3.5 rounded-2xl bg-light/70 hover:bg-primary hover:text-white transition font-bold text-center border border-borderColor/60"
              >
                💳 Payment Logs
              </Link>
            </div>
          </div>

          {/* Booking Breakdown */}
          <div className="p-6 bg-white border border-borderColor/80 rounded-3xl shadow-xs text-xs space-y-3">
            <h3 className="font-bold text-gray-900 text-base">Booking Status Split</h3>
            <div className="flex justify-between py-1 border-b border-borderColor/50">
              <span className="text-gray-500">Confirmed & Active</span>
              <span className="font-bold text-green-600">{data.confirmedBookings}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-borderColor/50">
              <span className="text-gray-500">Completed Trips</span>
              <span className="font-bold text-blue-600">{data.completedBookings}</span>
            </div>
            <div className="flex justify-between py-1 border-b border-borderColor/50">
              <span className="text-gray-500">Pending Review</span>
              <span className="font-bold text-amber-600">{data.pendingBookings}</span>
            </div>
            <div className="flex justify-between py-1">
              <span className="text-gray-500">Cancelled Bookings</span>
              <span className="font-bold text-red-600">{data.cancelledBookings}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
