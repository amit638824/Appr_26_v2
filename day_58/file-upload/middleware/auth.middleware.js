import jwt from 'jsonwebtoken'
const authSignIn =async(req, res, next)=>{
    const token = req?.headers?.authorization?.split(' ')[1]
    try{
        const decode =await jwt.verify(token, `${process.env.JWT_SECRET}`)
        req.user=decode;
        next()
    }catch(err){
        res.json({
            success:false,
            code:401,
            message:'Invalid or expired token',
            result:[]
        })
    }
}

export default authSignIn