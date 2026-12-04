import mongoose from "mongoose"
import dotenv from 'dotenv';
dotenv.config()

const db = async () => {
    const con = await mongoose.connect(process.env.MONGO_DB_URI);
    if (con) {
        console.log('db connected successfully');

    }
}

export default db