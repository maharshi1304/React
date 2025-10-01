import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {BrowserRouter, Route, Routes} from "react-router-dom"
import Home from './Components/Home'
import About from './Components/About'
import Profile from './Components/Profile'
import Navbar from './Components/Navbar'

function App() {
  return(
     
        <div>
           <Navbar/>
          <Routes>
            <Route path="home" element={<Home/>}/>
            <Route path="about" element={<About />}/>
            <Route path="profile" element={<Profile />}/>
          </Routes>
        </div>
   
  )
}

export default App
