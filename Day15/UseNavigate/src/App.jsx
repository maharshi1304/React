import React from 'react'
import { Routes, Route, Link, useNavigate, NavLink } from "react-router-dom"
import A from "./Components/A"
import B from "./Components/B"
import C from "./Components/C"

const App = () => {
    const navigate = useNavigate()
  return (
    <div>
      <nav className='bg-black text-white text-2xl flex justify-between items-center px-5 h-[10vh] sticky'>
        {/* <Link to="/a">A</Link>
        <br/>
        <Link to="/b">B</Link> */}

        {/* <button onClick={()=> navigate('/a')}>A</button>
        <button onClick={()=> navigate('/b')}> B</button> */}

        <NavLink to='/a' className={({isActive}) => 
          isActive ? "text-yellow-400 font-bold" : ""}>Apple</NavLink>

        <NavLink to='/b' className={({isActive}) => 
          isActive ? "text-yellow-400 font-bold" : ""}>Ball</NavLink>
          
        <NavLink to='/c' className={({isActive}) => 
          isActive ? "text-yellow-400 font-bold" : ""}>Cat</NavLink>
      </nav>

      <div>
        <Routes>
          <Route path="/a" element={<A />} />
          <Route path="/b" element={<B />} />
          <Route path="c" element={<C />}  />
        </Routes>
      </div>
    </div>
  )
}

export default App
