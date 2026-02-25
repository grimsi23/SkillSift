const express = require("express");
const router = express.Router();

const {login, signup,sendotp} = require("../controllers/authController")
const {resetPasswordToken, resetPassword} = require("../controllers/resetPassword");
const { getDashboard } = require("../controllers/userController");

const {auth} = require("../middleware/auth");

router.post("/login", login);
router.post("/signup", signup);
router.post("/sendotp", sendotp);
router.post("/reset-password-token", resetPasswordToken)
router.post("/reset-password", resetPassword)
router.get("/dashboard",auth, getDashboard)

module.exports = router