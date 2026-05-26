const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
require("dotenv").config()

const bookRoutes = require("./routes/bookRoutes")
const userRoutes = require("./routes/userRoutes")
const issueRoutes=require("./routes/issueRoutes")
const app = express()

app.use(cors())
app.use(express.json())
app.use("/issues",issueRoutes)
app.use("/users",userRoutes)
mongoose.connect(process.env.MONGO_URL)
.then(()=>{
    console.log("Database Connected")
})
.catch((err)=>{
    console.log(err)
})

app.use("/books", bookRoutes)

app.use("/users", userRoutes)

app.get("/",(req,res)=>{

    res.send("Library Backend Running")

})

app.listen(5000,()=>{

    console.log("Server running on port 5000")

})