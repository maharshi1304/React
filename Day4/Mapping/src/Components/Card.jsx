export function Card({ img, name, cat, desc, price }) {
  return (
    <div style={{border:"1px solid black", width:"20vw"}}>
      <img  style={{height:"100px", width:"90%", padding:"16px", objectFit:"cover"}} src={img} alt={name} />
      <div>
        <h1>{name}</h1>
        <h2>{cat}</h2>
        <p>{desc}</p>
        <p>{price}</p>
      </div>
    </div>
  )
}


{/* <div style={{border:"1px solid black", width:"20vw"}}>
      <img style={{height:"100px", width:"90%", padding:"16px", objectFit:"cover"}} src={img} alt={name} /> */}