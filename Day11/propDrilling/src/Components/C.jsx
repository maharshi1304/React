import React, { useContext } from 'react'
import { xyzContext } from '../App'

const C = () => {
  const{text,name} = useContext(xyzContext)
  return (
    <div>
      {text}, {name}
      </div>
  )
}

export default C