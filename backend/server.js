import express from 'express'
import cors from "cors"
import bodyParser from 'body-parser'
import cookieParser from 'cookie-parser'
import dotenv from 'dotenv'
import connectDB from './db/db.js'
import connectCloudinary from './db/cloudinary.js'
import userRouter from './routes/userRoute.js'
import productRouter from './routes/productRouter.js'
import cartRouter from './routes/cartRouter.js'
import orderRouter from './routes/orderRouter.js'

dotenv.config()
connectDB()

//App config
const app = express()
const PORT = process.env.PORT || 5000

connectCloudinary()


//middleware
app.use(cors({origin:["http://localhost:5173","http://localhost:5174"],credentials:true}))
app.use(express.json())
app.use(express.urlencoded({extended:true}))

app.use(cookieParser())
app.use( bodyParser.urlencoded( { extended: true}))


//api end point
app.use("/api/user",userRouter)
app.use("/api/product",productRouter)
app.use("/api/cart",cartRouter)
app.use("/api/order",orderRouter)
app.use( ( req, res ) =>
{
    res.send("thanks")
} )

app.listen(

PORT, ()=> console.log(`Server started on port ${PORT}`)

)