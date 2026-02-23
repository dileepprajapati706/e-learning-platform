const express = require("express");
const { registerLearner, getAllLearner, getOneLearner } = require("../controllers/learner.controller");
const { authJWTstaff } = require("../middleware/authVerify");

const router = express.Router();

router.post("/",registerLearner);
router.get("/",authJWTstaff,getAllLearner);
router.get("/:id",authJWTstaff,getOneLearner);

module.exports = router;