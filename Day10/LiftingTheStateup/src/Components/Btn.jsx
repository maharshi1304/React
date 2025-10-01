import React from 'react'

const Btn = ({ count, setCount }) => {
  return (
    <div className="h-[100vh] w-[50vw] justify-center items-center border flex flex-col gap-4 p-6">
      <div className="flex flex-col  gap-4">
        <button
          onClick={() => setCount(count + 1)}
          className="px-4 py-2 bg-green-500 text-white rounded-lg shadow-md hover:bg-green-600 transition"
        >
          +
        </button>

        <button
          onClick={() => setCount(0)}
          className="px-4 py-2 bg-gray-500 text-white rounded-lg shadow-md hover:bg-gray-600 transition"
        >
          Reset
        </button>

        <button
          onClick={() => setCount(count - 1)}
          className="px-4 py-2 bg-red-500 text-white rounded-lg shadow-md hover:bg-red-600 transition"
        >
          -
        </button>
      </div>
    </div>
  )
}

export default Btn
