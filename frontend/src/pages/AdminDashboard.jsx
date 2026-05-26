import { useNavigate } from "react-router-dom"
import { useEffect,useState } from "react"
import axios from "axios"

function AdminDashboard(){

const navigate=useNavigate()
const [stats,setStats]=useState({

books:0,
users:0,
issued:0

})

useEffect(()=>{

fetchStats()

},[])


const fetchStats=async()=>{

try{

const books=
await axios.get(
"http://localhost:5000/books"
)

console.log(
"books:",
books.data
)

const users=
await axios.get(
"http://localhost:5000/users"
)

console.log(
"users:",
users.data
)

const issued=
await axios.get(
"http://localhost:5000/issues"
)

console.log(
"issued:",
issued.data
)

setStats({

books:
books.data.length,

users:
users.data.length,

issued:
issued.data.length

})

}

catch(error){

console.log(
"dashboard error:",
error
)

}

}

return(

<div className="min-h-screen bg-gray-100 p-8">

<div className="flex justify-between items-center">

<h1 className="text-4xl font-bold">
👑 Admin Dashboard
</h1>

<button

className="
bg-red-500
text-white
px-4
py-2
rounded-xl
hover:bg-red-600
"

onClick={()=>{

localStorage.removeItem(
"token"
)

window.location.reload()

}}

>

Logout

</button>

</div>


<p className="
text-gray-500
mt-2
mb-8
">

Manage your library system

</p>



<div className="
grid
grid-cols-1
md:grid-cols-3
gap-6
mb-8
">

<div className="
bg-blue-500
text-white
p-6
rounded-2xl
shadow-lg
">

<h2 className="text-3xl font-bold">
{stats.books}
</h2>

<p>
Total Books
</p>

</div>


<div className="
bg-green-500
text-white
p-6
rounded-2xl
shadow-lg
">

<h2 className="text-3xl font-bold">
{stats.users}
</h2>

<p>
Students
</p>

</div>


<div className="
bg-purple-500
text-white
p-6
rounded-2xl
shadow-lg
">

<h2 className="text-3xl font-bold">
{stats.issued}
</h2>

<p>
Issued Books
</p>

</div>

</div>


<div className="
grid
md:grid-cols-2
lg:grid-cols-3
gap-6
">


<div

onClick={()=>
navigate("/books")
}

className="

bg-white
p-6
rounded-2xl
shadow-md

cursor-pointer

hover:shadow-xl
hover:scale-105

transition

"

>

<h2 className="
text-2xl
font-bold
">

📚 Books

</h2>

<p className="
text-gray-500
mt-2
">

Add Edit Delete Books

</p>

</div>



<div

onClick={()=>
navigate("/users")
}

className="

bg-white
p-6
rounded-2xl
shadow-md

cursor-pointer

hover:shadow-xl
hover:scale-105

transition

"

>

<h2 className="
text-2xl
font-bold
">

👥 Users

</h2>

<p className="
text-gray-500
mt-2
">

Manage Students

</p>

</div>



<div

onClick={()=>
navigate("/history")
}

className="

bg-white
p-6
rounded-2xl
shadow-md

cursor-pointer

hover:shadow-xl
hover:scale-105

transition

"

>

<h2 className="
text-2xl
font-bold
">

📖 History

</h2>

<p className="
text-gray-500
mt-2
">

Borrow Records

</p>

</div>

</div>

</div>

)

}

export default AdminDashboard