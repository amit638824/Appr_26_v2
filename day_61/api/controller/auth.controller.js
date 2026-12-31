import { studentModel, userModel } from "../model/model.js"
import { responseHolder } from "../helper/utils.js"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
export const register = async (req, res) => {
    try {
        const { name, email, phone, password } = req.body
        const isExists = await userModel.findOne({ email })
        if (isExists) {
            return responseHolder(res, 400, false, "user isn't exists", isExists)
        } else {
            const hashPass = await bcrypt.hash(password, 12)
            const data = new userModel({ name, email, phone, password: hashPass })
            const result = await data.save()
            return responseHolder(res, 200, true, "User register successfully", result)
        }
    } catch (err) {
        return responseHolder(res, 400, false, "Internal server error",)
    }
}

export const login = async (req, res) => {
    try {
        const { email, password } = req.body
        const isExists = await userModel.findOne({ email })
        if (!isExists) {
            return responseHolder(res, 400, false, "user isn't exists", isExists)
        } else {
            const isMatch = await bcrypt.compare(password, isExists?.password)
            if (isMatch) {
                const token = jwt.sign({ _id: isExists?._id }, `${process.env.SECRET_JWT}`, { expiresIn: "24h" })
                return responseHolder(res, 200, true, "User login successfully", { ...isExists.isExists, token })
            }
        }
    } catch (err) {
        return responseHolder(res, 400, false, "Internal server error",)
    }
}

export const addStudent = async (req, res) => {
    try {
        const { name, email, phone } = req.body
        const { pic } = req.files
        await pic.mv("uploads/" + pic?.name)
        const data = new studentModel({ name, email, phone, pic: pic.name })
        const result = await data.save()
        return responseHolder(res, 200, true, "student added successfully", result)
    } catch (err) {
        return responseHolder(res, 400, false, "Internal server error",)
    }
}

export const getStudent = async (req,res)=>{
    try{
        const result = await studentModel.find()
         return responseHolder(res, 200, true, "student fetched successfully",result)
    }catch(error){
         return responseHolder(res, 500, false, "Internal server error",)
    }
}

export const deleteStudent = async (req, res) => {
    try {
         const {_id}= req.params
        const isExists = await studentModel.findOne({_id})
        if(!isExists){
            return responseHolder(res, 400, false, "student isn't exists")
        }else{
            const result = await studentModel.findByIdAndDelete({_id})
            return responseHolder(res, 200, true, "student deleted successfully", result)
        }
    } catch (err) {
        return responseHolder(res, 500, false, "Internal server error",)
    }
}


export const editStudent = async (req, res) => {
    try {
         const {_id}= req.params
        const { name, email, phone } = req.body
        const { pic } = req.files
        await pic.mv("uploads/" + pic?.name)
        const isExists = await studentModel.findOne({_id})
        if(!isExists){
            return responseHolder(res, 400, false, "student isn't exists")
        }else{
            const result = await studentModel.findByIdAndUpdate({_id},{$set:{ name, email, phone, pic: pic.name }})
            return responseHolder(res, 200, true, "student edited successfully", result)
        }
    } catch (err) {
        return responseHolder(res, 500, false, "Internal server error",)
    }
}