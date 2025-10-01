

import { useState } from 'react'
import './App.css'
import Navbar from './Components/Navbar'

import Input1 from './Components/Input1'
import Display1 from './Components/Display1'

import Input2 from './Components/Input2'
import Display2 from './Components/Display2'

import Input3 from './Components/Input3'
import Display3 from './Components/Display3'

function App() {
  const [val, setVal] = useState("")
  const [val1, setVal1] = useState("")
  const [val2, setVal2] = useState("")

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />

      <div className="flex flex-row gap-6 p-6">
        
         {/* input section */}
        <div className="w-[50vw]  rounded-3xl bg-amber-300 flex flex-col justify-center items-center gap-6 shadow-xl p-6">
          <h2 className="text-2xl font-bold text-gray-800 sticky top-0">Inputs</h2>

          <div className=" shadow-2xl  focus:outline-none focus:border-0">
            <Input1 val={val} setVal={setVal} />
          </div>

          <div className=" shadow-2xl focus:outline-none focus:border-0">
            <Input2 val1={val1} setVal1={setVal1} />
          </div>

          <div className=" rounded-2xl shadow-2xl focus:outline-none focus:border-0">
            <Input3 val2={val2} setVal2={setVal2} />
          </div>
        </div>

        {/* Display Section */}
        <div className="w-[50vw] rounded-3xl bg-green-500 flex flex-col gap-6 justify-center items-center shadow-xl p-6">
          <h2 className="text-2xl font-bold text-gray-800">Outputs</h2>

          <div className="w-full text-center border p-3 rounded-xl bg-gray-50 shadow">
            <Display1 val={val} />
          </div>

          <div className="w-full text-center border p-3 rounded-xl bg-gray-50 shadow">
            <Display2 val1={val1} />
          </div>

          <div className="w-full text-center border p-3 rounded-xl bg-gray-50 shadow">
            <Display3 val2={val2} />
          </div>
        </div>

      </div>
    </div>
  )
}

export default App