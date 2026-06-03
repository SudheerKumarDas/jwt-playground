import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"
import dotenv from "dotenv"

export const register = async (req,res) => {
    try {
        const {name,email,password}=req.body;

        const existingUser = await User.findOne( {email} );// or await User.findOne({ email : email})

        if(existingUser){
            return res.status(400).json({
                message:"User already exists."
            })
        }

        const hashedPassword = await bcrypt.hash(password,10)

        const user = await User.create({
            name,
            email,
            password : hashedPassword
        })

        res.status(201).json({
            message:"User Created Successfully"
        })
    } catch (error) {
        console.error("Error creating user",error);
        res.status(500).json({
            message:"server error"
        })
    }
}

export const login = async (req,res) => {
    try {
        const {email,password}=req.body;

        const user = await User.findOne({email});

        if(!user){
            return res.status(400).json({
                message:"User not found"
            })
        }

        const isMatch = bcrypt.compare(
            password,
            user.password
        )

        if(!isMatch){
            return res.status(400).json(
                {
                    message:"Credentials not matched"
                }
            )
        }
        const token = await jwt.sign(
            {
                userId : user._id
            },
                process.env.JWT_SECRET,
            {
                expiresIn:"1d",
            }
        )
        res.status(200).json(
            {
                message:"Login successful",
                token
            }
        )
    } catch (error) {
        console.log("Error in login",error);
        res.status(500).json(
            {
                message:"Internal server error"
            }
        )
    }
}

export const getProfile = async (req,res) => {
    try {
        const user = await User.findById(
            req.user.userId
        ).select("-password")

        res.status(200).json(user);
    } catch (error) {
        res.status(500).json(
            {
                message: error.message
            }
        )
    }
}