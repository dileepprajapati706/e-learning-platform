const StaffSchema = require("../models/staffSchema.model");
const bcrypt = require("bcryptjs");
const salt = "17";

const registerStaff = async (req, res) => {
    try {
        const { name, email, phone, role, password } = req.body;

        if (!name || !email || !phone || !role || !password) {
            res.status(401).json({ message: "all field required" });
        }
        const existUser = await StaffSchema.findOne({ email });
        if (existUser) {
            res.status(201).json({ message: "user is already exist" });
        }

        const hashedPassword = await bcrypt.hash(password,10);
        const user = await StaffSchema.create({
            name,
            email,
            phone,
            role,
            password:hashedPassword,
        });
        
        res.status(201).json({ message: "user is created", user });
    } catch (err) {
        res.status(500).json({ message: "server side error " });
    }
}

const getAllStaff = async (req, res) => {
    try {
        const role = req.user.role;
        if(role!=="owner"){
            res.status(401).json({message:"Unauthorize token"})
        }
        const user = await StaffSchema.find({}).select('-password');
        if(!user){
            res.status(401).json({message:"invalid credential"})
        }
        res.status(200).json(user);
    } catch (err) {
        res.status(500).json({ message: "server side error" })
    }
}
const getOneStaff = async (req, res) => {
    try {
        const role = req.user.role;
        if(role!=="owner"){
            res.status(401).json({message:"Unauthorize token"})
        }
        const { id } = req.params;
        const user = await StaffSchema.findById(id).select('-password');
        if (!user) {
            return res.status(404).json({ message: "user not exist" });
        }
            res.status(200).json(user);
        
    } catch (err) {
        res.status(500).json({ message: "server side error" });
    }
}

module.exports = { registerStaff, getAllStaff, getOneStaff }