// @ts-nocheck
import express from 'express'

import authUser from '../middleware/auth.js'
import { allOrders, placeOrder, placeOrderRazorpay, placeOrderStripe, updateStatus, userOrders, verifyStripe } from '../controllers/orderController.js'
import adminAuth from '../middleware/adminAuth.js'

const orderRouter = express.Router()

orderRouter.post("/list",adminAuth,allOrders)

orderRouter.post("/status",updateStatus)



//payment features
orderRouter.post("/place",authUser,placeOrder)
orderRouter.post("/razorpay",authUser,placeOrderRazorpay)
orderRouter.post( "/stripe", authUser, placeOrderStripe )

//User Features
orderRouter.post( "/userorders", authUser, userOrders )

//verify payment
orderRouter.post("/verifyStripe",authUser,verifyStripe)


export default orderRouter


        
   