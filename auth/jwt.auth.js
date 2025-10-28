const jwt = require("jsonwebtoken")
const secretKey = process.env.SECRET_KEY

const createToken = (user) => {
    try{
        const token = jwt.sign(
            {
                email:user.email,
                id:user._id
            },
            secretKey,
            {
                expiresIn:"1d",
                issuer:"user_management"
            }
        )
        return token
    }
    catch(err){
        throw new Error(err.message)
    }
}

const verifyToken = (req,res,next) => {
    try{
        const tokenString = req.headers.authorization;

        if(!tokenString){
            res.json({
                message:"Token not found"
            })
        }

        const token = tokenString.split(" ")[1];
        const decoded = jwt.verify(token,secretKey);

        if(!decoded){
            res.json({
                message:"The token you provided is incorrect"
            })
        }

        req.user = decoded;
        next();

    }
    catch(err){
        throw new Error(err.message)
    }
}

module.exports = {createToken,verifyToken}