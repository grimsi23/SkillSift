const { instance } = require("../config/razorpay");
const crypto = require("crypto");
const User = require("../models/User");
const mailSender = require("../utils/mailSender");

// PLAN PRICES
const PLAN_PRICES = {
    PRO: 99,          // ₹99 per month
    ENTERPRISE: 199,  // ₹199 per month
};

exports.capturePayment = async (req, res) => {
    const { plan } = req.body;
    const userId = req.user.id;

    if (!plan || !PLAN_PRICES[plan]) {
        return res.status(400).json({
            success: false,
            message: "Invalid plan selected",
        });
    }
    const amount = PLAN_PRICES[plan];

    const options = {
        amount: amount * 100,
        currency: "INR",
        receipt: `receipt_${Date.now()}`,
    };

    try {
        const order = await instance.orders.create(options);
        await User.findByIdAndUpdate(userId, {
            razorpayOrderId: order.id,
        });
        res.status(200).json({
            success: true,
            order,
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Could not initiate order",
        });
    }
}

exports.verifyPayment = async (req, res) => {

    try {
        const {
            razorpay_order_id,
            razorpay_payment_id,
            razorpay_signature,
            plan
        } = req.body;

        const userId = req.user.id;

        if (!razorpay_order_id ||
            !razorpay_payment_id ||
            !razorpay_signature ||
            !plan) {
            return res.status(400).json({
                success: false,
                message: "Payment verification failed",
            });
        }

        const body = razorpay_order_id + '|' + razorpay_payment_id;
        const expectedSignature = crypto.createHmac("sha256", process.env.RAZORPAY_SECRET)
            .update(body.toString()).digest("hex");

        if (expectedSignature !== razorpay_signature) {
            return res.status(400).json({
                success: false,
                message: "Signature mismatch",
            });
        }

        await User.findByIdAndUpdate(userId, {
            subscription: plan,
            razorpayPaymentId: razorpay_payment_id,
        });
        // Call email function
        await sendPaymentSuccessEmail(userId, orderId, paymentId, amount, plan);
        res.status(200).json({
            success: true,
            message: "Payment verified & subscription activated",
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Subscription update failed",
        });
    }
}

// Send Payment Success Email
exports.sendPaymentSuccessEmail = async (req, res) => {
    try {
        const { orderId, paymentId, amount, plan } = req.body;
        const userId = req.user.id;

        if (!orderId || !paymentId || !amount || !plan) {
            return res.status(400).json({
                success: false,
                message: "Please provide all the details",
            });
        }
        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found",
            });
        }
        const emailBody = `
      <h2>Payment Successful 🎉</h2>
      <p>Hello ${user.firstName},</p>
      <p>Thank you for upgrading to <strong>${plan}</strong> plan on SkillSift.</p>
      <p><strong>Amount Paid:</strong> ₹${amount / 100}</p>
      <p><strong>Order ID:</strong> ${orderId}</p>
      <p><strong>Payment ID:</strong> ${paymentId}</p>
      <br/>
      <p>You can now enjoy your premium features.</p>
      <p>— Team SkillSift</p>
    `;

        await mailSender(
            user.email,
            "SkillSift Payment Confirmation",
            paymentSuccessEmail(
                `${user.firstName}`,
                amount / 100,
                razorpay_order_id,
                razorpay_payment_id,
                plan
            )
        );
        return res.status(200).json({
            success: true,
            message: "Payment success email sent",
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Could not send payment email",
        });
    }
}