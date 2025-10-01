import React, { useState, useEffect } from 'react'
import Shimmer from './Shimmer'

function HPorter() {
  const [dataFromApi, setDataFromApi] = useState([])

  useEffect(() => {
    async function getData() {
      const res = await fetch("https://hp-api.onrender.com/api/characters")
      const data = await res.json()
      setDataFromApi(data)
    }
    getData()
  }, [])

  return dataFromApi.length > 0 ? (
    <div className="grid gap-6  sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 p-6">
      {dataFromApi.map((item, index) => (
        <div
          key={index}
          className="border rounded-2xl shadow-md bg-white p-4 hover:shadow-xl transition"
        >
          <h2 className="text-lg font-semibold text-gray-800">{item.name}</h2>
          {item.image && (
            <img
              src={item.image}
              alt={item.name}
              className="h-[200px] w-full  rounded-lg my-3"
            />
          )}
          <p className="text-sm text-gray-600">{item.house || "Unknown House"}</p>
        </div>
      ))}
    </div>
  ) : (
    <Shimmer />
  )
}

export default HPorter