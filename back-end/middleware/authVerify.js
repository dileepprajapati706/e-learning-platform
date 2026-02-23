const jwt = require("jsonwebtoken");
const secret_key = "50";

const authJWTstaff = (req,res,next)=>{
    const token = req.header("Authorization")?.split(' ')[1];
    if(!token){
       return res.status(401).json({message:"access denied !"})
    }
    jwt.verify(token,secret_key,(err,user)=>{
        if(err) return res.status(401).json({message:"Invalid Token"})
            req.user =user;
    })
    next()
}
const authJWTlearner = (req,res,next)=>{
    const token = req.header("Authorization")?.split(' ')[1];
    if(!token){
       return res.status(401).json({message:"access denied !"})
    }
    jwt.verify(token,secret_key,(err,user)=>{
        if(err) return res.status(401).json({message:"Invalid Token"})
            req.user =user;
    })
    next()
}

module.exports = {authJWTstaff ,authJWTlearner}