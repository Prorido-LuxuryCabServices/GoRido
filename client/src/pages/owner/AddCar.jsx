import React, { useState } from 'react'
import Title from '../../components/owner/Title'
import { assets } from '../../assets/assets'
import { useAppContext } from '../../context/AppContext'
import toast from 'react-hot-toast'

const emptyCar = {
  brand: '', model: '', year: 0, pricePerDay: 0, category: '', transmission: '', fuel_type: '', seating_capacity: 0, location: '', description: '',
}

const viewInputs = [
  { key: 'f3qv', label: 'Main view (F3QV)' },
  { key: 'front', label: 'Front view' },
  { key: 'inside', label: 'Inside view' },
  { key: 'side', label: 'Side view' },
  { key: 'rear', label: 'Rear view (R3QV)' },
]

const AddCar = () => {
  const { axios, currency } = useAppContext()
  const [images, setImages] = useState({})
  const [car, setCar] = useState(emptyCar)
  const [isLoading, setIsLoading] = useState(false)

  const setViewImage = (view, file) => setImages((current) => ({ ...current, [view]: file }))

  const onSubmitHandler = async (event) => {
    event.preventDefault()
    if (isLoading) return

    setIsLoading(true)
    try {
      const formData = new FormData()
      viewInputs.forEach(({ key }) => formData.append(key, images[key]))
      formData.append('carData', JSON.stringify(car))

      const { data } = await axios.post('/api/owner/add-car', formData)

      if (data.success) {
        toast.success(data.message)
        setImages({})
        setCar(emptyCar)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className='flex-1 px-4 py-10 md:px-10'>
      <Title title='Add New Car' subTitle='List your vehicle and upload every view customers can browse before booking.' />

      <form onSubmit={onSubmitHandler} className='mt-6 flex max-w-xl flex-col gap-5 text-sm text-gray-500'>
        <div>
          <p className='font-medium text-gray-700'>Car images</p>
          <p className='mt-1 text-xs text-gray-500'>Upload all five views. The F3QV image is used as the main card and default gallery image.</p>
          <div className='mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3'>
            {viewInputs.map(({ key, label }) => (
              <label key={key} htmlFor={`car-${key}`} className='group relative flex aspect-[4/3] cursor-pointer flex-col items-center justify-center overflow-hidden rounded-lg border border-dashed border-borderColor bg-light p-2 text-center transition hover:border-primary'>
                {images[key] ? <img src={URL.createObjectURL(images[key])} alt={`${label} preview`} className='absolute inset-0 h-full w-full object-cover' /> : <img src={assets.upload_icon} alt='' className='h-8 opacity-70' />}
                <span className={`relative mt-1 rounded px-1.5 py-0.5 text-xs ${images[key] ? 'bg-white/90 text-gray-700' : 'text-gray-600'}`}>{label}</span>
                <input id={`car-${key}`} type='file' accept='image/*' hidden required onChange={(event) => setViewImage(key, event.target.files[0])} />
              </label>
            ))}
          </div>
        </div>

        <div className='grid grid-cols-1 gap-6 md:grid-cols-2'>
          <div className='flex flex-col'><label>Brand</label><input type='text' placeholder='e.g. BMW, Mercedes, Audi...' required className='mt-1 rounded-md border border-borderColor px-3 py-2 outline-none' value={car.brand} onChange={(event) => setCar({ ...car, brand: event.target.value })} /></div>
          <div className='flex flex-col'><label>Model</label><input type='text' placeholder='e.g. X5, E-Class, M4...' required className='mt-1 rounded-md border border-borderColor px-3 py-2 outline-none' value={car.model} onChange={(event) => setCar({ ...car, model: event.target.value })} /></div>
        </div>

        <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3'>
          <div className='flex flex-col'><label>Year</label><input type='number' placeholder='2025' required className='mt-1 rounded-md border border-borderColor px-3 py-2 outline-none' value={car.year} onChange={(event) => setCar({ ...car, year: event.target.value })} /></div>
          <div className='flex flex-col'><label>Daily Price ({currency})</label><input type='number' placeholder='100' required className='mt-1 rounded-md border border-borderColor px-3 py-2 outline-none' value={car.pricePerDay} onChange={(event) => setCar({ ...car, pricePerDay: event.target.value })} /></div>
          <div className='flex flex-col'><label>Category</label><select required value={car.category} onChange={(event) => setCar({ ...car, category: event.target.value })} className='mt-1 rounded-md border border-borderColor px-3 py-2 outline-none'><option value=''>Select a category</option><option value='Sedan'>Sedan</option><option value='SUV'>SUV</option><option value='Van'>Van</option><option value='Bus/Coach'>Bus/Coach</option></select></div>
        </div>

        <div className='grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3'>
          <div className='flex flex-col'><label>Transmission</label><select required value={car.transmission} onChange={(event) => setCar({ ...car, transmission: event.target.value })} className='mt-1 rounded-md border border-borderColor px-3 py-2 outline-none'><option value=''>Select a transmission</option><option value='Automatic'>Automatic</option><option value='Manual'>Manual</option><option value='Semi-Automatic'>Semi-Automatic</option></select></div>
          <div className='flex flex-col'><label>Fuel Type</label><select required value={car.fuel_type} onChange={(event) => setCar({ ...car, fuel_type: event.target.value })} className='mt-1 rounded-md border border-borderColor px-3 py-2 outline-none'><option value=''>Select a fuel type</option><option value='Gas'>Gas</option><option value='Diesel'>Diesel</option><option value='Petrol'>Petrol</option><option value='Electric'>Electric</option><option value='Hybrid'>Hybrid</option></select></div>
          <div className='flex flex-col'><label>Seating Capacity</label><input type='number' placeholder='4' required className='mt-1 rounded-md border border-borderColor px-3 py-2 outline-none' value={car.seating_capacity} onChange={(event) => setCar({ ...car, seating_capacity: event.target.value })} /></div>
        </div>

        <div className='flex flex-col'><label>Location</label><select required value={car.location} onChange={(event) => setCar({ ...car, location: event.target.value })} className='mt-1 rounded-md border border-borderColor px-3 py-2 outline-none'><option value=''>Select a location</option><option value='New York'>New York</option><option value='Los Angeles'>Los Angeles</option><option value='Houston'>Houston</option><option value='Chicago'>Chicago</option><option value='India'>India</option></select></div>
        <div className='flex flex-col'><label>Description</label><textarea rows={5} placeholder='e.g. A luxurious SUV with a spacious interior and a powerful engine.' required className='mt-1 rounded-md border border-borderColor px-3 py-2 outline-none' value={car.description} onChange={(event) => setCar({ ...car, description: event.target.value })} /></div>

        <button className='mt-4 flex w-max items-center gap-2 rounded-md bg-primary px-4 py-2.5 font-medium text-white cursor-pointer'><img src={assets.tick_icon} alt='' />{isLoading ? 'Listing...' : 'List Your Car'}</button>
      </form>
    </div>
  )
}

export default AddCar
