import React, { useContext } from 'react'
import { clrContext } from '../App'

const Display = () => {
  const { Dark } = useContext(clrContext)
  return (
    <div style={{ width:"50vw", background: Dark ? "black" : "white", color: Dark ? "white" : "black" }}>
      <h2> Change: Theme {Dark ? "Dark" : "Light"}</h2>
    </div>
  )
}

export default Display