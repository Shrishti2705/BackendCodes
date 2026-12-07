import express from 'express'
import router from './routes/urlRoutes.js'
import urlModel from './models/url.model.js'


const app=express()
app.use(express.json())
app.use('/short/url',router)

app.get('/:code', async(req,res)=>{
    const {code}=req.params

    const geturl=await urlModel.findOne({shortCode: code})

    if(!geturl){
        return res.status(404).json({message:"url not found"})
    }

    res.redirect(302, geturl.originalURL)
    await urlModel.findOneAndUpdate({shortCode: code},{ $inc:{clicks:1}})
})
export default app