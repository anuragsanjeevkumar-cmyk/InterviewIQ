import jwt from "jsonwebtoken"


const isAuth = async (req,res,next) => {
    try {
        const authorization = req.headers.authorization
        const bearerToken = authorization?.startsWith("Bearer ")
            ? authorization.slice(7).trim()
            : null
        const token = bearerToken || req.cookies?.token

        if(!token){
            return res.status(401).json({message:"Authentication required. Please sign in again."})
        }
        const verifyToken = jwt.verify(token , process.env.JWT_SECRET)
        
        if(!verifyToken){
            return res.status(401).json({message:"Your session is invalid. Please sign in again."})
        }
        req.userId = verifyToken.userId

        next()
   

    } catch (error) {
        if (error.name === "TokenExpiredError" || error.name === "JsonWebTokenError") {
            return res.status(401).json({message:"Your session has expired. Please sign in again."})
        }
        console.error("Authentication error:", error)
        return res.status(500).json({message:"Unable to verify your session."})
    }
    
}

export default isAuth
