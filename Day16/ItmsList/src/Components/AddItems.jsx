import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addItems } from '../utils/DataSlice'
import { v4 as uuidv4 } from 'uuid'

const AddItems = () => {
  const [text, setText] = useState("")
  const dispatch = useDispatch()

  return (
    <div className="flex w-1/2 bg-yellow-100 rounded-2xl flex-col items-center gap-5 p-6">
      
      {/* Title */}
      <h1 className="text-xl font-bold text-red-600">
        Satyam Bhaiya ki Grocery Store flash 90%off
      </h1>

      {/* Input + Button Container */}
      <div className="bg-sky-200 flex flex-col justify-center items-center rounded-2xl h-[150px] w-[60%] p-4 gap-3">
        
        {/* Input */}
        <input
          className="p-3 border focus:outline-0 focus:ring-0 h-[50px] text-3xl text-black rounded-2xl w-full "
          type="text"
          value={text}
          placeholder="Add Items..."
          maxLength={25}
          onChange={(e) => setText(e.target.value)}
        />

        {/* Button */}
        <button
          className="bg-green-500 hover:bg-green-600 active:bg-green-700 text-white text-lg h-[50px]  px-10  font-bold rounded-3xl transition duration-200"
          onClick={() => {
            if (text.length == 0) 
            {
              return 
            }
            dispatch(addItems({ text, id: uuidv4() }))
              setText("") // reset input
          }}
        >
          Add Items!
        </button>
      </div>
    </div>
  )
}

export default AddItems