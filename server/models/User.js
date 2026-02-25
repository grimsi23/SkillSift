const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: {type: String, required: true},
    email: {type: String, required: true, unique: true},
    password: {type: String, required: true},
    subscription: { type: String, enum: ["FREE", "PRO", "ENTERPRISE"],default: "FREE" },
    razorpayOrderId: String,
    razorpayPaymentId: String,
})

module.exports = mongoose.model('User',userSchema);