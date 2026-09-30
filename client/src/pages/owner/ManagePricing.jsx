import React, { useEffect, useState } from 'react';
import Title from '../../components/owner/Title';
import { useAppContext } from '../../context/AppContext';
import toast from 'react-hot-toast';

const ManagePricing = () => {
  const { axios, currency, fetchCars, fetchAirports } = useAppContext();

  const [activeTab, setActiveTab] = useState('rules'); // 'rules' | 'airports' | 'csvSync' | 'coupons'
  const [loading, setLoading] = useState(true);

  // Data States
  const [rules, setRules] = useState([]);
  const [coupons, setCoupons] = useState([]);
  const [airportsList, setAirportsList] = useState([]);
  const [airportSearch, setAirportSearch] = useState('');

  // Modal States
  const [ruleModalOpen, setRuleModalOpen] = useState(false);
  const [couponModalOpen, setCouponModalOpen] = useState(false);
  const [airportModalOpen, setAirportModalOpen] = useState(false);

  const [editingRule, setEditingRule] = useState(null);
  const [editingCoupon, setEditingCoupon] = useState(null);
  const [editingAirport, setEditingAirport] = useState(null);

  // CSV Sync States
  const [fleetFile, setFleetFile] = useState(null);
  const [fleetImportMode, setFleetImportMode] = useState('upsert');
  const [isUploadingFleet, setIsUploadingFleet] = useState(false);

  const [airportsFile, setAirportsFile] = useState(null);
  const [isUploadingAirports, setIsUploadingAirports] = useState(false);

  // Initial Forms
  const initialRuleForm = {
    serviceType: 'outstation_roundtrip',
    vehicleCategory: 'All',
    title: '',
    baseFare: 500,
    includedKm: 0,
    perKmRate: 13,
    perHourRate: 100,
    driverAllowance: 300,
    nightCharge: 250,
    gstPercentage: 5,
    tollCharge: 0,
    parkingCharge: 0,
    permitCharge: 0,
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

  const initialAirportForm = {
    name: '',
    city: '',
    state: '',
    terminal: 'Main',
    iata_code: '',
    parking_charge_30: 0,
    parking_charge_1: 0,
    parking_charge_2: 0,
    parking_charge_4: 0,
    entry_fee: 0,
    free_wait: 30,
    overstay_penalty: '0',
    toll_bus_30m: 0,
    toll_car: 0,
    isActive: true
  };

  const [ruleForm, setRuleForm] = useState(initialRuleForm);
  const [couponForm, setCouponForm] = useState(initialCouponForm);
  const [airportForm, setAirportForm] = useState(initialAirportForm);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [rulesRes, couponsRes, airportsRes] = await Promise.all([
        axios.get('/api/pricing/rules'),
        axios.get('/api/pricing/coupons'),
        axios.get('/api/airports?all=true')
      ]);

      if (rulesRes.data.success) setRules(rulesRes.data.rules || []);
      if (couponsRes.data.success) setCoupons(couponsRes.data.coupons || []);
      if (airportsRes.data.success) setAirportsList(airportsRes.data.airports || []);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Filtered Airports
  const filteredAirports = airportsList.filter((a) => {
    if (!airportSearch.trim()) return true;
    const q = airportSearch.toLowerCase();
    return (
      (a.name && a.name.toLowerCase().includes(q)) ||
      (a.city && a.city.toLowerCase().includes(q)) ||
      (a.iata_code && a.iata_code.toLowerCase().includes(q)) ||
      (a.terminal && a.terminal.toLowerCase().includes(q))
    );
  });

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
        gstPercentage: Number(ruleForm.gstPercentage),
        tollCharge: Number(ruleForm.tollCharge) || 0,
        parkingCharge: Number(ruleForm.parkingCharge) || 0,
        permitCharge: Number(ruleForm.permitCharge) || 0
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

  // Save Airport
  const handleSaveAirport = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        ...airportForm,
        id: editingAirport?._id,
        parking_charge_30: Number(airportForm.parking_charge_30) || 0,
        parking_charge_1: Number(airportForm.parking_charge_1) || 0,
        parking_charge_2: Number(airportForm.parking_charge_2) || 0,
        parking_charge_4: Number(airportForm.parking_charge_4) || 0,
        entry_fee: Number(airportForm.entry_fee) || 0,
        free_wait: Number(airportForm.free_wait) || 30,
        toll_bus_30m: Number(airportForm.toll_bus_30m) || 0,
        toll_car: Number(airportForm.toll_car) || 0
      };

      const { data } = await axios.post('/api/airports/save', payload);
      if (data.success) {
        toast.success(data.message);
        setAirportModalOpen(false);
        fetchData();
        if (fetchAirports) fetchAirports();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Delete Airport
  const handleDeleteAirport = async (id) => {
    if (!window.confirm('Delete this airport from GoRido tariffs database?')) return;
    try {
      const { data } = await axios.delete(`/api/airports/${id}`);
      if (data.success) {
        toast.success(data.message);
        fetchData();
        if (fetchAirports) fetchAirports();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // Export Fleet CSV
  const handleExportFleetCsv = async () => {
    try {
      toast.loading('Exporting Fleet Pricing CSV...', { id: 'export-fleet' });
      const res = await axios.get('/api/pricing/export-fleet-csv', { responseType: 'blob' });
      const blob = new Blob([res.data], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'GoRido-Fleet-Pricing.csv');
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
      toast.success('Fleet CSV downloaded!', { id: 'export-fleet' });
    } catch (err) {
      toast.error('Export failed: ' + err.message, { id: 'export-fleet' });
    }
  };

  // Export Airports CSV
  const handleExportAirportsCsv = async () => {
    try {
      toast.loading('Exporting Airports Pricing CSV...', { id: 'export-airports' });
      const res = await axios.get('/api/pricing/export-airports-csv', { responseType: 'blob' });
      const blob = new Blob([res.data], { type: 'text/csv' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'GoRido-Airports-Pricing.csv');
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
      toast.success('Airports CSV downloaded!', { id: 'export-airports' });
    } catch (err) {
      toast.error('Export failed: ' + err.message, { id: 'export-airports' });
    }
  };

  // Upload Fleet CSV
  const handleUploadFleetCsv = async (e) => {
    e.preventDefault();
    if (!fleetFile) {
      toast.error('Please select a Fleet CSV file first');
      return;
    }
    const formData = new FormData();
    formData.append('file', fleetFile);
    formData.append('mode', fleetImportMode);

    try {
      setIsUploadingFleet(true);
      toast.loading('Syncing Fleet pricing into MongoDB database...', { id: 'upload-fleet' });
      const { data } = await axios.post('/api/pricing/upload-fleet-csv', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (data.success) {
        toast.success(data.message, { id: 'upload-fleet' });
        setFleetFile(null);
        if (fetchCars) fetchCars();
        fetchData();
      } else {
        toast.error(data.message, { id: 'upload-fleet' });
      }
    } catch (err) {
      toast.error(err.response?.data?.message || err.message, { id: 'upload-fleet' });
    } finally {
      setIsUploadingFleet(false);
    }
  };

  // Upload Airports CSV
  const handleUploadAirportsCsv = async (e) => {
    e.preventDefault();
    if (!airportsFile) {
      toast.error('Please select an Airports CSV file first');
      return;
    }
    const formData = new FormData();
    formData.append('file', airportsFile);

    try {
      setIsUploadingAirports(true);
      toast.loading('Syncing Airports tariff into MongoDB database...', { id: 'upload-airports' });
      const { data } = await axios.post('/api/pricing/upload-airports-csv', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      if (data.success) {
        toast.success(data.message, { id: 'upload-airports' });
        setAirportsFile(null);
        if (fetchAirports) fetchAirports();
        fetchData();
      } else {
        toast.error(data.message, { id: 'upload-airports' });
      }
    } catch (err) {
      toast.error(err.response?.data?.message || err.message, { id: 'upload-airports' });
    } finally {
      setIsUploadingAirports(false);
    }
  };

  return (
    <div className="px-4 py-8 md:px-10 w-full min-h-screen bg-light/20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <Title
          title="Dynamic Pricing Engine & Master Tariffs"
          subTitle="Configure live database rates for fleet packages, 37 airport parking & tolls, bulk CSV sync, and promotional codes."
        />

        <div className="flex items-center gap-2 self-start sm:self-auto">
          {activeTab === 'rules' && (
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
          )}

          {activeTab === 'airports' && (
            <button
              onClick={() => {
                setEditingAirport(null);
                setAirportForm(initialAirportForm);
                setAirportModalOpen(true);
              }}
              className="px-4 py-2 bg-primary hover:bg-primary-dull text-white text-xs font-bold rounded-xl transition shadow-sm cursor-pointer"
            >
              ➕ Add Airport Tariff
            </button>
          )}

          {activeTab === 'coupons' && (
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
      <div className="flex flex-wrap items-center gap-2.5 mt-6 border-b border-borderColor/60 pb-3">
        <button
          onClick={() => setActiveTab('rules')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
            activeTab === 'rules' ? 'bg-primary text-white shadow-xs' : 'bg-white text-gray-600 border border-borderColor hover:bg-light'
          }`}
        >
          Service Rules ({rules.length})
        </button>

        <button
          onClick={() => setActiveTab('airports')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'airports' ? 'bg-primary text-white shadow-xs' : 'bg-white text-gray-600 border border-borderColor hover:bg-light'
          }`}
        >
          <span>✈️ Airport Tariffs ({airportsList.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('csvSync')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'csvSync' ? 'bg-primary text-white shadow-xs' : 'bg-white text-gray-600 border border-borderColor hover:bg-light'
          }`}
        >
          <span>📥 One-Click CSV Sync</span>
        </button>

        <button
          onClick={() => setActiveTab('coupons')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
            activeTab === 'coupons' ? 'bg-primary text-white shadow-xs' : 'bg-white text-gray-600 border border-borderColor hover:bg-light'
          }`}
        >
          Promo Coupons ({coupons.length})
        </button>
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: RULES TABLE */}
      {/* ========================================================================= */}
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

      {/* ========================================================================= */}
      {/* TAB 2: AIRPORT TARIFFS TABLE */}
      {/* ========================================================================= */}
      {activeTab === 'airports' && (
        <div className="mt-6 space-y-4">
          {/* Summary & Search Banner */}
          <div className="bg-white rounded-2xl p-4 border border-borderColor shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold text-lg">
                ✈️
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900">
                  Authoritative Airport Pricing Database ({airportsList.length} Hubs)
                </h4>
                <p className="text-xs text-gray-500">
                  Enforces terminal parking slabs, expressway tolls, entry fees & waiting grace periods.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="text"
                value={airportSearch}
                onChange={(e) => setAirportSearch(e.target.value)}
                placeholder="Search airport, city, IATA (e.g. BLR, DEL, Mumbai)..."
                className="px-3.5 py-2 rounded-xl border border-borderColor text-xs outline-none focus:border-primary w-full sm:w-72 bg-white"
              />
            </div>
          </div>

          {/* Table */}
          <div className="bg-white rounded-3xl overflow-hidden border border-borderColor shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs sm:text-sm text-gray-600">
                <thead className="bg-light/60 text-gray-500 font-bold uppercase text-[11px] border-b border-borderColor">
                  <tr>
                    <th className="p-4">Airport & City</th>
                    <th className="p-4">Terminal / IATA</th>
                    <th className="p-4">Short Parking (30m / 1h)</th>
                    <th className="p-4">Extended (2h / 4h)</th>
                    <th className="p-4">Entry & Tolls</th>
                    <th className="p-4">Free Wait & Penalty</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-borderColor/60">
                  {filteredAirports.map((airport) => (
                    <tr key={airport._id} className="hover:bg-light/30 transition">
                      <td className="p-4">
                        <p className="font-bold text-gray-900">{airport.name}</p>
                        <span className="text-[11px] text-gray-500 font-medium">
                          📍 {airport.city} {airport.state ? `, ${airport.state}` : ''}
                        </span>
                      </td>

                      <td className="p-4">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {airport.iata_code && (
                            <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-700 font-mono font-bold text-[10px] border border-blue-200">
                              {airport.iata_code}
                            </span>
                          )}
                          <span className="text-xs font-semibold text-gray-700">
                            {airport.terminal || 'Main'}
                          </span>
                        </div>
                      </td>

                      <td className="p-4">
                        <p className="font-semibold text-gray-800">
                          30m: {currency}{airport.parking_charge_30 || 0}
                        </p>
                        <p className="text-[11px] text-gray-500">
                          1 hr: {currency}{airport.parking_charge_1 || 0}
                        </p>
                      </td>

                      <td className="p-4">
                        <p className="font-semibold text-gray-800">
                          2 hr: {currency}{airport.parking_charge_2 || 0}
                        </p>
                        <p className="text-[11px] text-gray-500">
                          4 hr: {currency}{airport.parking_charge_4 || 0}
                        </p>
                      </td>

                      <td className="p-4">
                        <p className="font-semibold text-gray-800">
                          Entry: {currency}{airport.entry_fee || 0}
                        </p>
                        <p className="text-[11px] text-gray-500">
                          Car Toll: {currency}{airport.toll_car || 0}
                        </p>
                      </td>

                      <td className="p-4">
                        <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-700 font-bold text-[10px] border border-emerald-200 block w-fit">
                          ⏳ {airport.free_wait || 30} mins free
                        </span>
                        <span className="text-[10px] text-gray-500 mt-1 block">
                          Overstay: {airport.overstay_penalty ? `${currency}${airport.overstay_penalty}` : 'None'}
                        </span>
                      </td>

                      <td className="p-4">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          airport.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {airport.isActive ? 'Active' : 'Disabled'}
                        </span>
                      </td>

                      <td className="p-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => {
                              setEditingAirport(airport);
                              setAirportForm({
                                ...airport,
                                parking_charge_30: airport.parking_charge_30 || 0,
                                parking_charge_1: airport.parking_charge_1 || 0,
                                parking_charge_2: airport.parking_charge_2 || 0,
                                parking_charge_4: airport.parking_charge_4 || 0,
                                entry_fee: airport.entry_fee || 0,
                                free_wait: airport.free_wait || 30,
                                overstay_penalty: airport.overstay_penalty || '0',
                                toll_bus_30m: airport.toll_bus_30m || 0,
                                toll_car: airport.toll_car || 0
                              });
                              setAirportModalOpen(true);
                            }}
                            className="px-2.5 py-1 rounded-lg bg-light hover:bg-gray-200 text-xs font-bold text-gray-700 cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDeleteAirport(airport._id)}
                            className="px-2.5 py-1 rounded-lg border border-red-200 text-red-600 text-xs font-bold hover:bg-red-50 cursor-pointer"
                          >
                            ✕
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}

                  {filteredAirports.length === 0 && (
                    <tr>
                      <td colSpan="8" className="p-8 text-center text-gray-400">
                        No airports found matching "{airportSearch}".
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: ONE-CLICK BULK CSV SYNC */}
      {/* ========================================================================= */}
      {activeTab === 'csvSync' && (
        <div className="mt-6 space-y-6">
          <div className="p-5 rounded-2xl bg-blue-50/70 border border-blue-200/80 text-blue-900 text-xs sm:text-sm flex items-start gap-3">
            <span className="text-xl">💡</span>
            <div className="space-y-1 leading-relaxed">
              <p className="font-bold text-blue-950">
                Authoritative Master Pricing Synchronization
              </p>
              <p className="text-blue-800">
                You can download current live pricing datasets as CSV, modify rates or add new cars/airports in Excel, and re-import with a single click. All pricing updates take effect immediately in the live GoRido booking engine without requiring server restart.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Card 1: Fleet Pricing Master Sync */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-borderColor shadow-xs flex flex-col justify-between space-y-5">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-primary/10 text-primary flex items-center justify-center font-bold text-xl">
                      🚗
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-gray-900">Fleet Vehicles & Package Rates</h4>
                      <p className="text-xs text-gray-500">78 Authoritative Fleet Models in MongoDB</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleExportFleetCsv}
                    className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                    title="Export all fleet models and package rates as CSV"
                  >
                    <span>⬇️ Export CSV</span>
                  </button>
                </div>

                <div className="mt-4 p-3.5 rounded-2xl bg-light/60 border border-borderColor/60 text-xs space-y-1.5 text-gray-600">
                  <p className="font-semibold text-gray-800">Supported CSV Columns:</p>
                  <p className="text-[11px] text-gray-500">
                    <code>name, category, brand, seating, airport, city_8/80, city_10/100, city_12/120, city_FD, outstation, Day DA, Night DA, extra/km, extra/hr, waiting_per_hour</code>
                  </p>
                </div>

                {/* Mode Selector */}
                <div className="mt-5 space-y-2">
                  <label className="block text-xs font-bold text-gray-700">Import Mode:</label>
                  <div className="flex items-center gap-4 text-xs">
                    <label className="flex items-center gap-2 cursor-pointer font-medium text-gray-700">
                      <input
                        type="radio"
                        name="fleetMode"
                        value="upsert"
                        checked={fleetImportMode === 'upsert'}
                        onChange={(e) => setFleetImportMode(e.target.value)}
                      />
                      <span>Update & Merge (Recommended)</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer font-medium text-red-600">
                      <input
                        type="radio"
                        name="fleetMode"
                        value="replace"
                        checked={fleetImportMode === 'replace'}
                        onChange={(e) => setFleetImportMode(e.target.value)}
                      />
                      <span>Wipe & Replace Entire Fleet</span>
                    </label>
                  </div>
                </div>

                {/* File Input */}
                <div className="mt-4">
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Select Fleet CSV File:</label>
                  <input
                    type="file"
                    accept=".csv"
                    onChange={(e) => setFleetFile(e.target.files[0] || null)}
                    className="w-full text-xs text-gray-600 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-primary file:text-white hover:file:bg-primary-dull cursor-pointer border border-borderColor rounded-xl p-1 bg-light/30"
                  />
                  {fleetFile && (
                    <p className="mt-1.5 text-xs text-emerald-700 font-semibold">
                      Selected: {fleetFile.name} ({(fleetFile.size / 1024).toFixed(1)} KB)
                    </p>
                  )}
                </div>
              </div>

              <button
                type="button"
                disabled={isUploadingFleet || !fleetFile}
                onClick={handleUploadFleetCsv}
                className={`w-full py-3 rounded-2xl text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer ${
                  isUploadingFleet || !fleetFile
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-primary hover:bg-primary-dull text-white shadow-md'
                }`}
              >
                <span>{isUploadingFleet ? 'Syncing Fleet...' : '🚀 Upload & Sync Fleet Pricing'}</span>
              </button>
            </div>

            {/* Card 2: Airports Pricing Master Sync */}
            <div className="bg-white rounded-3xl p-6 sm:p-7 border border-borderColor shadow-xs flex flex-col justify-between space-y-5">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold text-xl">
                      ✈️
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-gray-900">Airport Tariffs & Tolls Master</h4>
                      <p className="text-xs text-gray-500">{airportsList.length} Commercial Indian Airports in Database</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleExportAirportsCsv}
                    className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold transition flex items-center gap-1 cursor-pointer"
                    title={`Export all ${airportsList.length} airports and parking slabs as CSV`}
                  >
                    <span>⬇️ Export CSV</span>
                  </button>
                </div>

                <div className="mt-4 p-3.5 rounded-2xl bg-light/60 border border-borderColor/60 text-xs space-y-1.5 text-gray-600">
                  <p className="font-semibold text-gray-800">Supported CSV Columns:</p>
                  <p className="text-[11px] text-gray-500">
                    <code>id, name, city, state, terminal, parking_charge_30, parking_charge_1, parking_charge_2, parking_charge_4, entry_fee, free_wait, overstay_penalty, toll_bus_30m, toll_car</code>
                  </p>
                </div>

                <div className="mt-5 p-3 rounded-2xl bg-emerald-50 text-emerald-800 border border-emerald-200/70 text-xs leading-relaxed">
                  <strong>Automatic Safe Upsert:</strong> Updating an airport matches by official airport name or city without breaking existing customer booking logs.
                </div>

                {/* File Input */}
                <div className="mt-4">
                  <label className="block text-xs font-semibold text-gray-700 mb-1.5">Select Airports CSV File:</label>
                  <input
                    type="file"
                    accept=".csv"
                    onChange={(e) => setAirportsFile(e.target.files[0] || null)}
                    className="w-full text-xs text-gray-600 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-blue-600 file:text-white hover:file:bg-blue-700 cursor-pointer border border-borderColor rounded-xl p-1 bg-light/30"
                  />
                  {airportsFile && (
                    <p className="mt-1.5 text-xs text-emerald-700 font-semibold">
                      Selected: {airportsFile.name} ({(airportsFile.size / 1024).toFixed(1)} KB)
                    </p>
                  )}
                </div>
              </div>

              <button
                type="button"
                disabled={isUploadingAirports || !airportsFile}
                onClick={handleUploadAirportsCsv}
                className={`w-full py-3 rounded-2xl text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer ${
                  isUploadingAirports || !airportsFile
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700 text-white shadow-md'
                }`}
              >
                <span>{isUploadingAirports ? 'Syncing Airports...' : '🚀 Upload & Sync Airports Tariff'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: COUPONS TABLE */}
      {/* ========================================================================= */}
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

      {/* ========================================================================= */}
      {/* MODALS */}
      {/* ========================================================================= */}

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
                    <option value="outstation_roundtrip">Outstation Round-Trip</option>
                    <option value="local_hourly">Local Hourly Rental</option>
                    <option value="airport_transfer">Airport Transfer</option>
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
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Toll Charges per Trip ({currency})</label>
                  <input
                    type="number"
                    min="0"
                    value={ruleForm.tollCharge ?? 0}
                    onChange={(e) => setRuleForm({ ...ruleForm, tollCharge: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-borderColor text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Parking Charges per Trip ({currency})</label>
                  <input
                    type="number"
                    min="0"
                    value={ruleForm.parkingCharge ?? 0}
                    onChange={(e) => setRuleForm({ ...ruleForm, parkingCharge: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-borderColor text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Inter-State Permit per Trip ({currency})</label>
                  <input
                    type="number"
                    min="0"
                    value={ruleForm.permitCharge ?? 0}
                    onChange={(e) => setRuleForm({ ...ruleForm, permitCharge: e.target.value })}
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
                  className="px-4 py-2 rounded-xl border border-borderColor text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-primary text-white text-xs font-bold cursor-pointer"
                >
                  Save Rule
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Airport Edit/Add Modal */}
      {airportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-borderColor max-h-[90vh] overflow-y-auto">
            <h3 className="text-lg font-bold text-gray-900 border-b border-borderColor/60 pb-3">
              {editingAirport ? `Edit Airport Tariff: ${editingAirport.name}` : 'Add Airport Tariff'}
            </h3>

            <form onSubmit={handleSaveAirport} className="mt-4 space-y-4 text-xs sm:text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Official Airport Name *</label>
                  <input
                    type="text"
                    required
                    value={airportForm.name}
                    onChange={(e) => setAirportForm({ ...airportForm, name: e.target.value })}
                    placeholder="e.g. Kempegowda International Airport"
                    className="w-full px-3 py-2 rounded-xl border border-borderColor text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">City *</label>
                  <input
                    type="text"
                    required
                    value={airportForm.city}
                    onChange={(e) => setAirportForm({ ...airportForm, city: e.target.value })}
                    placeholder="e.g. Bengaluru"
                    className="w-full px-3 py-2 rounded-xl border border-borderColor text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">State</label>
                  <input
                    type="text"
                    value={airportForm.state}
                    onChange={(e) => setAirportForm({ ...airportForm, state: e.target.value })}
                    placeholder="e.g. Karnataka"
                    className="w-full px-3 py-2 rounded-xl border border-borderColor text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">IATA Code (3 letters)</label>
                  <input
                    type="text"
                    maxLength={4}
                    value={airportForm.iata_code}
                    onChange={(e) => setAirportForm({ ...airportForm, iata_code: e.target.value.toUpperCase() })}
                    placeholder="e.g. BLR"
                    className="w-full px-3 py-2 rounded-xl border border-borderColor text-xs uppercase font-mono font-bold"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Terminal</label>
                  <input
                    type="text"
                    value={airportForm.terminal}
                    onChange={(e) => setAirportForm({ ...airportForm, terminal: e.target.value })}
                    placeholder="e.g. T1, T2 or Main"
                    className="w-full px-3 py-2 rounded-xl border border-borderColor text-xs"
                  />
                </div>

                {/* Parking charges */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Parking 30 Mins ({currency})</label>
                  <input
                    type="number"
                    value={airportForm.parking_charge_30}
                    onChange={(e) => setAirportForm({ ...airportForm, parking_charge_30: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-borderColor text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Parking 1 Hour ({currency})</label>
                  <input
                    type="number"
                    value={airportForm.parking_charge_1}
                    onChange={(e) => setAirportForm({ ...airportForm, parking_charge_1: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-borderColor text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Parking 2 Hours ({currency})</label>
                  <input
                    type="number"
                    value={airportForm.parking_charge_2}
                    onChange={(e) => setAirportForm({ ...airportForm, parking_charge_2: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-borderColor text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Parking 4 Hours ({currency})</label>
                  <input
                    type="number"
                    value={airportForm.parking_charge_4}
                    onChange={(e) => setAirportForm({ ...airportForm, parking_charge_4: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-borderColor text-xs"
                  />
                </div>

                {/* Entry fee & Tolls */}
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Commercial Entry Fee ({currency})</label>
                  <input
                    type="number"
                    value={airportForm.entry_fee}
                    onChange={(e) => setAirportForm({ ...airportForm, entry_fee: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-borderColor text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Expressway Toll Car ({currency})</label>
                  <input
                    type="number"
                    value={airportForm.toll_car}
                    onChange={(e) => setAirportForm({ ...airportForm, toll_car: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-borderColor text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Free Waiting Minutes (Grace)</label>
                  <input
                    type="number"
                    value={airportForm.free_wait}
                    onChange={(e) => setAirportForm({ ...airportForm, free_wait: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-borderColor text-xs"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Overstay Penalty ({currency} / rule)</label>
                  <input
                    type="text"
                    value={airportForm.overstay_penalty}
                    onChange={(e) => setAirportForm({ ...airportForm, overstay_penalty: e.target.value })}
                    placeholder="e.g. 500"
                    className="w-full px-3 py-2 rounded-xl border border-borderColor text-xs"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="airportActive"
                  checked={airportForm.isActive}
                  onChange={(e) => setAirportForm({ ...airportForm, isActive: e.target.checked })}
                />
                <label htmlFor="airportActive" className="text-xs font-semibold text-gray-700 cursor-pointer">
                  Airport is active in Fare Calculation Engine
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-borderColor">
                <button
                  type="button"
                  onClick={() => setAirportModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-borderColor text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-primary text-white text-xs font-bold cursor-pointer"
                >
                  Save Airport Tariff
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
                  className="px-4 py-2 rounded-xl border border-borderColor text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-primary text-white text-xs font-bold cursor-pointer"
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
