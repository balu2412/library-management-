import { useEffect,useState } from "react"
import axios from "axios"

function History(){

const [history,setHistory]=
useState([])

useEffect(()=>{

fetchHistory()

},[])


const fetchHistory=async()=>{

try{

const res=
await axios.get(
"http://localhost:5000/issues"
)

setHistory(
res.data
)

}

catch(error){

console.log(error)

}

}


return(

<div className="
p-8
min-h-screen
bg-gray-100
">

<h1 className="
text-4xl
font-bold
mb-6
">

📖 Borrow History

</h1>


{

history.length===0

?

(

<h2>

No Borrow Records

</h2>

)

:

(

history.map((item)=>(

<div

key={item._id}

className="
bg-white
p-5
rounded-xl
shadow-md
mb-4
"

>

<h3>

Book ID:

{item.bookId}

</h3>

<p>

User ID:

{item.userId}

</p>

<p>

Issued:

{

new Date(
item.issueDate
)

.toLocaleDateString()

}

</p>

</div>

))

)

}

</div>

)

}

export default History