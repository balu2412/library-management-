import { useEffect,useState } from "react"
import axios from "axios"

function Users(){

const [users,setUsers]=
useState([])

useEffect(()=>{

fetchUsers()

},[])


const fetchUsers=async()=>{

try{

const res=
await axios.get(
"http://localhost:5000/users"
)

setUsers(res.data)

}

catch(error){

console.log(error)

}

}


return(

<div className="container">

<h1>
👥 Users
</h1>

{

users.map((user)=>(

<div
className="card"
key={user._id}
>

<h3>

{user.name}

</h3>

<p>

{user.email}

</p>

<p>

Role:
{user.role}

</p>

</div>

))

}

</div>

)

}

export default Users