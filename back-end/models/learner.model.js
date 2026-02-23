const mongoose = require("mongoose");

const Learner = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    phone:{
        type:String,
        required:true,
    },
    password:{
        type:String,
        required:true
    },
    studentType:{
        type:String,
    },
    branch:{
        type:String,
    },
},{timestamps:true})

module.exports = mongoose.model("learner",Learner);