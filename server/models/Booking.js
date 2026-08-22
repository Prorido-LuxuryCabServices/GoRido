import mongoose from "mongoose";
const { ObjectId } = mongoose.Schema.Types;

const bookingSchema = new mongoose.Schema({
    car: { type: ObjectId, ref: "Car", required: true },
    user: { type: ObjectId, ref: "User", required: true },
    owner: { type: ObjectId, ref: "User", required: true },
    serviceType: {
        type: String,
        enum: ["outstation_oneway", "outstation_roundtrip", "local_hourly", "airport_transfer", "daily_rental", "corporate", "wedding"],
        default: "daily_rental"
    },
    pickupLocation: { type: String, required: true },
    dropLocation: { type: String, default: "" },
    pickupDate: { type: Date, required: true },
    returnDate: { type: Date, required: true },
    pickupTime: { type: String, default: "10:00 AM" },
    passengerCount: { type: Number, default: 1 },
    customerName: { type: String, default: "" },
    customerPhone: { type: String, default: "" },
    customerEmail: { type: String, default: "" },
    additionalRequirements: { type: String, default: "" },
    distanceKm: { type: Number, default: 0 },
    packageHours: { type: Number, default: 0 },
    basePrice: { type: Number, default: 0 },
    extraKmRate: { type: Number, default: 0 },
    driverAllowance: { type: Number, default: 0 },
    taxAmount: { type: Number, default: 0 },
    discountAmount: { type: Number, default: 0 },
    couponCode: { type: String, default: "" },
    price: { type: Number, required: true },
    status: {
        type: String,
        enum: ["pending", "confirmed", "completed", "cancelled"],
        default: "pending"
    },
    paymentStatus: {
        type: String,
        enum: ["pending", "paid", "failed", "refunded"],
        default: "pending"
    },
    paymentMethod: {
        type: String,
        enum: ["razorpay", "pay_on_pickup", "offline"],
        default: "pay_on_pickup"
    },
    razorpayOrderId: { type: String, default: "" },
    razorpayPaymentId: { type: String, default: "" },
    razorpaySignature: { type: String, default: "" },
    cancellationReason: { type: String, default: "" }
}, { timestamps: true });

const Booking = mongoose.model('Booking', bookingSchema);

export default Booking;