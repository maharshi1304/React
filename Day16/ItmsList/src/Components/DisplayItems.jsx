import React from 'react'
import { useDispatch, useSelector } from "react-redux"
import { clearItems } from '../utils/DataSlice'

const DisplayItems = () => {
  const dataSliceData = useSelector((store) => store.data)
  const dispatch = useDispatch()

  return (
    <div className="w-[40vw] bg-gray-100 rounded-xl p-4 shadow-lg overflow-auto">
      {/* Title */}
      <h2 className="text-center font-medium text-4xl px-2 py-2 bg-pink-300 rounded-xl mb-4">
        Grocery Items:
      </h2>

      {/* Items container */}
      <div className="flex flex-col justify-center items-center gap-3">
        {dataSliceData.map((item,index) => (
          <div
            key={item.id}
            className="flex justify-between items-center w-[70%] bg-white rounded-4xl shadow-md px-4 py-3"
          >
            {/* Item text */}
            <span className="font-semibold text-2xl">{index + 1}. {item.text}</span>

            {/* Delete button */}
            <button
              onClick={() => dispatch(clearItems(item.id))}
              className="bg-red-300 hover:bg-red-400 text-white px-3 py-1 rounded-full transition duration-200"
            >
              🗑️
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default DisplayItems




