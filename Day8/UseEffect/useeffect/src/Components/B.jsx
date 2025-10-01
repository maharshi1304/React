import React, { useEffect } from 'react'
import C from './C'

const B = () => {
  useEffect(() => {
    console.log("B")
  }, [])

  return (
    <div>
      <C/>
    </div>
  )
}

export default B