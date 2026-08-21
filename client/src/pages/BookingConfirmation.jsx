import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { assets } from '../assets/assets'
import Loader from '../components/Loader'
import { useAppContext } from '../context/AppContext'
import toast from 'react-hot-toast'

const formatDate = (date) => new Intl.DateTimeFormat('en-US', {
  day: 'numeric', month: 'short', year: 'numeric',
}).format(new Date(date))

const BookingConfirmation = () => {
  const { bookingId } = useParams()
  const navigate = useNavigate()
  const { axios, currency, token, setShowLogin } = useAppContext()
  const [booking, setBooking] = useState(null)
  const [notFound, setNotFound] = useState(false)

  useEffect(() => {
    const fetchBooking = async () => {
      if (!token) return

      try {
        const { data } = await axios.get(`/api/bookings/${bookingId}`)
        if (data.success) {
          setBooking(data.booking)
        } else {
          setNotFound(true)
          toast.error(data.message)
        }
      } catch (error) {
        setNotFound(true)
        toast.error(error.message)
      }
    }

    fetchBooking()
  }, [axios, bookingId, token])

  useEffect(() => {
    if (!token) {
      setShowLogin(true)
      navigate('/')
    }
  }, [navigate, setShowLogin, token])

  if (!token || (!booking && !notFound)) return <Loader />

  if (notFound) {
    return (
      <main className='flex min-h-[55vh] items-center justify-center px-6'>
        <div className='max-w-md rounded-2xl border border-borderColor bg-white p-8 text-center shadow-sm'>
          <h1 className='text-2xl font-semibold text-gray-800'>Booking not found</h1>
          <p className='mt-2 text-gray-500'>This confirmation is unavailable or belongs to a different account.</p>
          <Link to='/my-bookings' className='mt-6 inline-flex rounded-lg bg-primary px-5 py-2.5 font-medium text-white'>View My Bookings</Link>
        </div>
      </main>
    )
  }

  const { car } = booking
  const rentalDays = Math.max(1, Math.ceil((new Date(booking.returnDate) - new Date(booking.pickupDate)) / (1000 * 60 * 60 * 24)))
  const confirmationCode = booking._id.slice(-8).toUpperCase()
  const specifications = [
    { icon: assets.users_icon, label: `${car.seating_capacity} Seats` },
    { icon: assets.fuel_icon, label: car.fuel_type },
    { icon: assets.car_icon, label: car.transmission },
    { icon: assets.location_icon, label: car.location },
  ]

  return (
    <main className='bg-light px-6 py-10 md:px-16 md:py-14 lg:px-24 xl:px-32'>
      <div className='mx-auto max-w-6xl'>
        <div className='rounded-2xl border border-borderColor bg-white px-5 py-6 shadow-sm sm:px-8'>
          <Link to='/cars' className='inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-primary'>
            <img src={assets.arrow_icon} alt='' className='h-3.5 rotate-180 opacity-70' />
            Back to all cars
          </Link>

          <div className='mt-8 grid gap-8 border-b border-borderColor pb-8 lg:grid-cols-[1fr_18rem] lg:items-center'>
            <div>
              <div className='flex items-center gap-2 text-sm font-medium text-green-600'>
                <span className='flex h-5 w-5 items-center justify-center rounded-full bg-green-500 text-xs text-white'>✓</span>
                Booking confirmed
              </div>
              <h1 className='mt-3 text-3xl font-semibold tracking-tight text-gray-800'>Thank you for choosing CarRent!</h1>
              <p className='mt-2 max-w-xl text-gray-500'>Your booking request has been received. We have saved the details below for your reference.</p>
            </div>

            <div className='border-l border-borderColor pl-5 text-sm'>
              <div className='relative pb-6 before:absolute before:-left-[1.32rem] before:top-1 before:h-2 before:w-2 before:rounded-full before:bg-primary'>
                <p className='font-medium text-gray-800'>Pick-up</p>
                <p className='mt-1 text-gray-500'>{formatDate(booking.pickupDate)}</p>
                <p className='text-gray-500'>{car.location}</p>
              </div>
              <div className='relative before:absolute before:-left-[1.32rem] before:top-1 before:h-2 before:w-2 before:rounded-full before:bg-primary'>
                <p className='font-medium text-gray-800'>Drop-off</p>
                <p className='mt-1 text-gray-500'>{formatDate(booking.returnDate)}</p>
                <p className='text-gray-500'>{car.location}</p>
              </div>
            </div>
          </div>

          <h2 className='mt-8 text-xl font-semibold text-gray-800'>Here’s your rental summary</h2>

          <div className='mt-5 grid gap-5 lg:grid-cols-2'>
            <section className='rounded-xl border border-borderColor p-5'>
              <h3 className='font-semibold text-gray-800'>Booking Details</h3>
              <dl className='mt-5 space-y-4 text-sm'>
                <div className='flex justify-between gap-4'><dt className='text-gray-500'>Reservation number</dt><dd className='font-medium text-gray-800'>#{booking._id.slice(-10).toUpperCase()}</dd></div>
                <div className='flex justify-between gap-4'><dt className='text-gray-500'>Confirmation code</dt><dd className='font-medium text-gray-800'>{confirmationCode}</dd></div>
                <div className='flex justify-between gap-4'><dt className='text-gray-500'>Rental days</dt><dd className='font-medium text-gray-800'>{rentalDays}</dd></div>
                <div className='flex justify-between gap-4'><dt className='text-gray-500'>Booking status</dt><dd className='rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium capitalize text-primary'>{booking.status}</dd></div>
              </dl>
            </section>

            <section className='rounded-xl border border-borderColor p-5'>
              <h3 className='font-semibold text-gray-800'>Payment Summary</h3>
              <dl className='mt-5 space-y-4 text-sm'>
                <div className='flex justify-between gap-4'><dt className='text-gray-500'>{currency}{car.pricePerDay} × {rentalDays} day{rentalDays > 1 ? 's' : ''}</dt><dd className='font-medium text-gray-800'>{currency}{booking.price}</dd></div>
                <div className='flex justify-between gap-4'><dt className='text-gray-500'>Tax</dt><dd className='font-medium text-gray-800'>{currency}0</dd></div>
                <div className='border-t border-borderColor pt-4'><div className='flex items-end justify-between gap-4'><div><dt className='font-semibold text-gray-800'>Total rental price</dt><dd className='mt-1 text-xs text-gray-500'>Overall price; payment is handled separately.</dd></div><dd className='text-2xl font-semibold text-gray-800'>{currency}{booking.price}</dd></div></div>
              </dl>
            </section>

            <section className='rounded-xl border border-borderColor p-5 lg:col-span-2'>
              <h3 className='font-semibold text-gray-800'>Car Specifications</h3>
              <div className='mt-4 grid gap-5 sm:grid-cols-[11rem_1fr] sm:items-center'>
                <img src={car.image} alt={`${car.brand} ${car.model}`} className='aspect-video w-full rounded-lg object-cover' />
                <div>
                  <h4 className='text-lg font-semibold text-gray-800'>{car.brand} {car.model}</h4>
                  <p className='mt-1 text-sm text-gray-500'>{car.category} <span aria-hidden='true'>&bull;</span> {car.year}</p>
                  <div className='mt-5 grid grid-cols-2 gap-4 text-sm sm:grid-cols-4'>
                    {specifications.map(({ icon, label }) => <div key={label} className='flex items-center gap-2 text-gray-600'><img src={icon} alt='' className='h-4 w-4' />{label}</div>)}
                  </div>
                </div>
              </div>
            </section>
          </div>

          <div className='mt-8 flex flex-col-reverse gap-3 border-t border-borderColor pt-6 sm:flex-row sm:justify-end'>
            <Link to='/cars' className='rounded-lg border border-borderColor px-5 py-2.5 text-center font-medium text-gray-700 transition hover:bg-light'>Continue browsing</Link>
            <Link to='/my-bookings' className='rounded-lg bg-primary px-5 py-2.5 text-center font-medium text-white transition hover:bg-primary-dull'>View My Bookings</Link>
          </div>
        </div>
      </div>
    </main>
  )
}

export default BookingConfirmation
