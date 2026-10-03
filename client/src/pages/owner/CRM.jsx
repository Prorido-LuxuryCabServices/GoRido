import React, { useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { Link } from 'react-router-dom';
import Title from '../../components/owner/Title';
import { useAppContext } from '../../context/AppContext';

// GoRido's own CRM: leads from every website form plus the calls and WhatsApp chats staff add by hand.
// Server logic lives in server/controllers/crmController.js (all /api/crm routes are admin-only).

const STAGES = ['new', 'contacted', 'estimate_sent', 'converted', 'lost'];
const STAGE_LABEL = { new: 'New', contacted: 'Contacted', estimate_sent: 'Estimate sent', converted: 'Converted', lost: 'Lost' };
const STAGE_STYLE = {
  new: 'bg-amber-50 text-amber-700 border-amber-200',
  contacted: 'bg-blue-50 text-blue-700 border-blue-200',
  estimate_sent: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  converted: 'bg-emerald-50 text-emerald-700 border-emerald-300',
  lost: 'bg-gray-100 text-gray-500 border-gray-200',
};
const SOURCES = [
  ['website', 'Website form'],
  ['whatsapp', 'WhatsApp'],
  ['phone', 'Phone call'],
  ['email', 'Email'],
  ['walk_in', 'Walk-in'],
  ['referral', 'Referral'],
  ['other', 'Other'],
];
const SOURCE_LABEL = { ...Object.fromEntries(SOURCES), estimate: 'Estimate link', admin: 'Added by staff' };
const SERVICES = [
  ['outstation_roundtrip', 'Outstation round trip'],
  ['airport_transfer', 'Airport transfer'],
  ['local_hourly', 'Local (hourly)'],
  ['daily_rental', 'Daily rental'],
  ['corporate', 'Corporate'],
  ['wedding', 'Wedding / event'],
];
const LOST_REASONS = ['Price too high', 'Booked elsewhere', 'Plans changed', 'No response', 'Vehicle not available', 'Other'];
const ACTIVITY_ICON = { created: '✨', note: '📝', call: '📞', whatsapp: '💬', email: '✉️', stage: '🔀', estimate: '🧾', payment: '💰', assignment: '👤', follow_up: '⏰', booking: '🚗' };

const fullName = (l) => `${l.firstName || ''} ${l.lastName || ''}`.trim() || 'Unnamed lead';
const dateOnly = (d) => (d ? new Date(d).toISOString().slice(0, 10) : '');
const fmtDate = (d) => (d ? new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '—');
const fmtTime = (d) => (d ? new Date(d).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '');
const leadValue = (l) => Number(l.expectedValue) || Number(l.estimate?.amount) || Number(l.estimateAmount) || 0;

// Small CSV reader for imports: handles quoted cells and commas inside quotes
const parseCsv = (text) => {
  const rows = [];
  let row = [];
  let cell = '';
  let quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(cell); cell = '';
      if (row.some((x) => x.trim())) rows.push(row);
      row = [];
    } else cell += c;
  }
  row.push(cell);
  if (row.some((x) => x.trim())) rows.push(row);
  return rows;
};

const HEADER_MAP = {
  name: 'name', 'full name': 'name', customer: 'name', 'customer name': 'name', 'first name': 'firstName', firstname: 'firstName', 'last name': 'lastName', lastname: 'lastName',
  phone: 'phone', mobile: 'phone', 'phone number': 'phone', contact: 'phone', email: 'email', 'email id': 'email',
  source: 'source', message: 'message', notes: 'message', requirement: 'message', pickup: 'pickupLocation', 'pickup location': 'pickupLocation', from: 'pickupLocation',
  drop: 'dropLocation', 'drop location': 'dropLocation', to: 'dropLocation', date: 'pickupDate', 'trip date': 'pickupDate', 'pickup date': 'pickupDate',
};

const rowsToLeads = (rows) => {
  if (rows.length < 2) return [];
  const headers = rows[0].map((h) => HEADER_MAP[h.trim().toLowerCase()] || '');
  return rows.slice(1).map((r) => {
    const o = {};
    headers.forEach((k, i) => { if (k && r[i] !== undefined) o[k] = r[i].trim(); });
    if (o.name && !o.firstName) {
      const parts = o.name.split(/\s+/);
      o.firstName = parts.shift();
      o.lastName = parts.join(' ');
    }
    const src = String(o.source || '').toLowerCase().replace(/[\s-]+/g, '_');
    return {
      firstName: o.firstName, lastName: o.lastName, phone: o.phone, email: o.email, message: o.message,
      source: SOURCES.some(([k]) => k === src) ? src : 'other',
      trip: { pickupLocation: o.pickupLocation, dropLocation: o.dropLocation, pickupDate: o.pickupDate || null },
    };
  });
};

const Card = ({ label, value, sub, tone = 'text-gray-900' }) => (
  <div className="bg-white rounded-2xl border border-borderColor p-4 shadow-xs">
    <p className="text-[11px] font-bold uppercase text-gray-400">{label}</p>
    <p className={`text-2xl font-semibold mt-1 ${tone}`}>{value}</p>
    {sub && <p className="text-[11px] text-gray-400 mt-0.5">{sub}</p>}
  </div>
);

const Field = ({ label, children, className = '' }) => (
  <label className={`block text-xs font-semibold text-gray-600 ${className}`}>
    {label}
    <div className="mt-1">{children}</div>
  </label>
);
const inputCls = 'w-full px-3 py-2 rounded-lg border border-borderColor text-sm outline-none focus:border-primary bg-white';

const StageBadge = ({ stage }) => (
  <span className={`px-2 py-0.5 rounded-lg text-[10px] font-bold uppercase border ${STAGE_STYLE[stage] || STAGE_STYLE.new}`}>{STAGE_LABEL[stage] || stage}</span>
);

const FollowUpTag = ({ bucket, at }) => {
  if (!bucket || bucket === 'none' || !at) return null;
  const tone = bucket === 'overdue' ? 'bg-red-50 text-red-700' : bucket === 'today' ? 'bg-orange-50 text-orange-700' : 'bg-sky-50 text-sky-700';
  return <span className={`px-2 py-0.5 rounded-lg text-[10px] font-bold ${tone}`}>{bucket === 'overdue' ? 'Overdue ' : bucket === 'today' ? 'Today ' : 'Follow-up '}{fmtDate(at)}</span>;
};

// ---------------------------------------------------------------- add lead
const AddLeadModal = ({ onClose, onSaved, axios }) => {
  const [f, setF] = useState({ firstName: '', lastName: '', phone: '', email: '', source: 'phone', message: '', pickupLocation: '', dropLocation: '', pickupDate: '', serviceType: 'outstation_roundtrip' });
  const [saving, setSaving] = useState(false);
  const set = (k) => (e) => setF((p) => ({ ...p, [k]: e.target.value }));
  const save = async () => {
    setSaving(true);
    try {
      const { data } = await axios.post('/api/crm/leads', {
        firstName: f.firstName, lastName: f.lastName, phone: f.phone, email: f.email, source: f.source, message: f.message,
        trip: { serviceType: f.serviceType, pickupLocation: f.pickupLocation, dropLocation: f.dropLocation, pickupDate: f.pickupDate || null },
      });
      if (data.success) { toast.success(data.message); onSaved(); onClose(); } else toast.error(data.message);
    } catch (e) { toast.error(e.message); } finally { setSaving(false); }
  };
  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-3xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 space-y-3" onClick={(e) => e.stopPropagation()}>
        <h3 className="text-lg font-semibold">Add a lead</h3>
        <p className="text-xs text-gray-500">For a call, a WhatsApp chat or a walk-in. Website forms arrive here by themselves.</p>
        <div className="grid grid-cols-2 gap-3">
          <Field label="First name *"><input className={inputCls} value={f.firstName} onChange={set('firstName')} /></Field>
          <Field label="Last name"><input className={inputCls} value={f.lastName} onChange={set('lastName')} /></Field>
          <Field label="Phone"><input className={inputCls} value={f.phone} onChange={set('phone')} inputMode="tel" /></Field>
          <Field label="Email"><input className={inputCls} value={f.email} onChange={set('email')} type="email" /></Field>
          <Field label="Where did they come from?">
            <select className={inputCls} value={f.source} onChange={set('source')}>{SOURCES.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
          </Field>
          <Field label="Service">
            <select className={inputCls} value={f.serviceType} onChange={set('serviceType')}>{SERVICES.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
          </Field>
          <Field label="Pickup"><input className={inputCls} value={f.pickupLocation} onChange={set('pickupLocation')} /></Field>
          <Field label="Drop"><input className={inputCls} value={f.dropLocation} onChange={set('dropLocation')} /></Field>
          <Field label="Trip date" className="col-span-2"><input className={inputCls} type="date" value={f.pickupDate} onChange={set('pickupDate')} /></Field>
          <Field label="What do they need?" className="col-span-2"><textarea className={inputCls} rows={3} value={f.message} onChange={set('message')} /></Field>
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <button onClick={onClose} className="px-4 py-2 rounded-xl border border-borderColor text-sm cursor-pointer">Cancel</button>
          <button onClick={save} disabled={saving} className="px-4 py-2 rounded-xl bg-primary text-white text-sm font-semibold cursor-pointer disabled:opacity-60">{saving ? 'Saving…' : 'Add lead'}</button>
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- lead drawer
const LeadDrawer = ({ id, onClose, onChanged, axios, cars, currency }) => {
  const [data, setData] = useState(null);
  const [tab, setTab] = useState('activity');
  const [logType, setLogType] = useState('call');
  const [logText, setLogText] = useState('');
  const [trip, setTrip] = useState({});
  const [fu, setFu] = useState({ at: '', note: '' });
  const [fare, setFare] = useState(null);
  const [amount, setAmount] = useState('');
  const [share, setShare] = useState(null);
  const [busy, setBusy] = useState(false);
  const [convert, setConvert] = useState({ driverName: '', driverPhone: '', vehicleNumber: '', paymentStatus: 'pending' });
  const [lostReason, setLostReason] = useState(LOST_REASONS[0]);

  const load = useCallback(async () => {
    try {
      const { data: d } = await axios.get(`/api/crm/leads/${id}`);
      if (!d.success) return toast.error(d.message);
      setData(d);
      const t = d.lead.trip || {};
      setTrip({
        serviceType: t.serviceType || d.lead.estimate?.serviceType || 'outstation_roundtrip',
        pickupLocation: t.pickupLocation || '', dropLocation: t.dropLocation || '',
        pickupDate: dateOnly(t.pickupDate), returnDate: dateOnly(t.returnDate),
        passengers: t.passengers || '', distanceKm: t.distanceKm || '', carId: t.carId || d.lead.estimate?.car || '',
      });
      setFu({ at: dateOnly(d.lead.followUpAt), note: d.lead.followUpNote || '' });
      setAmount(d.lead.estimate?.amount || '');
    } catch (e) { toast.error(e.message); }
  }, [axios, id]);
  useEffect(() => { load(); }, [load]);

  const patch = async (body, okMsg) => {
    setBusy(true);
    try {
      const { data: d } = await axios.patch(`/api/crm/leads/${id}`, body);
      if (d.success) { if (okMsg) toast.success(okMsg); await load(); onChanged(); } else toast.error(d.message);
    } catch (e) { toast.error(e.message); } finally { setBusy(false); }
  };

  const tripBody = () => ({ ...trip, passengers: Number(trip.passengers) || 0, distanceKm: Number(trip.distanceKm) || 0, carId: trip.carId || null });

  const logActivity = async () => {
    try {
      const { data: d } = await axios.post(`/api/crm/leads/${id}/activity`, { type: logType, text: logText });
      if (d.success) { setLogText(''); await load(); onChanged(); } else toast.error(d.message);
    } catch (e) { toast.error(e.message); }
  };

  const calc = async () => {
    setBusy(true);
    try {
      const { data: d } = await axios.post(`/api/crm/leads/${id}/estimate/preview`, tripBody());
      if (d.success) { setFare(d); setAmount(d.fare.totalPrice); } else toast.error(d.message);
    } catch (e) { toast.error(e.message); } finally { setBusy(false); }
  };

  const sendEstimate = async () => {
    setBusy(true);
    try {
      const { data: d } = await axios.post(`/api/crm/leads/${id}/estimate/send`, { ...tripBody(), amount: Number(amount), lines: fare?.lines || [] });
      if (d.success) { toast.success(d.message); setShare(d); await load(); onChanged(); } else toast.error(d.message);
    } catch (e) { toast.error(e.message); } finally { setBusy(false); }
  };

  const doConvert = async () => {
    setBusy(true);
    try {
      const { data: d } = await axios.post(`/api/crm/leads/${id}/convert`, { ...tripBody(), price: Number(amount) || undefined, ...convert });
      if (d.success) { toast.success(d.message); await load(); onChanged(); } else toast.error(d.message);
    } catch (e) { toast.error(e.message); } finally { setBusy(false); }
  };

  const doLost = async () => {
    setBusy(true);
    try {
      const { data: d } = await axios.post(`/api/crm/leads/${id}/lost`, { reason: lostReason });
      if (d.success) { toast.success('Marked as lost.'); await load(); onChanged(); } else toast.error(d.message);
    } catch (e) { toast.error(e.message); } finally { setBusy(false); }
  };

  const remove = async () => {
    if (!window.confirm('Delete this lead and its history? This cannot be undone.')) return;
    try {
      const { data: d } = await axios.delete(`/api/crm/leads/${id}`);
      if (d.success) { toast.success(d.message); onChanged(); onClose(); } else toast.error(d.message);
    } catch (e) { toast.error(e.message); }
  };

  const copy = (t) => { navigator.clipboard?.writeText(t); toast.success('Copied'); };

  if (!data) {
    return (
      <div className="fixed inset-0 z-50 bg-black/40 flex justify-end" onClick={onClose}>
        <div className="bg-white w-full max-w-xl p-8 text-sm text-gray-400" onClick={(e) => e.stopPropagation()}>Loading…</div>
      </div>
    );
  }
  const { lead, history } = data;
  const closed = lead.stage === 'converted' || lead.stage === 'lost';
  const setT = (k) => (e) => setTrip((p) => ({ ...p, [k]: e.target.value }));
  const tabs = [['activity', 'Activity'], ['trip', 'Trip & estimate'], ['follow', 'Follow-up'], ['history', 'History']];

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex justify-end" onClick={onClose}>
      <div className="bg-white w-full max-w-xl h-full overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="p-5 border-b border-borderColor sticky top-0 bg-white z-10">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h3 className="text-lg font-semibold truncate">{fullName(lead)}</h3>
              <div className="flex flex-wrap gap-x-3 text-xs text-gray-500 mt-0.5">
                {lead.phone && <a href={`tel:${lead.phone}`} className="text-primary font-semibold">{lead.phone}</a>}
                {lead.email && <a href={`mailto:${lead.email}`}>{lead.email}</a>}
              </div>
            </div>
            <button onClick={onClose} className="text-gray-400 text-xl leading-none cursor-pointer" aria-label="Close">×</button>
          </div>
          <div className="flex flex-wrap items-center gap-2 mt-3">
            <StageBadge stage={lead.stage} />
            <span className="text-[10px] font-bold uppercase bg-gray-100 text-gray-600 px-2 py-0.5 rounded">{SOURCE_LABEL[lead.source] || lead.source}</span>
            <FollowUpTag bucket={lead.followUpBucket} at={lead.followUpAt} />
            {lead.phone && (
              <a href={`https://wa.me/${lead.phone.replace(/\D/g, '').length === 10 ? '91' : ''}${lead.phone.replace(/\D/g, '')}`} target="_blank" rel="noopener noreferrer" className="ml-auto text-xs font-semibold text-emerald-700 border border-emerald-200 bg-emerald-50 px-2.5 py-1 rounded-lg">WhatsApp</a>
            )}
          </div>
          <div className="flex gap-1 mt-4 overflow-x-auto">
            {tabs.map(([k, l]) => (
              <button key={k} onClick={() => setTab(k)} className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer whitespace-nowrap ${tab === k ? 'bg-primary text-white' : 'bg-light text-gray-600'}`}>{l}</button>
            ))}
          </div>
        </div>

        <div className="p-5 space-y-4">
          {lead.message && tab === 'activity' && (
            <div className="rounded-xl bg-light/60 p-3 text-sm text-gray-700">
              <p className="text-[11px] font-bold uppercase text-gray-400 mb-1">{lead.subject}</p>
              {lead.message}
              {lead.sourcePage && <p className="text-[11px] text-gray-400 mt-1">Sent from {lead.sourcePage}</p>}
            </div>
          )}

          {tab === 'activity' && (
            <>
              <div className="rounded-xl border border-borderColor p-3 space-y-2">
                <div className="flex gap-1.5 flex-wrap">
                  {[['call', 'Call'], ['whatsapp', 'WhatsApp'], ['email', 'Email'], ['note', 'Note']].map(([k, l]) => (
                    <button key={k} onClick={() => setLogType(k)} className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${logType === k ? 'bg-primary text-white' : 'bg-light text-gray-600'}`}>{l}</button>
                  ))}
                </div>
                <textarea className={inputCls} rows={2} placeholder="What was discussed?" value={logText} onChange={(e) => setLogText(e.target.value)} />
                <button onClick={logActivity} className="px-3 py-1.5 rounded-lg bg-primary text-white text-xs font-semibold cursor-pointer">Save to timeline</button>
              </div>
              <ol className="space-y-3">
                {[...(lead.activities || [])].reverse().map((a, i) => (
                  <li key={i} className="flex gap-3 text-sm">
                    <span className="text-base leading-6">{ACTIVITY_ICON[a.type] || '•'}</span>
                    <div>
                      <p className="text-gray-800">{a.text}</p>
                      <p className="text-[11px] text-gray-400">{a.by || 'System'} · {fmtTime(a.at)}</p>
                    </div>
                  </li>
                ))}
                {!lead.activities?.length && <li className="text-sm text-gray-400">No activity yet.</li>}
              </ol>
            </>
          )}

          {tab === 'trip' && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <Field label="Service" className="col-span-2">
                  <select className={inputCls} value={trip.serviceType} onChange={setT('serviceType')}>{SERVICES.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
                </Field>
                <Field label="Pickup"><input className={inputCls} value={trip.pickupLocation} onChange={setT('pickupLocation')} /></Field>
                <Field label="Drop"><input className={inputCls} value={trip.dropLocation} onChange={setT('dropLocation')} /></Field>
                <Field label="Pickup date"><input className={inputCls} type="date" value={trip.pickupDate} onChange={setT('pickupDate')} /></Field>
                <Field label="Return date"><input className={inputCls} type="date" value={trip.returnDate} onChange={setT('returnDate')} /></Field>
                <Field label="Distance one way (km)"><input className={inputCls} type="number" min="0" value={trip.distanceKm} onChange={setT('distanceKm')} /></Field>
                <Field label="Passengers"><input className={inputCls} type="number" min="0" value={trip.passengers} onChange={setT('passengers')} /></Field>
                <Field label="Vehicle" className="col-span-2">
                  <select className={inputCls} value={trip.carId} onChange={setT('carId')}>
                    <option value="">Choose a vehicle</option>
                    {(cars || []).map((c) => <option key={c._id} value={c._id}>{c.brand} {c.model} ({c.category})</option>)}
                  </select>
                </Field>
              </div>
              <button onClick={() => patch({ trip: tripBody() }, 'Trip details saved.')} disabled={busy} className="px-3 py-1.5 rounded-lg border border-borderColor text-xs font-semibold cursor-pointer">Save trip details</button>

              {!lead.convertedBookingId && (
                <div className="rounded-2xl border border-borderColor p-4 space-y-3">
                  <h4 className="text-sm font-semibold">Estimate</h4>
                  <div className="flex gap-2 items-end">
                    <button onClick={calc} disabled={busy} className="px-3 py-2 rounded-lg bg-light text-xs font-bold cursor-pointer">Calculate from pricing engine</button>
                    <Field label={`Amount (${currency})`} className="flex-1"><input className={inputCls} type="number" min="0" value={amount} onChange={(e) => setAmount(e.target.value)} /></Field>
                  </div>
                  {fare && (
                    <ul className="text-xs text-gray-600 bg-light/50 rounded-xl p-3 space-y-0.5">
                      {fare.lines.map((l) => <li key={l}>{l}</li>)}
                    </ul>
                  )}
                  <button onClick={sendEstimate} disabled={busy || !amount} className="px-4 py-2 rounded-xl bg-primary text-white text-sm font-semibold cursor-pointer disabled:opacity-50">Save estimate &amp; get share link</button>
                  {(share || (lead.estimateToken && lead.estimate?.status === 'sent')) && (
                    <div className="text-xs space-y-1.5">
                      <p className="text-gray-500">Customer link (opens the estimate with secure payment):</p>
                      <div className="flex gap-2 items-center">
                        <code className="flex-1 truncate bg-light/60 rounded-lg px-2 py-1.5">{share?.estimateUrl || `${window.location.origin}/estimate/${lead.estimateToken}`}</code>
                        <button onClick={() => copy(share?.estimateUrl || `${window.location.origin}/estimate/${lead.estimateToken}`)} className="px-2.5 py-1.5 rounded-lg border border-borderColor font-semibold cursor-pointer">Copy</button>
                      </div>
                      <div className="flex gap-2">
                        {share?.whatsappUrl && <a href={share.whatsappUrl} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-semibold">Send on WhatsApp</a>}
                        {share?.emailUrl && <a href={share.emailUrl} className="px-3 py-1.5 rounded-lg border border-borderColor font-semibold">Send by email</a>}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {lead.convertedBookingId ? (
                <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 text-sm text-emerald-800">
                  Converted. Booking #{String(lead.convertedBookingId).slice(-6).toUpperCase()} is in <Link className="underline font-semibold" to="/owner/manage-bookings">Manage Bookings</Link>.
                </div>
              ) : (
                <div className="rounded-2xl border border-borderColor p-4 space-y-3">
                  <h4 className="text-sm font-semibold">Convert to booking</h4>
                  <p className="text-xs text-gray-500">Creates a confirmed booking at the amount above, with driver and payment details.</p>
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Driver name"><input className={inputCls} value={convert.driverName} onChange={(e) => setConvert((p) => ({ ...p, driverName: e.target.value }))} /></Field>
                    <Field label="Driver phone"><input className={inputCls} value={convert.driverPhone} onChange={(e) => setConvert((p) => ({ ...p, driverPhone: e.target.value }))} /></Field>
                    <Field label="Vehicle number"><input className={inputCls} value={convert.vehicleNumber} onChange={(e) => setConvert((p) => ({ ...p, vehicleNumber: e.target.value }))} /></Field>
                    <Field label="Payment">
                      <select className={inputCls} value={convert.paymentStatus} onChange={(e) => setConvert((p) => ({ ...p, paymentStatus: e.target.value }))}>
                        <option value="pending">To be collected</option>
                        <option value="paid">Already paid</option>
                      </select>
                    </Field>
                  </div>
                  <button onClick={doConvert} disabled={busy} className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm font-semibold cursor-pointer disabled:opacity-50">Convert to booking</button>
                </div>
              )}
            </>
          )}

          {tab === 'follow' && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <Field label="Follow up on"><input className={inputCls} type="date" value={fu.at} onChange={(e) => setFu((p) => ({ ...p, at: e.target.value }))} /></Field>
                <Field label="Assigned to"><input className={inputCls} defaultValue={lead.assignedTo} onBlur={(e) => e.target.value !== (lead.assignedTo || '') && patch({ assignedTo: e.target.value })} /></Field>
                <Field label="Reminder note" className="col-span-2"><input className={inputCls} value={fu.note} onChange={(e) => setFu((p) => ({ ...p, note: e.target.value }))} placeholder="e.g. Call back after he checks with family" /></Field>
                <Field label="Priority">
                  <select className={inputCls} value={lead.priority} onChange={(e) => patch({ priority: e.target.value })}><option value="low">Low</option><option value="normal">Normal</option><option value="high">High</option></select>
                </Field>
                <Field label="Source">
                  <select className={inputCls} value={SOURCES.some(([k]) => k === lead.source) ? lead.source : 'other'} onChange={(e) => patch({ source: e.target.value })}>{SOURCES.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
                </Field>
              </div>
              <div className="flex gap-2">
                <button onClick={() => patch({ followUpAt: fu.at || null, followUpNote: fu.note }, 'Follow-up saved.')} className="px-3 py-1.5 rounded-lg bg-primary text-white text-xs font-semibold cursor-pointer">Save follow-up</button>
                {lead.followUpAt && <button onClick={() => { setFu({ at: '', note: '' }); patch({ followUpAt: null, followUpNote: '' }, 'Follow-up cleared.'); }} className="px-3 py-1.5 rounded-lg border border-borderColor text-xs font-semibold cursor-pointer">Clear</button>}
              </div>

              <div className="border-t border-borderColor pt-3 space-y-2">
                <p className="text-xs font-semibold text-gray-600">Stage</p>
                <div className="flex flex-wrap gap-1.5">
                  {STAGES.filter((s) => s !== 'converted' && s !== 'lost').map((s) => (
                    <button key={s} onClick={() => patch({ stage: s })} disabled={busy || lead.stage === s} className={`px-2.5 py-1 rounded-lg text-xs font-semibold border cursor-pointer ${lead.stage === s ? STAGE_STYLE[s] : 'bg-white border-borderColor text-gray-600'}`}>{STAGE_LABEL[s]}</button>
                  ))}
                </div>
                {!closed && (
                  <div className="flex gap-2 items-center">
                    <select className={`${inputCls} flex-1`} value={lostReason} onChange={(e) => setLostReason(e.target.value)}>{LOST_REASONS.map((r) => <option key={r}>{r}</option>)}</select>
                    <button onClick={doLost} className="px-3 py-2 rounded-lg border border-red-200 text-red-600 text-xs font-semibold cursor-pointer whitespace-nowrap">Mark lost</button>
                  </div>
                )}
                {lead.stage === 'lost' && (
                  <div className="text-xs text-gray-500">Lost{lead.lostReason ? `: ${lead.lostReason}` : ''}. <button onClick={() => patch({ stage: 'new' })} className="text-primary font-semibold cursor-pointer">Reopen</button></div>
                )}
              </div>
              <button onClick={remove} className="text-xs text-red-500 font-semibold cursor-pointer">Delete lead</button>
            </div>
          )}

          {tab === 'history' && (
            <div className="space-y-4 text-sm">
              <div>
                <p className="text-[11px] font-bold uppercase text-gray-400 mb-1">Bookings by this customer</p>
                {history.bookings.length ? history.bookings.map((b) => (
                  <div key={b._id} className="flex justify-between border-b border-borderColor/60 py-1.5">
                    <span>{b.pickupLocation}{b.dropLocation ? ` → ${b.dropLocation}` : ''} · {fmtDate(b.pickupDate)}</span>
                    <span className="font-semibold">{currency}{(b.price || 0).toLocaleString('en-IN')} <span className="text-[10px] uppercase text-gray-400">{b.status}</span></span>
                  </div>
                )) : <p className="text-gray-400 text-xs">No bookings yet.</p>}
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase text-gray-400 mb-1">Other enquiries from them</p>
                {history.otherLeads.length ? history.otherLeads.map((o) => (
                  <div key={o._id} className="flex justify-between border-b border-borderColor/60 py-1.5">
                    <span className="truncate pr-2">{o.subject}</span><span className="text-xs text-gray-400 whitespace-nowrap">{fmtDate(o.createdAt)} · {STAGE_LABEL[o.stage]}</span>
                  </div>
                )) : <p className="text-gray-400 text-xs">This is their first enquiry.</p>}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// ---------------------------------------------------------------- page
const CRM = () => {
  const { axios, cars, currency } = useAppContext();
  const [view, setView] = useState('pipeline');
  const [summary, setSummary] = useState(null);
  const [leads, setLeads] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState('');
  const [source, setSource] = useState('all');
  const [stage, setStage] = useState('all');
  const [openId, setOpenId] = useState(null);
  const [adding, setAdding] = useState(false);

  const refresh = useCallback(async () => {
    try {
      const [s, l] = await Promise.all([axios.get('/api/crm/summary'), axios.get('/api/crm/leads')]);
      if (s.data.success) setSummary(s.data.summary);
      if (l.data.success) setLeads(l.data.leads);
    } catch (e) { toast.error(e.message); } finally { setLoading(false); }
  }, [axios]);
  useEffect(() => { refresh(); }, [refresh]);

  useEffect(() => {
    if (view !== 'customers') return;
    axios.get('/api/crm/customers').then(({ data }) => data.success && setCustomers(data.customers)).catch((e) => toast.error(e.message));
  }, [view, axios]);

  const filtered = useMemo(() => {
    const n = q.trim().toLowerCase();
    return leads.filter((l) => (source === 'all' || (l.source || 'website') === source)
      && (stage === 'all' || l.stage === stage)
      && (!n || `${fullName(l)} ${l.email} ${l.phone} ${l.subject} ${l.message}`.toLowerCase().includes(n)));
  }, [leads, q, source, stage]);

  const followUps = useMemo(() => leads.filter((l) => ['overdue', 'today', 'upcoming'].includes(l.followUpBucket))
    .sort((a, b) => new Date(a.followUpAt) - new Date(b.followUpAt)), [leads]);

  const moveStage = async (lead, next) => {
    if (next === 'converted') { setOpenId(lead._id); return toast('Open “Trip & estimate” and use Convert to booking.'); }
    try {
      const { data } = await axios.patch(`/api/crm/leads/${lead._id}`, { stage: next, lostReason: next === 'lost' ? 'Other' : '' });
      if (data.success) refresh(); else toast.error(data.message);
    } catch (e) { toast.error(e.message); }
  };

  const onImport = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    const rows = rowsToLeads(parseCsv(await file.text()));
    if (!rows.length) return toast.error('No rows found. Use a CSV with a header row (name, phone, email, source, message).');
    try {
      const { data } = await axios.post('/api/crm/leads/import', { rows });
      if (data.success) { toast.success(data.message); refresh(); } else toast.error(data.message);
    } catch (err) { toast.error(err.message); }
  };

  const onExport = async () => {
    try {
      const res = await axios.get('/api/crm/leads/export', { responseType: 'blob' });
      const url = URL.createObjectURL(res.data);
      const a = document.createElement('a');
      a.href = url; a.download = 'gorido_leads.csv'; a.click();
      URL.revokeObjectURL(url);
    } catch (err) { toast.error(err.message); }
  };

  const t = summary?.totals;
  const views = [['pipeline', 'Pipeline'], ['list', 'All leads'], ['followups', `Follow-ups${followUps.length ? ` (${followUps.length})` : ''}`], ['customers', 'Customers'], ['sources', 'Sources']];

  const renderLeadCard = (l) => (
    <div key={l._id} className="bg-white rounded-xl border border-borderColor p-3 shadow-2xs hover:border-primary/40 transition">
      <button onClick={() => setOpenId(l._id)} className="text-left w-full cursor-pointer">
        <p className="font-semibold text-sm text-gray-900 truncate">{fullName(l)}</p>
        <p className="text-[11px] text-gray-500 truncate">{l.trip?.pickupLocation ? `${l.trip.pickupLocation}${l.trip.dropLocation ? ` → ${l.trip.dropLocation}` : ''}` : l.subject}</p>
        <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
          <span className="text-[10px] font-bold uppercase bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded">{SOURCE_LABEL[l.source] || l.source}</span>
          {leadValue(l) > 0 && <span className="text-[11px] font-semibold text-gray-700">{currency}{leadValue(l).toLocaleString('en-IN')}</span>}
          <FollowUpTag bucket={l.followUpBucket} at={l.followUpAt} />
        </div>
      </button>
      <select value={l.stage} onChange={(e) => moveStage(l, e.target.value)} aria-label="Move to stage" className="mt-2 w-full text-[11px] border border-borderColor rounded-lg px-1.5 py-1 bg-white cursor-pointer">
        {STAGES.map((s) => <option key={s} value={s}>{STAGE_LABEL[s]}</option>)}
      </select>
    </div>
  );

  return (
    <div className="px-4 py-8 md:px-10 w-full min-h-screen bg-light/20">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <Title title="CRM" subTitle="Every enquiry from the website and every call or WhatsApp lead in one place: follow up, send estimates, convert to bookings." />
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setAdding(true)} className="px-4 py-2 rounded-xl bg-primary text-white text-sm font-semibold cursor-pointer">+ Add lead</button>
          <label className="px-4 py-2 rounded-xl border border-borderColor bg-white text-sm font-semibold cursor-pointer">Import CSV<input type="file" accept=".csv,text/csv" className="hidden" onChange={onImport} /></label>
          <button onClick={onExport} className="px-4 py-2 rounded-xl border border-borderColor bg-white text-sm font-semibold cursor-pointer">Export CSV</button>
        </div>
      </div>

      {t && (
        <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3 mt-6">
          <Card label="Open leads" value={t.open} sub={`${currency}${t.openValue.toLocaleString('en-IN')} in play`} />
          <Card label="Follow-ups due" value={summary.followUps.overdue + summary.followUps.today} sub={`${summary.followUps.overdue} overdue`} tone={summary.followUps.overdue ? 'text-red-600' : 'text-gray-900'} />
          <Card label="New this week" value={summary.newLast7Days.reduce((n, d) => n + d.count, 0)} />
          <Card label="Converted" value={t.converted} tone="text-emerald-600" />
          <Card label="Conversion" value={`${t.conversionRate}%`} sub="of closed leads" />
          <Card label="Booking revenue" value={`${currency}${t.revenue.toLocaleString('en-IN')}`} sub={`${t.bookings} bookings`} />
        </div>
      )}

      <div className="flex flex-wrap items-center gap-2 mt-6">
        {views.map(([k, l]) => (
          <button key={k} onClick={() => setView(k)} className={`px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${view === k ? 'bg-primary text-white shadow-xs' : 'bg-white border border-borderColor text-gray-600 hover:bg-light'}`}>{l}</button>
        ))}
        {(view === 'pipeline' || view === 'list') && (
          <div className="flex flex-wrap gap-2 ml-auto">
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search name, phone, email…" className="px-3 py-1.5 rounded-xl border border-borderColor text-xs w-52 bg-white outline-none focus:border-primary" />
            <select value={source} onChange={(e) => setSource(e.target.value)} className="px-2 py-1.5 rounded-xl border border-borderColor text-xs bg-white cursor-pointer">
              <option value="all">All sources</option>
              {Object.entries(SOURCE_LABEL).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
            </select>
            {view === 'list' && (
              <select value={stage} onChange={(e) => setStage(e.target.value)} className="px-2 py-1.5 rounded-xl border border-borderColor text-xs bg-white cursor-pointer">
                <option value="all">All stages</option>
                {STAGES.map((s) => <option key={s} value={s}>{STAGE_LABEL[s]}</option>)}
              </select>
            )}
          </div>
        )}
      </div>

      {loading && <p className="mt-6 text-sm text-gray-400">Loading…</p>}

      {!loading && view === 'pipeline' && (
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 xl:grid-cols-5 gap-3 items-start">
          {STAGES.map((s) => {
            const col = filtered.filter((l) => l.stage === s);
            return (
              <div key={s} className="bg-light/60 rounded-2xl p-2.5 min-h-24">
                <div className="flex items-center justify-between px-1 pb-2">
                  <StageBadge stage={s} />
                  <span className="text-xs font-semibold text-gray-500">{col.length}</span>
                </div>
                <div className="space-y-2">
                  {col.slice(0, 40).map((l) => renderLeadCard(l))}
                  {col.length > 40 && <p className="text-[11px] text-gray-400 text-center">+{col.length - 40} more — see All leads</p>}
                  {!col.length && <p className="text-[11px] text-gray-400 text-center py-3">Nothing here</p>}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {!loading && view === 'list' && (
        <div className="mt-4 bg-white rounded-3xl overflow-hidden border border-borderColor shadow-xs overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm text-gray-600">
            <thead className="bg-light/60 text-gray-500 font-bold uppercase text-[11px] border-b border-borderColor">
              <tr><th className="p-3">Lead</th><th className="p-3">Source</th><th className="p-3">Stage</th><th className="p-3">Trip</th><th className="p-3">Value</th><th className="p-3">Follow-up</th><th className="p-3">Added</th></tr>
            </thead>
            <tbody className="divide-y divide-borderColor/60">
              {filtered.map((l) => (
                <tr key={l._id} onClick={() => setOpenId(l._id)} className="hover:bg-light/40 cursor-pointer">
                  <td className="p-3"><p className="font-semibold text-gray-900">{fullName(l)}</p><p className="text-[11px] text-gray-400">{l.phone || l.email}</p></td>
                  <td className="p-3 text-xs">{SOURCE_LABEL[l.source] || l.source}</td>
                  <td className="p-3"><StageBadge stage={l.stage} /></td>
                  <td className="p-3 text-xs max-w-48 truncate">{l.trip?.pickupLocation ? `${l.trip.pickupLocation}${l.trip.dropLocation ? ` → ${l.trip.dropLocation}` : ''}` : l.subject}</td>
                  <td className="p-3 text-xs">{leadValue(l) ? `${currency}${leadValue(l).toLocaleString('en-IN')}` : '—'}</td>
                  <td className="p-3"><FollowUpTag bucket={l.followUpBucket} at={l.followUpAt} /></td>
                  <td className="p-3 text-xs text-gray-400">{fmtDate(l.createdAt)}</td>
                </tr>
              ))}
              {!filtered.length && <tr><td colSpan={7} className="p-8 text-center text-gray-400">No leads match.</td></tr>}
            </tbody>
          </table>
        </div>
      )}

      {!loading && view === 'followups' && (
        <div className="mt-4 space-y-2 max-w-3xl">
          {['overdue', 'today', 'upcoming'].map((b) => {
            const rows = followUps.filter((l) => l.followUpBucket === b);
            if (!rows.length) return null;
            return (
              <div key={b}>
                <p className="text-xs font-bold uppercase text-gray-400 mt-3 mb-1.5">{b === 'upcoming' ? 'Next 7 days' : b}</p>
                <div className="space-y-2">{rows.map((l) => (
                  <button key={l._id} onClick={() => setOpenId(l._id)} className="w-full text-left bg-white rounded-xl border border-borderColor p-3 flex items-center justify-between gap-3 cursor-pointer hover:border-primary/40">
                    <span><span className="font-semibold text-sm text-gray-900">{fullName(l)}</span><span className="block text-[11px] text-gray-500">{l.followUpNote || l.subject}</span></span>
                    <FollowUpTag bucket={l.followUpBucket} at={l.followUpAt} />
                  </button>
                ))}</div>
              </div>
            );
          })}
          {!followUps.length && <p className="text-sm text-gray-400 mt-4">No follow-ups scheduled. Set one from a lead’s Follow-up tab.</p>}
        </div>
      )}

      {!loading && view === 'customers' && (
        <div className="mt-4 bg-white rounded-3xl overflow-hidden border border-borderColor shadow-xs overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm text-gray-600">
            <thead className="bg-light/60 text-gray-500 font-bold uppercase text-[11px] border-b border-borderColor">
              <tr><th className="p-3">Customer</th><th className="p-3">Enquiries</th><th className="p-3">Bookings</th><th className="p-3">Spent</th><th className="p-3">Came from</th><th className="p-3">Last activity</th></tr>
            </thead>
            <tbody className="divide-y divide-borderColor/60">
              {customers.map((c) => (
                <tr key={c.key}>
                  <td className="p-3"><p className="font-semibold text-gray-900">{c.name || 'Unnamed'}</p><p className="text-[11px] text-gray-400">{c.phone} {c.email}</p></td>
                  <td className="p-3">{c.leads}{c.openLeads ? <span className="text-[11px] text-amber-600"> ({c.openLeads} open)</span> : null}</td>
                  <td className="p-3">{c.bookings}{c.bookings > 1 && <span className="ml-1 text-[10px] font-bold uppercase bg-emerald-50 text-emerald-700 px-1.5 py-0.5 rounded">Repeat</span>}</td>
                  <td className="p-3">{currency}{c.spent.toLocaleString('en-IN')}</td>
                  <td className="p-3 text-xs">{c.sources.map((s) => SOURCE_LABEL[s] || s).join(', ')}</td>
                  <td className="p-3 text-xs text-gray-400">{fmtDate(c.lastActivity)}</td>
                </tr>
              ))}
              {!customers.length && <tr><td colSpan={6} className="p-8 text-center text-gray-400">No customers yet.</td></tr>}
            </tbody>
          </table>
        </div>
      )}

      {!loading && view === 'sources' && summary && (
        <div className="mt-4 bg-white rounded-3xl overflow-hidden border border-borderColor shadow-xs overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm text-gray-600">
            <thead className="bg-light/60 text-gray-500 font-bold uppercase text-[11px] border-b border-borderColor">
              <tr><th className="p-3">Source</th><th className="p-3">Leads</th><th className="p-3">Open</th><th className="p-3">Converted</th><th className="p-3">Lost</th><th className="p-3">Conversion</th><th className="p-3">Bookings</th><th className="p-3">Revenue</th></tr>
            </thead>
            <tbody className="divide-y divide-borderColor/60">
              {summary.bySource.map((r) => (
                <tr key={r.source}>
                  <td className="p-3 font-semibold text-gray-900">{r.label}</td><td className="p-3">{r.leads}</td><td className="p-3">{r.open}</td><td className="p-3">{r.converted}</td><td className="p-3">{r.lost}</td>
                  <td className="p-3">{r.leads ? `${r.conversionRate}%` : '—'}</td><td className="p-3">{r.bookings}</td><td className="p-3">{currency}{r.revenue.toLocaleString('en-IN')}</td>
                </tr>
              ))}
              {!summary.bySource.length && <tr><td colSpan={8} className="p-8 text-center text-gray-400">No data yet.</td></tr>}
            </tbody>
          </table>
        </div>
      )}

      {adding && <AddLeadModal axios={axios} onClose={() => setAdding(false)} onSaved={refresh} />}
      {openId && <LeadDrawer id={openId} axios={axios} cars={cars} currency={currency} onClose={() => setOpenId(null)} onChanged={refresh} />}
    </div>
  );
};

export default CRM;
