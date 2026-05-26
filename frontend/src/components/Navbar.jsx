function Navbar() {

  return (

    <nav
      style={{
        background:"#1e293b",
        color:"white",
        padding:"15px 40px",
        display:"flex",
        justifyContent:"space-between",
        alignItems:"center",
        borderRadius:"10px",
        marginBottom:"20px"
      }}
    >

      <h2>📚 LibraryHub</h2>

      <div
      style={{
        display:"flex",
        gap:"20px"
      }}
      >

        <span style={{cursor:"pointer"}}>
          Home
        </span>

        <span style={{cursor:"pointer"}}>
          Books
        </span>

        <span style={{cursor:"pointer"}}>
          Login
        </span>

      </div>

    </nav>

  )

}

export default Navbar