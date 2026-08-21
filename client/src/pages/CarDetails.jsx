import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { assets } from '../assets/assets'
import Loader from '../components/Loader'
import { useAppContext } from '../context/AppContext'
import toast from 'react-hot-toast'
import { getCarViewImages } from '../carViewImages'

const CarDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { cars, axios, pickupDate, setPickupDate, returnDate, setReturnDate, token, setShowLogin } = useAppContext()
  const [car, setCar] = useState(null)
  const [activeView, setActiveView] = useState('f3qv')
  const currency = import.meta.env.VITE_CURRENCY
  const today = new Date().toISOString().split('T')[0]

  const handleSubmit = async (event) => {
    event.preventDefault()

    if (!token) {
      setShowLogin(true)
      return
    }

    try {
      const { data } = await axios.post('/api/bookings/create', {
        car: id,
        pickupDate,
        returnDate,
      })

      if (data.success) {
        toast.success(data.message)
        navigate(`/booking-confirmation/${data.bookingId}`)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    setCar(cars.find((item) => item._id === id) || null)
    setActiveView('f3qv')
  }, [cars, id])

  if (!car) return <Loader />

  const specifications = [
    { icon: assets.users_icon, label: `${car.seating_capacity} Seats` },
    { icon: assets.fuel_icon, label: car.fuel_type },
    { icon: assets.car_icon, label: car.transmission },
    { icon: assets.location_icon, label: car.location },
  ]

  const viewImages = getCarViewImages(car)
  const carViews = [
    { key: 'front', label: 'Front' },
    { key: 'inside', label: 'Inside' },
    { key: 'side', label: 'Side' },
    { key: 'rear', label: 'Rear' },
  ]
  const mainImage = viewImages[activeView] || viewImages.f3qv || car.image

  return (
    <main className='px-6 py-10 md:px-16 md:py-14 lg:px-24 xl:px-32'>
      <div className='mx-auto max-w-7xl'>
        <button
          onClick={() => navigate('/cars')}
          className='mb-7 flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-primary cursor-pointer'
        >
          <img src={assets.arrow_icon} alt='' className='h-3.5 rotate-180 opacity-70' />
          Back to all cars
        </button>

        <div className='grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_21rem] xl:gap-12'>
          <section>
            <div className='overflow-hidden rounded-2xl border border-borderColor bg-light shadow-sm'>
              <div className='aspect-[16/9] w-full'>
                <img src={mainImage} alt={`${car.brand} ${car.model} ${activeView} view`} className='h-full w-full object-cover' />
              </div>
            </div>

            <div className='mt-3 grid grid-cols-4 gap-2 sm:gap-3'>
              {carViews.map(({ key, label }) => {
                const isActive = activeView === key
                const image = viewImages[key]

                return (
                  <button
                    key={key}
                    type='button'
                    onClick={() => image && setActiveView(key)}
                    aria-pressed={isActive}
                    disabled={!image}
                    className={`group relative min-h-16 overflow-hidden rounded-lg border text-xs font-medium transition ${image ? 'cursor-pointer' : 'cursor-not-allowed bg-light'} ${isActive ? 'border-primary ring-2 ring-primary/15 shadow-sm' : 'border-borderColor'} ${image ? 'hover:border-primary/50' : ''}`}
                  >
                    {image ? <>
                      <img src={image} alt={`${car.brand} ${car.model} ${label} view`} className='absolute inset-0 h-full w-full object-cover transition group-hover:scale-105' />
                      <span className={`absolute inset-x-0 bottom-0 bg-white/90 py-1 text-center ${isActive ? 'text-primary' : 'text-gray-700'}`}>{label}</span>
                    </> : <span className='px-1 text-center leading-tight text-gray-500'>{label}<span className='mt-1 block text-[10px]'>Currently not available</span></span>}
                  </button>
                )
              })}
            </div>

            <div className='mt-7 border-b border-borderColor pb-6'>
              <h1 className='text-2xl font-semibold tracking-tight text-gray-800 sm:text-3xl'>{car.brand} {car.model}</h1>
              <p className='mt-1 text-sm text-gray-500'>{car.category} <span aria-hidden='true'>&bull;</span> {car.year}</p>
            </div>

            <div className='grid grid-cols-2 gap-y-5 border-b border-borderColor py-6 sm:grid-cols-4'>
              {specifications.map(({ icon, label }) => (
                <div key={label} className='flex flex-col items-center gap-2 px-2 text-center text-sm text-gray-600'>
                  <img src={icon} alt='' className='h-5 w-5' />
                  <span>{label}</span>
                </div>
              ))}
            </div>

            <div className='pt-7'>
              <h2 className='text-lg font-semibold text-gray-800'>Description</h2>
              <p className='mt-2 max-w-3xl leading-7 text-gray-600'>{car.description}</p>
            </div>

            <div className='pt-7'>
              <h2 className='text-lg font-semibold text-gray-800'>Features</h2>
              <ul className='mt-3 grid grid-cols-1 gap-2 text-sm text-gray-600 sm:grid-cols-2'>
                {['360 Camera', 'Bluetooth', 'GPS', 'Heated Seats', 'Rear View Mirror'].map((feature) => (
                  <li key={feature} className='flex items-center gap-2'>
                    <img src={assets.check_icon} className='h-4 w-4' alt='' />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <form
            onSubmit={handleSubmit}
            className='rounded-2xl border border-borderColor bg-white p-5 shadow-lg sm:p-6 lg:sticky lg:top-6'
          >
            <div className='flex items-baseline justify-between border-b border-borderColor pb-5'>
              <p className='text-2xl font-semibold text-gray-800'>{currency}{car.pricePerDay}</p>
              <span className='text-sm text-gray-500'>per day</span>
            </div>

            <div className='space-y-4 pt-5'>
              <label className='block text-sm font-medium text-gray-700' htmlFor='pickup-date'>
                Pickup date
                <input value={pickupDate} onChange={(event) => setPickupDate(event.target.value)} type='date' min={today} required id='pickup-date' className='mt-1.5 w-full rounded-lg border border-borderColor bg-white px-3 py-2.5 text-gray-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15' />
              </label>

              <label className='block text-sm font-medium text-gray-700' htmlFor='return-date'>
                Return date
                <input value={returnDate} onChange={(event) => setReturnDate(event.target.value)} type='date' min={pickupDate || today} required id='return-date' className='mt-1.5 w-full rounded-lg border border-borderColor bg-white px-3 py-2.5 text-gray-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/15' />
              </label>
            </div>

            <button className='mt-6 w-full rounded-lg bg-primary py-3 font-medium text-white transition hover:bg-primary-dull cursor-pointer'>Book Now</button>
            <p className='mt-3 text-center text-xs text-gray-500'>No credit card required to reserve</p>
          </form>
        </div>
      </div>
    </main>
  )
}

export default CarDetails
