import React from 'react'

const Input1 = ({ val, setVal }) => {
  return (
    <div>
      <input 
        onChange={(e) => setVal(e.target.value)} 
        type="text" 
        placeholder="Name:" 
        value={val} 
      />
    </div>
  )
}

export default Input1

