import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { assets} from '../../assets/assets'
import Title from '../../components/owner/Title'
import { useAppContext } from '../../context/AppContext'
import { getCarDisplayImage } from '../../data/carViewImages'
import toast from 'react-hot-toast'

const ManageCars = () => {

  const {isOwner, axios, currency} = useAppContext()

  const [cars, setCars] = useState([])

  const fetchOwnerCars = async ()=>{
    try {
      const {data} = await axios.get('/api/owner/cars')
      if(data.success){
        setCars(data.cars)
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  const toggleAvailability = async (carId)=>{
    try {
      const {data} = await axios.post('/api/owner/toggle-car', {carId})
      if(data.success){
        toast.success(data.message)
        fetchOwnerCars()
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  const deleteCar = async (carId)=>{
    try {

      const confirm = window.confirm('Are you sure you want to delete this car?')

      if(!confirm) return null

      const {data} = await axios.post('/api/owner/delete-car', {carId})
      if(data.success){
        toast.success(data.message)
        fetchOwnerCars()
      }else{
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(()=>{
    isOwner && fetchOwnerCars()
  },[isOwner])

  return (
    <div className='px-4 pt-10 md:px-10 w-full'>
      
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 max-w-3xl">
        <Title title="Manage Cars" subTitle="View all listed cars, update their details, or remove them from the booking platform."/>
        <Link
          to="/owner/add-car"
          className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dull text-white px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm shadow-sm transition hover:shadow active:scale-95 shrink-0 self-start sm:self-center"
        >
          <Plus size={16} strokeWidth={2.5} />
          <span>Add New Car</span>
        </Link>
      </div>

      <div className='max-w-3xl w-full rounded-md overflow-hidden border border-borderColor mt-6'>

        <table className='w-full border-collapse text-left text-sm text-gray-600'>
          <thead className='text-gray-500'>
            <tr>
              <th className="p-3 font-medium">Car</th>
              <th className="p-3 font-medium max-md:hidden">Category</th>
              <th className="p-3 font-medium">Price</th>
              <th className="p-3 font-medium max-md:hidden">Status</th>
              <th className="p-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {cars.map((car, index)=>(
              <tr key={index} className='border-t border-borderColor'>

                <td className='p-3 flex items-center gap-3'>
                  <div className="h-12 w-12 aspect-square rounded-md bg-gradient-to-b from-slate-50 to-slate-100/60 p-1 border border-slate-200 flex items-center justify-center shrink-0">
                    <img src={getCarDisplayImage(car)} alt="" className="max-h-full max-w-full object-contain"/>
                  </div>
                  <div className='max-md:hidden'>
                    <p className='font-medium'>{car.brand} {car.model}</p>
                    <p className='text-xs text-gray-500'>{car.seating_capacity} • {car.transmission}</p>
                  </div>
                </td>

                <td className='p-3 max-md:hidden'>{car.category}</td>
                <td className='p-3'>{currency}{car.extra_km_rate || car.pricePerKm}/km<span className='block text-xs text-gray-400'>{currency}{car.pricePerDay}/day</span></td>

                <td className='p-3 max-md:hidden'>
                  <span className={`px-3 py-1 rounded-full text-xs ${(car.isAvailable ?? car.isAvaliable ?? true) ? 'bg-green-100 text-green-500' : 'bg-red-100 text-red-500'}`}>
                    {(car.isAvailable ?? car.isAvaliable ?? true) ? "Available" : "Unavailable" }
                  </span>
                </td>

                <td className='flex items-center p-3'>

                  <img onClick={()=> toggleAvailability(car._id)} src={(car.isAvailable ?? car.isAvaliable ?? true) ? assets.eye_close_icon : assets.eye_icon} alt="" className='cursor-pointer'/>

                  <Link to={`/owner/edit-car/${car._id}`} title="Edit car and prices" className='mx-1 rounded-lg border border-borderColor px-2.5 py-1 text-xs font-semibold text-primary hover:border-primary'>Edit</Link>

                  <img onClick={()=> deleteCar(car._id)} src={assets.delete_icon} alt="" className='cursor-pointer'/>
                </td>

              </tr>
            ))}
          </tbody>
        </table>

      </div>

    </div>
  )
}

export default ManageCars
