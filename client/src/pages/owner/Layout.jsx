import React, { useEffect } from 'react'
import NavbarOwner from '../../components/owner/NavbarOwner'
import Sidebar from '../../components/owner/Sidebar'
import { Outlet } from 'react-router-dom'
import { useAppContext } from '../../context/AppContext'

const Layout = () => {
  const {isOwner, navigate} = useAppContext()

  useEffect(()=>{
    if(!isOwner){
      navigate('/')
    }
  },[isOwner])
  return (
    <div className='flex flex-col min-h-screen bg-slate-50'>
      <NavbarOwner />
      <div className='flex flex-1 min-w-0'>
        <Sidebar />
        <main className='flex-1 min-w-0 overflow-x-hidden'>
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout
