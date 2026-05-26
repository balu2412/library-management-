import { useNavigate } from "react-router-dom"

function StudentDashboard(){

const navigate=useNavigate()

return(

<div className="min-h-screen bg-gray-100 p-8">

<div className="flex justify-between">

<h1 className="text-4xl font-bold">

🎓 Student Dashboard

</h1>

<button

className="
bg-red-500
text-white
px-4
py-2
rounded-xl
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
mb-8
mt-2
">

Welcome Student

</p>


<div className="
grid
md:grid-cols-2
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

hover:scale-105
hover:shadow-xl

transition

"

>

<h2 className="text-2xl font-bold">

📚 View Books

</h2>

<p className="text-gray-500">

Browse library books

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

hover:scale-105
hover:shadow-xl

transition

"

>

<h2 className="text-2xl font-bold">

📖 Borrow History

</h2>

<p className="text-gray-500">

View your borrowed books

</p>

</div>

</div>

</div>

)

}

export default StudentDashboard