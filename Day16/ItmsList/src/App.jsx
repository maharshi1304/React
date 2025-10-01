import React from 'react'
import DisplayItems from './Components/DisplayItems'
import AddItems from './Components/AddItems'
import Navbar from './Components/Navbar'
import About from './Components/About'
import Contact from './Components/Contact'
import {Routes,Route} from 'react-router-dom'

const App = () => {
  return (

   <div className='h-screen w-screen bg-cover bg-center bg-no-repeat' 
    style={{ backgroundImage: "url('https://plus.unsplash.com/premium_photo-1701590725721-add548ecdf61?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8d2Vic2l0ZSUyMGJhY2tncm91bmR8ZW58MHx8MHx8fDA%3D')" }}>
     
    
     <Navbar  />
     <Routes>
       <Route path="/" element={<div className="flex w-full h-[70vh] gap-16 p-10">
              <AddItems />
              <DisplayItems />
            </div>} />
       <Route path="/about" element={<About  />}/>
       <Route path="/contact" element={<Contact  />}/>
     </Routes>
   </div>
  )
}

export default  App  


