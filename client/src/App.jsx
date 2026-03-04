import React, { useState } from 'react'
import Navbar from './components/Navbar'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './PAGES/Home'
import CarDetails from './PAGES/CarDetails'
import Cars from './PAGES/Cars'
import MyBookings from './PAGES/MyBookings'
import Footer from './components/Footer'
import Layout from './PAGES/owner/Layout'
import DashBoard from './PAGES/owner/DashBoard'
import AddCar from './PAGES/owner/AddCar'
import ManageCars from './PAGES/owner/Managecars'
import ManageBookings from './PAGES/owner/ManageBookings'
import Login from './components/Login'
import {Toaster} from 'react-hot-toast'
import { useAppContext } from './context/AppContext'

const App = () => {

      const {showLogin} = useAppContext()
      const isOwnerPath = useLocation().pathname.startsWith('/owner')

  return (
    <>
    <Toaster/>
      {showLogin && <Login />}
      {!isOwnerPath && <Navbar/>}

    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/car-details/:id' element={<CarDetails/>}/>
      <Route path='/cars' element={<Cars/>}/>
      <Route path='/my-bookings' element={<MyBookings/>}/>
      <Route path='/owner' element={<Layout/>}>
        <Route index element={<DashBoard/>}/>
        <Route path='add-car' element={<AddCar/>}/>
        <Route path='manage-cars' element={<ManageCars/>}/>
        <Route path='manage-bookings' element={<ManageBookings/>}/>
      </Route>
    </Routes>
    {!isOwnerPath && <Footer/>}
    

    </>
  )
}

export default App