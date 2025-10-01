import { useDispatch, useSelector } from 'react-redux'
import { increment, reset, decrement } from '../Utils/CounterSlice'

const Btn = () => {
  const dispatch = useDispatch()
  const data = useSelector((s) => s.counter)

  console.log(data)

  return (
    <div className="flex gap-2">
      <button 
        className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
        onClick={() => dispatch(increment())}
      >
        Increment
      </button>

      <button 
        className="px-3 py-1 bg-gray-500 text-white rounded hover:bg-gray-600"
        onClick={() => dispatch(reset())}
      >
        Reset
      </button>

      <button 
        className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
        onClick={() => dispatch(decrement())}
      >
        Decrement
      </button>
    </div>
  )
}

export default Btn