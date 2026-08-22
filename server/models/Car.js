import mongoose from "mongoose";
const { ObjectId } = mongoose.Schema.Types;

const carSchema = new mongoose.Schema({
    owner: { type: ObjectId, ref: 'User' },
    brand: { type: String, required: true },
    model: { type: String, required: true },
    image: { type: String, required: true },
    images: {
        f3qv: { type: String },
        front: { type: String },
        inside: { type: String },
        side: { type: String },
        rear: { type: String },
    },
    year: { type: Number, required: true },
    category: { type: String, required: true, default: "Sedan" },
    seating_capacity: { type: Number, required: true },
    baggage_capacity: { type: Number, default: 2 },
    fuel_type: { type: String, required: true },
    transmission: { type: String, required: true },
    pricePerDay: { type: Number, required: true },
    pricePerKm: { type: Number, default: 12 },
    baseFare: { type: Number, default: 450 },
    location: { type: String, required: true },
    description: { type: String, required: true },
    features: [{ type: String }],
    isAvaliable: { type: Boolean, default: true }
}, { timestamps: true });

const Car = mongoose.model('Car', carSchema);

export default Car;
