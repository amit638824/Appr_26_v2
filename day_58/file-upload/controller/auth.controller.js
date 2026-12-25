import { userModel, productModel } from "../model/model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
export const register = async (req, res) => {
    const { name, email, phone, password } = req.body;
    const isExists = await userModel.findOne({ email });
    if (isExists) {
        res.json({
            success: false,
            code: 400,
            message: "User already exists",
            result: isExists
        })
    } else {
        const hasPassword = await bcrypt.hash(password, 10)
        const data = new userModel({ name, email, phone, password: hasPassword })
        const result = await data.save();
        res.json({
            success: true,
            code: 200,
            message: "User registered successfully",
            result: result
        })
    }

}

export const login = async (req, res) => {
    const { email, password } = req.body;
    const isExists = await userModel.findOne({ email });
    if (isExists) {
        const isMatch = await bcrypt.compare(password, isExists.password);
        if (isMatch) {
            const token = jwt.sign({ id: isExists?._id, email: isExists.email }, `${process.env.JWT_SECRET}`, { expiresIn: '24h' })
            res.json({
                success: true,
                code: 200,
                message: "User logged in successfully",
                token,
                result: isExists
            })
        } else {
            res.json({
                success: false,
                code: 400,
                message: "please enter valid password",
                result: []
            })
        }
    } else {
        res.json({
            success: false,
            code: 400,
            message: "User not found",
            result: []
        })
    }
}

export const addProduct = async (req, res) => {
    const { title, category, price } = req.body;
    const { pic } = req.files;
    await pic.mv('uploads/' + pic?.name)
    const data = new productModel({ title, category, price, pic: pic?.name })
    const result = await data.save();
    res.json({
        success: true,
        code: 200,
        message: "Product added successfully",
        result
    })
}
export const editProduct = async (req, res) => {
    const { title, category, price } = req.body;
    const { pic } = req.files;
    const { _id } = req.params
    await pic.mv('uploads/' + pic?.name)
    const result = await productModel.updateOne({ _id }, { title, category, price, pic: pic?.name })

    res.json({
        success: true,
        code: 200,
        message: "Product added successfully",
        result
    })
}
export const getProduct = async (req, res) => {
    const result = await productModel.find()
    res.json({
        success: true,
        code: 200,
        message: "Product added successfully",
        result
    })
}

export const deleteProduct = async (req, res) => {
    const { _id } = req.params
    const result = await productModel.deleteOne({ _id })
    res.json({
        success: true,
        code: 200,
        message: "Product deleted successfully",
        result
    })
}

export const getPaginationProduct = async (req, res) => {
    const { page, limit, search = '' } = req.query;
    const skip = (limit * page) - limit;
    let filter = {}
    if (search.trim().length > 0) {
        filter.title = search
    }
    const data = await productModel.find(filter).limit(limit).skip(skip);
    const totalRecord = await productModel.countDocuments(filter);
    const totalPage = Math.ceil(totalRecord / limit)
    const result = {
        page,
        limit,
        totalPage,
        totalRecord,
        data 
    }
    res.json({
        success: true,
        code: 200,
        message: "Product added successfully",
        result
    })
}
