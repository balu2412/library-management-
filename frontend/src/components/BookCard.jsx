import axios from "axios"
import { jwtDecode } from "jwt-decode"

function BookCard({
  book,
  editBook,
  deleteBook
}) {

  const token = localStorage.getItem("token")

  let user = null

  try{

    if(token){
      user = jwtDecode(token)
    }

  }catch(error){
    console.log(error)
  }


  const issueBook = async()=>{

    try{

      await axios.post(

      "http://localhost:5000/issues/issue",

      {

      userId:user.id,

      bookId:book._id

      }

      )

      alert("Book Issued")

    }

    catch(error){

      console.log(error)

    }

  }


  return(

<div className="bg-white p-6 rounded-2xl shadow-md mb-4">

<h2 className="text-2xl font-bold">

{book.title}

</h2>

<p>Author: {book.author}</p>

<p>Category: {book.category}</p>

<p>Quantity: {book.quantity}</p>


<div className="flex gap-2 mt-4">

{user && user.role==="admin" ? (

<>

<button

onClick={()=>editBook(book)}

className="
bg-blue-500
text-white
px-3
py-2
rounded
"

>

Edit

</button>


<button

onClick={()=>
deleteBook(book._id)
}

className="
bg-red-500
text-white
px-3
py-2
rounded
"

>

Delete

</button>

</>

)

:

(

<button

onClick={issueBook}

className="
bg-green-500
text-white
px-3
py-2
rounded
"

>

Issue

</button>

)

}

</div>

</div>

)

}

export default BookCard