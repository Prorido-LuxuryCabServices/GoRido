import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phone: { type: String, default: "" },
    address: { type: String, default: "" },
    role: { type: String, enum: ["owner", "user", "admin"], default: 'user' },
    image: { type: String, default: '' },
    resetOtp: { type: String, default: "" },
    resetOtpExpiry: { type: Date, default: null },
    resetOtpAttempts: { type: Number, default: 0 },
    isWhitelisted: { type: Boolean, default: false },

    // Loyalty & Referral System
    loyaltyPoints: { type: Number, default: 100 }, // 100 welcome bonus points
    loyaltyTier: { type: String, enum: ["Bronze", "Silver", "Gold", "Platinum"], default: "Bronze" },
    referralCode: { type: String, default: "" },
    referredBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", default: null },

    // Public Profile Settings
    isPublicProfile: { type: Boolean, default: true },
    bio: { type: String, default: "" }
}, { timestamps: true });

// Auto-generate referral code on save if not present
userSchema.pre("save", function (next) {
    if (!this.referralCode) {
        this.referralCode = (this.name?.replace(/[^a-zA-Z]/g, "").slice(0, 4).toUpperCase() || "RIDE") + Math.floor(1000 + Math.random() * 9000);
    }
    next();
});

const User = mongoose.model('User', userSchema);

export default User;
