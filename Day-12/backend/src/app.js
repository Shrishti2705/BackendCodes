import express, { Router } from 'express'
import router from './routes/auth.routes.js'


export const app=express()
app.use(express.json())
app.use('/api',router)