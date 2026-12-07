import  config  from './config.js'
import mongoose from 'mongoose'

export const connectDB=async()=>{
    try {
        await mongoose.connect(config.MongoURI)
        console.log("mongodb connected successfully")
    } catch (error) {
        console.log("mongodb not connected", error)
    }
}