import mongoose from "mongoose";
import crypto from "crypto";

const enquirySchema = new mongoose.Schema({
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, default: "" },
    subject: { type: String, required: true },
    message: { type: String, required: true },
    serviceType: { type: String, default: "general" },
    status: {
        type: String,
        enum: ["new", "in_review", "contacted", "estimate_sent", "converted", "resolved"],
        default: "new"
    },
    adminNotes: { type: String, default: "" },

    // Lead -> Estimate -> Payment -> Booking workflow
    estimateToken: { type: String, default: () => crypto.randomBytes(16).toString("hex"), unique: true },
    estimate: {
        amount: { type: Number, default: 0 },
        description: { type: String, default: "" },
        car: { type: mongoose.Schema.Types.ObjectId, ref: "Car", default: null },
        serviceType: { type: String, default: "" },
        pickupDate: { type: Date, default: null },
        returnDate: { type: Date, default: null },
        pickupLocation: { type: String, default: "" },
        dropLocation: { type: String, default: "" },
        status: {
            type: String,
            enum: ["none", "sent", "paid"],
            default: "none"
        },
        sentAt: { type: Date, default: null },
        razorpayOrderId: { type: String, default: "" }
    },
    convertedBookingId: { type: mongoose.Schema.Types.ObjectId, ref: "Booking", default: null }
}, { timestamps: true });

const Enquiry = mongoose.model("Enquiry", enquirySchema);

export default Enquiry;
