const { default: mongoose } = require("mongoose");
const mongose = require("mongoose");

const CourseSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String
    },
    duration:{
        type:String
    },
    mode:{
        type:String,
        enum:["PAID","FREE"],
        required:true
    },
    price:{
        type:Number,
        default:0
    },
    bannerUrl:{
        type:String,
    },
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"staffDetails",
        required:true,
    }
},{timestamps:true})

module.exports = mongoose.model("course",CourseSchema);