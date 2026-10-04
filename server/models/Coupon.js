import mongoose from "mongoose";

const couponSchema = new mongoose.Schema({
    code: { type: String, required: true, unique: true, uppercase: true, trim: true },
    // Capped at 10%: founder's rule is discounts of 5%, 8% or 10% only, nothing higher
    discountPercentage: { type: Number, required: true, min: 1, max: 10 },
    maxDiscount: { type: Number, default: 1000 },
    minBookingAmount: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
    description: { type: String, default: "" },
    expiresAt: { type: Date },
    // Only coupons marked public (with an end date) are announced, with a countdown, on the homepage
    isPublic: { type: Boolean, default: false }
}, { timestamps: true });

const Coupon = mongoose.model("Coupon", couponSchema);

export default Coupon;
