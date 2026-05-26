const express = require("express")
const router = express.Router()

const Book = require("../models/Book")


// Add Book
router.post("/add", async(req,res)=>{
    try{

        const newBook = new Book(req.body)

        await newBook.save()

        res.status(201).json({
            message:"Book Added",
            newBook
        })

    }
    catch(error){

        res.status(500).json(error)

    }
})


// Get All Books
router.get("/", async(req,res)=>{
    try{

        const books = await Book.find()

        res.status(200).json(books)

    }
    catch(error){

        res.status(500).json(error)

    }
})


// Update Book
router.put("/:id", async(req,res)=>{
    try{

        const updatedBook =
        await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        )

        res.status(200).json({
            message:"Book Updated",
            updatedBook
        })

    }
    catch(error){

        res.status(500).json(error)

    }
})


// Delete Book
router.delete("/:id", async(req,res)=>{
    try{

        await Book.findByIdAndDelete(
            req.params.id
        )

        res.status(200).json({
            message:"Book Deleted"
        })

    }
    catch(error){

        res.status(500).json(error)

    }
})


module.exports = router