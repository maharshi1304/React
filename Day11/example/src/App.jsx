
import React,{createContext, useState} from 'react'
import Display from './Components/Display'
import Btn from './Components/Btn'

export const abcContext = createContext()

const App = () => {
  const [count, setCount]  = useState(0)

  return (
     <abcContext.Provider value={{count, setCount}} >
         <div>
            <Btn />
            <Display />
        </div>
     </abcContext.Provider>
    
  )
}

export default App