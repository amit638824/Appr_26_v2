import mongoose from "mongoose"

const db = async()=>{
    const conn = await mongoose.connect(process.env.MONGO_URL)
    if(conn)console.log(`Db connected ...`);
    
}
 export default db