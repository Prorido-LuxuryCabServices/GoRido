import Razorpay from "razorpay";
import crypto from "crypto";
import Booking from "../models/Booking.js";

// Initialize Razorpay instance if keys are available
const getRazorpayInstance = () => {
    const key_id = process.env.RAZORPAY_KEY_ID;
    const key_secret = process.env.RAZORPAY_KEY_SECRET;

    if (key_id && key_secret && key_id !== "your_razorpay_key_id") {
        return new Razorpay({ key_id, key_secret });
    }
    return null;
};

// API: Create Razorpay Order
export const createRazorpayOrder = async (req, res) => {
    try {
        const { bookingId, amount } = req.body;

        if (!bookingId || !amount) {
            return res.json({ success: false, message: "Booking ID and amount are required" });
        }

        const booking = await Booking.findById(bookingId);
        if (!booking) {
            return res.json({ success: false, message: "Booking not found" });
        }

        const razorpay = getRazorpayInstance();

        if (razorpay) {
            const options = {
                amount: Math.round(amount * 100), // Amount in paise
                currency: "INR",
                receipt: `rcpt_${booking._id.toString().slice(-8)}`,
                notes: {
                    bookingId: booking._id.toString(),
                    serviceType: booking.serviceType || "rental"
                }
            };

            const order = await razorpay.orders.create(options);

            booking.razorpayOrderId = order.id;
            await booking.save();

            return res.json({
                success: true,
                orderId: order.id,
                amount: order.amount,
                currency: order.currency,
                key: process.env.RAZORPAY_KEY_ID,
                isLive: true
            });
        } else {
            // Test Mode Fallback (Allows end-to-end testing when live Razorpay keys are pending)
            const mockOrderId = `order_test_${Date.now()}_${Math.random().toString(36).substring(7)}`;
            booking.razorpayOrderId = mockOrderId;
            await booking.save();

            return res.json({
                success: true,
                orderId: mockOrderId,
                amount: Math.round(amount * 100),
                currency: "INR",
                key: process.env.RAZORPAY_KEY_ID || "rzp_test_GoRidoDemo",
                isLive: false,
                message: "Test mode payment simulation initialized"
            });
        }
    } catch (error) {
        console.error("Razorpay create order error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// API: Verify Razorpay Payment Signature
export const verifyRazorpayPayment = async (req, res) => {
    try {
        const { bookingId, razorpayOrderId, razorpayPaymentId, razorpaySignature } = req.body;

        const booking = await Booking.findById(bookingId);
        if (!booking) {
            return res.json({ success: false, message: "Booking not found" });
        }

        const secret = process.env.RAZORPAY_KEY_SECRET;
        const razorpay = getRazorpayInstance();

        let isSignatureValid = false;

        if (razorpay && secret && razorpaySignature) {
            const body = razorpayOrderId + "|" + razorpayPaymentId;
            const expectedSignature = crypto
                .createHmac("sha256", secret)
                .update(body.toString())
                .digest("hex");

            isSignatureValid = expectedSignature === razorpaySignature;
        } else if (process.env.NODE_ENV !== 'production' && razorpayPaymentId && razorpayPaymentId.startsWith('pay_sim_')) {
            // Simulated payment verification for local development only
            isSignatureValid = true;
        } else {
            isSignatureValid = false;
        }

        if (isSignatureValid) {
            booking.paymentStatus = "paid";
            booking.status = "confirmed";
            booking.paymentMethod = "razorpay";
            booking.razorpayPaymentId = razorpayPaymentId || `pay_sim_${Date.now()}`;
            booking.razorpaySignature = razorpaySignature || "test_signature";
            await booking.save();

            return res.json({
                success: true,
                message: "Payment successfully verified and booking confirmed!",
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
        console.error("Razorpay verification error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Admin: Get Payment Transactions
export const getPaymentTransactions = async (req, res) => {
    try {
        const payments = await Booking.find({
            $or: [
                { paymentStatus: "paid" },
                { paymentMethod: "razorpay" },
                { razorpayPaymentId: { $exists: true, $ne: "" } }
            ]
        })
            .populate("car user")
            .sort({ updatedAt: -1 });

        res.json({ success: true, payments });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Razorpay Asynchronous Webhook Handler
export const handleRazorpayWebhook = async (req, res) => {
    try {
        const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET || process.env.RAZORPAY_KEY_SECRET;
        const signature = req.headers["x-razorpay-signature"];

        // Reject outright if we can't verify authenticity - never process an
        // unsigned or unverifiable event as if it came from Razorpay.
        if (!webhookSecret || !signature || !req.rawBody) {
            console.warn("Razorpay Webhook: Rejected - missing signature, secret, or raw body");
            return res.status(400).json({ success: false, message: "Invalid webhook signature" });
        }

        const expectedSignature = crypto
            .createHmac("sha256", webhookSecret)
            .update(req.rawBody)
            .digest("hex");

        if (expectedSignature !== signature) {
            console.warn("Razorpay Webhook: Invalid signature received");
            return res.status(400).json({ success: false, message: "Invalid webhook signature" });
        }

        const event = req.body;
        const eventType = event.event;

        if (eventType === "payment.captured") {
            const payment = event.payload?.payment?.entity;
            if (payment) {
                const bookingId = payment.notes?.bookingId;
                const orderId = payment.order_id;

                const booking = bookingId
                    ? await Booking.findById(bookingId)
                    : await Booking.findOne({ razorpayOrderId: orderId });

                if (booking && booking.paymentStatus !== "paid") {
                    booking.paymentStatus = "paid";
                    booking.status = "confirmed";
                    booking.paymentMethod = "razorpay";
                    booking.razorpayPaymentId = payment.id;
                    await booking.save();
                    console.log(`Razorpay Webhook: Booking ${booking._id} marked paid via captured event`);
                }
            }
        } else if (eventType === "payment.failed") {
            const payment = event.payload?.payment?.entity;
            if (payment) {
                const bookingId = payment.notes?.bookingId;
                const orderId = payment.order_id;

                const booking = bookingId
                    ? await Booking.findById(bookingId)
                    : await Booking.findOne({ razorpayOrderId: orderId });

                if (booking && booking.paymentStatus === "pending") {
                    booking.paymentStatus = "failed";
                    await booking.save();
                    console.log(`Razorpay Webhook: Booking ${booking._id} marked failed via failed event`);
                }
            }
        }

        res.status(200).json({ status: "ok" });
    } catch (error) {
        console.error("Razorpay webhook error:", error);
        res.status(500).json({ status: "error", message: error.message });
    }
};

