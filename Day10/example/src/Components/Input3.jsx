import React from 'react'

const Input3 = ({ val2, setVal2 }) => {
  return (
    <div>
      <input 
        onChange={(e) => setVal2(e.target.value)} 
        type="text"   
        placeholder="Contact:" 
        value={val2} 
      />
    </div>
  )
}

export default Input3

