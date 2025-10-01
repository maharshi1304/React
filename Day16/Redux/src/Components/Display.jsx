import { useSelector } from 'react-redux'

const Display = () => {
  const data = useSelector((s) => s.counter)

  return (
    <div className="p-4 border rounded-b-3xl bg-gray-100 text-xl font-bold">
      Counter: {data}
    </div>
  )
}

export default Display