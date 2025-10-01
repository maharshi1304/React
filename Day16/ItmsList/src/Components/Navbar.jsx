import React from 'react'
import {Link} from 'react-router-dom'
import {useSelector} from 'react-redux'

const Navbar = () => {
  const cartItems  = useSelector((store) => store.data)
  return (
    <div className='flex border bg-black rounded text-white font-serif justify-between items-center px-4 py-4 shadow-lg transition-shadow sticky top-0 z-10'>
        
      <Link className="text-2xl font-bold hover:text-yellow-400" to="/">Home</Link>

        <div className='flex gap-6 text-2xl text-shadow-amber-100'>
            
        <Link to='/cart' className="relative">
          🛒
           {/* Conditional rendering */}
          {cartItems.length > 0 && (
            <span className="absolute -top-2 -right-3 bg-red-500 text-white text-sm font-bold px-2
             py-0.5 rounded-full">
              {cartItems.length}
            </span>
          )} </Link>
            <Link className='hover:text-green-400 ' to='/about'>About</Link>
            <Link className='hover:text-green-400 ' to='/contact'>Contact</Link>
            
        </div>
    </div>
  )
}

export default Navbar