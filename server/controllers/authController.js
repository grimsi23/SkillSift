const User = require("../models/User")
const OTP = require("../models/OTP")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const otpGenerator = require("otp-generator")
const otpTemplate = require("../mail/templates/emailVerificationTemplate");
const mailSender = require("../utils/mailSender")

require("dotenv").config();

exports.signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(403).send({
                success: false,
                message: "All fields are required",
            })
        }
        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return res.send(400).json({
                success: false,
                message: "User already exists. Please sign in to continue.",
            })
        }
        const reponse = await OTP.find({ email }).sort({ createdAt: -1 }).limit(1);
        if (response.length === 0 || otp !== response[0].otp) {
            return res.status(400).json({
                success: false,
                message: "The OTP is not valid",
            })
        }
        const hashedPassword = bcrypt.hash(password, 10);

        const user = await User.create({ name, emaid, password: hashedPassword });
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
        res.status(201).json({
            success: true,
            message: "User created", token, user
        });

    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
}

exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = User.findOne({ email });
        if (!user) return res.status(400).json({ message: "Invalid credentials" });

        if (await bcrypt.compare(password, user.password)) {
            const token = jwt.sign(
                { email: user.email, id: user._id }, process.env.JWT_SECRET, { expiresIn: "24h", }
            )
            user.token = token
            user.password = undefined
            const options = {
                expires: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
                httpOnly: true,
                sameSite: "None",
                secure: true,
            }
            res.cookie("token", token, options).status(200).json({
                success: true,
                token,
                user,
                message: `User Login Success`,
            })
        } else {
            return res.status(401).json({
                success: false,
                message: `Password is incorrect`,
            })
        }

    } catch (err) {
        res.status(500).json({ success: false, message: "Login Failure Please Try Again" });
    }
}

exports.sendotp = async (req, res) => {
    try {
        const { email } = req.body;
        const checkUserPresent = await User.findOne({ email });
        if (checkUserPresent) {
            return res.status(401).json({
                success: false,
                message: `User is Already Registered`,
            })
        }
        var otp = otpGenerator.generate(6, { upperCaseAlphabets: false, lowerCaseAlphabets: false, specialChars: false });
        let result = await OTP.findOne({ otp });
        while (result) {
            otp = otpGenerator.generate(6, { upperCaseAlphabets: false, lowerCaseAlphabets: false, specialChars: false });
            result = await OTP.findOne({ otp });
        }

        const otpPayload = { email, otp, expiresAt: Date.now() + 5 * 60 * 1000 }; // 5 minutes expiry
        const otpBody = await OTP.create(otpPayload);

        const htmlBody = otpTemplate(otp);
        await mailSender(email, "Your OTP Code", htmlBody);

        res.status(200).json({
            success: true,
            message: "OTP Sent Successfully"
        });
    } catch (error) {
        console.error("❌ sendotp error:", error);
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: error.message,
        });
    }
}