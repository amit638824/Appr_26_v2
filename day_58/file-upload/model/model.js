import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
    name:String,
    email:String,
    phone:Number,
    password:String
})
export const userModel = mongoose.model('users',userSchema)

const productSchema = new mongoose.Schema({
    title:String,
    category:String,
    price:Number,
    pic:String
})
export const productModel = mongoose.model('products',productSchema)    