import mongoose from "mongoose";

const couponSchema = new mongoose.Schema({
    code: { type: String, required: true, unique: true, uppercase: true, trim: true },
    discountPercentage: { type: Number, required: true, min: 1, max: 100 },
    maxDiscount: { type: Number, default: 1000 },
    minBookingAmount: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
    description: { type: String, default: "" },
    expiresAt: { type: Date }
}, { timestamps: true });

const Coupon = mongoose.model("Coupon", couponSchema);

export default Coupon;
