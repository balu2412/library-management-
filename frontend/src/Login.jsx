import { useState } from "react"
import axios from "axios"

function Login(){

const [formData,setFormData]=useState({

email:"",
password:""

})


const handleChange=(e)=>{

setFormData({

...formData,

[e.target.name]:
e.target.value

})

}



const loginUser=async()=>{

try{

const res=
await axios.post(

"http://localhost:5000/users/login",

formData

)

if(res.data.token){

localStorage.setItem(
"token",
res.data.token
)

alert(
"Login Success"
)

window.location.reload()

}

else{

alert(
res.data.message
)

}

}

catch(error){

console.log(error)

}

}



return(

<div className="
min-h-screen
bg-gradient-to-br
from-blue-500
to-purple-600

flex
items-center
justify-center
p-5
">

<div className="
bg-white
w-full
max-w-md
p-8
rounded-3xl
shadow-2xl
">

<div className="
text-center
mb-8
">

<h1 className="
text-4xl
font-bold
">

📚 LibraryHub

</h1>

<p className="
text-gray-500
mt-2
">

Library Management System

</p>

</div>


<div className="
space-y-5
">

<input

name="email"

placeholder="Enter Email"

value={formData.email}

onChange={handleChange}

className="
w-full
border
p-4
rounded-xl
outline-none
focus:ring-2
focus:ring-blue-500
"

/>


<input

name="password"

type="password"

placeholder="Enter Password"

value={formData.password}

onChange={handleChange}

className="
w-full
border
p-4
rounded-xl
outline-none
focus:ring-2
focus:ring-blue-500
"

/>


<button

onClick={loginUser}

className="
w-full
bg-blue-600
text-white
p-4
rounded-xl

hover:bg-blue-700

transition

font-bold
"

>

Login

</button>

</div>


<div className="
mt-8
text-center
text-sm
text-gray-500
">




</div>

</div>

</div>

)

}

export default Login