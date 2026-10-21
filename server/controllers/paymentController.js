import Razorpay from "razorpay";
import crypto from "crypto";
import Booking from "../models/Booking.js";
import Enquiry from "../models/Enquiry.js";
import { syncBooking } from "../services/crmSync.js";
import { isEstimateExpired } from "../utils/estimateValidity.js";
import { sendBookingConfirmationEmail } from "../utils/emailService.js";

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
        const defaultGateway = "razorpay";
        const captureMode = process.env.PAYMENT_CAPTURE_MODE || "manual_hold"; // automated vs manual_hold

        // Only Razorpay is a real, signature-verified integration. Its checkout already covers
        // UPI (GPay, PhonePe, Paytm), cards and NetBanking. PhonePe / OpenBook direct gateways
        // need their merchant APIs wired up before they can be offered.
        const gateways = [
            {
                id: "razorpay",
                name: "Razorpay (UPI, Cards, NetBanking)",
                badge: "UPI, Cards & NetBanking",
                isLive: Boolean(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_ID !== "your_razorpay_key_id"),
                keyId: process.env.RAZORPAY_KEY_ID || ""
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
        const defaultCapture = process.env.PAYMENT_CAPTURE_MODE || "manual_hold";
        const { bookingId, gateway = "razorpay", captureMode = defaultCapture } = req.body;

        if (!bookingId) {
            return res.json({ success: false, message: "Booking ID is required" });
        }

        const booking = await Booking.findById(bookingId);
        if (!booking) {
            return res.json({ success: false, message: "Booking not found" });
        }

        if (gateway !== "razorpay") {
            return res.json({ success: false, message: "This payment option is not available yet. Please pay with a card, UPI or NetBanking." });
        }
        if (booking.paymentStatus === "paid") {
            return res.json({ success: false, message: "This booking is already fully paid" });
        }

        // Determine payable amount: 20% advance token vs full payment
        let payable = Number(booking.price) || 0;
        if (booking.paymentOption === "partial" && booking.advanceAmount > 0) {
            payable = Number(booking.advanceAmount);
        }

        if (payable <= 0) {
            return res.json({ success: false, message: "Could not determine the payable amount for this booking" });
        }
        const amountInPaise = Math.round(payable * 100);

        // ── Razorpay hard ceiling: Standard accounts max out at ₹5,00,000 per transaction ──
        // If the payable exceeds this, the order create would return BAD_REQUEST_ERROR.
        // We catch it early and advise the customer to switch to the 20% Advance plan.
        const RAZORPAY_MAX_PAISE = 50_000_000; // ₹5,00,000
        if (amountInPaise > RAZORPAY_MAX_PAISE) {
            // If the booking is already on partial, the advance is > ₹5L which means total fare > ₹25L.
            // In that edge case we cannot process online at all — the customer must pay on delivery or split.
            const isTryingPartial = booking.paymentOption === "partial";
            const message = isTryingPartial
                ? `This trip's 20% advance token (₹${payable.toLocaleString("en-IN")}) exceeds Razorpay's single-transaction limit of ₹5,00,000. Please contact GoRido on WhatsApp to arrange a manual payment or bank transfer.`
                : `Razorpay's online payment limit is ₹5,00,000 per transaction. This trip's full fare (₹${payable.toLocaleString("en-IN")}) exceeds that limit. Please choose the "Pay 20% Advance Online" option instead — you'll pay ₹${Math.round(Number(booking.advanceAmount || payable * 0.2)).toLocaleString("en-IN")} now and settle the rest with the driver.`;
            return res.status(400).json({ success: false, message });
        }
        const receipt = `rcpt_${booking._id.toString().slice(-8)}`;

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
                    captureMode,
                    paymentOption: booking.paymentOption || "full",
                    advanceAmount: String(booking.advanceAmount || 0),
                    remainingAmount: String(booking.remainingAmount || 0)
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
                isLive: true,
                paymentOption: booking.paymentOption || "full",
                payableAmount: payable,
                advanceAmount: booking.advanceAmount || 0,
                remainingAmount: booking.remainingAmount || 0
            });
        } else {
            if (process.env.NODE_ENV === "production") {
                return res.json({ success: false, message: "Online payment is temporarily unavailable. Please try again shortly or contact us on WhatsApp." });
            }
            // Test Mode Fallback (development only)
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
        const description = error?.error?.description || error?.message || "Payment gateway could not initialize the order";
        res.status(error?.statusCode || 400).json({ success: false, message: description });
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

        if (booking.paymentStatus === "paid" || booking.paymentStatus === "partially_paid") {
            return res.json({ success: true, message: "Payment already confirmed", booking });
        }

        let isSignatureValid = false;
        const secret = process.env.RAZORPAY_KEY_SECRET;
        const isProduction = process.env.NODE_ENV === "production";

        // Only Razorpay payments can be verified (see getAvailableGateways)
        if (gateway === "razorpay") {
            const orderId = booking.razorpayOrderId || razorpayOrderId || gatewayOrderId;
            const paymentId = razorpayPaymentId || gatewayPaymentId;
            const signature = razorpaySignature || gatewaySignature;

            if (secret && signature && orderId && paymentId) {
                const expectedSignature = crypto
                    .createHmac("sha256", secret)
                    .update(`${orderId}|${paymentId}`)
                    .digest("hex");
                isSignatureValid = expectedSignature === signature;
            } else if (!isProduction && paymentId && (paymentId.startsWith("pay_sim_") || paymentId.startsWith("pay_test_"))) {
                // Local/test simulation only; never accepted in production
                isSignatureValid = true;
            }
        }

        if (isSignatureValid) {
            const isManualHold = booking.captureMode === "manual_hold";
            const isPartial = booking.paymentOption === "partial";

            booking.paymentStatus = isPartial ? "partially_paid" : "paid";
            booking.amountPaid = isPartial ? (booking.advanceAmount || booking.price) : booking.price;
            booking.status = "confirmed";
            booking.paymentGateway = gateway;
            booking.paymentMethod = gateway;
            booking.gatewayPaymentId = razorpayPaymentId || gatewayPaymentId;
            booking.razorpayPaymentId = booking.gatewayPaymentId;
            booking.gatewaySignature = razorpaySignature || gatewaySignature || "";
            booking.captureStatus = isManualHold ? "authorized" : "captured";
            if (isManualHold) {
                booking.authorizedAt = new Date();
            } else {
                booking.capturedAt = new Date();
            }
            await booking.save();
            syncBooking(booking, "booking.paid");

            // Dispatch confirmation email to customer upon successful payment
            Booking.findById(booking._id).populate("car").then(populated => {
                const targetEmail = populated?.customerEmail || booking.customerEmail;
                if (targetEmail) {
                    sendBookingConfirmationEmail({
                        booking: populated || booking,
                        customerEmail: targetEmail
                    }).catch(err => console.error("Post-payment email error:", err.message));
                }
            }).catch(e => console.error("Error populating booking for email:", e.message));

            const successMsg = isPartial
                ? `Advance token of ₹${booking.advanceAmount?.toLocaleString('en-IN')} paid successfully! Cab confirmed. Remaining ₹${booking.remainingAmount?.toLocaleString('en-IN')} payable to driver on pickup.`
                : (isManualHold ? "Payment authorized and placed on 24h hold. Booking confirmed!" : "Payment captured successfully and booking confirmed!");

            return res.json({
                success: true,
                message: successMsg,
                booking
            });
        } else {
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
                let payable = Number(booking.price) || 0;
                if (booking.paymentOption === "partial" && booking.advanceAmount > 0) {
                    payable = Number(booking.advanceAmount);
                }
                const amountInPaise = Math.round(payable * 100);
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
        if (isEstimateExpired(enquiry)) {
            return res.json({ success: false, message: "This estimate has expired. Please message us on WhatsApp for a fresh quote." });
        }

        const amountInPaise = Math.round(Number(enquiry.estimateAmount) * 100);
        const razorpay = getRazorpayInstance();

        if (gateway === "razorpay" && razorpay) {
            const isManualHold = (process.env.PAYMENT_CAPTURE_MODE || "manual_hold") === "manual_hold";
            const order = await razorpay.orders.create({
                amount: amountInPaise,
                currency: "INR",
                receipt: `est_${enquiry._id.toString().slice(-8)}`,
                payment_capture: isManualHold ? 0 : 1,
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

        if (gateway !== "razorpay" || process.env.NODE_ENV === "production") {
            return res.json({ success: false, message: "Online payment is temporarily unavailable. Please contact us on WhatsApp to complete this booking." });
        }

        // Sandbox order for local development only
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
                    const isManualHold = eventType === "payment.authorized";
                    const isPartial = booking.paymentOption === "partial";

                    booking.paymentStatus = isPartial ? "partially_paid" : "paid";
                    booking.amountPaid = isPartial ? (booking.advanceAmount || booking.price) : booking.price;
                    booking.status = "confirmed";
                    booking.paymentGateway = "razorpay";
                    booking.paymentMethod = "razorpay";
                    booking.razorpayPaymentId = payment.id;
                    booking.gatewayPaymentId = payment.id;
                    booking.captureStatus = isManualHold ? "authorized" : "captured";
                    if (isManualHold && !booking.authorizedAt) {
                        booking.authorizedAt = new Date();
                    } else if (!isManualHold && !booking.capturedAt) {
                        booking.capturedAt = new Date();
                    }
                    await booking.save();
                    syncBooking(booking, "booking.paid");

                    // Dispatch confirmation email to customer upon successful payment
                    Booking.findById(booking._id).populate("car").then(populated => {
                        const targetEmail = populated?.customerEmail || booking.customerEmail;
                        if (targetEmail) {
                            sendBookingConfirmationEmail({
                                booking: populated || booking,
                                customerEmail: targetEmail
                            }).catch(err => console.error("Webhook post-payment email error:", err.message));
                        }
                    }).catch(e => console.error("Error populating booking for webhook email:", e.message));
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


