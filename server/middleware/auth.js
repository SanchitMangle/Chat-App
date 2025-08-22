import { generateToken } from "../lib/utils.js"
import User from "../models/User.js"
import jwt from 'jsonwebtoken'

// Middleware to protect route


export const protectRoute = async (req,res,next) => {
    
    try {
        
        const token = req.headers.token
        const decoded = jwt.verify(token,process.env.JWT_SECRETE)
        const user = await User.findById(decoded.userId).select('-password')

        if(!user) return res.json({success:false,message:"User Not Found"})
        
        req.user = user
        next()

    } catch (error) {
        console.log(error);
        res.json({success:false,message:error.message})
    }

}