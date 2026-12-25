import express from "express";
import dotenv from "dotenv";
import db from './config/db.js'
import router from './router/auth.router.js'
import efu from 'express-fileupload'
import cors from "cors";
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use(efu());//file upload middleware
app.use('/img',express.static('uploads'))//jo file upload hoga uska path ye hoga
db();
app.use(router)
const PORT = process.env.PORT || 7000
app.listen(PORT, () => {
    console.log('Server is running -:'+PORT);
    
})