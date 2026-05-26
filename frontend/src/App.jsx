import Login from "./Login"

import AdminDashboard
from "./pages/AdminDashboard"

import StudentDashboard
from "./pages/StudentDashboard"

import Books
from "./pages/Books"

import Users
from "./pages/Users"

import History
from "./pages/History"

import {
Routes,
Route
}
from "react-router-dom"

import {
jwtDecode
}
from "jwt-decode"

function App(){

const token=localStorage.getItem("token")

let user=null

try{

if(token){

user=jwtDecode(token)

}

}

catch(error){

console.log(
"Invalid Token"
)

localStorage.removeItem(
"token"
)

}


if(!token){

return <Login/>

}


return(

<Routes>

<Route

path="/"

element={

user?.role==="admin"

?

<AdminDashboard/>

:

<StudentDashboard/>

}

/>


<Route

path="/books"

element={<Books/>}

/>


<Route

path="/users"

element={<Users/>}

/>


<Route

path="/history"

element={<History/>}

/>

</Routes>

)

}

export default App