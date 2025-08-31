import React, { useState } from 'react'

const ToDo = () => {
    const[items, setItems]= useState([])
    const[text, setText] = useState("")
  return (
    <div>
        <input style={{border:"1px solid black"}}  value={text} type="text"placeholder='type ur text.....' onChange={(e)=>{
            setText(e.target.value)
        }}/>

        <button onClick={()=>{
           setItems([text, ...items])
           setText("")
        }}> Add 
 
        </button>

        {/* Conditional Rendering */}
        {items.length > 0 && <ul className='m-[6px]'>
            { 
                items.map((item)=>{
                    return <li>{item}</li>
                })
            }
        </ul>}
    </div>
  )
}

export default ToDo


// import React, { useState } from 'react'

// const ToDo = () => {
//   const [items, setItems] = useState([])
//   const [text, setText] = useState("")

//   return (
//     <div>
//       <input
//         value={text}
//         type="text"
//         onChange={(e) => setText(e.target.value)}
//       />

//       <button
//         onClick={() => {
//           if (text.trim() !== "") {
//             setItems([text, ...items])
//             setText("")
//           }
//         }}
//       >
//         Add
//       </button>

//       {/* Conditional Rendering */}
//       {items.length > 0 && (
//         <ul>
//           {items.map((item, index) => (
//             <li key={index}>{item}</li>
//           ))}
//         </ul>
//       )}
//     </div>
//   )
// }

// export default ToDo