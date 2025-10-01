import React, {useContext} from 'react'
import { abcContext } from '../App'



const Btn = () => {
    const {count, setCount} = useContext(abcContext)
  return (
    <div>
        <button onClick={() => setCount(count + 1)}>+</button>
        <button onClick={() => setCount(0)}>Reset</button>
        <button onClick={() => setCount(count - 1)}>-</button>
    </div>
  )
}

export default Btn