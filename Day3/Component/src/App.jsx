import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'




import Navbar from './Component/Navbar'
import Aside from './Component/Aside'
import MainContent from './Component/MainContent'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar/>
      <div style={{display:"flex"}}>
          <Aside/>
          <MainContent/>
      </div>
      
    </>
  )
}

export default App


// function Navbar(props)
// {
//   return (
//      <div>
        
//         <h3>{props.naam}, {props.agee}, {props.color}</h3>


//         <div>
//           <a href=""><Profile></Profile></a>
//           <a href="">About</a>
//           <a href="">Contact</a>
//         </div>
//      </div>
//   )
// }



// function Navbar(props)
// {
//    const {naam, age, color} = props
//   return (
//      <div>
        
//         <h3>{naam}, {age}, {color}</h3>


//         <div>
//           <a href=""><Profile></Profile></a>
//           <a href="">About</a>
//           <a href="">Contact</a>
//         </div>
//      </div>
//   )
// }



// function Navbar({naam, age, color})
// {
  
//   return (
//      <div>
        
//         <h3>{naam}, {age}, {color}</h3>


//         <div>
//           <a href="">Profile</a>
//           <a href="">About</a>
//           <a href="">Contact</a>
//         </div>
//      </div>
//   )
// }


// function Navbar()
// {

//   return (
//     <div
//          style={{
//            display: "flex",
//            justifyContent: "space-between",
//            backgroundColor: "pink",
//            alignItems: "center",
//            padding: "0px 30px 0px 30px",
//            borderRadius: "15px",
//            height: "60px"
//          }}
// >
//       <h3>Logo</h3>

//       <div>
//         <a href="" style={{textDecoration: "none", color: "blue"}}>Profile</a>
//         <a href="" style={{textDecoration: "none", color: "blue"}}>Contact</a>
//         <a href="" style={{textDecoration: "none", color: "blue"}}>About</a>
//       </div>
//     </div>
//   )
// }