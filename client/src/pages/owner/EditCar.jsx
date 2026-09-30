import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import Title from '../../components/owner/Title';
import { assets } from '../../assets/assets';
import { useAppContext } from '../../context/AppContext';
import { getCarDisplayImage } from '../../data/carViewImages';

// Every price the booking engine reads for a car, grouped the way the admin thinks about them
const PRICE_GROUPS = [
  {
    title: 'Outstation (round trip)',
    hint: 'Fare = max(round-trip km, minimum km × days) × per-km rate + driver allowance per day.',
    fields: [
      ['extra_km_rate', 'Per-km rate (₹)'],
      ['outstation_included_km', 'Minimum km per day'],
      ['outstation_base_price', 'Day base fare (₹)'],
      ['driver_allowance_day', 'Driver allowance / day (₹)'],
      ['driver_allowance_night', 'Night allowance (₹)'],
      ['extra_hour_rate', 'Extra hour rate (₹)'],
    ],
  },
  {
    title: 'Airport transfer',
    hint: 'Flat fare covering the included km and hours; extra km at the per-km rate.',
    fields: [
      ['airport_base_price', 'Airport fare (₹)'],
      ['airport_included_km', 'Included km'],
      ['airport_included_hours', 'Included hours'],
      ['waiting_per_hour', 'Waiting per hour (₹)'],
    ],
  },
  {
    title: 'Hourly city packages',
    hint: 'Package price with its included km and hours.',
    fields: [
      ['city_base_price_1', 'Package 1 price (₹)'],
      ['city_included_km_1', 'Package 1 km'],
      ['city_included_hours_1', 'Package 1 hours'],
      ['city_base_price_2', 'Package 2 price (₹)'],
      ['city_included_km_2', 'Package 2 km'],
      ['city_included_hours_2', 'Package 2 hours'],
      ['city_base_price_3', 'Package 3 price (₹)'],
      ['city_included_km_3', 'Package 3 km'],
      ['city_included_hours_3', 'Package 3 hours'],
      ['city_full_day_price', 'Full day price (₹)'],
      ['city_full_day_km', 'Full day km'],
    ],
  },
  {
    title: 'Listing prices',
    hint: 'Shown on fleet cards.',
    fields: [
      ['pricePerDay', 'Price per day (₹)'],
      ['pricePerKm', 'Listed per-km (₹)'],
      ['starting_from', 'Starting from (₹)'],
    ],
  },
];

const SEGMENTS = [
  ['standard', 'Standard (economy)'],
  ['premium', 'Premium / SUV'],
  ['electric-ev', 'Electric'],
  ['luxury-van', 'Van / tempo traveller'],
  ['luxury-coach', 'Bus / coach'],
  ['executive-luxury', 'Executive luxury'],
  ['mid-luxury', 'Mid luxury'],
  ['ultra-luxury', 'Ultra luxury'],
];

const PHOTO_VIEWS = [
  ['f3qv', 'Main view'],
  ['front', 'Front'],
  ['inside', 'Inside'],
  ['side', 'Side'],
  ['rear', 'Rear'],
];

const inputClass = 'w-full rounded-xl border border-borderColor px-3 py-2 text-sm outline-none focus:border-primary';

const EditCar = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { axios, fetchCars } = useAppContext();
  const [car, setCar] = useState(null);
  const [photos, setPhotos] = useState({});
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await axios.get('/api/owner/cars');
        const found = data.success ? data.cars.find((c) => c._id === id) : null;
        if (found) setCar(found);
        else toast.error(data.message || 'Car not found');
      } catch (error) {
        toast.error(error.message);
      }
    };
    load();
  }, [axios, id]);

  const set = (key, value) => setCar((c) => ({ ...c, [key]: value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    if (saving) return;
    setSaving(true);
    try {
      const formData = new FormData();
      Object.entries(photos).forEach(([view, file]) => file && formData.append(view, file));
      formData.append('carData', JSON.stringify({ ...car, isAvailable: car.isAvailable ?? car.isAvaliable ?? true }));
      const { data } = await axios.post('/api/owner/update-car', formData);
      if (data.success) {
        toast.success(data.message);
        fetchCars?.();
        navigate('/owner/manage-cars');
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSaving(false);
    }
  };

  if (!car) {
    return <div className="flex-1 px-4 py-10 md:px-10 text-sm text-gray-500">Loading car…</div>;
  }

  return (
    <div className="flex-1 px-4 py-8 md:px-10 bg-light/20 min-h-screen">
      <div className="flex items-center justify-between gap-4 max-w-4xl">
        <Title title={`Edit ${car.brand} ${car.model}`} subTitle="Change details, prices used by the booking engine, availability and photos." />
        <Link to="/owner/manage-cars" className="text-xs font-semibold text-primary hover:underline shrink-0">
          ← Back to cars
        </Link>
      </div>

      <form onSubmit={onSubmit} className="mt-6 max-w-4xl space-y-6 text-sm text-gray-700">
        <section className="rounded-3xl border border-borderColor bg-white p-6 shadow-xs">
          <h3 className="font-bold text-gray-900">Details</h3>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <label>
              <span className="mb-1 block text-xs font-semibold">Brand</span>
              <input required className={inputClass} value={car.brand || ''} onChange={(e) => set('brand', e.target.value)} />
            </label>
            <label>
              <span className="mb-1 block text-xs font-semibold">Model</span>
              <input required className={inputClass} value={car.model || ''} onChange={(e) => set('model', e.target.value)} />
            </label>
            <label>
              <span className="mb-1 block text-xs font-semibold">Year</span>
              <input type="number" className={inputClass} value={car.year ?? ''} onChange={(e) => set('year', e.target.value)} />
            </label>
            <label>
              <span className="mb-1 block text-xs font-semibold">Category</span>
              <select className={inputClass} value={car.category || 'Sedan'} onChange={(e) => set('category', e.target.value)}>
                {['Hatchback', 'Sedan', 'SUV', 'MUV', 'Luxury', 'Van', 'Tempo', 'Bus', 'Electric'].map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </label>
            <label>
              <span className="mb-1 block text-xs font-semibold">Segment (booking tier)</span>
              <select className={inputClass} value={car.segment || 'standard'} onChange={(e) => set('segment', e.target.value)}>
                {SEGMENTS.map(([v, l]) => (
                  <option key={v} value={v}>
                    {l}
                  </option>
                ))}
              </select>
            </label>
            <label>
              <span className="mb-1 block text-xs font-semibold">Base city</span>
              <input className={inputClass} value={car.location || ''} onChange={(e) => set('location', e.target.value)} />
            </label>
            <label>
              <span className="mb-1 block text-xs font-semibold">Passengers</span>
              <input type="number" min="1" className={inputClass} value={car.seating_capacity ?? ''} onChange={(e) => set('seating_capacity', e.target.value)} />
            </label>
            <label>
              <span className="mb-1 block text-xs font-semibold">Bags</span>
              <input type="number" min="0" className={inputClass} value={car.baggage_capacity ?? ''} onChange={(e) => set('baggage_capacity', e.target.value)} />
            </label>
            <label className="flex items-end gap-2 pb-2">
              <input
                type="checkbox"
                checked={car.isAvailable ?? car.isAvaliable ?? true}
                onChange={(e) => setCar((c) => ({ ...c, isAvailable: e.target.checked, isAvaliable: e.target.checked }))}
              />
              <span className="text-xs font-semibold">Available for booking</span>
            </label>
          </div>
          <label className="mt-4 block">
            <span className="mb-1 block text-xs font-semibold">Description</span>
            <textarea rows={3} className={inputClass} value={car.description || ''} onChange={(e) => set('description', e.target.value)} />
          </label>
        </section>

        {PRICE_GROUPS.map((group) => (
          <section key={group.title} className="rounded-3xl border border-borderColor bg-white p-6 shadow-xs">
            <h3 className="font-bold text-gray-900">{group.title}</h3>
            <p className="mt-0.5 text-xs text-gray-500">{group.hint}</p>
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
              {group.fields.map(([key, label]) => (
                <label key={key}>
                  <span className="mb-1 block text-xs font-semibold">{label}</span>
                  <input type="number" min="0" step="any" className={inputClass} value={car[key] ?? ''} onChange={(e) => set(key, e.target.value)} />
                </label>
              ))}
            </div>
          </section>
        ))}

        <section className="rounded-3xl border border-borderColor bg-white p-6 shadow-xs">
          <h3 className="font-bold text-gray-900">Photos</h3>
          <p className="mt-0.5 text-xs text-gray-500">Pick a new photo only for the views you want to replace.</p>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
            {PHOTO_VIEWS.map(([view, label]) => {
              const current = view === 'f3qv' ? getCarDisplayImage(car) : car.images?.[view];
              return (
                <label
                  key={view}
                  className="relative flex aspect-[4/3] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-borderColor bg-light/50 p-2 text-center hover:border-primary"
                >
                  {photos[view] ? (
                    <img src={URL.createObjectURL(photos[view])} alt="" className="absolute inset-0 h-full w-full object-cover" />
                  ) : current ? (
                    <img src={current} alt="" className="absolute inset-0 h-full w-full object-contain p-2" />
                  ) : (
                    <img src={assets.upload_icon} alt="" className="h-6 opacity-60" />
                  )}
                  <span className="relative mt-auto rounded bg-white/90 px-1 text-[10px] font-semibold text-gray-700">{label}</span>
                  <input type="file" accept="image/*" hidden onChange={(e) => setPhotos((p) => ({ ...p, [view]: e.target.files[0] }))} />
                </label>
              );
            })}
          </div>
        </section>

        <div className="flex gap-3">
          <button type="submit" disabled={saving} className="rounded-xl bg-primary px-6 py-2.5 text-sm font-bold text-white hover:bg-primary-dull disabled:opacity-60">
            {saving ? 'Saving…' : 'Save changes'}
          </button>
          <Link to="/owner/manage-cars" className="rounded-xl border border-borderColor px-6 py-2.5 text-sm font-semibold text-gray-700">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
};

export default EditCar;
