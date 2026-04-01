// @ts-nocheck
import express from 'express'
import { adminLogin, loginUser, registerUser, userProfile } from '../controllers/userController.js'

const userRouter = express.Router()
userRouter.post("/register",registerUser)
userRouter.post("/login",loginUser)
userRouter.post("/admin",adminLogin)
userRouter.post("/user",userProfile)
userRouter.get("/logout",adminLogin)

export default userRouter