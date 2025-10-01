import React from 'react'
import { Routes, Route } from "react-router-dom"
import Navbar from './Components/Navbar'
import Home from './Components/Home'
import About from './Components/About'
import Profile from './Components/Profile'
import Login from './Components/Login'
import Signup from './Components/Signup'
import ProtectedRoutes from './Utils/ProtectedRoutes'

const App = () => {
  return (
    <div>
      <Navbar />

      <Routes>
        {/* Protected Routes */}
        <Route element={<ProtectedRoutes />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/profile" element={<Profile />} />
        </Route>

        {/* Public Routes */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* Fallback */}
        <Route path="*" element={<h1>Error 404 page not found</h1>} />
      </Routes>
    </div>
  )
}

export default App