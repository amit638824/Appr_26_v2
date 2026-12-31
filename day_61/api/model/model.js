import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name:String,
    email:String,
    phone:String,
    password:String,
    success:{
        type:Boolean,
        default:true
    },
    create_at:{
        type:Date,
        default:Date.now
    },
    updated_at:{
        type:Date,
        default:Date.now
    }
})

export const userModel = mongoose.model("users",userSchema)

const studentSchema = new mongoose.Schema({
    name:String,
    email:String,
    phone:String,
    pic:String,
    success:{
        type:Boolean,
        default:true
    },
    create_at:{
        type:Date,
        default:Date.now
    },
    updated_at:{
        type:Date,
        default:Date.now
    }
})

export const studentModel = mongoose.model("students",studentSchema)