const express = require("express");
const router = express.Router();

const {
    capturePayment, verifyPayment
} = require("../controllers/payments");

const {auth} = require("../middleware/auth");

router.post("/capture",auth,capturePayment);
router.post("/verify",auth,verifyPayment);
router.post("/sendPaymentSuccessEmail",auth,sendPaymentSuccessEmail)

module.exports = router;