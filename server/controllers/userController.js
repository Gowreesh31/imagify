import userModel from "../models/userModel.js";// to save users into MongoDB.
import bcrypt from 'bcrypt'//for encrypting the password
import jwt from 'jsonwebtoken'//for creating a token for user authentication

export const registerUser = async (req,res)=>{//It will handle user registration when someone fills the signup form.
    try{
        const {name ,email ,password} = req.body;

        if(!name || !email || !password){
            return res.json({success:false,message: 'Missing Details'})
        }

        const salt = await bcrypt.genSalt(10)//genSalt(10) — creates a random string.
        const hashedPassword = await bcrypt.hash(password,salt)//hash(password, salt) — encrypts the password.

        const userData = {
            name,
            email,
            password:hashedPassword
        }

        const newUser = new userModel(userData)
        const user = await newUser.save()

        const token = jwt.sign({id: user._id}, process.env.JWT_SECRET)

        res.json({success:true,token,user:{name:user.name}})
    }catch(error){
        console.log(error)
        res.json({success:false, message: error.message})
    }
}

export const loginUser = async(req,res)=>{
    try{
        const {email,password} = req.body;
        const user = await userModel.findOne({email})

        if(!user){
            return res.json({success:false,message: 'User does not exist'})
        }
        const isMatch = await bcrypt.compare(password,user.password)
        if(isMatch){
            const token = jwt.sign({id: user._id}, process.env.JWT_SECRET)
            res.json({success:true,token,user:{name:user.name}})
        }else{
            return res.json({success:false,message: 'Invalid Credentials'})
        }
    }catch(error){
        console.log(error)
        res.json({success:false, message: error.message})
    }
}

export const userCredits = async (req,res)=>{
    try{
        const {userId} = req.body

        const user = await userModel.findById(userId)
        res.json({success: true, credits: user.creditBalance, user:{name:user.name}})
    }catch(error){
        console.log(error)
        res.json({success:false, message: error.message});
    }
}
