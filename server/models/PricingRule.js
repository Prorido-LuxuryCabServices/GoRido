import mongoose from "mongoose";

const pricingRuleSchema = new mongoose.Schema({
    serviceType: {
        type: String,
        required: true,
        enum: ["outstation_roundtrip", "local_hourly", "airport_transfer", "daily_rental"]
    },
    vehicleCategory: {
        type: String,
        required: true,
        enum: ["Sedan", "SUV", "Luxury", "Hatchback", "Tempo", "All"],
        default: "All"
    },
    city: {
        type: String,
        default: "All",
        trim: true,
        index: true
    },
    title: { type: String, required: true },
    baseFare: { type: Number, required: true, default: 500 },
    includedKm: { type: Number, required: true, default: 0 },
    perKmRate: { type: Number, required: true, default: 12 },
    perHourRate: { type: Number, default: 100 },
    driverAllowance: { type: Number, default: 300 },
    nightCharge: { type: Number, default: 250 },
    gstPercentage: { type: Number, default: 5 },
    // Fixed per-trip charges shown as separate lines in the fare breakup (0 = not charged up front)
    tollCharge: { type: Number, default: 0 },
    parkingCharge: { type: Number, default: 0 },
    permitCharge: { type: Number, default: 0 },
    peakDateRanges: [
        {
            name: { type: String, default: "Festive Season" },
            startDate: { type: Date, required: true },
            endDate: { type: Date, required: true },
            surgeMultiplier: { type: Number, default: 1.15 },
            surchargeAmount: { type: Number, default: 0 }
        }
    ],
    isActive: { type: Boolean, default: true },
    description: { type: String, default: "" }
}, { timestamps: true });

const PricingRule = mongoose.model("PricingRule", pricingRuleSchema);

export default PricingRule;
