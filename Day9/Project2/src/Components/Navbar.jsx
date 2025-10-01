import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div className="bg-yellow-300 h-[60px] w-full flex flex-col sm:flex-row sm:justify-between sm:items-center px-6 sticky top-0">
      
      <h3 className="font-bold text-2xl sm:text-3xl">Logo</h3>

     
      <p className="text-lg sm:text-2xl md:text-3xl text-center sm:block hidden">
        1st React Page using useState(), useEffect() & R-R-D
      </p>

      <div className="flex gap-4 text-lg sm:text-xl mt-2 sm:mt-0 justify-center sm:justify-end">
        <Link to="/counter" className="hover:text-blue-600">Counter</Link>
        <Link to="/input"   className="hover:text-blue-600">Input</Link>
        <Link to="/hporter" className="hover:text-blue-600">HPorter</Link>
      </div>
    </div>
  )
}

export default Navbar