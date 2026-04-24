import jwt, { decode } from "jsonwebtoken"

export const userAuth = (req,res,next) => {
    const token = req.cookies.token;

    if(!token)
        return res.status(400).json({sucess : false, message : "Token not found"})

    const decoded = jwt.verify(token, "abc123")

    req.user = decoded
    next();
}
