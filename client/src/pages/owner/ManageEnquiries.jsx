import React, { useEffect, useState } from 'react';
import Title from '../../components/owner/Title';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

const emptyEstimateForm = {
  amount: '',
  description: '',
  carId: '',
  serviceType: '',
  pickupDate: '',
  returnDate: '',
  pickupLocation: '',
  dropLocation: ''
};

const ManageEnquiries = () => {
  const { axios, cars, currency } = useAppContext();
  const [enquiries, setEnquiries] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [adminNotes, setAdminNotes] = useState('');
  const [loading, setLoading] = useState(true);
  const [estimateForm, setEstimateForm] = useState(emptyEstimateForm);
  const [sendingEstimate, setSendingEstimate] = useState(false);
  const [estimateLink, setEstimateLink] = useState('');

  const fetchEnquiries = async () => {
    try {
      setLoading(true);
      const url = statusFilter === 'all' ? '/api/enquiry/list' : `/api/enquiry/list?status=${statusFilter}`;
      const { data } = await axios.get(url);
      if (data.success) {
        setEnquiries(data.enquiries);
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
    fetchEnquiries();
  }, [statusFilter]);

  const handleUpdateStatus = async (id, status, notes) => {
    try {
      const { data } = await axios.post('/api/enquiry/update-status', {
        id,
        status,
        adminNotes: notes !== undefined ? notes : adminNotes
      });
      if (data.success) {
        toast.success(data.message);
        fetchEnquiries();
        if (selectedEnquiry && selectedEnquiry._id === id) {
          setSelectedEnquiry(data.enquiry);
        }
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleSendEstimate = async () => {
    if (!estimateForm.amount || Number(estimateForm.amount) <= 0) {
      toast.error('Enter a valid estimate amount');
      return;
    }
    setSendingEstimate(true);
    try {
      const { data } = await axios.post('/api/enquiry/send-estimate', {
        id: selectedEnquiry._id,
        ...estimateForm
      });
      if (data.success) {
        toast.success(data.message);
        setEstimateLink(data.estimateUrl);
        setSelectedEnquiry(data.enquiry);
        fetchEnquiries();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSendingEstimate(false);
    }
  };

  const handleCopyLink = (url) => {
    navigator.clipboard.writeText(url);
    toast.success('Link copied — share it via WhatsApp or email');
  };

  const handleDeleteEnquiry = async (id) => {
    if (!window.confirm('Delete this customer inquiry?')) return;
    try {
      const { data } = await axios.delete(`/api/enquiry/${id}`);
      if (data.success) {
        toast.success(data.message);
        fetchEnquiries();
        if (selectedEnquiry && selectedEnquiry._id === id) {
          setSelectedEnquiry(null);
        }
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="px-4 py-8 md:px-10 w-full min-h-screen bg-light/20">
      <Title
        title="Customer Enquiries & Leads"
        subTitle="Manage inquiries received from the Contact Us form, update contact statuses, and log internal staff follow-up notes."
      />

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 my-6">
        {['all', 'new', 'in_review', 'contacted', 'estimate_sent', 'converted', 'resolved'].map((st) => (
          <button
            key={st}
            onClick={() => setStatusFilter(st)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-bold uppercase transition cursor-pointer ${
              statusFilter === st ? 'bg-primary text-white shadow-xs' : 'bg-white border border-borderColor text-gray-600'
            }`}
          >
            {st.replace('_', ' ')}
          </button>
        ))}
      </div>

      {/* Enquiries Table */}
      <div className="bg-white rounded-3xl overflow-hidden border border-borderColor shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-xs sm:text-sm text-gray-600">
            <thead className="bg-light/60 text-gray-500 font-bold uppercase text-[11px] border-b border-borderColor">
              <tr>
                <th className="p-4">Sender</th>
                <th className="p-4">Service</th>
                <th className="p-4">Subject</th>
                <th className="p-4">Message Snippet</th>
                <th className="p-4">Status</th>
                <th className="p-4">Date</th>
                <th className="p-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-borderColor/60">
              {enquiries.map((enq) => (
                <tr key={enq._id} className="hover:bg-light/30 transition">
                  <td className="p-4">
                    <p className="font-bold text-gray-900">{enq.firstName} {enq.lastName}</p>
                    <p className="text-gray-400 text-[11px]">{enq.email}</p>
                    {enq.phone && <p className="text-gray-400 text-[11px]">{enq.phone}</p>}
                  </td>
                  <td className="p-4">
                    <span className="text-[10px] font-bold uppercase bg-primary/10 text-primary px-2 py-0.5 rounded">
                      {enq.serviceType || 'General'}
                    </span>
                  </td>
                  <td className="p-4 font-semibold text-gray-800">{enq.subject}</td>
                  <td className="p-4 text-gray-500 max-w-xs truncate">{enq.message}</td>
                  <td className="p-4">
                    <select
                      value={enq.status || 'new'}
                      onChange={(e) => handleUpdateStatus(enq._id, e.target.value)}
                      className={`px-2 py-1 rounded-lg text-xs font-bold uppercase outline-none border cursor-pointer ${
                        enq.status === 'converted'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : enq.status === 'resolved'
                          ? 'bg-green-50 text-green-700 border-green-200'
                          : enq.status === 'estimate_sent'
                          ? 'bg-indigo-50 text-indigo-700 border-indigo-200'
                          : enq.status === 'contacted'
                          ? 'bg-blue-50 text-blue-700 border-blue-200'
                          : enq.status === 'in_review'
                          ? 'bg-purple-50 text-purple-700 border-purple-200'
                          : 'bg-amber-50 text-amber-700 border-amber-200'
                      }`}
                    >
                      <option value="new">New</option>
                      <option value="in_review">In Review</option>
                      <option value="contacted">Contacted</option>
                      <option value="estimate_sent">Estimate Sent</option>
                      <option value="converted">Converted</option>
                      <option value="resolved">Resolved</option>
                    </select>
                  </td>
                  <td className="p-4 text-gray-400 text-xs">
                    {new Date(enq.createdAt).toLocaleDateString()}
                  </td>
                  <td className="p-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => {
                          setSelectedEnquiry(enq);
                          setAdminNotes(enq.adminNotes || '');
                          setEstimateForm({
                            ...emptyEstimateForm,
                            amount: enq.estimate?.amount || '',
                            description: enq.estimate?.description || '',
                            serviceType: enq.estimate?.serviceType || enq.serviceType || ''
                          });
                          setEstimateLink(enq.estimate?.status === 'sent' ? `${window.location.origin}/estimate/${enq.estimateToken}` : '');
                        }}
                        className="px-2.5 py-1 bg-light hover:bg-gray-200 text-xs font-bold text-gray-700 rounded-lg"
                      >
                        View
                      </button>
                      <button
                        onClick={() => handleDeleteEnquiry(enq._id)}
                        className="px-2.5 py-1 border border-red-200 text-red-600 text-xs font-bold hover:bg-red-50 rounded-lg"
                      >
                        ✕
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {enquiries.length === 0 && !loading && (
                <tr>
                  <td colSpan="7" className="p-8 text-center text-gray-400">
                    No inquiries found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Enquiry Detail Modal */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-borderColor max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-borderColor/60 pb-3">
              <h3 className="text-lg font-bold text-gray-900">Enquiry Details</h3>
              <button
                onClick={() => setSelectedEnquiry(null)}
                className="w-8 h-8 rounded-full bg-light text-gray-500 font-bold flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs sm:text-sm">
              <div className="p-4 rounded-2xl bg-light/50 space-y-1">
                <p className="font-bold text-gray-900 text-base">{selectedEnquiry.firstName} {selectedEnquiry.lastName}</p>
                <p className="text-gray-600">Email: {selectedEnquiry.email}</p>
                <p className="text-gray-600">Phone: {selectedEnquiry.phone || 'N/A'}</p>
                <p className="text-gray-600">Service: {selectedEnquiry.serviceType}</p>
              </div>

              <div>
                <span className="text-gray-400 text-[11px] block uppercase font-bold">Subject</span>
                <p className="font-bold text-gray-800">{selectedEnquiry.subject}</p>
              </div>

              <div>
                <span className="text-gray-400 text-[11px] block uppercase font-bold">Message</span>
                <p className="text-gray-700 leading-relaxed bg-light/30 p-3 rounded-xl border border-borderColor/60 whitespace-pre-wrap">
                  {selectedEnquiry.message}
                </p>
              </div>

              <div>
                <span className="text-gray-400 text-[11px] block uppercase font-bold">Internal Staff Notes</span>
                <textarea
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  placeholder="Add notes: Called client at 2 PM, offered 10% quote on outstation trip..."
                  rows="3"
                  className="w-full mt-1 p-3 rounded-xl border border-borderColor text-xs outline-none focus:border-primary"
                />
              </div>

              {/* Lead -> Estimate -> Payment Workflow */}
              <div className="pt-3 border-t border-borderColor/60">
                <span className="text-gray-400 text-[11px] block uppercase font-bold mb-2">Send Estimate</span>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="col-span-2">
                    <label className="block text-[10px] font-bold text-gray-500 mb-1">Amount ({currency})*</label>
                    <input
                      type="number"
                      value={estimateForm.amount}
                      onChange={(e) => setEstimateForm({ ...estimateForm, amount: e.target.value })}
                      placeholder="e.g. 8500"
                      className="w-full p-2.5 rounded-xl border border-borderColor text-xs outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 mb-1">Vehicle (optional)</label>
                    <select
                      value={estimateForm.carId}
                      onChange={(e) => setEstimateForm({ ...estimateForm, carId: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-borderColor text-xs outline-none focus:border-primary bg-white"
                    >
                      <option value="">Not specified</option>
                      {cars.map((c) => (
                        <option key={c._id} value={c._id}>{c.brand} {c.model}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 mb-1">Service Type</label>
                    <select
                      value={estimateForm.serviceType}
                      onChange={(e) => setEstimateForm({ ...estimateForm, serviceType: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-borderColor text-xs outline-none focus:border-primary bg-white"
                    >
                      <option value="">Select</option>
                      <option value="airport_transfer">Airport Transfer</option>
                      <option value="outstation_roundtrip">Outstation</option>
                      <option value="local_hourly">Hourly City</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 mb-1">Pickup Date</label>
                    <input
                      type="date"
                      value={estimateForm.pickupDate}
                      onChange={(e) => setEstimateForm({ ...estimateForm, pickupDate: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-borderColor text-xs outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 mb-1">Return Date</label>
                    <input
                      type="date"
                      value={estimateForm.returnDate}
                      onChange={(e) => setEstimateForm({ ...estimateForm, returnDate: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-borderColor text-xs outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 mb-1">Pickup Location</label>
                    <input
                      type="text"
                      value={estimateForm.pickupLocation}
                      onChange={(e) => setEstimateForm({ ...estimateForm, pickupLocation: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-borderColor text-xs outline-none focus:border-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 mb-1">Drop Location</label>
                    <input
                      type="text"
                      value={estimateForm.dropLocation}
                      onChange={(e) => setEstimateForm({ ...estimateForm, dropLocation: e.target.value })}
                      className="w-full p-2.5 rounded-xl border border-borderColor text-xs outline-none focus:border-primary"
                    />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-[10px] font-bold text-gray-500 mb-1">Note to customer (optional)</label>
                    <input
                      type="text"
                      value={estimateForm.description}
                      onChange={(e) => setEstimateForm({ ...estimateForm, description: e.target.value })}
                      placeholder="e.g. Sedan, round-trip, includes driver allowance and tolls"
                      className="w-full p-2.5 rounded-xl border border-borderColor text-xs outline-none focus:border-primary"
                    />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleSendEstimate}
                  disabled={sendingEstimate}
                  className="mt-3 w-full rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white py-2.5 text-xs font-bold transition"
                >
                  {sendingEstimate ? 'Saving…' : estimateLink ? 'Update Estimate' : 'Generate Estimate Link'}
                </button>

                {estimateLink && (
                  <div className="mt-2.5 flex items-center gap-2 bg-indigo-50 border border-indigo-200 rounded-xl p-2.5">
                    <span className="flex-1 text-[11px] text-indigo-800 truncate">{estimateLink}</span>
                    <button
                      type="button"
                      onClick={() => handleCopyLink(estimateLink)}
                      className="shrink-0 px-2.5 py-1 bg-indigo-600 hover:bg-indigo-700 text-white text-[10px] font-bold rounded-lg"
                    >
                      Copy
                    </button>
                    <a
                      href={`https://wa.me/${(selectedEnquiry.phone || '').replace(/\D/g, '')}?text=${encodeURIComponent(`Hi ${selectedEnquiry.firstName}, here's your GoRido estimate: ${estimateLink}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="shrink-0 px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-bold rounded-lg"
                    >
                      WhatsApp
                    </a>
                  </div>
                )}

                {selectedEnquiry.status === 'converted' && (
                  <p className="mt-2.5 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl p-2.5">
                    ✓ Paid and converted to a confirmed booking.
                  </p>
                )}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-borderColor flex justify-end gap-3">
              <button
                type="button"
                onClick={() => {
                  handleUpdateStatus(selectedEnquiry._id, selectedEnquiry.status, adminNotes);
                  setSelectedEnquiry(null);
                }}
                className="px-5 py-2.5 bg-primary text-white text-xs font-bold rounded-xl"
              >
                Save Notes & Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageEnquiries;
