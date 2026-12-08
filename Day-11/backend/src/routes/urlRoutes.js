import express from 'express'
const router=express.Router()
import generateCode from '../generateCode.js'
import urlModel from '../models/url.model.js'


router.post('/',async(req,res)=>{
    const {url}=req.body
    console.log(typeof(url))

    if(!url){
      return  res.status(400).json({message:"url must be required"})
    }
    if(url.startsWith("http://")==false && url.startsWith("https://")==false){
         return res.status(400).json({message:"enter valid url"})
    }
    if(url.length>2048){
          res.status(400).json({message:"url is too long"})
    }

    const code=generateCode()

    const createurl=await urlModel.create({
        originalURL:url,
        shortCode: code,
        
    })

    return res.status(200).json({message:"URL SHORTENED SUCCEESSFULLY", data:{originalURL: createurl.originalURL, shortCode: createurl.shortCode}})
})

router.get('/', async(req,res)=>{


    const getUrls=await urlModel.find()
console.log(getUrls)
    return res.status(200).json({message: "urls fetch successfully", getUrls})
})

router.delete('/:id',async(req,res)=>{
    const {id}=req.params

    const url=await urlModel.findById(id)

    if(!id){
        return res.status(404).json({message:"url not found"})
    }

    await urlModel.findByIdAndDelete({_id: id})
    return  res.status(200).json({message:"url deleted successfully"})
})
export default router