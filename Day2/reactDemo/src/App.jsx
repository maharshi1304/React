import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     // fragment
//     <>
//       <h1>Hello world Nmaste Ji </h1>
//       <div1>bhxbsahxb</div1>
  
//     </>
      
  
//   )
// }

// export default App



 function Demo2()
 { 
   
   let a = 10
   let b  = 20
   let c = a+b
    return (
      <div>
         <p> My Name is Maharshi</p>
         {c}
      </div>
      
    )
 }


import Demo from "./Components/Demo"
import SumArray from "./Components/SumArray"

function App()
{
  return (
    <div>
       <h2>hi </h2>
       {Demo()}
       {Demo2()}
       {SumArray()}
    </div>
  )
}

export default App