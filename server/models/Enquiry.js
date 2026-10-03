import mongoose from "mongoose";
import crypto from "crypto";

const enquirySchema = new mongoose.Schema({
    firstName: { type: String, required: true },
    // Leads added by hand (a phone call, a WhatsApp message) often have no last name, email or subject
    lastName: { type: String, default: "" },
    email: { type: String, default: "" },
    phone: { type: String, default: "" },
    subject: { type: String, default: "Enquiry" },
    message: { type: String, default: "" },
    serviceType: { type: String, default: "general" },
    // Page the form was sent from (e.g. /contact, /business-enquiry), shown in the admin panel
    sourcePage: { type: String, default: "" },
    // Id of the matching record in the client CRM (set by services/crmSync.js)
    crmRecordId: { type: String, default: "" },
    status: {
        type: String,
        enum: ["new", "in_review", "contacted", "estimate_sent", "converted", "resolved", "lost"],
        default: "new"
    },

    // ---- Built-in CRM fields (see services/crmCore.js and controllers/crmController.js) ----
    // Where the lead came from: the website forms, or entered by staff for other channels
    source: {
        type: String,
        enum: ["website", "whatsapp", "email", "phone", "walk_in", "referral", "other"],
        default: "website"
    },
    assignedTo: { type: String, default: "" },
    priority: { type: String, enum: ["low", "normal", "high"], default: "normal" },
    followUpAt: { type: Date, default: null },
    followUpNote: { type: String, default: "" },
    expectedValue: { type: Number, default: 0 },
    tags: { type: [String], default: [] },
    lostReason: { type: String, default: "" },
    // Trip requirements captured from the lead; used to price the estimate and create the booking
    trip: {
        serviceType: { type: String, default: "" },
        pickupLocation: { type: String, default: "" },
        dropLocation: { type: String, default: "" },
        pickupDate: { type: Date, default: null },
        returnDate: { type: Date, default: null },
        pickupTime: { type: String, default: "" },
        dropTime: { type: String, default: "" },
        passengers: { type: Number, default: 0 },
        distanceKm: { type: Number, default: 0 },
        carId: { type: mongoose.Schema.Types.ObjectId, ref: "Car", default: null }
    },
    // Everything that happened to this lead, newest last
    activities: [
        {
            type: { type: String, enum: ["created", "note", "call", "whatsapp", "email", "stage", "estimate", "payment", "assignment", "follow_up", "booking"], default: "note" },
            text: { type: String, default: "" },
            by: { type: String, default: "" },
            at: { type: Date, default: Date.now }
        }
    ],
    lastActivityAt: { type: Date, default: Date.now },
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

enquirySchema.index({ status: 1, createdAt: -1 });
enquirySchema.index({ phone: 1 });
enquirySchema.index({ followUpAt: 1 });

const Enquiry = mongoose.model("Enquiry", enquirySchema);

export default Enquiry;
