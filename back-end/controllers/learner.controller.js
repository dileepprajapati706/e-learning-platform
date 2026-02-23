const Learner = require("../models/learner.model");
const bcrypt = require("bcryptjs");

const registerLearner = async (req, res) => {
    try {
        const { name, email, phone, password, studentType, branch } = req.body;
        if (!name || !email || !phone || !password) {
            return res.status(404).josn({ message: "all field is required" });
        }
        const existUser = await Learner.findOne({ email });
        if (existUser) {
            res.status(201).json({ message: "user is already exist" });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await Learner.create({
            name,
            email,
            phone,
            password:hashedPassword,
            studentType,
            branch
        });
        res.status(201).json(user);
    } catch (err) {
        res.status(401).json({ message: "user has been created" });
    }
}

const getAllLearner = async (req,res)=>{
    try{
        const role = req.user.role;
        if(role!=="owner"){
            res.status(401).json({message:"Unauthorize token"})
        }
        const user = await Learner.find({}).select('-password');
        if(!user){
            res.status(401).json({message:"invalid credential"});
        }
        res.status(200).json(user);
    }catch(err){
        res.status(500).json({message:"internal server error"})
    }
}
const getOneLearner = async (req,res)=>{
    try{
        const role = req.user.role;
        if(role!=="owner"){
            res.status(401).json({message:"Unauthorize token"})
        }
        const {id} = req.params;
        const user = await Learner.findById(id).select('-password');
        if(!user){
            res.status(401).json({message:"invalid credential"});
        }
        res.status(200).json(user);
    }catch(err){
        res.status(500).json({message:"internal server error"})
    }
}
module.exports = { registerLearner , getAllLearner ,getOneLearner}