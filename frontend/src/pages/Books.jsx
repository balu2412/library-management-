import { useEffect,useState } from "react"
import axios from "axios"

import BookForm from "../components/BookForm"
import SearchBar from "../components/SearchBar"
import BookCard from "../components/BookCard"

import { jwtDecode } from "jwt-decode"

function Books(){

const [books,setBooks]=useState([])
const [editingId,setEditingId]=useState(null)
const [search,setSearch]=useState("")

const [formData,setFormData]=useState({

title:"",
author:"",
category:"",
quantity:""

})

const token=
localStorage.getItem("token")

let user=null

try{

if(token){

user=
jwtDecode(token)

}

}

catch(error){

console.log(
"Bad token"
)

}



useEffect(()=>{

fetchBooks()

},[])



const fetchBooks=async()=>{

try{

const res=
await axios.get(
"http://localhost:5000/books"
)

setBooks(
res.data
)

}

catch(error){

console.log(error)

}

}



const handleChange=(e)=>{

setFormData({

...formData,

[e.target.name]:
e.target.value

})

}



const addBook=async()=>{

await axios.post(

"http://localhost:5000/books/add",

formData

)

fetchBooks()

clearForm()

}



const updateBook=async()=>{

await axios.put(

`http://localhost:5000/books/${editingId}`,

formData

)

fetchBooks()

setEditingId(null)

clearForm()

}



const deleteBook=async(id)=>{

await axios.delete(

`http://localhost:5000/books/${id}`

)

fetchBooks()

}



const editBook=(book)=>{

setEditingId(book._id)

setFormData({

title:book.title,

author:book.author,

category:book.category,

quantity:book.quantity

})

}



const clearForm=()=>{

setFormData({

title:"",
author:"",
category:"",
quantity:""

})

}



return(

<div className="container">

<h1>
📚 Books
</h1>


{user?.role==="admin" && (

<BookForm

formData={formData}

handleChange={handleChange}

editingId={editingId}

addBook={addBook}

updateBook={updateBook}

/>

)}

<br/><br/>


<SearchBar

search={search}

setSearch={setSearch}

/>

<hr/>

{

books

.filter((book)=>

book.title
.toLowerCase()

.includes(

search
.toLowerCase()

)

)

.map((book)=>(

<BookCard

key={book._id}

book={book}

editBook={editBook}

deleteBook={deleteBook}

/>

))

}

</div>

)

}

export default Books