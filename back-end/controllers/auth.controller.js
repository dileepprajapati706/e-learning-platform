const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const StaffSchema = require("../models/staffSchema.model");
const Learner = require("../models/learner.model");
const secret_key = "50";

const auth = async(req,res)=>{
    try{
        const {email ,password} = req.body;
        if( !email || !password){
            return res.status(401).json({message : "Invalid credentials"})
        }
        const user =  (await StaffSchema.findOne({email})) || (await Learner.findOne({email}));
        
        if (!user || !(await bcrypt.compare(password,user.password))) {
            return res.status(401).json({
                message: "Invalid credentials"
            });
        }
        
        const token = jwt.sign({id:user._id,role:user.role?user.role:"learner"} ,secret_key,{expiresIn:"1h"});

        res.status(200).json({token});
    }catch(err){
        res.status(500).json({message:"server sided error"});
    }
}



module.exports = {auth };