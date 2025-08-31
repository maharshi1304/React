function Navbar()
{

  return (
    <div
         style={{
           display: "flex",
           justifyContent: "space-between",
           backgroundColor: "pink",
           alignItems: "center",
           padding: "0px 30px 0px 30px",
           borderRadius: "15px",
           height: "60px"
         }}
>
      <h3>Logo</h3>

      <div>
        <a href="" style={{textDecoration: "none", color: "blue"}}>Profile</a>
        <a href="" style={{textDecoration: "none", color: "blue"}}>Contact</a>
        <a href="" style={{textDecoration: "none", color: "blue"}}>About</a>
      </div>
    </div>
  )
}

  export default Navbar