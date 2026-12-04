import express from 'express';
import dotenv from 'dotenv';
import db from './config/db.js'
import router from './router/router.js'
import cors from 'cors'
dotenv.config()
const app = express();
app.use(cors())
app.use(express.json());
db();
app.use(router)
const PORT = process.env.PORT || 9000;
app.listen(PORT, () => {
    console.log(`server is running at ${PORT}`);
})

// http://localhost:8000/ 