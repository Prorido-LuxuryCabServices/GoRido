import mongoose from "mongoose";

const serviceSchema = new mongoose.Schema({
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    serviceType: {
        type: String,
        required: true,
        enum: ["outstation_oneway", "outstation_roundtrip", "local_hourly", "airport_transfer", "daily_rental", "corporate", "wedding"]
    },
    tagline: { type: String, default: "" },
    description: { type: String, required: true },
    features: [{ type: String }],
    startingPrice: { type: Number, required: true },
    pricingUnit: { type: String, default: "per km" },
    icon: { type: String, default: "" },
    image: { type: String, default: "" },
    isActive: { type: Boolean, default: true },
    order: { type: Number, default: 0 }
}, { timestamps: true });

const Service = mongoose.model("Service", serviceSchema);

export default Service;
