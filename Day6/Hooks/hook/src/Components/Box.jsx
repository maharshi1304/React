// import React, { useState } from 'react'

// function Box() {

//   const [showBox, setShowBox] = useState(false)
//   return (
//     <div>
//       <button onClick={()=>{
//         setShowBox(!showBox)
//       }}>

//       </button>

//       <div className={'border h-[300px] w-[300px] bg-amber-500 pd-[100px]'} 
//          if(showBox)
//           {
//             <div className={'border h-[300px] w-[300px] bg-amber-500 pd-[100px]'}
//           }
          
//           else
//           {
//             <div className={'border h-[300px] w-[300px] bg-white pd-[100px]'}
//           }></div>
//     </div>
//   )
// }

//export default Box


// import React, { useState } from 'react'

// function Box() {
//   const [showBox, setShowBox] = useState(false)

//   return (
//     <div className="flex flex-col items-center gap-4 p-6">
//       <button
//         onClick={() => setShowBox(!showBox)}
//         className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-600"
//       >
//         Click
//       </button>

//       <div
//         className={`border-2 h-[300px] w-[300px] p-[100px] ${
//           showBox ? 'bg-amber-400' : 'bg-white'
//         }`}
//       ></div>
//     </div>
//   )
// }

// export default Box


import React, { useState, useEffect } from 'react'

function Box() {
  const [color, setColor] = useState('#ffffff')
  

  // Generate random hex using number toString(16)
  const getRandomColor = () => {
    let hex = Math.floor(Math.random() * 16777215).toString(16) // 16777215 = FFFFFF
    return '#' + hex.padStart(6, '0') // pad to ensure 6 digits
  }

  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setColor(getRandomColor())
  //   }, 1000) // change every second

  //   return () => clearInterval(interval)
  // }, [])

  return (

      
    <div className="flex flex-col items-center gap-4 p-6">
        <button
        onClick={() => setColor(getRandomColor())}
        className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-600 transition"
      >
        Change Color
      </button>
      <div
        className="border-2 h-[300px] w-[300px] rounded-2xl transition-colors duration-500"
        style={{ backgroundColor: color }}
      ></div>
      <p className="mt-4 text-lg font-mono">Current Color: {color}</p>
    </div>
  )
}

export default Box