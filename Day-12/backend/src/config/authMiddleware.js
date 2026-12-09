import { config } from "./config.js";

import jwt from 'jsonwebtoken'

export const verifyToken=async(req,res,next)=>{
    const token=req.headers.authorization?.split(" ")[1]
    if(!token){
          return res.status(400).json({message: "token not found"})
    }
   const decode=jwt.verify(token, config.jwt_secret_key)
   req.user=decode

next()
}