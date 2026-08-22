import mongoose from "mongoose";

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
        enum: ["new", "in_review", "contacted", "resolved"],
        default: "new"
    },
    adminNotes: { type: String, default: "" }
}, { timestamps: true });

const Enquiry = mongoose.model("Enquiry", enquirySchema);

export default Enquiry;
