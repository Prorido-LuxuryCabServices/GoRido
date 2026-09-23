import React, { useEffect, useState } from 'react';
import Title from '../../components/owner/Title';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

const ManageCustomers = () => {
  const { axios, currency } = useAppContext();
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  const [whitelistedOnly, setWhitelistedOnly] = useState(false);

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
      "name,email,phone,role,isWhitelisted\n" +
      "Rajesh Verma,rajesh@corporate.com,9811223344,user,true\n" +
      "Ananya Sen,ananya@business.in,9833445566,user,true";
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "gorido_corporate_customers_template.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("Corporate Customer CSV template downloaded!");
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
    </div>
  );
};

export default ManageCustomers;
