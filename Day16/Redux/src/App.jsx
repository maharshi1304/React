import Navbar from './Components/Navbar'
import Display from './Components/Display'
import Btn from './Components/Btn'

const App = () => {
  return (
    <>
      <Navbar />
    <div className="flex gap-10 p-9  w-full h-[50vh]">
      {/* Left side */}
      <div className="w-[50vw]  rounded-4xl flex justify-center items-center shadow-xl bg-yellow-400">
        <Btn />
      </div>

      {/* Right side */}
      <div className="w-[50vw]  rounded-4xl flex justify-center items-center shadow-xl bg-green-200">
        <Display />
      </div>
    </div>
    </>
  )
}

export default App