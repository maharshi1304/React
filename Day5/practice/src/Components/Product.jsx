import React from 'react'

export function Card({ img, name, cat, desc, price }) {
  return (
    <div className="border rounded-2xl shadow-md bg-white p-4 w-72 hover:shadow-xl transition">
      <img
        src={img}
        alt={name}
        className="h-40 w-full object-cover rounded-xl mb-4"
      />
      <div>
        <h1 className="text-lg font-semibold text-gray-800">{name}</h1>
        <h2 className="text-sm text-gray-500">{cat}</h2>
        <p className="text-sm text-gray-600 mt-2">{desc}</p>
        <p className="text-lg font-bold text-blue-600 mt-3">${price}</p>
      </div>
    </div>
  );
}