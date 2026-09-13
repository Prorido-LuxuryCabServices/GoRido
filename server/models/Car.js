import mongoose from "mongoose";
const { ObjectId } = mongoose.Schema.Types;

const carSchema = new mongoose.Schema({
    owner: { type: ObjectId, ref: 'User' },
    brand: { type: String, required: true },
    model: { type: String, required: true },
    name: { type: String },
    image: { type: String, required: true },
    images: {
        f3qv: { type: String },
        front: { type: String },
        inside: { type: String },
        side: { type: String },
        rear: { type: String },
    },
    year: { type: Number, default: 2024 },
    category: { type: String, required: true, default: "Sedan" },
    segment: { 
        type: String, 
        enum: [
            'ultra-luxury', 
            'mid-luxury', 
            'luxury-van', 
            'luxury-coach', 
            'executive-luxury', 
            'premium', 
            'standard', 
            'electric-ev'
        ], 
        default: 'standard',
        index: true 
    },
    segment_name: { type: String, default: "Standard Sedan / SUV" },
    seating: { type: String, default: "4" },
    seating_capacity: { type: Number, required: true, default: 4 },
    luggage: { type: String, default: "3 medium + 2 small" },
    baggage_capacity: { type: Number, default: 2 },
    fuel_type: { type: String, default: "Petrol" },
    transmission: { type: String, default: "Automatic" },
    
    // Core & Daily Rates
    pricePerDay: { type: Number, default: 4999 },
    pricePerKm: { type: Number, default: 14 },
    baseFare: { type: Number, default: 500 },
    starting_from: { type: Number, default: 3799 },
    product_url: { type: String, default: "" },

    // Service-specific Base Prices
    airport_base_price: { type: Number, default: 3870 },
    city_base_price_1: { type: Number, default: 3800 },
    city_base_price_2: { type: Number, default: 4720 },
    city_base_price_3: { type: Number, default: 5640 },
    city_full_day_price: { type: Number, default: 6900 },
    outstation_base_price: { type: Number, default: 6900 },

    // Rate & Extra Charges
    extra_km_rate: { type: Number, default: 23 },
    extra_hour_rate: { type: Number, default: 230 },
    waiting_per_hour: { type: Number, default: 230 },
    driver_allowance_day: { type: Number, default: 600 },
    driver_allowance_night: { type: Number, default: 600 },

    // Package Limits
    airport_included_km: { type: Number, default: 50 },
    airport_included_hours: { type: Number, default: 2 },
    city_included_km_1: { type: Number, default: 80 },
    city_included_hours_1: { type: Number, default: 8 },
    city_included_km_2: { type: Number, default: 100 },
    city_included_hours_2: { type: Number, default: 10 },
    city_included_km_3: { type: Number, default: 120 },
    city_included_hours_3: { type: Number, default: 12 },
    city_full_day_km: { type: Number, default: 300 },
    outstation_included_km: { type: Number, default: 300 },
    outstation_included_hours: { type: Number, default: 24 },

    includes: [{ type: String }],
    excludes: [{ type: String }],

    location: { type: String, default: "Delhi" },
    description: { type: String, default: "" },
    features: [{ type: String }],
    isAvailable: { type: Boolean, default: true },
    isAvaliable: { type: Boolean, default: true },
    monthlyPromo: {
        active: { type: Boolean, default: false },
        discountPercent: { type: Number, default: 0 },
        badge: { type: String, default: "" },
        monthYear: { type: String, default: "" }
    },
    colorsAvailable: {
        type: [String],
        default: ["White", "Silver", "Black"]
    }
}, { timestamps: true });

// Ensure isAvailable and legacy isAvaliable are always synchronized
carSchema.pre("save", function (next) {
    if (this.isAvailable !== undefined) {
        this.isAvaliable = this.isAvailable;
    } else if (this.isAvaliable !== undefined) {
        this.isAvailable = this.isAvaliable;
    }
    next();
});

const Car = mongoose.model('Car', carSchema);

export default Car;

