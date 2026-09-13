import mongoose from "mongoose";

const airportSchema = new mongoose.Schema(
    {
        csvId: {
            type: Number,
            index: true
        },
        name: {
            type: String,
            required: true,
            trim: true,
            index: true
        },
        city: {
            type: String,
            required: true,
            trim: true,
            index: true
        },
        state: {
            type: String,
            trim: true
        },
        terminal: {
            type: String,
            default: "Main",
            trim: true
        },
        iata_code: {
            type: String,
            trim: true,
            uppercase: true,
            index: true
        },
        parking_charge_30: {
            type: Number,
            default: 0
        },
        parking_charge_1: {
            type: Number,
            default: 0
        },
        parking_charge_2: {
            type: Number,
            default: 0
        },
        parking_charge_4: {
            type: Number,
            default: 0
        },
        entry_fee: {
            type: Number,
            default: 0
        },
        free_wait: {
            type: Number,
            default: 30
        },
        overstay_penalty: {
            type: String,
            default: "0",
            trim: true
        },
        toll_bus_30m: {
            type: Number,
            default: 0
        },
        toll_car: {
            type: Number,
            default: 0
        },
        isActive: {
            type: Boolean,
            default: true
        }
    },
    { timestamps: true }
);

const Airport = mongoose.model("Airport", airportSchema);

export default Airport;
