
import Card from "./Card"

function MainContent() {
  return (
    <main
      style={{
        border: "1px solid black",
        height: "90vh",
        width: "100vw",
        display: "grid",
        gridTemplateColumns: "repeat(5, 1fr)",
        gap: "20px",
      }}
    >
      {/* ✅ Corrected to <Card /> */}
      <Card name={"moboile"}/>
      <Card />
      <Card />
      <Card />
      <Card />
      <Card />
      <Card />
      <Card />
    </main>
  )
}

export default MainContent



// import Card from "./Card"


// function MainContent()
// {
//   return (
//     <main style={{border : "1px solid black", height : "90vh", width : "100%", display : "grid", gridTemplateColumns : "1fr 1fr 1fr 1fr", gap : "20px"}}>
//      <Card />
//     </main>
//   )
// }


// export default MainContent