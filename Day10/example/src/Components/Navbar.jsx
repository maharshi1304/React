import React from 'react'

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center shadow-md sticky top-0 z-50">
      
      <h1 className="text-2xl font-bold text-center">StateLifting</h1>

      
      <div className="flex gap-6">
        <a href="#" className="hover:text-red-400">Home</a>
        <a href="#" className="hover:text-red-400">About</a>
        <a href="#" className="hover:text-red-400">Contact</a>
      </div>
    </nav>
  )
}

export default Navbar