import React, { useState } from 'react'

const Counter = () => {
  const [count, setCount] = useState(0)

  return (
    <div className="flex flex-col items-center gap-4 mt-6">
      <h1 className="text-2xl font-bold">Count: {count}</h1>

      <div className="flex gap-3">
        <button  className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600" onClick={() => setCount(count + 1)}> + </button>
        
        <button 
          className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600" 
          onClick={() => setCount(count - 1)}
        >
          -
        </button>
        
        <button 
          className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600" 
          onClick={() => setCount(0)}
        >
          Reset
        </button>
      </div>
    </div>
  )
}

export default Counter