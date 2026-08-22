import React, { useEffect, useState } from 'react';
import Title from '../../components/owner/Title';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

const ManageServices = () => {
  const { axios, currency, fetchServices } = useAppContext();
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingService, setEditingService] = useState(null);

  const initialForm = {
    name: '',
    slug: '',
    serviceType: 'outstation_oneway',
    tagline: '',
    description: '',
    featuresText: '',
    startingPrice: 12,
    pricingUnit: 'per km',
    image: '',
    isActive: true,
    order: 0
  };

  const [form, setForm] = useState(initialForm);

  const fetchAdminServices = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get('/api/services/admin/all');
      if (data.success) {
        setServices(data.services);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminServices();
  }, []);

  const handleOpenModal = (service = null) => {
    if (service) {
      setEditingService(service);
      setForm({
        ...service,
        featuresText: service.features ? service.features.join('\n') : ''
      });
    } else {
      setEditingService(null);
      setForm(initialForm);
    }
    setModalOpen(true);
  };

  const handleSaveService = async (e) => {
    e.preventDefault();
    try {
      const features = form.featuresText
        .split('\n')
        .map((f) => f.trim())
        .filter((f) => f.length > 0);

      const payload = {
        ...form,
        id: editingService?._id,
        features,
        startingPrice: Number(form.startingPrice)
      };

      const { data } = await axios.post('/api/services/admin/save', payload);
      if (data.success) {
        toast.success(data.message);
        setModalOpen(false);
        fetchAdminServices();
        fetchServices();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleDeleteService = async (id) => {
    if (!window.confirm('Are you sure you want to delete this service?')) return;
    try {
      const { data } = await axios.delete(`/api/services/admin/${id}`);
      if (data.success) {
        toast.success(data.message);
        fetchAdminServices();
        fetchServices();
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
          title="Manage Mobility Services"
          subTitle="Configure GoRido service offerings, package descriptions, starting tariffs, and active availability."
        />
        <button
          onClick={() => handleOpenModal()}
          className="px-5 py-2.5 bg-primary hover:bg-primary-dull text-white text-xs font-bold rounded-xl transition shadow-md cursor-pointer self-start sm:self-auto"
        >
          ➕ Add New Service
        </button>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
        {services.map((srv) => (
          <div
            key={srv._id}
            className="bg-white rounded-3xl p-6 border border-borderColor shadow-xs flex flex-col justify-between"
          >
            <div>
              <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-light mb-4">
                <img
                  src={srv.image || 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=800'}
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-primary/10 text-primary">
                  {srv.serviceType}
                </span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    srv.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                  }`}
                >
                  {srv.isActive ? 'Active' : 'Inactive'}
                </span>
              </div>

              <h3 className="text-lg font-bold text-gray-900 mt-2">{srv.name}</h3>
              <p className="text-xs text-primary font-semibold">{srv.tagline}</p>
              <p className="text-xs text-gray-500 mt-2 line-clamp-2">{srv.description}</p>

              <div className="mt-4 pt-3 border-t border-borderColor/60 text-xs font-bold text-gray-800">
                Starting: <span className="text-primary">{currency}{srv.startingPrice} {srv.pricingUnit}</span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 mt-6 pt-4 border-t border-borderColor/60">
              <button
                type="button"
                onClick={() => handleOpenModal(srv)}
                className="px-3.5 py-1.5 rounded-xl border border-borderColor hover:border-primary text-gray-700 text-xs font-bold transition cursor-pointer"
              >
                Edit Service
              </button>
              <button
                type="button"
                onClick={() => handleDeleteService(srv._id)}
                className="px-3.5 py-1.5 rounded-xl border border-red-200 hover:bg-red-50 text-red-600 text-xs font-bold transition cursor-pointer"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Service Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-borderColor max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-borderColor/60 pb-3">
              <h3 className="text-xl font-bold text-gray-900">
                {editingService ? 'Edit Mobility Service' : 'Add New Service'}
              </h3>
              <button
                onClick={() => setModalOpen(false)}
                className="w-8 h-8 rounded-full bg-light text-gray-500 font-bold flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveService} className="mt-4 space-y-4 text-xs sm:text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Service Name *</label>
                  <input
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Outstation Cabs"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-borderColor text-sm outline-none focus:border-primary"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">URL Slug *</label>
                  <input
                    type="text"
                    value={form.slug}
                    onChange={(e) => setForm({ ...form, slug: e.target.value })}
                    placeholder="e.g. outstation-cabs"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-borderColor text-sm outline-none focus:border-primary"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Service Category *</label>
                  <select
                    value={form.serviceType}
                    onChange={(e) => setForm({ ...form, serviceType: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-borderColor text-sm outline-none focus:border-primary bg-white"
                  >
                    <option value="outstation_oneway">Outstation One-Way</option>
                    <option value="outstation_roundtrip">Outstation Round-Trip</option>
                    <option value="local_hourly">Local Hourly Rental</option>
                    <option value="airport_transfer">Airport Transfer</option>
                    <option value="daily_rental">Daily Self-Drive</option>
                    <option value="corporate">Corporate Mobility</option>
                    <option value="wedding">Weddings & Events</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Starting Price *</label>
                  <input
                    type="number"
                    value={form.startingPrice}
                    onChange={(e) => setForm({ ...form, startingPrice: e.target.value })}
                    placeholder="12"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-borderColor text-sm outline-none focus:border-primary"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Pricing Unit</label>
                  <input
                    type="text"
                    value={form.pricingUnit}
                    onChange={(e) => setForm({ ...form, pricingUnit: e.target.value })}
                    placeholder="per km / per 4 hrs / per day"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-borderColor text-sm outline-none focus:border-primary"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Banner Image URL</label>
                  <input
                    type="text"
                    value={form.image}
                    onChange={(e) => setForm({ ...form, image: e.target.value })}
                    placeholder="https://..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-borderColor text-sm outline-none focus:border-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Tagline</label>
                <input
                  type="text"
                  value={form.tagline}
                  onChange={(e) => setForm({ ...form, tagline: e.target.value })}
                  placeholder="e.g. Comfortable intercity one-way travel..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-borderColor text-sm outline-none focus:border-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">Description *</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  rows="3"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-borderColor text-sm outline-none focus:border-primary resize-y"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Features (One per line)
                </label>
                <textarea
                  value={form.featuresText}
                  onChange={(e) => setForm({ ...form, featuresText: e.target.value })}
                  placeholder="Zero return fare&#10;Doorstep pickup&#10;GPS enabled"
                  rows="3"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-borderColor text-sm outline-none focus:border-primary font-mono text-xs resize-y"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="isActive"
                  checked={form.isActive}
                  onChange={(e) => setForm({ ...form, isActive: e.target.checked })}
                  className="w-4 h-4 text-primary rounded"
                />
                <label htmlFor="isActive" className="text-xs font-semibold text-gray-800 cursor-pointer">
                  Service is active and visible on website
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-borderColor">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-2.5 rounded-xl border border-borderColor text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-primary hover:bg-primary-dull text-white text-xs font-bold shadow-md"
                >
                  Save Service
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageServices;
