import React, {useEffect,useRef} from 'react'

const App = () => {
  const inputRef =useRef()
  // const buttonRef = useRef()
  useEffect(() => {
    
    inputRef.current.focus()  
    // buttonRef.current.focus()
  })
  return (
    <div>
      <input  type="text" ref={inputRef} placeholder='enter some text'/>

      <button onClick={()=> console.log(inputRef)}  >Click</button>
    </div>
  )
}

export default App
