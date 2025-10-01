
import React from 'react'
import { useRef, useState } from 'react'

const App = () => {
  let count = 0
  const tempRef = useRef(0)
  const [temp, setTemp] = useState("")
  return (
    <div>

      <input type="text" value={temp} onChange={(e)=> setTemp(e.target.value)} />
      <div>{tempRef.current}</div>
      <p>{count}</p>

      <button onClick={()=>{
        tempRef.current= tempRef.current + 1
        count++
      }} >increment</button>
      <button onClick={()=>{
        tempRef.current= tempRef.current - 1
        count--
      }} >decrement</button>
    </div>
  )
}

export default App