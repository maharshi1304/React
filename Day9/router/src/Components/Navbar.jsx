import React from 'react'
import {Link} from 'react-router-dom'
const Navbar = () => {
  return (
    <div className='bg-yellow-300 h-[40px] w-[100vw] flex justify-between items-center px-6 '>
        <h3 className='font-bold text-lg'>Logo</h3>

        <div className='gap-9 flex' >
            {/* <a href="./home">Home</a>
            <a href="./about">About</a>
            <a href="./profile">Profile</a> */}

            <Link to="./home"    className='hover:text-blue-500'>Home</Link>
            <Link to="./about"   className='hover:text-blue-500'>About</Link>
            <Link to="./profile" className='hover:text-blue-500'>Profile</Link>
        </div> 
    </div>
  )
}

export default Navbar