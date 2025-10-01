/*import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [text, setText] = useState("")

  //Runs on every render
  // useEffect(() => {
  //   console.log("useEffect fired")
  // })

  // Runs only once (on mount)
  // useEffect(() => {
  //   console.log("useEffect 2 fired")
  // }, [])
  useEffect(()=>{
    console.log("useEffect 3rd fired")
  },[text, count])
  return (
    <div>
      
       <div onChangeCapture={(e)=>{
        setText(e.target.value)}}>
          <input type="text" name="" placeholder="type somthing there..."/>
       </div>

      <div>{count}</div>

      <button onClick={() => setCount(count + 1)}>+</button>
      <button onClick={() => setCount(count - 1)}>-</button>
      <button onClick={() => setCount(0)}>reset</button>
    </div>
  )
}

export default App
*/

// import React, { useEffect } from 'react'
// import A from './Components/A'
// import { Component } from 'react'

// const App = () => {
//   useEffect(() => {
//     console.log("App")
//   }, [])

//   return (
//     <div>
//       <A />
//     </div>
//   )
// }

// export default App

import React from 'react'
import HPorter from './Components/HPorter'
const App = () => {
  return (
    <div className="bg-gray-100 min-h-screen">
        <h1 className='text-center text-2xl text-bold'>Harry Potter Characters</h1>
        <HPorter/>
    </div>
  )
}

export default App