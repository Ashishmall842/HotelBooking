import React from 'react'
import Navbar from './Components/Navbar'
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import FooterSection from './Components/FooterSection'
import AllRooms from './pages/AllRooms'
import RoomDetails from './pages/RoomDetails'
import HotelReg from './Components/HotelReg'
import Layout from './pages/hotelOwner/Layout'
import MyBookings from './pages/MyBookings'
import Dashboard from './pages/hotelOwner/Dashboard'
import AddRooms from './pages/hotelOwner/AddRooms'
import ListRoom from './pages/hotelOwner/ListRoom'



const App = () => {
  const isOwnerPath=useLocation().pathname.includes("owner")
  return (
    <div>
      {!isOwnerPath && <Navbar/>}
      { false &&<HotelReg/>}
      <div className='min-h-[70vh]'>
      <Routes>
        <Route path='/' element={<Home/>}/>
         
        <Route path='/rooms' element={<AllRooms/>}/>
        <Route path='/my-bookings' element={<MyBookings/>}/>
        <Route path='/rooms/:id' element={<RoomDetails/>}/>
         
         <Route path='/owner' element={<Layout/>}>
         <Route index element={<Dashboard/>}/>

         <Route path='add-room' element={<AddRooms/>}/>
         <Route path='list-icon' element={<ListRoom/>}/>
          
        
         

         </Route>


        

      </Routes>
      </div>
       <FooterSection/>
      
      
  
    </div>
  )
}

export default App