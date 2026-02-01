import React from 'react'
import SearchBar from './component/SearchBar'
import Tabs from './component/Tabs'
import ResultGrid from './component/ResultGrid'
import { Routes } from 'react-router-dom'
import { Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import CollectionPage from './pages/CollectionPage.jsx'
import Navbar from './component/Navbar.jsx'
import {ToastContainer} from 'react-toastify'

function App() {
  return (
    <div className="bg-gray-800 min-h-screen w-full text-white">
      <Navbar/>
      <Routes>  
        <Route path='/' element={<Home />} />
        <Route path='/collection' element={<CollectionPage />} />    
      </Routes>

      <ToastContainer/>
      
    </div>
  )
}

export default App
