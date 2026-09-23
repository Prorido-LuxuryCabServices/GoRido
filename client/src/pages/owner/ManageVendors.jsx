import React, { useEffect, useState, useRef } from 'react';
import Title from '../../components/owner/Title';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';
import { Building2, Search, Plus, Download, Upload, CheckCircle2, XCircle, Trash2, Edit2, Phone, Mail, MapPin, Car } from 'lucide-react';

const emptyVendorForm = {
  name: '',
  companyName: '',
  phone: '',
  email: '',
  city: 'Delhi NCR',
  fleetSize: 5,
  isWhitelisted: true,
  rating: 4.8,
  notes: ''
};

const ManageVendors = () => {
  const { axios } = useAppContext();
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [whitelistedOnly, setWhitelistedOnly] = useState(false);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingVendorId, setEditingVendorId] = useState(null);
  const [formData, setFormData] = useState(emptyVendorForm);
  const [saving, setSaving] = useState(false);

  // File Upload Ref
  const fileInputRef = useRef(null);

  const fetchVendors = async () => {
    try {
      setLoading(true);
      const url = `/api/owner/vendors?search=${encodeURIComponent(search)}&whitelistedOnly=${whitelistedOnly}`;
      const { data } = await axios.get(url);
      if (data.success) {
        setVendors(data.vendors || []);
      } else {
        toast.error(data.message || 'Failed to load vendors');
      }
    } catch (error) {
      toast.error(error.message || 'Server error loading vendors');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVendors();
  }, [search, whitelistedOnly]);

  const handleOpenAddModal = () => {
    setEditingVendorId(null);
    setFormData(emptyVendorForm);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (v) => {
    setEditingVendorId(v._id);
    setFormData({
      name: v.name || '',
      companyName: v.companyName || '',
      phone: v.phone || '',
      email: v.email || '',
      city: v.city || 'All India',
      fleetSize: v.fleetSize || 5,
      isWhitelisted: v.isWhitelisted !== undefined ? v.isWhitelisted : true,
      rating: v.rating || 4.8,
      notes: v.notes || ''
    });
    setIsModalOpen(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.companyName.trim() || !formData.phone.trim()) {
      toast.error('Company Name, Contact Person, and Phone number are required.');
      return;
    }

    try {
      setSaving(true);
      const endpoint = editingVendorId ? '/api/owner/vendors/update' : '/api/owner/vendors/add';
      const payload = editingVendorId ? { id: editingVendorId, ...formData } : formData;
      const { data } = await axios.post(endpoint, payload);

      if (data.success) {
        toast.success(data.message);
        setIsModalOpen(false);
        fetchVendors();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSaving(false);
    }
  };

  const handleToggleWhitelist = async (id) => {
    try {
      const { data } = await axios.post('/api/owner/vendors/toggle-whitelist', { id });
      if (data.success) {
        toast.success(data.message);
        fetchVendors();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleDeleteVendor = async (id, companyName) => {
    if (!window.confirm(`Are you sure you want to remove vendor '${companyName}'?`)) return;
    try {
      const { data } = await axios.post('/api/owner/vendors/delete', { id });
      if (data.success) {
        toast.success(data.message);
        fetchVendors();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Download CSV Template
  const handleDownloadTemplate = () => {
    const csvContent = "data:text/csv;charset=utf-8," +
      "companyName,name,phone,email,city,fleetSize,isWhitelisted,rating,notes\n" +
      "Shree Ganesh Fleet,Ramesh Sharma,9876543210,ramesh@fleet.com,Delhi NCR,15,true,4.9,Trusted outstation operator\n" +
      "Apex Cabs Mumbai,Sunil Patil,9820123456,sunil@apexcabs.in,Mumbai,25,true,4.8,Major airport & outstation partner";

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "gorido_vendors_template.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Vendor CSV template downloaded!");
  };

  // Handle Bulk Upload CSV
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const text = event.target.result;
        const lines = text.split(/\r?\n/).filter(line => line.trim().length > 0);
        if (lines.length <= 1) {
          toast.error("CSV file is empty or contains only headers.");
          return;
        }

        const headers = lines[0].split(',').map(h => h.trim().replace(/^["']|["']$/g, ''));
        const vendorsList = [];

        for (let i = 1; i < lines.length; i++) {
          const values = lines[i].split(',').map(v => v.trim().replace(/^["']|["']$/g, ''));
          if (values.length < 3) continue;

          const row = {};
          headers.forEach((h, idx) => {
            row[h] = values[idx] || '';
          });

          if (row.companyName && row.phone) {
            vendorsList.push({
              companyName: row.companyName,
              name: row.name || row.companyName,
              phone: row.phone,
              email: row.email || '',
              city: row.city || 'All India',
              fleetSize: Number(row.fleetSize) || 5,
              isWhitelisted: row.isWhitelisted === 'true' || row.isWhitelisted === '1',
              rating: Number(row.rating) || 4.8,
              notes: row.notes || ''
            });
          }
        }

        if (vendorsList.length === 0) {
          toast.error("No valid vendor records found in file.");
          return;
        }

        toast.loading(`Importing ${vendorsList.length} vendors...`, { id: 'bulk-import' });
        const { data } = await axios.post('/api/owner/vendors/bulk-import', { vendors: vendorsList });
        if (data.success) {
          toast.success(data.message, { id: 'bulk-import' });
          fetchVendors();
        } else {
          toast.error(data.message, { id: 'bulk-import' });
        }
      } catch (err) {
        toast.error("Failed to parse CSV: " + err.message, { id: 'bulk-import' });
      } finally {
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="px-4 py-8 md:px-10 w-full min-h-screen bg-slate-50">
      {/* Header & Controls */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <Title
          title="Vendor Directory & Dispatch Partners"
          subTitle="Manage fleet vendors supplying drivers and vehicles. Whitelisted vendors appear in dispatch dropdowns."
        />

        <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-auto">
          <button
            type="button"
            onClick={handleDownloadTemplate}
            className="px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition shadow-xs cursor-pointer"
          >
            <Download size={14} className="text-slate-500" />
            <span>Template</span>
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-3.5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition shadow-xs cursor-pointer"
          >
            <Upload size={14} className="text-slate-500" />
            <span>Bulk Import</span>
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileUpload}
            accept=".csv,text/csv"
            className="hidden"
          />

          <button
            type="button"
            onClick={handleOpenAddModal}
            className="px-4 py-2 rounded-xl bg-primary hover:bg-primary/90 text-white text-xs font-bold flex items-center gap-1.5 transition shadow-sm cursor-pointer"
          >
            <Plus size={15} />
            <span>Add Vendor</span>
          </button>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mt-6 bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-xs">
        <div className="relative flex-1 max-w-md">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by company, contact person, phone, city..."
            className="w-full pl-9 pr-4 py-2 bg-slate-50 rounded-xl border border-slate-200 text-xs outline-none focus:border-primary focus:bg-white transition"
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setWhitelistedOnly(false)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
              !whitelistedOnly ? 'bg-slate-900 text-white shadow-xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            All Vendors ({vendors.length})
          </button>
          <button
            type="button"
            onClick={() => setWhitelistedOnly(true)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer flex items-center gap-1.5 ${
              whitelistedOnly ? 'bg-emerald-600 text-white shadow-xs' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <CheckCircle2 size={13} />
            <span>Whitelisted Only</span>
          </button>
        </div>
      </div>

      {/* Vendors Data Table */}
      <div className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-xs mt-4">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs sm:text-sm text-slate-600">
            <thead className="bg-slate-50/80 text-slate-500 font-bold uppercase text-[11px] border-b border-slate-200">
              <tr>
                <th className="p-4">Vendor / Fleet Company</th>
                <th className="p-4">Contact Person</th>
                <th className="p-4">Phone & Email</th>
                <th className="p-4">Hub City</th>
                <th className="p-4">Fleet Size</th>
                <th className="p-4">Whitelist Status</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {vendors.map((v) => (
                <tr key={v._id} className="hover:bg-slate-50/50 transition">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-xl bg-blue-50 text-primary flex items-center justify-center font-bold shrink-0">
                        <Building2 size={16} />
                      </div>
                      <div>
                        <span className="font-bold text-slate-900 block leading-tight">{v.companyName}</span>
                        {v.notes && <span className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">{v.notes}</span>}
                      </div>
                    </div>
                  </td>

                  <td className="p-4 font-semibold text-slate-800">
                    {v.name}
                  </td>

                  <td className="p-4">
                    <div className="flex flex-col gap-0.5">
                      <span className="font-semibold text-slate-900 flex items-center gap-1.5">
                        <Phone size={12} className="text-slate-400" />
                        <span>{v.phone}</span>
                      </span>
                      {v.email && (
                        <span className="text-xs text-slate-500 flex items-center gap-1.5">
                          <Mail size={12} className="text-slate-400" />
                          <span>{v.email}</span>
                        </span>
                      )}
                    </div>
                  </td>

                  <td className="p-4">
                    <span className="inline-flex items-center gap-1 text-xs text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg">
                      <MapPin size={12} className="text-slate-500" />
                      <span>{v.city || 'All India'}</span>
                    </span>
                  </td>

                  <td className="p-4">
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-800 bg-blue-50 text-blue-700 px-2.5 py-1 rounded-lg">
                      <Car size={12} />
                      <span>{v.fleetSize || 5} Vehicles</span>
                    </span>
                  </td>

                  <td className="p-4">
                    <button
                      type="button"
                      onClick={() => handleToggleWhitelist(v._id)}
                      title="Click to toggle whitelist status"
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase transition cursor-pointer ${
                        v.isWhitelisted
                          ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      {v.isWhitelisted ? (
                        <>
                          <CheckCircle2 size={12} className="text-emerald-600" />
                          <span>Whitelisted</span>
                        </>
                      ) : (
                        <>
                          <XCircle size={12} className="text-slate-400" />
                          <span>Standard</span>
                        </>
                      )}
                    </button>
                  </td>

                  <td className="p-4 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleOpenEditModal(v)}
                        className="p-1.5 rounded-lg border border-slate-200 hover:border-primary hover:text-primary transition cursor-pointer text-slate-600"
                        title="Edit Vendor"
                      >
                        <Edit2 size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteVendor(v._id, v.companyName)}
                        className="p-1.5 rounded-lg border border-slate-200 hover:border-red-500 hover:text-red-600 transition cursor-pointer text-slate-600"
                        title="Delete Vendor"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {vendors.length === 0 && !loading && (
                <tr>
                  <td colSpan="7" className="p-12 text-center text-slate-400">
                    <Building2 size={32} className="mx-auto text-slate-300 mb-2" />
                    <p className="font-semibold">No fleet vendors found.</p>
                    <p className="text-xs text-slate-400 mt-1">Add your first fleet vendor or import an Excel/CSV list.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Vendor Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-7 max-w-lg w-full border border-slate-200 shadow-2xl animate-in fade-in zoom-in-95 duration-150">
            <h3 className="text-lg font-bold text-slate-900">
              {editingVendorId ? 'Edit Fleet Vendor' : 'Add New Fleet Vendor'}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Enter operator details. Whitelisted vendors will appear in the dispatch dropdown.
            </p>

            <form onSubmit={handleFormSubmit} className="mt-5 space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Company / Fleet Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.companyName}
                    onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                    placeholder="e.g. Shree Ganesh Cabs"
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 focus:border-primary outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Contact Person *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Ramesh Sharma"
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 focus:border-primary outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Phone Number *</label>
                  <input
                    type="text"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="e.g. 9876543210"
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 focus:border-primary outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Email (Optional)</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="e.g. ramesh@cabs.in"
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 focus:border-primary outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Hub City</label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    placeholder="e.g. Delhi NCR, Mumbai"
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 focus:border-primary outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Estimated Fleet Size</label>
                  <input
                    type="number"
                    min="1"
                    value={formData.fleetSize}
                    onChange={(e) => setFormData({ ...formData, fleetSize: Number(e.target.value) })}
                    className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 focus:border-primary outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-600 uppercase mb-1">Internal Notes</label>
                <textarea
                  rows="2"
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="e.g. Specializes in Innova Crysta and airport transfers..."
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 focus:border-primary outline-none resize-none"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="whitelist-check"
                  checked={formData.isWhitelisted}
                  onChange={(e) => setFormData({ ...formData, isWhitelisted: e.target.checked })}
                  className="w-4 h-4 rounded text-primary focus:ring-primary border-slate-300"
                />
                <label htmlFor="whitelist-check" className="text-xs font-semibold text-slate-700 cursor-pointer">
                  Mark as Whitelisted Partner (Shows in Dispatch Dropdown)
                </label>
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-4 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 text-xs font-bold rounded-xl bg-primary hover:bg-primary/90 text-white transition shadow-sm"
                >
                  {saving ? 'Saving...' : editingVendorId ? 'Update Vendor' : 'Create Vendor'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageVendors;
