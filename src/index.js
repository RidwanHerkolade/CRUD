import express from "express"
import { connectDB } from "./config/db.js"
import dotenv from "dotenv"
import userRoute from "./routes/userRoutes.js"

const app = express()
dotenv.config()
connectDB();

// middleware
app.use(express.json())

const PORT = process.env.PORT || 8000

// app.get("/", (req, res) => {
//     console.log("welcom home")
// })
app.use("/api/users", userRoute)

app.listen(PORT, () => {
    console.log(`server running on port ${PORT}`)
})
