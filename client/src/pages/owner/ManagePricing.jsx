import React, { useEffect, useState } from 'react';
import Title from '../../components/owner/Title';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

const ManagePricing = () => {
  const { axios, currency } = useAppContext();
  const [rules, setRules] = useState([]);
  const [coupons, setCoupons] = useState([]);
  const [activeTab, setActiveTab] = useState('rules');
  const [loading, setLoading] = useState(true);

  // Modal States
  const [ruleModalOpen, setRuleModalOpen] = useState(false);
  const [couponModalOpen, setCouponModalOpen] = useState(false);
  const [editingRule, setEditingRule] = useState(null);
  const [editingCoupon, setEditingCoupon] = useState(null);

  const initialRuleForm = {
    serviceType: 'outstation_oneway',
    vehicleCategory: 'All',
    title: '',
    baseFare: 500,
    includedKm: 0,
    perKmRate: 13,
    perHourRate: 100,
    driverAllowance: 300,
    nightCharge: 250,
    gstPercentage: 5,
    description: '',
    isActive: true
  };

  const initialCouponForm = {
    code: '',
    discountPercentage: 10,
    maxDiscount: 500,
    minBookingAmount: 1000,
    description: '',
    isActive: true
  };

  const [ruleForm, setRuleForm] = useState(initialRuleForm);
  const [couponForm, setCouponForm] = useState(initialCouponForm);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [rulesRes, couponsRes] = await Promise.all([
        axios.get('/api/pricing/rules'),
        axios.get('/api/pricing/coupons')
      ]);

      if (rulesRes.data.success) setRules(rulesRes.data.rules);
      if (couponsRes.data.success) setCoupons(couponsRes.data.coupons);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Save Pricing Rule
  const handleSaveRule = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...ruleForm,
        id: editingRule?._id,
        baseFare: Number(ruleForm.baseFare),
        includedKm: Number(ruleForm.includedKm),
        perKmRate: Number(ruleForm.perKmRate),
        perHourRate: Number(ruleForm.perHourRate),
        driverAllowance: Number(ruleForm.driverAllowance),
        nightCharge: Number(ruleForm.nightCharge),
        gstPercentage: Number(ruleForm.gstPercentage)
      };

      const { data } = await axios.post('/api/pricing/rules/save', payload);
      if (data.success) {
        toast.success(data.message);
        setRuleModalOpen(false);
        fetchData();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Delete Pricing Rule
  const handleDeleteRule = async (id) => {
    if (!window.confirm('Delete this dynamic pricing rule?')) return;
    try {
      const { data } = await axios.delete(`/api/pricing/rules/${id}`);
      if (data.success) {
        toast.success(data.message);
        fetchData();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Save Coupon
  const handleSaveCoupon = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...couponForm,
        id: editingCoupon?._id,
        discountPercentage: Number(couponForm.discountPercentage),
        maxDiscount: Number(couponForm.maxDiscount),
        minBookingAmount: Number(couponForm.minBookingAmount)
      };

      const { data } = await axios.post('/api/pricing/coupons/save', payload);
      if (data.success) {
        toast.success(data.message);
        setCouponModalOpen(false);
        fetchData();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Delete Coupon
  const handleDeleteCoupon = async (id) => {
    if (!window.confirm('Delete this promo coupon?')) return;
    try {
      const { data } = await axios.delete(`/api/pricing/coupons/${id}`);
      if (data.success) {
        toast.success(data.message);
        fetchData();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="px-4 py-8 md:px-10 w-full min-h-screen bg-light/20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Title
          title="Dynamic Pricing Engine & Coupons"
          subTitle="Configure base fares, per-km rates, driver allowances, GST tax rules, and promotional discount codes."
        />

        <div className="flex items-center gap-2 self-start sm:self-auto">
          {activeTab === 'rules' ? (
            <button
              onClick={() => {
                setEditingRule(null);
                setRuleForm(initialRuleForm);
                setRuleModalOpen(true);
              }}
              className="px-4 py-2 bg-primary hover:bg-primary-dull text-white text-xs font-bold rounded-xl transition shadow-sm cursor-pointer"
            >
              ➕ Add Pricing Rule
            </button>
          ) : (
            <button
              onClick={() => {
                setEditingCoupon(null);
                setCouponForm(initialCouponForm);
                setCouponModalOpen(true);
              }}
              className="px-4 py-2 bg-primary hover:bg-primary-dull text-white text-xs font-bold rounded-xl transition shadow-sm cursor-pointer"
            >
              ➕ Create Promo Code
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-3 mt-6 border-b border-borderColor/60 pb-3">
        <button
          onClick={() => setActiveTab('rules')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
            activeTab === 'rules' ? 'bg-primary text-white shadow-xs' : 'bg-white text-gray-600 border border-borderColor'
          }`}
        >
          Dynamic Pricing Rules ({rules.length})
        </button>
        <button
          onClick={() => setActiveTab('coupons')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
            activeTab === 'coupons' ? 'bg-primary text-white shadow-xs' : 'bg-white text-gray-600 border border-borderColor'
          }`}
        >
          Promo Coupons & Discounts ({coupons.length})
        </button>
      </div>

      {/* Rules Table */}
      {activeTab === 'rules' && (
        <div className="bg-white rounded-3xl overflow-hidden border border-borderColor shadow-xs mt-6">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs sm:text-sm text-gray-600">
              <thead className="bg-light/60 text-gray-500 font-bold uppercase text-[11px] border-b border-borderColor">
                <tr>
                  <th className="p-4">Service & Category</th>
                  <th className="p-4">Base Fare</th>
                  <th className="p-4">Per KM Rate</th>
                  <th className="p-4">Included KM</th>
                  <th className="p-4">Driver Allowance</th>
                  <th className="p-4">Night Charge</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-borderColor/60">
                {rules.map((rule) => (
                  <tr key={rule._id} className="hover:bg-light/30 transition">
                    <td className="p-4">
                      <p className="font-bold text-gray-900">{rule.title}</p>
                      <span className="text-[10px] text-gray-400">
                        {rule.serviceType} • {rule.vehicleCategory}
                      </span>
                    </td>
                    <td className="p-4 font-semibold text-gray-800">{currency}{rule.baseFare}</td>
                    <td className="p-4 font-bold text-primary">{currency}{rule.perKmRate}/km</td>
                    <td className="p-4 text-gray-600">{rule.includedKm} KM</td>
                    <td className="p-4 text-gray-600">{currency}{rule.driverAllowance}</td>
                    <td className="p-4 text-gray-600">{currency}{rule.nightCharge}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        rule.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {rule.isActive ? 'Active' : 'Disabled'}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => {
                            setEditingRule(rule);
                            setRuleForm(rule);
                            setRuleModalOpen(true);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-light hover:bg-gray-200 text-xs font-bold text-gray-700"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteRule(rule._id)}
                          className="px-2.5 py-1 rounded-lg border border-red-200 text-red-600 text-xs font-bold hover:bg-red-50"
                        >
                          ✕
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Coupons Table */}
      {activeTab === 'coupons' && (
        <div className="bg-white rounded-3xl overflow-hidden border border-borderColor shadow-xs mt-6">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs sm:text-sm text-gray-600">
              <thead className="bg-light/60 text-gray-500 font-bold uppercase text-[11px] border-b border-borderColor">
                <tr>
                  <th className="p-4">Coupon Code</th>
                  <th className="p-4">Discount</th>
                  <th className="p-4">Max Discount</th>
                  <th className="p-4">Min Booking Value</th>
                  <th className="p-4">Status</th>
                  <th className="p-4 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-borderColor/60">
                {coupons.map((coupon) => (
                  <tr key={coupon._id} className="hover:bg-light/30 transition">
                    <td className="p-4 font-bold text-gray-900 font-mono tracking-wider text-sm">
                      {coupon.code}
                    </td>
                    <td className="p-4 font-bold text-green-600">{coupon.discountPercentage}% OFF</td>
                    <td className="p-4 text-gray-700">{currency}{coupon.maxDiscount}</td>
                    <td className="p-4 text-gray-700">{currency}{coupon.minBookingAmount}</td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        coupon.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {coupon.isActive ? 'Active' : 'Expired'}
                      </span>
                    </td>
                    <td className="p-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => {
                            setEditingCoupon(coupon);
                            setCouponForm(coupon);
                            setCouponModalOpen(true);
                          }}
                          className="px-2.5 py-1 rounded-lg bg-light hover:bg-gray-200 text-xs font-bold text-gray-700"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteCoupon(coupon._id)}
                          className="px-2.5 py-1 rounded-lg border border-red-200 text-red-600 text-xs font-bold hover:bg-red-50"
                        >
                          ✕
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Rule Modal */}
      {ruleModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl border border-borderColor max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-bold text-gray-900 border-b border-borderColor/60 pb-3">
              {editingRule ? 'Edit Dynamic Pricing Rule' : 'Add Dynamic Pricing Rule'}
            </h3>

            <form onSubmit={handleSaveRule} className="mt-4 space-y-4 text-xs sm:text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Service Type *</label>
                  <select
                    value={ruleForm.serviceType}
                    onChange={(e) => setRuleForm({ ...ruleForm, serviceType: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-borderColor text-xs bg-white"
                  >
                    <option value="outstation_oneway">Outstation One-Way</option>
                    <option value="outstation_roundtrip">Outstation Round-Trip</option>
                    <option value="local_hourly">Local Hourly Rental</option>
                    <option value="airport_transfer">Airport Transfer</option>
                    <option value="daily_rental">Daily Self-Drive</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Vehicle Category *</label>
                  <select
                    value={ruleForm.vehicleCategory}
                    onChange={(e) => setRuleForm({ ...ruleForm, vehicleCategory: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-borderColor text-xs bg-white"
                  >
                    <option value="All">All Categories</option>
                    <option value="Sedan">Sedan</option>
                    <option value="SUV">SUV</option>
                    <option value="Luxury">Luxury</option>
                    <option value="Hatchback">Hatchback</option>
                    <option value="Tempo">Tempo Traveler</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Rule Title *</label>
                  <input
                    type="text"
                    value={ruleForm.title}
                    onChange={(e) => setRuleForm({ ...ruleForm, title: e.target.value })}
                    placeholder="e.g. Standard Sedan Outstation Rate"
                    className="w-full px-3 py-2 rounded-xl border border-borderColor text-xs"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Base Fare ({currency}) *</label>
                  <input
                    type="number"
                    value={ruleForm.baseFare}
                    onChange={(e) => setRuleForm({ ...ruleForm, baseFare: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-borderColor text-xs"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Per KM Rate ({currency}) *</label>
                  <input
                    type="number"
                    value={ruleForm.perKmRate}
                    onChange={(e) => setRuleForm({ ...ruleForm, perKmRate: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-borderColor text-xs"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Included KM</label>
                  <input
                    type="number"
                    value={ruleForm.includedKm}
                    onChange={(e) => setRuleForm({ ...ruleForm, includedKm: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-borderColor text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Driver Allowance ({currency})</label>
                  <input
                    type="number"
                    value={ruleForm.driverAllowance}
                    onChange={(e) => setRuleForm({ ...ruleForm, driverAllowance: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-borderColor text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Night Charge ({currency})</label>
                  <input
                    type="number"
                    value={ruleForm.nightCharge}
                    onChange={(e) => setRuleForm({ ...ruleForm, nightCharge: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-borderColor text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">GST Tax Percentage (%)</label>
                  <input
                    type="number"
                    value={ruleForm.gstPercentage}
                    onChange={(e) => setRuleForm({ ...ruleForm, gstPercentage: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-borderColor text-xs"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="ruleActive"
                  checked={ruleForm.isActive}
                  onChange={(e) => setRuleForm({ ...ruleForm, isActive: e.target.checked })}
                />
                <label htmlFor="ruleActive" className="text-xs font-semibold text-gray-700 cursor-pointer">
                  Rule is active in Dynamic Pricing Engine
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-borderColor">
                <button
                  type="button"
                  onClick={() => setRuleModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-borderColor text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-primary text-white text-xs font-bold"
                >
                  Save Rule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Coupon Modal */}
      {couponModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl border border-borderColor">
            <h3 className="text-lg font-bold text-gray-900 border-b border-borderColor/60 pb-3">
              {editingCoupon ? 'Edit Promo Coupon' : 'Create Promo Coupon'}
            </h3>

            <form onSubmit={handleSaveCoupon} className="mt-4 space-y-4 text-xs sm:text-sm">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Coupon Code *</label>
                <input
                  type="text"
                  value={couponForm.code}
                  onChange={(e) => setCouponForm({ ...couponForm, code: e.target.value.toUpperCase() })}
                  placeholder="e.g. GORIDO20"
                  className="w-full px-3 py-2 rounded-xl border border-borderColor text-xs font-mono font-bold uppercase"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Discount % *</label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={couponForm.discountPercentage}
                    onChange={(e) => setCouponForm({ ...couponForm, discountPercentage: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-borderColor text-xs"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Max Discount ({currency})</label>
                  <input
                    type="number"
                    value={couponForm.maxDiscount}
                    onChange={(e) => setCouponForm({ ...couponForm, maxDiscount: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-borderColor text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Min Booking Value ({currency})</label>
                <input
                  type="number"
                  value={couponForm.minBookingAmount}
                  onChange={(e) => setCouponForm({ ...couponForm, minBookingAmount: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl border border-borderColor text-xs"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="couponActive"
                  checked={couponForm.isActive}
                  onChange={(e) => setCouponForm({ ...couponForm, isActive: e.target.checked })}
                />
                <label htmlFor="couponActive" className="text-xs font-semibold text-gray-700 cursor-pointer">
                  Coupon is active
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-borderColor">
                <button
                  type="button"
                  onClick={() => setCouponModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-borderColor text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-primary text-white text-xs font-bold"
                >
                  Save Coupon
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManagePricing;
