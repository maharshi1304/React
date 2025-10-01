import React from 'react'

const Input2 = ({ val1, setVal1 }) => {
  return (
    <div>
      <input 
        onChange={(e) => setVal1(e.target.value)} 
        type="text" 
        placeholder="Email:" 
        value={val1} 
      />
    </div>
  )
}

export default Input2

