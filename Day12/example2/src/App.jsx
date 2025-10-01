import { useState , createContext} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Btn from './Components/Btn'
import Display from './Components/Display'

export const clrContext = createContext()
function App() {
  const [Dark, setDark] = useState(false)

  return (
    <clrContext.Provider value={{Dark, setDark}}>
          <div style={{display:"flex "}}>
           <Btn />
           <Display />
         </div>
    </clrContext.Provider>
   
  )
}

export default App
