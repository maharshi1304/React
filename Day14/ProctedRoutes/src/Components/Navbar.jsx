import React, { useState } from "react"
import { NavLink } from "react-router-dom"

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-gray-900 text-white px-6 py-3">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <h2 className="text-2xl font-bold">MyApp</h2>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-6">
          <NavLink to="/" className={({ isActive }) => 
            `hover:text-yellow-400 ${isActive ? "text-yellow-400 font-bold" : ""}`
          }>
            Home
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => 
            `hover:text-yellow-400 ${isActive ? "text-yellow-400 font-bold" : ""}`
          }>
            About
          </NavLink>
          <NavLink to="/profile" className={({ isActive }) => 
            `hover:text-yellow-400 ${isActive ? "text-yellow-400 font-bold" : ""}`
          }>
            Profile
          </NavLink>
          <NavLink to="/login" className={({ isActive }) => 
            `hover:text-yellow-400 ${isActive ? "text-yellow-400 font-bold" : ""}`
          }>
            Login
          </NavLink>
          <NavLink to="/signup" className={({ isActive }) => 
            `hover:text-yellow-400 ${isActive ? "text-yellow-400 font-bold" : ""}`
          }>
            Signup
          </NavLink>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Links */}
      {isOpen && (
        <div className="md:hidden flex flex-col mt-3 gap-3 bg-gray-800 p-4 rounded-lg">
          <NavLink to="/" onClick={() => setIsOpen(false)} className="hover:text-yellow-400">Home</NavLink>
          <NavLink to="/about" onClick={() => setIsOpen(false)} className="hover:text-yellow-400">About</NavLink>
          <NavLink to="/profile" onClick={() => setIsOpen(false)} className="hover:text-yellow-400">Profile</NavLink>
          <NavLink to="/login" onClick={() => setIsOpen(false)} className="hover:text-yellow-400">Login</NavLink>
          <NavLink to="/signup" onClick={() => setIsOpen(false)} className="hover:text-yellow-400">Signup</NavLink>
        </div>
      )}
    </nav>
  )
}

export default Navbar