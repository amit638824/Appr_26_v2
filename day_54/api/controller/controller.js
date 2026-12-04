import { userModel } from "../model/model.js";

export const registerController = async (req, res) => {
    const { name, email, password = 'Test@12345' } = req.body;
    const isExist = await userModel.findOne({ email });
    if (isExist) {
        res.send({
            code: 400,
            success: false,
            message: "User Already exists.",
            result: isExist
        })
    } else {
        const data = new userModel({ name, email, password })
        const result = await data.save();
        res.send({
            code: 200,
            success: true,
            message: "User Register successfully...",
            result
        })
    }
}

export const loginController = async (req, res) => {
    const { email, password } = req.body;
    const isMatch = await userModel.findOne({ email, password });
    if (!isMatch) {
        res.send({
            code: 404,
            success: false,
            message: "Invalid credentials.",
            result:{}
        })
    } else {
        res.send({
            code: 200,
            success: true,
            message: "User login successfully",
            result: isMatch
        })
    }
}