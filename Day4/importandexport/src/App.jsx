import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

// import Hi from "./Components/DefaultExport.jsx"

// let abc = Hi[0]
// let xyz = Hi[1]
// function App() 
// {
//    return (
//     <div>
//         {/* <KhuchBhi/> */}
//         {/* <Hi/> */}
//         <abc/>
//         <xyz/>
//     </div>
    
//    )
// }

// export default App

import { MyFn1 as Fn, MyFn2, MyFn3, name, arr } from './Components/NamedExport'
const App = () =>
{
  return (
    <div>
       {/* <MyFn1 /> */}
       <Fn/>
       <MyFn2 />
       <MyFn3 />
       <h1>{name} </h1>
       {arr}
    </div>
  )
}

export default App