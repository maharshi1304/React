// import React, { useState } from 'react'

// const Count = () => {

//     const [Count , setCount] = useState(0);
//   return (
    
//      <div>
//         <div> Count is:{Count}</div>
//         <div>
//             <button onClick={()=>{
//               setCount(Count+1);
//             }}> increment
//             </button>

//             <button onClick={()=>{
//                 setCount(Count-1);
//             }}>decrement</button>

//             <button onClick={()=>{
//                 setCount(0 );
//             }}>reset</button>
//         </div>
//     </div>
    
    
//   )
// }

// export default Count


// Count.jsx
// import React, { useState } from 'react';

// const Count = () => {
//   const [count, setCount] = useState(0);

//   return (
//     <div>
//       <div>Count is: {count}</div>
//       <div>
//         <button onClick={() => setCount(count + 1)}>Increase</button>
//         <button onClick={() => setCount(count - 1)}>Decrease</button>
//         <button onClick={() => setCount(0)}>Reset</button>
//       </div>
//     </div>
//   );
// };

// export default Count;

import React, { useState } from 'react'

const Count = () => {

  const [count , setCount] = useState(0);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      
      <div className="text-2xl font-bold mb-6">
        Count is: <span className="text-blue-600">{count}</span>
      </div>

      <div className="flex gap-4">
        <button 
          onClick={() => setCount(count + 1)}
          className="px-4 py-2 bg-green-500 text-white rounded-lg shadow hover:bg-green-600 transition"
        >
          Increment
        </button>

        <button 
          onClick={() => setCount(count - 1)}
          className="px-4 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition"
        >
          Decrement
        </button>

        <button 
          onClick={() => setCount(0)}
          className="px-4 py-2 bg-gray-500 text-white rounded-lg shadow hover:bg-gray-600 transition"
        >
          Reset
        </button>
      </div>
    </div>
  )
}

export default Count