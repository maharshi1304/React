import { useState } from 'react'
import './App.css'
import Btn from './Components/Btn'
import Display from './Components/Display'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='flex'>
      <Btn count={count} setCount={setCount} />
      <Display count={count} />
    </div>
  )
}

export default App

