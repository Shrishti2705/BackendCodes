import mongoose from 'mongoose'
import { config } from './config.js'
export const connectDB=async()=>{
    try {
          await mongoose.connect(config.mongodb_uri)
    console.log("mongodb connected successfully")
    } catch (error) {
        console.log("mongodb connection failed", error)
    }
  
}