function BookForm({

formData,

handleChange,

editingId,

addBook,

updateBook

}){

return(

<div className="form">

<input
name="title"
placeholder="Book Title"
value={formData.title}
onChange={handleChange}
/>

<input
name="author"
placeholder="Author"
value={formData.author}
onChange={handleChange}
/>

<input
name="category"
placeholder="Category"
value={formData.category}
onChange={handleChange}
/>

<input
name="quantity"
placeholder="Quantity"
value={formData.quantity}
onChange={handleChange}
/>

{

editingId ?

<button
onClick={updateBook}
>

Update Book

</button>

:

<button
onClick={addBook}
>

Add Book

</button>

}

</div>

)

}

export default BookForm