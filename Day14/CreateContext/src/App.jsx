import React,{useContext}from 'react'
import { useMyContext, UserContext } from './Components/UserContextProvider'

import { useMyContext as hi } from './Components/UserContextProvider'

const App = () => {
  const {age, name} = hi()
  return (
    <div>
      <h2> {name}, {age}</h2>
    </div>
  )
}

export default App