const express = require("express");
const router = express.Router();
const {auth, authLearner} = require("../controllers/auth.controller");

router.post("/",auth);

module.exports = router;