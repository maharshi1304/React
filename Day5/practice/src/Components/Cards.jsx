export function Card({name, age, email, isActive,joinDate})
{
  return(
    <div style={{border:"1px solid black", width:"20vw", backgroundColor:"pink"}}>
        <h1>{name}</h1>
        <p>{age}</p>
        <p>{email}</p>
        <span>{isActive}</span>
        <span>{joinDate}</span>
    </div>
  )
}

//rafce for short cut react boiler plate
