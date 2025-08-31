// import React, { useState } from 'react'

// function Demo() {

//   const[showSidebar, setShowSidebar] = useState(false)
//   const[Darkmode, setDarkmode] = useState(false)
//   return (
//     <>
//     <div>
//       <nav className="border p-2 bg-pink-100">
//          <button onClick={()=>{setDarkmode(!Darkmode)}}></button>
//       </nav>
//     </div>

//     <div className='border '>
//        <div
//         onMouseLeave={()=>{
//           setShowSidebar(false)
//         }}
//         onMouseEnter={()=>{
//            setShowSidebar(true)
//         }} className={`border bg-amber-200 h-[100vh] transition-all duration-300 ${showSidebar ? "w-[20vw]" : "w-[5vw]"}`}>
          
//        </div>
//     </div>
//   </>
//   )
// }

// export default Demo


import React, { useState } from 'react'

function Demo() {

  const [showSidebar, setShowSidebar] = useState(false)
  const [darkMode, setDarkMode] = useState(false)

  return (
    <>
      <div>
        <nav  className={`border p-2 ${darkMode ? "bg-gray-800 text-white" : "bg-pink-100 text-black"}`}>
          <button 
            onClick={() => {
              setDarkMode(!darkMode)
            }} 
            className="px-3 py-1 border rounded"
          >
            ◉{/* {darkMode ? "Light Mode" : "Dark Mode"} */}
          </button>
        </nav>
      </div>

      <div className='border'>
        <div
          onMouseLeave={() => {
            setShowSidebar(false)
          }}
          onMouseEnter={() => {
            setShowSidebar(true)
          }} 
          className={`border h-[100vh] w-[20vw]transition-all duration-300 
          ${showSidebar ? "w-[20vw] bg-amber-200" : "w-[5vw] bg-amber-200"}`
         }
        >
        </div>
      </div>
    </>
  )
}

export default Demo