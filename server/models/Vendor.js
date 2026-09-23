import mongoose from "mongoose";

const vendorSchema = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    companyName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true, index: true },
    email: { type: String, trim: true, default: "" },
    city: { type: String, trim: true, default: "All India" },
    fleetSize: { type: Number, default: 5 },
    isWhitelisted: { type: Boolean, default: true },
    rating: { type: Number, default: 4.8, min: 1, max: 5 },
    notes: { type: String, default: "" }
}, { timestamps: true });

vendorSchema.index({ companyName: 1, phone: 1 });
vendorSchema.index({ isWhitelisted: 1 });

const Vendor = mongoose.model("Vendor", vendorSchema);
export default Vendor;
