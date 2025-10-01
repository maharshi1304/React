import React, {useContext}  from 'react'
import { abcContext } from '../App'


const Display = () => {
    const {count} = useContext(abcContext)
  return (
    <div>
        <h1>{count}</h1>
    </div>
  )
}

export default Display