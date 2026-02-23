const mongoose = require("mongoose");
const url = "mongodb://localhost:27017/e-learing";

const connectDB = async()=>{
    await mongoose.connect(url);
    console.log("mongoDB Running .....");
}

module.exports = connectDB;
