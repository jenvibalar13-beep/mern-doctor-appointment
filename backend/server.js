import express from 'express'
import dotenv from 'dotenv'
import cors from 'cors'
import connectDB from './config/mongodb.js'
import connectCloudinary from './config/cloudinary.js'
import adminRouter from './routes/adminRouter.js'
import doctorRouter from './routes/doctorRouter.js'
import userRouter from './routes/userRouter.js'
dotenv.config()

const app = express()
const port = process.env.PORT || 4000
connectDB()
connectCloudinary()
//middlewares
app.use(express.json())
app.use(cors())

//routes

app.use('/api/admin', adminRouter)
app.use('/api/doctor' , doctorRouter)
app.use('/api/user' , userRouter)

app.listen(port, () => {
    console.log(`server start : http://localhost:${port}`);
})
