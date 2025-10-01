import React, { useState } from 'react'

const Input = () => {
    const [text , setText] = useState("")

    // useEffect(()=>{
    // if(text){
    //     console.log("typed text:", text)
    //     }
    // },[text])

  return (
    <div className="flex flex-col items-center p-4">
        <input onChange={(e) => {
              setText(e.target.value)}} 
              type="text" 
              placeholder='type Some text.....' 
              value={text}
              className="border rounded-lg p-2 w-64 outline-none focus:ring-2 focus:ring-blue-400"/>
            
               <p className="mt-4 text-lg border rounded ">You typed: {text}</p>
    </div>
  )
}

export default Input

