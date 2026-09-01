import User from "../models/User.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import Car from "../models/Car.js";
import { sendPasswordResetOtpEmail } from "../utils/emailService.js";

// Generate JWT Token
const generateToken = (userId)=>{
    const payload = userId;
    return jwt.sign(payload, process.env.JWT_SECRET)
}

// Register User
export const registerUser = async (req, res)=>{
    try {
        const {name, email, password} = req.body

        if(!name || !email || !password || password.length < 8){
            return res.json({success: false, message: 'Fill all the fields (Password must be at least 8 characters)'})
        }

        const userExists = await User.findOne({email: email.toLowerCase().trim()})
        if(userExists){
            return res.json({success: false, message: 'User already exists with this email'})
        }

        const hashedPassword = await bcrypt.hash(password, 10)
        const user = await User.create({name, email: email.toLowerCase().trim(), password: hashedPassword})
        const token = generateToken(user._id.toString())
        res.json({success: true, token, user: { _id: user._id, name: user.name, email: user.email, role: user.role }})

    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message})
    }
}

// Login User 
export const loginUser = async (req, res)=>{
    try {
        const {email, password} = req.body
        const user = await User.findOne({email: email.toLowerCase().trim()})
        if(!user){
            return res.json({success: false, message: "No account found with this email" })
        }
        const isMatch = await bcrypt.compare(password, user.password)
        if(!isMatch){
            return res.json({success: false, message: "Invalid email or password" })
        }
        const token = generateToken(user._id.toString())
        res.json({success: true, token, user: { _id: user._id, name: user.name, email: user.email, role: user.role }})
    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message})
    }
}

// Send Password Reset OTP
export const sendPasswordResetOtp = async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) {
            return res.json({ success: false, message: "Please enter your email address" });
        }

        const user = await User.findOne({ email: email.toLowerCase().trim() });
        if (!user) {
            return res.json({ success: false, message: "No GoRido account found with this email" });
        }

        // Generate 6-digit OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        user.resetOtp = otp;
        user.resetOtpExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 mins expiry
        await user.save();

        // Dispatch Email
        await sendPasswordResetOtpEmail({
            email: user.email,
            otp,
            name: user.name
        });

        res.json({
            success: true,
            message: `A 6-digit verification code has been sent to ${user.email}`
        });
    } catch (error) {
        console.error("Forgot password OTP error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Reset Password with OTP
export const resetPasswordWithOtp = async (req, res) => {
    try {
        const { email, otp, newPassword } = req.body;

        if (!email || !otp || !newPassword) {
            return res.json({ success: false, message: "Please fill in all fields" });
        }

        if (newPassword.length < 8) {
            return res.json({ success: false, message: "Password must be at least 8 characters" });
        }

        const user = await User.findOne({ email: email.toLowerCase().trim() });
        if (!user) {
            return res.json({ success: false, message: "User not found" });
        }

        if (!user.resetOtp || user.resetOtp !== otp.trim()) {
            return res.json({ success: false, message: "Invalid verification code. Please check and try again." });
        }

        if (!user.resetOtpExpiry || new Date(user.resetOtpExpiry) < new Date()) {
            return res.json({ success: false, message: "Verification code has expired. Please request a new one." });
        }

        // Update password and clear OTP
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        user.password = hashedPassword;
        user.resetOtp = "";
        user.resetOtpExpiry = null;
        await user.save();

        const token = generateToken(user._id.toString());

        res.json({
            success: true,
            message: "Password reset successful! You are now logged in.",
            token,
            user: { _id: user._id, name: user.name, email: user.email, role: user.role }
        });
    } catch (error) {
        console.error("Reset password error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get User data using Token (JWT)
export const getUserData = async (req, res) =>{
    try {
        const {user} = req;
        res.json({success: true, user})
    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message})
    }
}

// Get All Cars for the Frontend
export const getCars = async (req, res) =>{
    try {
        const cars = await Car.find({isAvaliable: true})
        res.json({success: true, cars})
    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message})
    }
}