import React from 'react'
import { useContext } from 'react'

const Display = () => {
  const {tasks} = useContext(todoContext)
  return (
    <div>
         <div>

          <h2>tasks </h2>
         </div>
    </div>
  )
}

export default Display