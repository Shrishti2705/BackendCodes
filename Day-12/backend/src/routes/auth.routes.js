import express from 'express'
import { validation } from '../config/validator.auth.js'
import {verifyToken} from '../config/authMiddleware.js'

const router=express.Router()
import { login, register,getdetails } from '../controllers/auth.controllers.js'
 router.post('/register',validation, register)
 router.post('/login', login)
 router.get('/',verifyToken,getdetails)
export default router