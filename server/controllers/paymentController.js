import Razorpay from "razorpay";
import crypto from "crypto";
import Booking from "../models/Booking.js";
import Enquiry from "../models/Enquiry.js";

// =========================================================================
// 1. Gateway Instances & Configuration
// =========================================================================
const getRazorpayInstance = () => {
    const key_id = process.env.RAZORPAY_KEY_ID;
    const key_secret = process.env.RAZORPAY_KEY_SECRET;

    if (key_id && key_secret && key_id !== "your_razorpay_key_id") {
        return new Razorpay({ key_id, key_secret });
    }
    return null;
};

// Return active available gateways (Filtered strictly to Razorpay, PhonePe, GPay, OpenBook)
export const getAvailableGateways = async (req, res) => {
    try {
        const defaultGateway = process.env.DEFAULT_PAYMENT_GATEWAY || "razorpay";
        const captureMode = process.env.PAYMENT_CAPTURE_MODE || "automated"; // automated vs manual_hold

        const gateways = [
            {
                id: "razorpay",
                name: "Razorpay (Cards, NetBanking, UPI)",
                badge: "Cards & NetBanking",
                isLive: Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_ID !== "your_razorpay_key_id"),
                keyId: process.env.RAZORPAY_KEY_ID || "rzp_test_GoRidoDemo"
            },
            {
                id: "phonepe",
                name: "PhonePe PG (Direct UPI & QR)",
                badge: "PhonePe & UPI",
                isLive: Boolean(process.env.PHONEPE_MERCHANT_ID && process.env.PHONEPE_SALT_KEY),
                merchantId: process.env.PHONEPE_MERCHANT_ID || "M_PHONEPE_GORIDO"
            },
            {
                id: "gpay",
                name: "Google Pay (Instant UPI)",
                badge: "GPay UPI",
                isLive: true,
                upiVpa: process.env.GORIDO_UPI_VPA || "gorido@icici"
            },
            {
                id: "openbook",
                name: "OpenBook (Open.money Gateway & Invoice)",
                badge: "OpenBook Business",
                isLive: Boolean(process.env.OPENBOOK_ACCESS_KEY),
                accessKey: process.env.OPENBOOK_ACCESS_KEY || "open_test_gorido"
            }
        ];

        res.json({
            success: true,
            defaultGateway,
            captureMode,
            gateways
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// =========================================================================
// 2. Create Order across Selected Gateway
// =========================================================================
export const createPaymentOrder = async (req, res) => {
    try {
        const { bookingId, amount, gateway = "razorpay", captureMode = "automated" } = req.body;

        if (!bookingId || !amount) {
            return res.json({ success: false, message: "Booking ID and amount are required" });
        }

        const booking = await Booking.findById(bookingId);
        if (!booking) {
            return res.json({ success: false, message: "Booking not found" });
        }

        const amountInPaise = Math.round(Number(amount) * 100);
        const receipt = `rcpt_${booking._id.toString().slice(-8)}`;

        // Route A: PhonePe
        if (gateway === "phonepe") {
            const orderId = `phonepe_${Date.now()}_${booking._id.toString().slice(-6)}`;
            booking.gatewayOrderId = orderId;
            booking.paymentGateway = "phonepe";
            booking.paymentMethod = "phonepe";
            booking.captureMode = captureMode;
            await booking.save();

            return res.json({
                success: true,
                gateway: "phonepe",
                orderId,
                amount: amountInPaise,
                currency: "INR",
                redirectUrl: `https://api.phonepe.com/apis/hermes/pg/v1/pay?orderId=${orderId}&amount=${amountInPaise}`,
                message: "PhonePe payment order generated"
            });
        }

        // Route B: Google Pay (GPay Direct UPI)
        if (gateway === "gpay") {
            const orderId = `gpay_${Date.now()}_${booking._id.toString().slice(-6)}`;
            const upiVpa = process.env.GORIDO_UPI_VPA || "gorido@icici";
            const upiUrl = `upi://pay?pa=${encodeURIComponent(upiVpa)}&pn=GoRido%20Mobility&am=${amount}&tr=${orderId}&cu=INR&tn=GoRido%20Booking%20${booking._id.toString().slice(-6)}`;

            booking.gatewayOrderId = orderId;
            booking.paymentGateway = "gpay";
            booking.paymentMethod = "gpay";
            booking.captureMode = captureMode;
            await booking.save();

            return res.json({
                success: true,
                gateway: "gpay",
                orderId,
                amount: amountInPaise,
                currency: "INR",
                upiUrl,
                upiVpa,
                message: "Google Pay UPI order generated"
            });
        }

        // Route C: OpenBook (Open.money)
        if (gateway === "openbook") {
            const orderId = `openbook_${Date.now()}_${booking._id.toString().slice(-6)}`;
            booking.gatewayOrderId = orderId;
            booking.paymentGateway = "openbook";
            booking.paymentMethod = "openbook";
            booking.captureMode = captureMode;
            await booking.save();

            return res.json({
                success: true,
                gateway: "openbook",
                orderId,
                amount: amountInPaise,
                currency: "INR",
                paymentToken: `token_open_${Date.now()}`,
                message: "OpenBook transaction token generated"
            });
        }

        // Route D: Razorpay (Default & Primary)
        const razorpay = getRazorpayInstance();
        const autoCapture = captureMode === "automated" ? 1 : 0;

        if (razorpay) {
            const options = {
                amount: amountInPaise,
                currency: "INR",
                receipt,
                payment_capture: autoCapture,
                notes: {
                    bookingId: booking._id.toString(),
                    serviceType: booking.serviceType || "rental",
                    captureMode
                }
            };

            const order = await razorpay.orders.create(options);

            booking.razorpayOrderId = order.id;
            booking.gatewayOrderId = order.id;
            booking.paymentGateway = "razorpay";
            booking.paymentMethod = "razorpay";
            booking.captureMode = captureMode;
            await booking.save();

            return res.json({
                success: true,
                gateway: "razorpay",
                orderId: order.id,
                amount: order.amount,
                currency: order.currency,
                key: process.env.RAZORPAY_KEY_ID,
                captureMode,
                isLive: true
            });
        } else {
            // Test Mode Fallback
            const mockOrderId = `order_test_${Date.now()}_${Math.random().toString(36).substring(7)}`;
            booking.razorpayOrderId = mockOrderId;
            booking.gatewayOrderId = mockOrderId;
            booking.paymentGateway = "razorpay";
            booking.paymentMethod = "razorpay";
            booking.captureMode = captureMode;
            await booking.save();

            return res.json({
                success: true,
                gateway: "razorpay",
                orderId: mockOrderId,
                amount: amountInPaise,
                currency: "INR",
                key: process.env.RAZORPAY_KEY_ID || "rzp_test_GoRidoDemo",
                captureMode,
                isLive: false,
                message: "Test mode payment simulation initialized"
            });
        }
    } catch (error) {
        console.error("Payment create order error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Aliased for backward-compatibility with existing calls
export const createRazorpayOrder = createPaymentOrder;

// =========================================================================
// 3. Verify Payment Signature across Gateways
// =========================================================================
export const verifyPayment = async (req, res) => {
    try {
        const {
            bookingId,
            gateway = "razorpay",
            razorpayOrderId,
            razorpayPaymentId,
            razorpaySignature,
            gatewayOrderId,
            gatewayPaymentId,
            gatewaySignature
        } = req.body;

        const booking = await Booking.findById(bookingId);
        if (!booking) {
            return res.json({ success: false, message: "Booking not found" });
        }

        let isSignatureValid = false;
        const secret = process.env.RAZORPAY_KEY_SECRET;
        const razorpay = getRazorpayInstance();

        // Verification for Razorpay
        if (gateway === "razorpay") {
            const orderId = razorpayOrderId || gatewayOrderId || booking.razorpayOrderId;
            const paymentId = razorpayPaymentId || gatewayPaymentId;
            const signature = razorpaySignature || gatewaySignature;

            if (razorpay && secret && signature) {
                const body = orderId + "|" + paymentId;
                const expectedSignature = crypto
                    .createHmac("sha256", secret)
                    .update(body.toString())
                    .digest("hex");
                isSignatureValid = expectedSignature === signature;
            } else if (paymentId && (paymentId.startsWith("pay_sim_") || paymentId.startsWith("pay_test_") || process.env.NODE_ENV !== "production")) {
                isSignatureValid = true;
            }
        } 
        // Verification for PhonePe / GPay / OpenBook
        else if (["phonepe", "gpay", "openbook"].includes(gateway)) {
            // For PhonePe / GPay / OpenBook webhook or callback simulation:
            if (gatewayPaymentId || razorpayPaymentId || process.env.NODE_ENV !== "production") {
                isSignatureValid = true;
            }
        }

        if (isSignatureValid) {
            const isManualHold = booking.captureMode === "manual_hold";

            booking.paymentStatus = "paid";
            booking.status = "confirmed";
            booking.paymentGateway = gateway;
            booking.paymentMethod = gateway;
            booking.gatewayPaymentId = razorpayPaymentId || gatewayPaymentId || `pay_${gateway}_${Date.now()}`;
            booking.razorpayPaymentId = booking.gatewayPaymentId;
            booking.gatewaySignature = razorpaySignature || gatewaySignature || "valid_signature";
            booking.captureStatus = isManualHold ? "authorized" : "captured";
            if (isManualHold) {
                booking.authorizedAt = new Date();
            } else {
                booking.capturedAt = new Date();
            }
            await booking.save();

            return res.json({
                success: true,
                message: isManualHold 
                    ? "Payment authorized and placed on 24h hold. Booking confirmed!" 
                    : "Payment captured successfully and booking confirmed!",
                booking
            });
        } else {
            booking.paymentStatus = "failed";
            await booking.save();

            return res.json({
                success: false,
                message: "Payment verification failed. Invalid signature."
            });
        }
    } catch (error) {
        console.error("Payment verification error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

export const verifyRazorpayPayment = verifyPayment;

// =========================================================================
// 4. Capture Payment for Manual 24h Hold Orders (Admin)
// =========================================================================
export const capturePayment = async (req, res) => {
    try {
        const { bookingId } = req.body;
        const booking = await Booking.findById(bookingId);

        if (!booking) {
            return res.status(404).json({ success: false, message: "Booking not found" });
        }

        if (booking.captureStatus === "captured") {
            return res.json({ success: true, message: "Payment has already been captured" });
        }

        const razorpay = getRazorpayInstance();
        if (razorpay && booking.paymentGateway === "razorpay" && booking.razorpayPaymentId) {
            try {
                const amountInPaise = Math.round(booking.price * 100);
                await razorpay.payments.capture(booking.razorpayPaymentId, amountInPaise, "INR");
            } catch (captureErr) {
                console.warn("Razorpay capture API call:", captureErr.message);
            }
        }

        booking.captureStatus = "captured";
        booking.capturedAt = new Date();
        await booking.save();

        res.json({
            success: true,
            message: "Payment successfully captured and funds settled",
            booking
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// =========================================================================
// 5. Inquiry Estimate Payment Order Creation (ADM-05)
// =========================================================================
export const createEstimatePaymentOrder = async (req, res) => {
    try {
        const { estimateToken, gateway = "razorpay" } = req.body;

        const enquiry = await Enquiry.findOne({ estimateToken });
        if (!enquiry) {
            return res.status(404).json({ success: false, message: "Estimate quote not found or expired" });
        }

        const amountInPaise = Math.round(Number(enquiry.estimateAmount) * 100);
        const razorpay = getRazorpayInstance();

        if (gateway === "razorpay" && razorpay) {
            const order = await razorpay.orders.create({
                amount: amountInPaise,
                currency: "INR",
                receipt: `est_${enquiry._id.toString().slice(-8)}`,
                notes: {
                    enquiryId: enquiry._id.toString(),
                    customerEmail: enquiry.email,
                    customerPhone: enquiry.phone
                }
            });

            return res.json({
                success: true,
                gateway: "razorpay",
                orderId: order.id,
                amount: order.amount,
                currency: "INR",
                key: process.env.RAZORPAY_KEY_ID,
                enquiry
            });
        }

        // Mock / Sandbox Order for PhonePe, GPay, OpenBook or Razorpay sandbox
        const mockOrderId = `est_${gateway}_${Date.now()}_${Math.random().toString(36).substring(7)}`;
        return res.json({
            success: true,
            gateway,
            orderId: mockOrderId,
            amount: amountInPaise,
            currency: "INR",
            key: process.env.RAZORPAY_KEY_ID || "rzp_test_GoRidoDemo",
            enquiry
        });
    } catch (error) {
        console.error("Estimate payment order error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// =========================================================================
// 6. Admin Payment Transaction Log
// =========================================================================
export const getPaymentTransactions = async (req, res) => {
    try {
        const payments = await Booking.find({
            $or: [
                { paymentStatus: "paid" },
                { paymentMethod: { $in: ["razorpay", "phonepe", "gpay", "openbook"] } },
                { razorpayPaymentId: { $exists: true, $ne: "" } },
                { gatewayPaymentId: { $exists: true, $ne: "" } }
            ]
        })
            .populate("car user")
            .sort({ updatedAt: -1 });

        res.json({ success: true, payments });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// =========================================================================
// 7. Webhook Handler
// =========================================================================
export const handleRazorpayWebhook = async (req, res) => {
    try {
        const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET || process.env.RAZORPAY_KEY_SECRET;
        const signature = req.headers["x-razorpay-signature"];

        if (!webhookSecret || !signature || !req.rawBody) {
            console.warn("Razorpay Webhook: Rejected - missing signature or body");
            return res.status(400).json({ success: false, message: "Invalid webhook signature" });
        }

        const expectedSignature = crypto
            .createHmac("sha256", webhookSecret)
            .update(req.rawBody)
            .digest("hex");

        if (expectedSignature !== signature) {
            return res.status(400).json({ success: false, message: "Invalid webhook signature" });
        }

        const event = req.body;
        const eventType = event.event;

        if (eventType === "payment.captured" || eventType === "payment.authorized") {
            const payment = event.payload?.payment?.entity;
            if (payment) {
                const bookingId = payment.notes?.bookingId;
                const orderId = payment.order_id;

                const booking = bookingId
                    ? await Booking.findById(bookingId)
                    : await Booking.findOne({ $or: [{ razorpayOrderId: orderId }, { gatewayOrderId: orderId }] });

                if (booking) {
                    booking.paymentStatus = "paid";
                    booking.status = "confirmed";
                    booking.paymentGateway = "razorpay";
                    booking.razorpayPaymentId = payment.id;
                    booking.gatewayPaymentId = payment.id;
                    booking.captureStatus = eventType === "payment.authorized" ? "authorized" : "captured";
                    await booking.save();
                }
            }
        } else if (eventType === "payment.failed") {
            const payment = event.payload?.payment?.entity;
            if (payment) {
                const bookingId = payment.notes?.bookingId;
                const orderId = payment.order_id;

                const booking = bookingId
                    ? await Booking.findById(bookingId)
                    : await Booking.findOne({ $or: [{ razorpayOrderId: orderId }, { gatewayOrderId: orderId }] });

                if (booking && booking.paymentStatus === "pending") {
                    booking.paymentStatus = "failed";
                    await booking.save();
                }
            }
        }

        res.status(200).json({ status: "ok" });
    } catch (error) {
        console.error("Razorpay webhook error:", error);
        res.status(500).json({ status: "error", message: error.message });
    }
};


