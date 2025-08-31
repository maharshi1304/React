import React, { useState } from 'react'

function Box() {

  const [box, setShowBox] = useState(false)
  return (
    <div>
      <button onClick={()=>{
        setShowBox(true)
      }}>

      </button>

      <div className={'border h-[300px] w-[300px] bg-amber-500 pd-[100px] ${}'}></div>
    </div>
  )
}

export default Box