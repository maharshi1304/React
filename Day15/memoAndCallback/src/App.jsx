// import { useState, useMemo } from 'react'

// // Helper function to find nth prime number
// function findNthPrime(n) {
//   console.log("🔄 Calculating prime for n =", n)  // <-- debug log
//   let count = 0, num = 1

//   while (count < n) {
//     num++
//     if (isPrime(num)) count++
//   }
//   return num
// }

// function isPrime(num) {
//   for (let i = 2; i <= Math.sqrt(num); i++) {
//     if (num % i === 0) return false
//   }
//   return num > 1
// }

// const App = () => {
//   const [counter, setCounter] = useState(0)
//   const [num, setNum] = useState(1)

//   // useMemo will recalculate only when `num` changes
//   let ans = useMemo(() => findNthPrime(num), [num])

//   return (
//     <div>
//       <div>
//         <input
//           type="number"
//           value={num}
//           onChange={(e) => setNum(Number(e.target.value))}
//         />
//         <p>{num}th Prime: {ans}</p>
//       </div>

//       <div>
//         <p>{counter}</p>
//         <button onClick={() => setCounter(counter + 1)}>+</button>
//         <button onClick={() => setCounter(0)}>reset</button>
//         <button onClick={() => setCounter(counter - 1)}>-</button>
//       </div>
//     </div>
//   )
// }

// export default App


import React, {useState, useCallback} from 'react'

const App = () => {
  const [num, setNum] = useState(0)
  const [power, setPower] = useState(2)

    const Power = useCallback(function()
     {
      return num ** power
     }, [num,power])
  return (
    <div>
       <input onChange={(e) =>{
         setPower(e.target.value)
       }} type="number" placeholder='enter a powerNum :' />

       <input onChange={(e) =>{
          setNum(e.target.value)
       }} type="number" placeholder='enter a num :' val={num} />

       <h2>{Power()}</h2>
    </div>
  )
}

export default App