import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import Dashbaord from './pages/Dashbaord'
import Asset from './pages/Asset'
import Inventory from './pages/Inventory'
import Tickets from './pages/Tickets'
import Navbar from './components/Navbar'

function App() {
  return (

    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path='/' element={<Login />} />
        <Route path='/dashboard' element={<Dashbaord />} />
        <Route path='/assets' element={<Asset />} />
        <Route path='/inventory' element={<Inventory />} />
        <Route path='/tickets' element={<Tickets />} />

      </Routes>
    </BrowserRouter>
  );
};

export default App;