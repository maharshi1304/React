import React, { useContext } from 'react'
import { clrContext } from '../App'   // make sure same as App.jsx

const Btn = () => { 
  const { Dark, setDark } = useContext(clrContext)

  return (
    <div style={{ display: "flex", justifyContent:"center", alignItems:"center", border: "1px solid black", height: "100vh", width: "50vw" }}>
      <button onClick={() => setDark(true)}>Dark Mode</button>
      <button onClick={() => setDark(false)}>Light Mode</button>
    </div>
  )
}

export default Btn