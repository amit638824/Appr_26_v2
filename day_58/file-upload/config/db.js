import mongoose from "mongoose";
const db=()=>{
    const con = mongoose.connect(process.env.MONGO_URL)
    if(con){
        console.log('db connect successfully.........');
        
    }
}
export default db;