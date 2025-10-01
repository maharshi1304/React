
import React from 'react'
import { useState } from 'react'
import { createBuilder } from 'vite'
import Form from './Components/Form'
import Display from './Components/Display'

export const todoContext = createBuilder()
const App = () => {
  const [tasks, setTasks] = useState()
  return (
    <todoContext.Provider value={{tasks,setTasks}}>
      <div className='flex'>
          <Form />
          <Display />
      </div>
    </todoContext.Provider>
  )
}

export default App