import genToken from "../config/token.js"
import User from "../models/user.model.js"

const cookieOptions = () => {
    const isProduction = process.env.NODE_ENV === "production" || Boolean(process.env.RENDER)
    return {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? "none" : "lax",
        path: "/",
        maxAge: 7 * 24 * 60 * 60 * 1000,
    }
}


export const googleAuth = async (req,res) => {
    try {
        const {name , email} = req.body
        let user = await User.findOne({email})
        if(!user){
            user = await User.create({
                name , 
                email
            })
        }
        let token = await genToken(user._id)
        res.cookie("token", token, cookieOptions())

        // The browser also uses this token as a Bearer credential when
        // cross-site cookies are unavailable or blocked. Keep the user fields
        // at the response root for older clients during a rolling deployment.
        const userData = user.toObject()
        return res.status(200).json({ ...userData, user: userData, token })



    } catch (error) {
        return res.status(500).json({message:`Google auth error ${error}`})
    }
    
}

export const logOut = async (req,res) => {
    try {
        const clearOptions = cookieOptions()
        delete clearOptions.maxAge
        res.clearCookie("token", clearOptions)
        return res.status(200).json({message:"LogOut Successfully"})
    } catch (error) {
         return res.status(500).json({message:`Logout error ${error}`})
    }
    
}
