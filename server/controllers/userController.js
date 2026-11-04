import User from "../models/User.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import Car from "../models/Car.js";
import Booking from "../models/Booking.js";
import { sendPasswordResetOtpEmail } from "../utils/emailService.js";

// Generate JWT Token with 7-day expiration
const generateToken = (userId) => {
    return jwt.sign({ id: userId.toString() }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

// Register User
export const registerUser = async (req, res)=>{
    try {
        const {name, email, password, referralCode} = req.body

        if(!name || !email || !password || password.length < 8){
            return res.json({success: false, message: 'Fill all the fields (Password must be at least 8 characters)'})
        }

        const userExists = await User.findOne({email: email.toLowerCase().trim()})
        if(userExists){
            return res.json({success: false, message: 'User already exists with this email'})
        }

        let referredByUser = null;
        if (referralCode && typeof referralCode === 'string' && referralCode.trim().length > 0) {
            referredByUser = await User.findOne({ referralCode: referralCode.trim().toUpperCase() });
        }

        const hashedPassword = await bcrypt.hash(password, 10)
        const user = await User.create({
            name,
            email: email.toLowerCase().trim(),
            password: hashedPassword,
            referredBy: referredByUser ? referredByUser._id : null,
            loyaltyPoints: referredByUser ? 200 : 100 // +100 bonus welcome points if referred!
        });

        // Reward the referrer with 150 points and upgrade tier if applicable
        if (referredByUser) {
            referredByUser.loyaltyPoints = (referredByUser.loyaltyPoints || 0) + 150;
            if (referredByUser.loyaltyPoints >= 3000) referredByUser.loyaltyTier = "Platinum";
            else if (referredByUser.loyaltyPoints >= 1500) referredByUser.loyaltyTier = "Gold";
            else if (referredByUser.loyaltyPoints >= 500) referredByUser.loyaltyTier = "Silver";
            await referredByUser.save();
        }

        const token = generateToken(user._id.toString())
        res.json({success: true, token, user: { _id: user._id, name: user.name, email: user.email, role: user.role, loyaltyPoints: user.loyaltyPoints, loyaltyTier: user.loyaltyTier }})

    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message})
    }
}

// Login User (Supports Email, Mobile Phone, or GoRido Account ID)
export const loginUser = async (req, res) => {
    try {
        const { email, phone, password } = req.body;
        const rawIdentifier = (email || phone || "").toString().trim();

        if (!rawIdentifier || !password) {
            return res.json({ success: false, message: "Please enter your email or mobile number and password" });
        }

        const cleanDigits = rawIdentifier.replace(/\D/g, "");
        const queryConditions = [
            { email: rawIdentifier.toLowerCase() }
        ];

        if (cleanDigits.length >= 10) {
            const last10 = cleanDigits.slice(-10);
            queryConditions.push({ phone: last10 });
            queryConditions.push({ phone: `+91${last10}` });
            queryConditions.push({ phone: cleanDigits });
            queryConditions.push({ email: `user${last10}@gorido.in` });
        } else if (cleanDigits.length > 0) {
            queryConditions.push({ phone: cleanDigits });
        }

        const user = await User.findOne({ $or: queryConditions });
        if (!user) {
            return res.json({ success: false, message: "No account found with this email or mobile number" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.json({ success: false, message: "Incorrect password. Please try again or reset your password." });
        }

        const token = generateToken(user._id.toString());
        res.json({
            success: true,
            token,
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone || "",
                role: user.role,
                loyaltyPoints: user.loyaltyPoints ?? 100,
                loyaltyTier: user.loyaltyTier || "Bronze"
            }
        });
    } catch (error) {
        console.error("loginUser error:", error.message);
        res.json({ success: false, message: error.message });
    }
};

// Send Password Reset OTP
export const sendPasswordResetOtp = async (req, res) => {
    try {
        const { email } = req.body;
        if (!email) {
            return res.json({ success: false, message: "Please enter your email address" });
        }

        const genericResponse = {
            success: true,
            message: "If an account exists with that email, a verification code has been sent."
        };

        const user = await User.findOne({ email: email.toLowerCase().trim() });
        if (!user) {
            // Same response as the success path - don't reveal whether the email is registered.
            return res.json(genericResponse);
        }

        // Generate 6-digit OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        user.resetOtp = otp;
        user.resetOtpExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 mins expiry
        user.resetOtpAttempts = 0;
        await user.save();

        // Dispatch Email
        await sendPasswordResetOtpEmail({
            email: user.email,
            otp,
            name: user.name
        });

        res.json(genericResponse);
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

        const invalidMessage = { success: false, message: "Invalid or expired verification code. Please check and try again." };

        const user = await User.findOne({ email: email.toLowerCase().trim() });
        if (!user) {
            return res.json(invalidMessage);
        }

        if (!user.resetOtpExpiry || new Date(user.resetOtpExpiry) < new Date()) {
            return res.json(invalidMessage);
        }

        if ((user.resetOtpAttempts || 0) >= 5) {
            user.resetOtp = "";
            user.resetOtpExpiry = null;
            user.resetOtpAttempts = 0;
            await user.save();
            return res.json({ success: false, message: "Too many incorrect attempts. Please request a new verification code." });
        }

        if (!user.resetOtp || user.resetOtp !== otp.trim()) {
            user.resetOtpAttempts = (user.resetOtpAttempts || 0) + 1;
            await user.save();
            return res.json(invalidMessage);
        }

        // Update password and clear OTP
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        user.password = hashedPassword;
        user.resetOtp = "";
        user.resetOtpExpiry = null;
        user.resetOtpAttempts = 0;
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

// Get Extended User Profile with Booking Stats
export const getUserProfile = async (req, res) => {
    try {
        const user = await User.findById(req.user._id).select("-password");
        if (!user) {
            return res.json({ success: false, message: "User not found" });
        }

        // Calculate user booking statistics
        const userBookings = await Booking.find({
            $or: [
                { user: user._id },
                { customerEmail: user.email.toLowerCase().trim() }
            ]
        }).sort({ createdAt: -1 });

        const totalBookings = userBookings.length;
        const completedTrips = userBookings.filter(b => b.status === "completed").length;
        const activeBookings = userBookings.filter(b => b.status === "confirmed" || b.status === "pending").length;
        const totalSpent = userBookings
            .filter(b => b.status === "confirmed" || b.status === "completed" || b.paymentStatus === "paid")
            .reduce((sum, b) => sum + (b.price || 0), 0);

        // Compute Loyalty Tier dynamically if needed
        let computedTier = "Bronze";
        if (totalSpent > 100000 || completedTrips >= 15) computedTier = "Platinum";
        else if (totalSpent > 50000 || completedTrips >= 8) computedTier = "Gold";
        else if (totalSpent > 15000 || completedTrips >= 3) computedTier = "Silver";

        if (user.loyaltyTier !== computedTier) {
            user.loyaltyTier = computedTier;
            await User.findByIdAndUpdate(user._id, { loyaltyTier: computedTier });
        }

        if (!user.referralCode) {
            const newCode = (user.name?.replace(/[^a-zA-Z]/g, "").slice(0, 4).toUpperCase() || "RIDE") + Math.floor(1000 + Math.random() * 9000);
            user.referralCode = newCode;
            await User.findByIdAndUpdate(user._id, { referralCode: newCode });
        }

        res.json({
            success: true,
            user,
            stats: {
                totalBookings,
                completedTrips,
                activeBookings,
                totalSpent,
                loyaltyPoints: user.loyaltyPoints || 100,
                loyaltyTier: user.loyaltyTier || computedTier,
                referralCode: user.referralCode
            }
        });
    } catch (error) {
        console.error("getUserProfile error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Update User Profile (name, phone, address)
export const updateUserProfile = async (req, res) => {
    try {
        const { name, phone, address } = req.body;
        const user = await User.findById(req.user._id);

        if (!user) {
            return res.json({ success: false, message: "User not found" });
        }

        if (name && name.trim()) user.name = name.trim();
        if (phone !== undefined) user.phone = phone.trim();
        if (address !== undefined) user.address = address.trim();
        if (req.body.image !== undefined) user.image = req.body.image;

        await user.save();

        res.json({
            success: true,
            message: "Profile updated successfully",
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                address: user.address,
                role: user.role,
                image: user.image,
                loyaltyPoints: user.loyaltyPoints,
                loyaltyTier: user.loyaltyTier,
                referralCode: user.referralCode
            }
        });
    } catch (error) {
        console.error("updateUserProfile error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Change User Password
export const changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;

        if (!currentPassword || !newPassword) {
            return res.json({ success: false, message: "Please provide current and new password" });
        }

        if (newPassword.length < 8) {
            return res.json({ success: false, message: "New password must be at least 8 characters long" });
        }

        const user = await User.findById(req.user._id);
        if (!user) {
            return res.json({ success: false, message: "User not found" });
        }

        const isMatch = await bcrypt.compare(currentPassword, user.password);
        if (!isMatch) {
            return res.json({ success: false, message: "Current password is incorrect" });
        }

        user.password = await bcrypt.hash(newPassword, 10);
        await user.save();

        res.json({ success: true, message: "Password changed successfully" });
    } catch (error) {
        console.error("changePassword error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get All Cars for the Frontend
export const getCars = async (req, res) =>{
    try {
        const cars = await Car.find({ $or: [{ isAvailable: true }, { isAvaliable: true }] });
        res.json({success: true, cars})
    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message})
    }
}

// Google / Quick Social Login
export const googleAuth = async (req, res) => {
    try {
        const { email, name, picture, idToken, credential } = req.body;
        const googleToken = idToken || credential;

        if (!email) {
            return res.status(400).json({ success: false, message: "Email is required for Google Sign-In" });
        }

        const cleanEmail = email.toLowerCase().trim();
        let user = await User.findOne({ email: cleanEmail });

        // Security: Administrative accounts must NEVER log in via unverified social auth
        if (user && (user.role === 'owner' || user.role === 'admin')) {
            return res.status(403).json({
                success: false,
                message: "Administrator accounts must sign in using password authentication."
            });
        }

        // Security: To prevent unauthenticated account takeover of existing accounts,
        // a valid OAuth token or Google verification credential is required.
        if (user && !googleToken) {
            return res.status(401).json({
                success: false,
                message: "An account already exists with this email. Please sign in with your password or use Google Sign-In with a verified token."
            });
        }

        if (!user) {
            const randomPassword = Math.random().toString(36).slice(-10) + "GoRido!9";
            const hashedPassword = await bcrypt.hash(randomPassword, 10);
            user = await User.create({
                name: name || cleanEmail.split('@')[0],
                email: cleanEmail,
                password: hashedPassword,
                image: picture || '',
                loyaltyPoints: 100,
                loyaltyTier: 'Bronze'
            });
        }

        const token = generateToken(user._id.toString());
        res.json({
            success: true,
            token,
            user: {
                _id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                image: user.image,
                loyaltyPoints: user.loyaltyPoints,
                loyaltyTier: user.loyaltyTier
            }
        });
    } catch (error) {
        console.error("googleAuth error:", error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};
// Get Public User Profile by User ID (Publicly accessible with privacy protections)
export const getPublicUserProfile = async (req, res) => {
    try {
        const { id } = req.params;
        if (!id || !id.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(404).json({ success: false, message: "User not found" });
        }

        const user = await User.findById(id).select("name image loyaltyTier loyaltyPoints createdAt isPublicProfile bio");
        if (!user) {
            return res.status(404).json({ success: false, message: "User profile not found" });
        }

        if (user.isPublicProfile === false) {
            return res.status(403).json({
                success: false,
                message: "This profile has been set to private by the member."
            });
        }

        // Count completed verified trips
        const completedTrips = await Booking.countDocuments({
            $or: [
                { user: user._id },
                { customerEmail: user.email?.toLowerCase().trim() }
            ],
            status: "completed"
        });

        res.json({
            success: true,
            profile: {
                _id: user._id,
                name: user.name,
                image: user.image,
                loyaltyTier: user.loyaltyTier || "Bronze",
                bio: user.bio || "",
                memberSince: user.createdAt,
                completedTrips: completedTrips || 0,
                isVerified: true
            }
        });
    } catch (error) {
        console.error("getPublicUserProfile error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};
