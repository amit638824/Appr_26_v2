import jwt from "jsonwebtoken"
import { responseHolder } from "../helper/utils.js"
const verifyToken =async(req,res,next)=>{
    try{
        const token = req?.headers?.authorization?.split(' ')[1]
        if(!token){
             return responseHolder(res, 400, false, "Missing token ",)
        }else{
            const decode = await jwt.verify(token,`${process.env.SECRET_JWT}`)
            req.user=decode
            next()
        }
    }catch(err){
        return responseHolder(res, 400, false, "Invalid or expired token",)
    }
}

export default verifyToken

