const express = require("express");

const router = express.Router();
const {registerStaff , getAllStaff ,getOneStaff} = require("../controllers/staff.controller");
const { authJWTstaff } = require("../middleware/authVerify");

router.post("/",registerStaff);
router.get("/",authJWTstaff,getAllStaff);
router.get("/:id",getOneStaff);

module.exports = router;