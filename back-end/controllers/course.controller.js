const CourseSchema = require("../models/course.model");

const createCourse = async (req, res) => {
    try {
        const { title, description, duration, mode, price, bannerUrl } = req.body;
        const user = req.user;

        if (!title || !mode) {
            return res.status(400).json({ message: "invalid credantial" })
        }
        if (mode === "FREE" && price > 0) {
            return res.status(400).json({ message: "invalid credantial" });
        }
        if (mode === "PAID" && (!price || price <= 0)) {
            return res.status(400).json({
                success: false,
                message: "Paid course must have valid price",
            });
        }
        console.log("okay")
        const course = await CourseSchema.create({
            title,
            description,
            duration,
            mode,
            price,
            bannerUrl,
            // createdBy:user._id,
        })
        console.log("okkkk")
        res.status(201).json({message:"success",course})
    }catch(err){
        res.status(500).json({message:"internal server Error "})
    }
}

module.exports = {createCourse}