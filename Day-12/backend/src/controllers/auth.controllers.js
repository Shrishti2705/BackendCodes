import { authModel } from "../models/user.model.js";
import jwt from 'jsonwebtoken'
import bcrypt from 'bcrypt'
import  {config}  from "../config/config.js";


export const register=async(req , res)=>{
    const {email, password, phone}=req.body
 const hashPassword=await bcrypt.hash(password,10)

    const user=await authModel.create({email, password:hashPassword, phone})
    await user.save()

    return res.status(200).json({message: "user created successfully", data:user})
}

export const login = async(req,res)=>{
    const {email,password}=req.body

    const user=await authModel.findOne({email})
    if(!user){
         return res.status(404).json({message: "invalid credentials "})
    }
    const comparePassword=await bcrypt.compare(password, user.password)

     if(!comparePassword){
         return res.status(404).json({message: "user not found"})
     }
  


    const token=jwt.sign({userId: user._id},config.jwt_secret_key,{expiresIn:'1d'})
      return res.status(200).json({message: "user found and login successfully", data:user,token})
}


export const getdetails=async(req,res)=>{
    
  

    const user=await authModel.findById(req.user.userId)
     if (!user) {
            return res.status(404).json({
                message: "User not found"
            })
        }

        return res.status(200).json({
            message: "User details fetched successfully",
            data: user
        })


}