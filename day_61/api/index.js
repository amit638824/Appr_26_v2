import express from "express";
import dotenv from "dotenv";
import cors from "cors"
import efu from "express-fileupload" 
import db from "./config/db.js";
import router from "./router/router.js";
dotenv.config()
const app = express();
app.use(express.json())
app.use(cors())
app.use(efu())
app.use('/img',express.static('uploads'))
app.use("/api/v1",router)
db()

const PORT = process.env.PORT || 7000
app.listen(PORT,()=>{
    console.log(`Server is running on ${PORT}`);
})