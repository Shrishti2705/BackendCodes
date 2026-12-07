import express from 'express'
import router from './routes/urlRoutes.js'


const app=express()
app.use(express.json())
app.use('/short/url',router)
export default app