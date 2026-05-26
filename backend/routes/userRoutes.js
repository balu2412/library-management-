const express = require("express")
const router = express.Router()

const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

const User = require("../models/User")


// REGISTER
router.post("/register", async(req,res)=>{

    try{

        const {
        name,
        email,
        password,
        role
        }=req.body

        const existingUser=
        await User.findOne({email})

        if(existingUser){

            return res.json({
                message:"User already exists"
            })

        }

        const hashedPassword=
        await bcrypt.hash(password,10)

        const newUser=
        new User({

        name,
        email,

        password:
        hashedPassword,

        role

        })

        await newUser.save()

        res.status(201).json({
            message:"User Registered"
        })

    }

    catch(error){

        console.log(error)

        res.status(500).json(error)

    }

})


// LOGIN
router.post("/login", async(req,res)=>{

    try{

        const {email,password}=req.body

        const user=
        await User.findOne({email})

        if(!user){

            return res.json({
                message:"User not found"
            })

        }

        const isMatch=
        await bcrypt.compare(
            password,
            user.password
        )

        if(!isMatch){

            return res.json({
                message:"Wrong Password"
            })

        }

        const token = jwt.sign(

        {
            id:user._id.toString(),
            role:user.role
        },

        process.env.JWT_SECRET,

        {
            expiresIn:"1d"
        }

        )

        res.json({

            message:"Login Success",

            token

        })

    }

    catch(error){

        console.log(error)

        res.status(500).json(error)

    }

})

router.get("/",async(req,res)=>{

try{

const users=
await User.find()

res.json(users)

}

catch(error){

console.log(error)

res.status(500).json(error)

}

})

module.exports=router