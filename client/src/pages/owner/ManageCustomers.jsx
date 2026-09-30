import React, { useEffect, useRef, useState } from 'react';
import Title from '../../components/owner/Title';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

const ManageCustomers = () => {
  const { axios, currency } = useAppContext();
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const [whitelistedOnly, setWhitelistedOnly] = useState(false);
  const fileInputRef = useRef(null);
  const [showAdd, setShowAdd] = useState(false);
  const [newCustomer, setNewCustomer] = useState({ name: '', phone: '', email: '', isWhitelisted: true });

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get('/api/owner/customers');
      if (data.success) {
        setCustomers(data.customers);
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
    fetchCustomers();
  }, []);

  const handleToggleWhitelist = async (userId) => {
    try {
      const { data } = await axios.post('/api/owner/customers/toggle-whitelist', { userId });
      if (data.success) {
        toast.success(data.message);
        fetchCustomers();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleDownloadCustomerTemplate = () => {
    const csvContent = "data:text/csv;charset=utf-8," +
      "name,email,phone,isWhitelisted\n" +
      "Rajesh Verma,rajesh@corporate.com,9811223344,true\n" +
      "Ananya Sen,ananya@business.in,9833445566,true";
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "gorido_corporate_customers_template.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Corporate Customer CSV template downloaded!");
  };

  // Bulk upload: same columns as the template (name, email, phone, isWhitelisted)
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const lines = String(event.target.result).split(/\r?\n/).filter((line) => line.trim());
        if (lines.length <= 1) {
          toast.error('The file is empty or only has the header row.');
          return;
        }
        const headers = lines[0].split(',').map((h) => h.trim().replace(/^["']|["']$/g, ''));
        const rows = lines.slice(1).map((line) => {
          const values = line.split(',').map((v) => v.trim().replace(/^["']|["']$/g, ''));
          return Object.fromEntries(headers.map((h, i) => [h, values[i] || '']));
        });
        toast.loading(`Importing ${rows.length} customers...`, { id: 'customer-import' });
        const { data } = await axios.post('/api/owner/customers/bulk-import', { customers: rows });
        toast.dismiss('customer-import');
        if (data.success) {
          toast.success(data.message);
          fetchCustomers();
        } else {
          toast.error(data.message);
        }
      } catch (error) {
        toast.dismiss('customer-import');
        toast.error(error.message);
      } finally {
        if (fileInputRef.current) fileInputRef.current.value = '';
      }
    };
    reader.readAsText(file);
  };

  const handleAddCustomer = async (e) => {
    e.preventDefault();
    try {
      const { data } = await axios.post('/api/owner/customers/add', newCustomer);
      if (data.success) {
        toast.success(data.message);
        setShowAdd(false);
        setNewCustomer({ name: '', phone: '', email: '', isWhitelisted: true });
        fetchCustomers();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const filtered = customers.filter(
    (c) => {
      const matchesSearch = c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.email.toLowerCase().includes(search.toLowerCase()) ||
        (c.phone && c.phone.includes(search));
      const matchesWhitelist = !whitelistedOnly || c.isWhitelisted;
      return matchesSearch && matchesWhitelist;
    }
  );

  return (
    <div className="px-4 py-8 md:px-10 w-full min-h-screen bg-light/20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Title
          title="Customer Directory & Whitelisted Profiles"
          subTitle="View registered customer accounts, corporate clients, booking statistics, and toggle whitelist status."
        />

        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
          <button
            type="button"
            onClick={handleDownloadCustomerTemplate}
            className="px-3.5 py-2 rounded-xl border border-borderColor bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition shadow-xs cursor-pointer"
          >
            <span>Download Template</span>
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-3.5 py-2 rounded-xl border border-borderColor bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition shadow-xs cursor-pointer"
          >
            <span>Upload CSV</span>
          </button>
          <input ref={fileInputRef} type="file" accept=".csv,text/csv" className="hidden" onChange={handleFileUpload} />
          <button
            type="button"
            onClick={() => setShowAdd(true)}
            className="px-3.5 py-2 rounded-xl bg-primary hover:bg-primary-dull text-white text-xs font-semibold flex items-center gap-1.5 transition shadow-xs cursor-pointer"
          >
            <span>＋ Add Customer</span>
          </button>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, phone..."
            className="px-4 py-2 rounded-xl border border-borderColor text-xs outline-none focus:border-primary w-full sm:w-64 bg-white"
          />
        </div>
      </div>

      <div className="flex items-center gap-2 mt-4">
        <button
          type="button"
          onClick={() => setWhitelistedOnly(false)}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
            !whitelistedOnly ? 'bg-slate-900 text-white shadow-xs' : 'bg-white border border-borderColor text-slate-600 hover:bg-slate-50'
          }`}
        >
          All Clients ({customers.length})
        </button>
        <button
          type="button"
          onClick={() => setWhitelistedOnly(true)}
          className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
            whitelistedOnly ? 'bg-emerald-600 text-white shadow-xs' : 'bg-white border border-borderColor text-slate-600 hover:bg-slate-50'
          }`}
        >
          Whitelisted Clients Only
        </button>
      </div>

      <div className="bg-white rounded-3xl overflow-hidden border border-borderColor shadow-xs mt-6">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs sm:text-sm text-gray-600">
            <thead className="bg-light/60 text-gray-500 font-bold uppercase text-[11px] border-b border-borderColor">
              <tr>
                <th className="p-4">Customer Name</th>
                <th className="p-4">Email Address</th>
                <th className="p-4">Phone Number</th>
                <th className="p-4">Total Bookings</th>
                <th className="p-4">Total Spent</th>
                <th className="p-4">Role</th>
                <th className="p-4">Whitelist Status</th>
                <th className="p-4">Joined Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-borderColor/60">
              {filtered.map((c) => (
                <tr key={c._id} className="hover:bg-light/30 transition">
                  <td className="p-4 font-bold text-gray-900 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center text-xs">
                      {c.name.charAt(0).toUpperCase()}
                    </div>
                    <span>{c.name}</span>
                  </td>
                  <td className="p-4 text-gray-600">{c.email}</td>
                  <td className="p-4 text-gray-600">{c.phone || 'N/A'}</td>
                  <td className="p-4 font-bold text-gray-800">{c.bookingCount || 0}</td>
                  <td className="p-4 font-extrabold text-primary">{currency}{c.totalSpent || 0}</td>
                  <td className="p-4">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                      c.role === 'owner' || c.role === 'admin'
                        ? 'bg-purple-100 text-purple-700'
                        : 'bg-gray-100 text-gray-700'
                    }`}>
                      {c.role}
                    </span>
                  </td>
                  <td className="p-4">
                    <button
                      type="button"
                      onClick={() => handleToggleWhitelist(c._id)}
                      title="Toggle customer whitelist status"
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase transition cursor-pointer ${
                        c.isWhitelisted
                          ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      <span>{c.isWhitelisted ? 'Whitelisted' : 'Standard'}</span>
                    </button>
                  </td>
                  <td className="p-4 text-gray-400 text-xs">
                    {c.createdAt ? new Date(c.createdAt).toLocaleDateString() : 'N/A'}
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && !loading && (
                <tr>
                  <td colSpan="8" className="p-8 text-center text-gray-400">
                    No customers found matching search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4" onClick={() => setShowAdd(false)}>
          <form
            onSubmit={handleAddCustomer}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md space-y-3 rounded-3xl border border-slate-200 bg-white p-6 shadow-xl"
          >
            <h3 className="text-base font-bold text-slate-900">Add customer</h3>
            <p className="text-xs text-slate-500">For customers who book by phone or WhatsApp. They can set a password later with "Forgot password".</p>
            <input required value={newCustomer.name} onChange={(e) => setNewCustomer({ ...newCustomer, name: e.target.value })} placeholder="Full name *" className="w-full rounded-xl border border-borderColor px-3 py-2 text-sm" />
            <input value={newCustomer.phone} onChange={(e) => setNewCustomer({ ...newCustomer, phone: e.target.value })} placeholder="Mobile number" className="w-full rounded-xl border border-borderColor px-3 py-2 text-sm" />
            <input type="email" value={newCustomer.email} onChange={(e) => setNewCustomer({ ...newCustomer, email: e.target.value })} placeholder="Email (optional if mobile is given)" className="w-full rounded-xl border border-borderColor px-3 py-2 text-sm" />
            <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
              <input type="checkbox" checked={newCustomer.isWhitelisted} onChange={(e) => setNewCustomer({ ...newCustomer, isWhitelisted: e.target.checked })} />
              Whitelisted customer
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button type="button" onClick={() => setShowAdd(false)} className="rounded-xl border border-borderColor px-4 py-2 text-xs font-semibold text-slate-700">Cancel</button>
              <button type="submit" className="rounded-xl bg-primary px-4 py-2 text-xs font-bold text-white">Save customer</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default ManageCustomers;
