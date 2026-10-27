import crypto from "crypto";
import Razorpay from "razorpay";
import Enquiry from "../models/Enquiry.js";
import Booking from "../models/Booking.js";
import Car from "../models/Car.js";
import User from "../models/User.js";
import { sendCustomerEnquiryNotificationEmail } from "../utils/emailService.js";
import { syncBooking, syncLead } from "../services/crmSync.js";
import { estimateExpiry, isEstimateExpired } from "../utils/estimateValidity.js";

const getRazorpayInstance = () => {
    const key_id = process.env.RAZORPAY_KEY_ID;
    const key_secret = process.env.RAZORPAY_KEY_SECRET;
    if (key_id && key_secret && key_id !== "your_razorpay_key_id") {
        return new Razorpay({ key_id, key_secret });
    }
    return null;
};

// Public: Create enquiry from Contact page
export const createEnquiry = async (req, res) => {
    try {
        const { firstName, lastName, email, phone, subject, message, serviceType, sourcePage } = req.body;

        if (!firstName || !lastName || !email || !subject || !message) {
            return res.json({ success: false, message: "Please fill all required fields" });
        }

        const enquiry = await Enquiry.create({
            firstName,
            lastName,
            email,
            phone: phone || "",
            subject,
            message,
            serviceType: serviceType || "general",
            sourcePage: String(sourcePage || "").slice(0, 200),
            source: "website",
            activities: [{ type: "created", text: `Enquiry received from ${sourcePage || "the website"}`, by: "System" }]
        });

        syncLead(enquiry);

        // Dispatch email notification to admin (rshekhar418@gmail.com)
        sendCustomerEnquiryNotificationEmail({
            firstName,
            lastName,
            email,
            phone,
            subject,
            message,
            serviceType
        }).catch(err => console.error("Async enquiry notification error:", err.message));

        res.json({
            success: true,
            message: "Thank you for reaching out! Our team will contact you shortly.",
            enquiryId: enquiry._id
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Public: Quick Lead Capture (Name & Mobile No.)
export const createQuickLead = async (req, res) => {
    try {
        const { name, phone, tripType, pickupCity, sourcePage } = req.body;

        if (!name || !phone) {
            return res.json({ success: false, message: "Please provide your name and mobile number" });
        }

        const nameParts = String(name).trim().split(/\s+/);
        const firstName = nameParts[0] || "Guest";
        const lastName = nameParts.slice(1).join(" ") || "";

        const enquiry = await Enquiry.create({
            firstName,
            lastName,
            email: "",
            phone: String(phone).trim(),
            subject: `Quick Lead Capture (${tripType || "Trip"})`,
            message: `Quick Lead from ${pickupCity || "Website"}. Requested callback for ${tripType || "Outstation Round Trip"}.`,
            serviceType: tripType || "outstation_roundtrip",
            sourcePage: String(sourcePage || "/").slice(0, 200),
            source: "website",
            trip: {
                pickupLocation: pickupCity || "",
                serviceType: tripType || "outstation_roundtrip",
            },
            activities: [{ type: "created", text: `Quick lead captured: ${name} (${phone}) for ${tripType || "travel"} from ${pickupCity || "Website"}`, by: "Lead Popup" }]
        });

        syncLead(enquiry);

        sendCustomerEnquiryNotificationEmail({
            firstName,
            lastName,
            email: "leads@gorido.in",
            phone,
            subject: `New Quick Lead: ${name} (${phone})`,
            message: `Lead Name: ${name}\nPhone: ${phone}\nPickup City: ${pickupCity || "Not specified"}\nTrip Type: ${tripType || "Outstation Round Trip"}\nSource: ${sourcePage || "Homepage Popup"}`,
            serviceType: tripType || "general"
        }).catch(err => console.error("Async quick lead email notification error:", err.message));

        res.json({
            success: true,
            message: "Thank you! Our travel specialist will call or WhatsApp you within 15 minutes.",
            enquiryId: enquiry._id
        });
    } catch (error) {
        console.error("createQuickLead error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Admin: Get all enquiries
export const getEnquiries = async (req, res) => {
    try {
        const { status } = req.query;
        const filter = status && status !== "all" ? { status } : {};
        const enquiries = await Enquiry.find(filter)
            .populate("convertedBookingId")
            .sort({ createdAt: -1 });
        res.json({ success: true, enquiries });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Admin: Update enquiry status & notes
export const updateEnquiryStatus = async (req, res) => {
    try {
        const { id, status, adminNotes, assignedDriver, assignedVendor } = req.body;

        const updateData = {};
        if (status) updateData.status = status;
        if (adminNotes !== undefined) updateData.adminNotes = adminNotes;
        if (assignedDriver !== undefined) updateData.assignedDriver = assignedDriver;
        if (assignedVendor !== undefined) updateData.assignedVendor = assignedVendor;

        const before = await Enquiry.findById(id).select("status");
        updateData.lastActivityAt = new Date();
        const update = { $set: updateData };
        if (status && before && before.status !== status) {
            update.$push = { activities: { type: "stage", text: `Stage changed: ${before.status} → ${status}`, by: "Staff", at: new Date() } };
        }
        const enquiry = await Enquiry.findByIdAndUpdate(id, update, { new: true });
        res.json({ success: true, message: "Enquiry updated", enquiry });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Admin (ADM-05): Generate & Send Estimate Quote
export const generateEstimate = async (req, res) => {
    try {
        const { id, estimateAmount, estimateDetails, assignedDriver, assignedVendor } = req.body;

        if (!id || !estimateAmount) {
            return res.status(400).json({ success: false, message: "Enquiry ID and estimate amount are required" });
        }

        const enquiry = await Enquiry.findById(id);
        if (!enquiry) {
            return res.status(404).json({ success: false, message: "Enquiry not found" });
        }

        const estimateToken = crypto.randomBytes(16).toString("hex");

        enquiry.estimateAmount = Number(estimateAmount);
        enquiry.estimateDetails = estimateDetails || `Custom tariff quote for ${enquiry.serviceType} trip.`;
        enquiry.estimateToken = estimateToken;
        enquiry.estimateStatus = "sent";
        enquiry.status = "estimate_sent";
        enquiry.estimateSentAt = new Date();
        enquiry.expectedValue = Number(estimateAmount);
        enquiry.lastActivityAt = new Date();
        enquiry.activities.push({ type: "estimate", text: `Estimate of Rs ${Number(estimateAmount).toLocaleString("en-IN")} sent`, by: "Staff" });
        if (assignedDriver) enquiry.assignedDriver = assignedDriver;
        if (assignedVendor) enquiry.assignedVendor = assignedVendor;

        await enquiry.save();

        const paymentLink = `/pay-estimate/${estimateToken}`;

        res.json({
            success: true,
            message: "Estimate quote generated successfully!",
            estimateToken,
            paymentLink,
            enquiry
        });
    } catch (error) {
        console.error("Generate estimate error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Public (ADM-05): Customer retrieves estimate quote by token
export const getEstimateByToken = async (req, res) => {
    try {
        const { token } = req.params;
        const enquiry = await Enquiry.findOne({ estimateToken: token })
            .populate("convertedBookingId")
            .populate("estimate.car");

        if (!enquiry || (enquiry.estimateStatus === "none" && enquiry.estimate?.status === "none")) {
            return res.status(404).json({ success: false, message: "Estimate quote not found or expired" });
        }

        const amount = enquiry.estimateAmount || enquiry.estimate?.amount || 0;
        const status = enquiry.estimateStatus || enquiry.estimate?.status || "sent";

        res.json({
            success: true,
            enquiry,
            estimate: {
                id: enquiry._id,
                token: enquiry.estimateToken,
                customerName: `${enquiry.firstName} ${enquiry.lastName}`.trim(),
                customerEmail: enquiry.email,
                customerPhone: enquiry.phone,
                serviceType: enquiry.serviceType || enquiry.estimate?.serviceType,
                subject: enquiry.subject,
                message: enquiry.message || enquiry.estimate?.description,
                amount,
                details: enquiry.estimateDetails || enquiry.estimate?.description,
                status,
                sentAt: enquiry.estimateSentAt || enquiry.estimate?.sentAt,
                expiresAt: estimateExpiry(enquiry.estimateSentAt || enquiry.estimate?.sentAt),
                expired: isEstimateExpired(enquiry),
                convertedBookingId: enquiry.convertedBookingId,
                car: enquiry.estimate?.car
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Public/System (ADM-05): Convert Estimate to Paid Booking upon checkout
export const convertEstimateToBooking = async (req, res) => {
    try {
        const { token, gateway = "razorpay", orderId = "", paymentId = "", signature = "" } = req.body;

        const enquiry = await Enquiry.findOne({ estimateToken: token });
        if (!enquiry) {
            return res.status(404).json({ success: false, message: "Estimate quote not found" });
        }

        // Only convert after a verified Razorpay payment (simulated ids are accepted outside production only)
        const secret = process.env.RAZORPAY_KEY_SECRET;
        let paymentVerified = false;
        if (gateway === "razorpay" && secret && orderId && paymentId && signature) {
            const expected = crypto.createHmac("sha256", secret).update(`${orderId}|${paymentId}`).digest("hex");
            paymentVerified = expected === signature;
        } else if (process.env.NODE_ENV !== "production" && String(paymentId).startsWith("pay_sim_")) {
            paymentVerified = true;
        }

        if (enquiry.convertedBookingId) {
            return res.json({
                success: true,
                message: "This estimate has already been converted to a booking",
                bookingId: enquiry.convertedBookingId
            });
        }

        if (!paymentVerified) {
            return res.json({ success: false, message: "Payment could not be verified. If money was deducted, please contact us on WhatsApp with your payment ID." });
        }

        // Find primary system admin or car
        let adminUser = await User.findOne({ role: "admin" });
        if (!adminUser) adminUser = await User.findOne();

        let car = await Car.findOne({ status: "active" });
        if (!car) car = await Car.findOne();

        const today = new Date();
        const tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000);

        // Auto-create Booking document
        const newBooking = new Booking({
            car: car?._id,
            owner: adminUser?._id,
            serviceType: enquiry.serviceType.startsWith("outstation") ? "outstation_roundtrip" : enquiry.serviceType === "airport" ? "airport_transfer" : "daily_rental",
            pickupLocation: enquiry.subject || "Customer Pickup Address",
            dropLocation: "As specified in estimate",
            pickupDate: today,
            returnDate: tomorrow,
            customerName: `${enquiry.firstName} ${enquiry.lastName}`.trim(),
            customerPhone: enquiry.phone || "9999999999",
            customerEmail: enquiry.email,
            passengerDetails: {
                name: `${enquiry.firstName} ${enquiry.lastName}`.trim(),
                phone: enquiry.phone || "",
                email: enquiry.email
            },
            price: enquiry.estimateAmount,
            basePrice: enquiry.estimateAmount,
            status: "confirmed",
            paymentStatus: "paid",
            paymentMethod: gateway,
            paymentGateway: gateway,
            gatewayPaymentId: paymentId,
            razorpayPaymentId: paymentId,
            razorpayOrderId: orderId,
            captureMode: (process.env.PAYMENT_CAPTURE_MODE || "manual_hold"),
            captureStatus: (process.env.PAYMENT_CAPTURE_MODE === "automated") ? "captured" : "authorized",
            authorizedAt: (process.env.PAYMENT_CAPTURE_MODE === "automated") ? null : new Date(),
            capturedAt: (process.env.PAYMENT_CAPTURE_MODE === "automated") ? new Date() : null,
            driverName: enquiry.assignedDriver || "Assigned on schedule",
            additionalRequirements: `Estimate Quote #${enquiry._id.toString().slice(-6)}: ${enquiry.estimateDetails}`,
            source: "estimate",
            leadId: enquiry._id
        });

        await newBooking.save();

        // Update Enquiry state to converted
        syncBooking(newBooking, "booking.created", "estimate");
        enquiry.convertedBookingId = newBooking._id;
        enquiry.status = "converted";
        enquiry.estimateStatus = "paid";
        enquiry.estimatePaidAt = new Date();
        enquiry.lastActivityAt = new Date();
        enquiry.activities.push({ type: "payment", text: `Customer paid Rs ${Number(enquiry.estimateAmount).toLocaleString("en-IN")}; booking #${String(newBooking._id).slice(-6).toUpperCase()} confirmed`, by: "System" });
        await enquiry.save();

        res.json({
            success: true,
            message: "Estimate successfully converted to confirmed booking with invoice!",
            bookingId: newBooking._id
        });
    } catch (error) {
        console.error("Convert estimate error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Admin: Delete enquiry
export const deleteEnquiry = async (req, res) => {
    try {
        const { id } = req.params;
        await Enquiry.findByIdAndDelete(id);
        res.json({ success: true, message: "Enquiry deleted" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Admin: Send a price estimate to a lead (generates/reuses a public payment link)
export const sendEstimate = async (req, res) => {
    try {
        const { id, amount, description, carId, serviceType, pickupDate, returnDate, pickupLocation, dropLocation } = req.body;

        if (!amount || Number(amount) <= 0) {
            return res.json({ success: false, message: "Please enter a valid estimate amount" });
        }

        const enquiry = await Enquiry.findById(id);
        if (!enquiry) {
            return res.json({ success: false, message: "Enquiry not found" });
        }

        enquiry.estimate = {
            amount: Number(amount),
            description: description || "",
            car: carId || null,
            serviceType: serviceType || enquiry.serviceType || "",
            pickupDate: pickupDate || null,
            returnDate: returnDate || pickupDate || null,
            pickupLocation: pickupLocation || "",
            dropLocation: dropLocation || "",
            status: "sent",
            sentAt: new Date(),
            razorpayOrderId: ""
        };
        enquiry.status = "estimate_sent";
        await enquiry.save();

        const estimateUrl = `${process.env.CLIENT_URL || "https://gorido.in"}/estimate/${enquiry.estimateToken}`;

        res.json({
            success: true,
            message: "Estimate saved. Share the link with the customer.",
            estimateUrl,
            enquiry
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};


// Public: Create a Razorpay order to pay an estimate
export const createEstimateOrder = async (req, res) => {
    try {
        const { token } = req.params;
        const enquiry = await Enquiry.findOne({ estimateToken: token });
        if (!enquiry || enquiry.estimate?.status !== "sent") {
            return res.json({ success: false, message: "This estimate is not available for payment" });
        }
        if (isEstimateExpired(enquiry)) {
            return res.json({ success: false, message: "This estimate has expired. Please message us on WhatsApp for a fresh quote." });
        }

        const amount = enquiry.estimate.amount;
        const razorpay = getRazorpayInstance();

        if (razorpay) {
            const isManualHold = (process.env.PAYMENT_CAPTURE_MODE || "manual_hold") === "manual_hold";
            const order = await razorpay.orders.create({
                amount: Math.round(amount * 100),
                currency: "INR",
                receipt: `est_${enquiry._id.toString().slice(-8)}`,
                payment_capture: isManualHold ? 0 : 1,
                notes: { enquiryId: enquiry._id.toString() }
            });
            enquiry.estimate.razorpayOrderId = order.id;
            await enquiry.save();
            return res.json({ success: true, orderId: order.id, amount: order.amount, currency: order.currency, key: process.env.RAZORPAY_KEY_ID, isLive: true });
        }

        const mockOrderId = `order_test_${Date.now()}_${Math.random().toString(36).substring(7)}`;
        enquiry.estimate.razorpayOrderId = mockOrderId;
        await enquiry.save();
        res.json({ success: true, orderId: mockOrderId, amount: Math.round(amount * 100), currency: "INR", key: process.env.RAZORPAY_KEY_ID || "rzp_test_GoRidoDemo", isLive: false });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Public: Verify estimate payment and auto-convert the lead into a real Booking
export const verifyEstimatePayment = async (req, res) => {
    try {
        const { token, razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body;
        const enquiry = await Enquiry.findOne({ estimateToken: token });
        if (!enquiry || enquiry.estimate?.status !== "sent") {
            return res.json({ success: false, message: "This estimate is not available for payment" });
        }

        const secret = process.env.RAZORPAY_KEY_SECRET;
        const razorpay = getRazorpayInstance();
        let isSignatureValid = false;

        if (razorpay && secret && razorpaySignature) {
            const body = razorpayOrderId + "|" + razorpayPaymentId;
            const expectedSignature = crypto.createHmac("sha256", secret).update(body.toString()).digest("hex");
            isSignatureValid = expectedSignature === razorpaySignature;
        } else if (process.env.NODE_ENV !== "production" && razorpayPaymentId && razorpayPaymentId.startsWith("pay_sim_")) {
            isSignatureValid = true;
        }

        if (!isSignatureValid) {
            return res.json({ success: false, message: "Payment verification failed. Invalid signature." });
        }

        let carDoc = null;
        if (enquiry.estimate.car) {
            carDoc = await Car.findById(enquiry.estimate.car);
        }
        if (!carDoc) {
            // Fall back to any available car so the booking record has a valid reference
            carDoc = await Car.findOne({ $or: [{ isAvailable: true }, { isAvaliable: true }] });
        }

        const pickupDate = enquiry.estimate.pickupDate || new Date();
        const returnDate = enquiry.estimate.returnDate || pickupDate;

        const booking = await Booking.create({
            car: carDoc?._id,
            owner: carDoc?.owner || carDoc?._id,
            bookingMode: "individual",
            serviceType: enquiry.estimate.serviceType || "airport_transfer",
            pickupLocation: enquiry.estimate.pickupLocation || enquiry.subject,
            dropLocation: enquiry.estimate.dropLocation || "",
            pickupDate,
            returnDate,
            customerName: `${enquiry.firstName} ${enquiry.lastName}`,
            customerPhone: enquiry.phone,
            customerEmail: enquiry.email,
            additionalRequirements: enquiry.estimate.description || `Converted from lead: ${enquiry.subject}`,
            price: enquiry.estimate.amount,
            paymentMethod: "razorpay",
            paymentStatus: "paid",
            status: "confirmed",
            razorpayOrderId,
            razorpayPaymentId: razorpayPaymentId || `pay_sim_${Date.now()}`,
            razorpaySignature: razorpaySignature || "test_signature",
            captureMode: (process.env.PAYMENT_CAPTURE_MODE || "manual_hold"),
            captureStatus: (process.env.PAYMENT_CAPTURE_MODE === "automated") ? "captured" : "authorized",
            authorizedAt: (process.env.PAYMENT_CAPTURE_MODE === "automated") ? null : new Date(),
            capturedAt: (process.env.PAYMENT_CAPTURE_MODE === "automated") ? new Date() : null,
            source: "estimate",
            leadId: enquiry._id
        });

        enquiry.estimate.status = "paid";
        enquiry.status = "converted";
        enquiry.convertedBookingId = booking._id;
        enquiry.lastActivityAt = new Date();
        enquiry.activities.push({ type: "payment", text: `Customer paid Rs ${Number(enquiry.estimate.amount).toLocaleString("en-IN")}; booking #${String(booking._id).slice(-6).toUpperCase()} confirmed`, by: "System" });
        await enquiry.save();

        res.json({ success: true, message: "Payment verified! Booking confirmed.", booking });
    } catch (error) {
        console.error("Estimate payment verification error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};
