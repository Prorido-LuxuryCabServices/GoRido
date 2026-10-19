import mongoose from "mongoose";
const { ObjectId } = mongoose.Schema.Types;

const bookingSchema = new mongoose.Schema({
    car: { type: ObjectId, ref: "Car", required: true },
    user: { type: ObjectId, ref: "User", default: null, required: false },
    owner: { type: ObjectId, ref: "User", required: true },
    serviceType: {
        type: String,
        enum: ["outstation_oneway", "outstation_roundtrip", "local_hourly", "airport_transfer", "daily_rental", "corporate", "wedding"],
        default: "airport_transfer"
    },
    tripSubtype: {
        type: String,
        enum: ["airport_pickup", "airport_drop", "city_local", "outstation_oneway", "outstation_roundtrip", ""],
        default: "airport_pickup"
    },
    airportName: { type: String, default: "" },
    flightNumber: { type: String, default: "" },
    
    // Category vs Individual Fleet Booking Mode
    bookingMode: {
        type: String,
        enum: ["category", "individual"],
        default: "category"
    },
    bookedSegment: { type: String, default: "standard" },
    bookedTierName: { type: String, default: "" },
    bookedModels: { type: String, default: "" },
    
    // Address Details
    pickupLocation: { type: String, required: true },
    dropLocation: { type: String, default: "" },
    addressState: { type: String, default: "" },
    addressCity: { type: String, default: "" },
    addressPinCode: { type: String, default: "" },

    pickupDate: { type: Date, required: true },
    returnDate: { type: Date, required: true },
    pickupTime: { type: String, default: "10:00 AM" },
    passengerCount: { type: Number, default: 1 },

    // Primary Booker
    customerName: { type: String, default: "" },
    customerPhone: { type: String, default: "" },
    customerEmail: { type: String, default: "" },
    
    // Traveller Mode
    isTraveller: { type: Boolean, default: true },
    passengerDetails: {
        name: { type: String, default: "" },
        phone: { type: String, default: "" },
        email: { type: String, default: "" }
    },

    // Add-ons & Extra Requests
    addons: {
        carDecorated: { type: Boolean, default: false },
        petAccompanied: { type: Boolean, default: false }
    },
    selectedColor: { type: String, enum: ["White", "Silver", "Black", "Any"], default: "White" },
    extraKm: { type: Number, default: 0 },
    additionalRequirements: { type: String, default: "" },
    
    // Limits and distance
    distanceKm: { type: Number, default: 50 },
    packageHours: { type: Number, default: 2 },
    
    // Itemized Pricing & Calculations
    basePrice: { type: Number, default: 0 },
    airportEntryFee: { type: Number, default: 0 },
    airportToll: { type: Number, default: 0 },
    extraKmRate: { type: Number, default: 0 },
    extraKmCharges: { type: Number, default: 0 },
    driverAllowance: { type: Number, default: 0 },
    addonCharges: { type: Number, default: 0 },
    taxAmount: { type: Number, default: 0 },
    discountAmount: { type: Number, default: 0 },
    couponCode: { type: String, default: "" },
    
    price: { type: Number, required: true },
    fareBreakdown: {
        baseFare: { type: Number, default: 0 },
        airportEntryFee: { type: Number, default: 0 },
        airportToll: { type: Number, default: 0 },
        extraKmRate: { type: Number, default: 0 },
        extraKm: { type: Number, default: 0 },
        extraKmAmount: { type: Number, default: 0 },
        addonAmount: { type: Number, default: 0 },
        subtotal: { type: Number, default: 0 },
        discount: { type: Number, default: 0 },
        totalPayable: { type: Number, default: 0 }
    },

    status: {
        type: String,
        enum: ["pending", "confirmed", "completed", "cancelled"],
        default: "pending"
    },
    paymentStatus: {
        type: String,
        enum: ["pending", "partially_paid", "paid", "failed", "refunded"],
        default: "pending"
    },
    paymentOption: {
        type: String,
        enum: ["full", "partial"],
        default: "full"
    },
    advanceAmount: { type: Number, default: 0 },
    remainingAmount: { type: Number, default: 0 },
    amountPaid: { type: Number, default: 0 },
    paymentMethod: {
        type: String,
        enum: ["razorpay", "phonepe", "gpay", "openbook", "pay_on_pickup", "offline"],
        default: "razorpay"
    },
    paymentGateway: {
        type: String,
        enum: ["razorpay", "phonepe", "gpay", "openbook", "manual", "none"],
        default: "razorpay"
    },
    captureMode: {
        type: String,
        enum: ["automated", "manual_hold"],
        default: "manual_hold"
    },
    captureStatus: {
        type: String,
        enum: ["authorized", "captured", "refunded", "voided"],
        default: "authorized"
    },
    authorizedAt: { type: Date, default: null },
    capturedAt: { type: Date, default: null },
    razorpayOrderId: { type: String, default: "" },
    // Id of the matching record in the client CRM (set by services/crmSync.js)
    crmRecordId: { type: String, default: "" },
    // How the booking arrived (built-in CRM source report): website, admin, estimate, whatsapp, phone, walk_in, referral
    source: { type: String, default: "website" },
    // The CRM lead this booking came from, when there is one
    leadId: { type: ObjectId, ref: "Enquiry", default: null },
    razorpayPaymentId: { type: String, default: "" },
    razorpaySignature: { type: String, default: "" },
    gatewayOrderId: { type: String, default: "" },
    gatewayPaymentId: { type: String, default: "" },
    gatewaySignature: { type: String, default: "" },
    gatewayTransactionDetails: { type: mongoose.Schema.Types.Mixed, default: {} },
    cancellationReason: { type: String, default: "" },

    // Driver Assignment & Dispatch
    driverName: { type: String, default: "" },
    driverPhone: { type: String, default: "" },
    vehicleNumber: { type: String, default: "" },
    driverETA: { type: String, default: "" },
    driverAssignedAt: { type: Date, default: null },

    // Vendor Assignment (ADM-01)
    vendor: { type: ObjectId, ref: "Vendor", default: null },
    vendorName: { type: String, default: "" },
    vendorCompany: { type: String, default: "" },
    vendorPhone: { type: String, default: "" },
    vendorAssignedAt: { type: Date, default: null },

    // Post-trip Review & Rating
    rating: { type: Number, min: 1, max: 5, default: null },
    review: { type: String, default: "" },
    reviewedAt: { type: Date, default: null },

    // Booking Modification Log
    modificationHistory: [
        {
            modifiedAt: { type: Date, default: Date.now },
            previousPickupDate: Date,
            previousReturnDate: Date,
            previousPickupTime: String,
            previousPrice: Number,
            priceDifference: Number,
            notes: String
        }
    ]
}, { timestamps: true });

// High-Performance Query Indexes
bookingSchema.index({ car: 1, status: 1, pickupDate: 1, returnDate: 1 });
bookingSchema.index({ user: 1, createdAt: -1 });
bookingSchema.index({ customerPhone: 1, createdAt: -1 });
bookingSchema.index({ status: 1, createdAt: -1 });
bookingSchema.index({ razorpayOrderId: 1 });

const Booking = mongoose.model('Booking', bookingSchema);

export default Booking;