import mongoose from "mongoose";

const pricingRuleSchema = new mongoose.Schema({
    serviceType: {
        type: String,
        required: true,
        enum: ["outstation_oneway", "outstation_roundtrip", "local_hourly", "airport_transfer", "daily_rental"]
    },
    vehicleCategory: {
        type: String,
        required: true,
        enum: ["Sedan", "SUV", "Luxury", "Hatchback", "Tempo", "All"],
        default: "All"
    },
    title: { type: String, required: true },
    baseFare: { type: Number, required: true, default: 500 },
    includedKm: { type: Number, required: true, default: 0 },
    perKmRate: { type: Number, required: true, default: 12 },
    perHourRate: { type: Number, default: 100 },
    driverAllowance: { type: Number, default: 300 },
    nightCharge: { type: Number, default: 250 },
    gstPercentage: { type: Number, default: 5 },
    isActive: { type: Boolean, default: true },
    description: { type: String, default: "" }
}, { timestamps: true });

const PricingRule = mongoose.model("PricingRule", pricingRuleSchema);

export default PricingRule;
