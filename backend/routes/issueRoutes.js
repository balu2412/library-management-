const express=require("express")
const router=express.Router()

const Issue=require("../models/Issue")
const Book=require("../models/Book")


router.post("/issue",async(req,res)=>{

    try{

        const {userId,bookId}=req.body

        const book=
        await Book.findById(bookId)

        if(book.quantity<=0){

            return res.json({

                message:
                "Book Not Available"

            })

        }

        const newIssue=
        new Issue({

            userId,
            bookId

        })

        await newIssue.save()

        book.quantity--

        await book.save()

        res.json({

            message:
            "Book Issued"

        })

    }

    catch(error){

        console.log(error)

        res.status(500).json(error)

    }

})

router.post("/return",async(req,res)=>{

    try{

        const {bookId}=req.body

        const issue=
        await Issue.findOne({bookId})

        if(!issue){

            return res.json({

                message:
                "No issued record found"

            })

        }

        await Issue.findByIdAndDelete(
            issue._id
        )

        const book=
        await Book.findById(bookId)

        book.quantity++

        await book.save()

        res.json({

            message:
            "Book Returned"

        })

    }

    catch(error){

        console.log(error)

        res.status(500).json(error)

    }

})

router.get("/history/:userId",async(req,res)=>{

    try{

        const history=
        await Issue.find({

            userId:req.params.userId

        })

        .populate("bookId")

        res.json(history)

    }

    catch(error){

        console.log(error)

        res.status(500).json(error)

    }

})


router.get("/",async(req,res)=>{

try{

const issues=
await Issue.find()

res.json(issues)

}

catch(error){

console.log(error)

res.status(500).json(error)

}

})

module.exports=router