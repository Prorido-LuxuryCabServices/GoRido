import mongoose from "mongoose";

const ownerRequestSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    city: {
        type: String,
        default: ""
    },
    fleetSize: {
        type: String,
        default: "1-5 Vehicles"
    },
    message: {
        type: String,
        default: ""
    },
    status: {
        type: String,
        enum: ['pending', 'approved', 'rejected'],
        default: 'pending'
    },
    emailSent: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

const OwnerRequest = mongoose.models.OwnerRequest || mongoose.model('OwnerRequest', ownerRequestSchema);

export default OwnerRequest;
