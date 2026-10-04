import React, { useEffect, useState } from 'react';
import Title from '../../components/owner/Title';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';
import { Tag, Plus, Trash2, Edit3, CheckCircle, XCircle, Calendar, Percent, IndianRupee } from 'lucide-react';

const ManageCoupons = () => {
  const { axios, currency } = useAppContext();
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCoupon, setEditingCoupon] = useState(null);

  const initialForm = {
    code: '',
    discountPercentage: 10,
    maxDiscount: 500,
    minBookingAmount: 1000,
    description: '',
    expiresAt: '',
    isActive: true,
    isPublic: false
  };

  const [form, setForm] = useState(initialForm);

  const fetchCoupons = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get('/api/pricing/coupons');
      if (data.success) {
        setCoupons(data.coupons || []);
      }
    } catch (error) {
      toast.error(error.message || 'Error fetching coupons');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

  const handleOpenAdd = () => {
    setEditingCoupon(null);
    setForm(initialForm);
    setModalOpen(true);
  };

  const handleOpenEdit = (coupon) => {
    setEditingCoupon(coupon);
    setForm({
      code: coupon.code,
      discountPercentage: coupon.discountPercentage,
      maxDiscount: coupon.maxDiscount,
      minBookingAmount: coupon.minBookingAmount,
      description: coupon.description || '',
      expiresAt: coupon.expiresAt ? new Date(coupon.expiresAt).toISOString().split('T')[0] : '',
      isActive: coupon.isActive !== undefined ? coupon.isActive : true,
      isPublic: Boolean(coupon.isPublic)
    });
    setModalOpen(true);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.code.trim()) {
      return toast.error('Coupon code is required');
    }

    try {
      const payload = {
        ...form,
        id: editingCoupon?._id,
        code: form.code.toUpperCase().trim(),
        discountPercentage: Number(form.discountPercentage),
        maxDiscount: Number(form.maxDiscount),
        minBookingAmount: Number(form.minBookingAmount),
        expiresAt: form.expiresAt ? new Date(form.expiresAt) : null
      };

      const { data } = await axios.post('/api/pricing/coupons/save', payload);
      if (data.success) {
        toast.success(data.message);
        setModalOpen(false);
        fetchCoupons();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message || 'Failed to save coupon');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this coupon?')) return;
    try {
      const { data } = await axios.delete(`/api/pricing/coupons/${id}`);
      if (data.success) {
        toast.success(data.message);
        fetchCoupons();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="flex-1 min-h-screen bg-[#F8FAFC] p-4 sm:p-6 md:p-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <Title title="Manage Promo Coupons" subTitle="Create, modify and monitor discount codes for customers" />
        </div>
        <button
          onClick={handleOpenAdd}
          className="px-5 py-2.5 bg-primary hover:bg-primary-dull text-white rounded-xl text-xs font-bold transition flex items-center gap-2 shadow-xs cursor-pointer active:scale-95"
        >
          <Plus size={16} />
          <span>Create New Coupon</span>
        </button>
      </div>

      {loading ? (
        <div className="py-20 text-center text-slate-400 font-medium text-sm">Loading coupons...</div>
      ) : coupons.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200/80 p-12 text-center max-w-md mx-auto space-y-4">
          <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto">
            <Tag size={28} />
          </div>
          <h3 className="text-base font-bold text-slate-800">No Coupons Configured</h3>
          <p className="text-xs text-slate-500">
            Create promotional codes like WELCOME10 or FESTIVE25 to attract more cab riders.
          </p>
          <button
            onClick={handleOpenAdd}
            className="px-4 py-2 bg-primary text-white rounded-xl text-xs font-bold cursor-pointer"
          >
            Add Your First Coupon
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {coupons.map((c) => {
            const isExpired = c.expiresAt && new Date(c.expiresAt) < new Date();
            return (
              <div
                key={c._id}
                className={`bg-white rounded-3xl border p-5 transition hover:shadow-md flex flex-col justify-between relative overflow-hidden ${
                  c.isActive && !isExpired ? 'border-slate-200/90' : 'border-slate-200 opacity-75 bg-slate-50/50'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 bg-primary/10 text-primary font-black text-sm tracking-wider rounded-xl font-mono">
                      {c.code}
                    </span>
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 ${
                        c.isActive && !isExpired
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-rose-100 text-rose-700'
                      }`}
                    >
                      {c.isActive && !isExpired ? (
                        <>
                          <CheckCircle size={12} /> Active
                        </>
                      ) : (
                        <>
                          <XCircle size={12} /> {isExpired ? 'Expired' : 'Disabled'}
                        </>
                      )}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-xl font-black text-slate-900">
                      {c.discountPercentage}% OFF
                    </h4>
                    <p className="text-xs text-slate-500 line-clamp-2 mt-0.5">
                      {c.description || `Get ${c.discountPercentage}% discount up to ${currency}${c.maxDiscount}`}
                    </p>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-2xl space-y-1.5 text-xs text-slate-600 font-medium">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Max Discount:</span>
                      <span className="font-bold text-slate-800">{currency}{c.maxDiscount}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Min Booking:</span>
                      <span className="font-bold text-slate-800">{currency}{c.minBookingAmount}</span>
                    </div>
                    {c.expiresAt && (
                      <div className="flex justify-between">
                        <span className="text-slate-400">Expires:</span>
                        <span className="font-bold text-slate-800">
                          {new Date(c.expiresAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100 mt-4">
                  <button
                    onClick={() => handleOpenEdit(c)}
                    className="p-2 hover:bg-slate-100 text-slate-600 hover:text-primary rounded-xl transition cursor-pointer"
                    title="Edit Coupon"
                  >
                    <Edit3 size={15} />
                  </button>
                  <button
                    onClick={() => handleDelete(c._id)}
                    className="p-2 hover:bg-rose-50 text-slate-400 hover:text-rose-600 rounded-xl transition cursor-pointer"
                    title="Delete Coupon"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Add / Edit Coupon Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-xl border border-slate-200 max-w-md w-full p-6 animate-in fade-in zoom-in-95 duration-150">
            <h3 className="text-base font-bold text-slate-900 mb-1">
              {editingCoupon ? 'Edit Coupon Code' : 'Create Promotional Coupon'}
            </h3>
            <p className="text-xs text-slate-500 mb-5">
              Set discount rates and minimum cart requirements for this promo.
            </p>

            <form onSubmit={handleSave} className="space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Coupon Code</label>
                <input
                  type="text"
                  value={form.code}
                  onChange={(e) => setForm({ ...form, code: e.target.value.toUpperCase() })}
                  required
                  placeholder="e.g. SUMMER25"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold tracking-wider uppercase text-slate-900 focus:bg-white focus:border-primary focus:outline-hidden"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Discount (%)</label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={form.discountPercentage}
                    onChange={(e) => setForm({ ...form, discountPercentage: e.target.value })}
                    required
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-primary focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Max Cap ({currency})</label>
                  <input
                    type="number"
                    min="0"
                    value={form.maxDiscount}
                    onChange={(e) => setForm({ ...form, maxDiscount: e.target.value })}
                    required
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-primary focus:outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Min Booking ({currency})</label>
                  <input
                    type="number"
                    min="0"
                    value={form.minBookingAmount}
                    onChange={(e) => setForm({ ...form, minBookingAmount: e.target.value })}
                    required
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-primary focus:outline-hidden"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Expiry Date</label>
                  <input
                    type="date"
                    value={form.expiresAt}
                    onChange={(e) => setForm({ ...form, expiresAt: e.target.value })}
                    className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-primary focus:outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Description / Tagline</label>
                <input
                  type="text"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  placeholder="e.g. Exclusive 10% discount on outstation cabs"
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:bg-white focus:border-primary focus:outline-hidden"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="isActive"
                  checked={form.isActive}
                  onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                  className="rounded text-primary focus:ring-primary h-4 w-4 cursor-pointer"
                />
                <label htmlFor="isActive" className="text-xs font-bold text-slate-700 cursor-pointer">
                  Activate this coupon immediately
                </label>
              </div>

              <div className="flex items-start gap-2">
                <input
                  type="checkbox"
                  id="isPublic"
                  checked={form.isPublic}
                  onChange={(e) => setForm({ ...form, isPublic: e.target.checked })}
                  className="mt-0.5 rounded text-primary focus:ring-primary h-4 w-4 cursor-pointer"
                />
                <label htmlFor="isPublic" className="text-xs font-bold text-slate-700 cursor-pointer">
                  Announce on the homepage with a countdown
                  <span className="block font-normal text-slate-500">Needs an end date. The countdown runs to that date, so the offer really ends then.</span>
                </label>
              </div>

              <div className="flex items-center justify-end gap-2 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-primary hover:bg-primary-dull text-white rounded-xl text-xs font-bold transition shadow-xs cursor-pointer"
                >
                  {editingCoupon ? 'Update Coupon' : 'Create Coupon'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageCoupons;
