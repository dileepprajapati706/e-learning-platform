const express = require("express");
const connectDB = require("./config/db");
const { authJWTlearner } = require("./middleware/authVerify");

const app = express();
const PORT = 5000;

app.use(express.json());

app.use("/api/staff",require("./routes/staff.route"));
app.use("/api/login",require("./routes/auth.route"));
app.use("/api/learner",require("./routes/learner.route"));
app.use("/api/course",require("./routes/course.route"));
app.get("/",authJWTlearner,(req,res)=>{
    res.send("hello");
})

app.listen(PORT,async()=>{
    console.log(`server Running PORT :${PORT}`);
    connectDB();
})