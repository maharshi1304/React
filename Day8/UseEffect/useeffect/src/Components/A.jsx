import React from 'react'
import B from './B'
const A = () => {
    useEffect(()=>{
        console.log("A")
    },[])
  return (
    <div>
         <B/>
    </div>
   
  )
}

export default A