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
    // Page the form was sent from (e.g. /contact, /business-enquiry), shown in the admin panel
    sourcePage: { type: String, default: "" },
    // Id of the matching record in the client CRM (set by services/crmSync.js)
    crmRecordId: { type: String, default: "" },
    status: {
        type: String,
        enum: ["new", "in_review", "contacted", "estimate_sent", "converted", "resolved"],
        default: "new"
    },
    adminNotes: { type: String, default: "" },

    // Lead-to-Estimate Workflow Fields (ADM-05)
    estimateToken: { type: String, default: () => crypto.randomBytes(16).toString("hex") },
    estimateAmount: { type: Number, default: 0 },
    estimateDetails: { type: mongoose.Schema.Types.Mixed, default: "" },
    estimateStatus: {
        type: String,
        enum: ["none", "draft", "sent", "accepted", "paid", "expired"],
        default: "none"
    },
    estimateSentAt: { type: Date, default: null },
    estimatePaidAt: { type: Date, default: null },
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
    convertedBookingId: { type: mongoose.Schema.Types.ObjectId, ref: "Booking", default: null },
    assignedDriver: { type: String, default: "" },
    assignedVendor: { type: String, default: "" }
}, { timestamps: true });

const Enquiry = mongoose.model("Enquiry", enquirySchema);

export default Enquiry;
