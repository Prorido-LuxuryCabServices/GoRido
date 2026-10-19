import Razorpay from "razorpay";
import Booking from "../models/Booking.js";

// =========================================================================
// GoRido — 24-Hour Payment Auto-Capture Service
// =========================================================================
// WHY THIS EXISTS:
//   When a customer pays, Razorpay only *authorizes* the card (holds the
//   money) but does NOT settle it to GoRido immediately. This gives GoRido
//   a 24-hour window to either:
//     • Capture → money moves from customer to GoRido account
//     • Void    → money is released back to customer (free refund)
//
// This service runs every hour and automatically captures any authorized
// payment that is now 24+ hours old, so no manual work is needed.
//
// PREREQUISITE:
//   Razorpay Dashboard → Settings → Payment Capture must be set to MANUAL.
//   If it is set to Automatic, Razorpay captures instantly and this job
//   has nothing to do (captureStatus will already be "captured").
// =========================================================================

const CAPTURE_DELAY_MS   = 24 * 60 * 60 * 1000; // 24 hours in milliseconds
const RUN_INTERVAL_MS    = 60 * 60 * 1000;        // Run this job every 1 hour
const DEDUPE_WINDOW_MS   = 30 * 60 * 1000;        // Skip payments captured < 30 min ago

/**
 * Returns a live Razorpay SDK instance if credentials are configured,
 * or null in test/demo mode.
 */
const getRazorpayInstance = () => {
    const key_id     = process.env.RAZORPAY_KEY_ID;
    const key_secret = process.env.RAZORPAY_KEY_SECRET;
    if (key_id && key_secret && key_id !== "rzp_test_your_key_id" && key_id !== "rzp_test_GoRidoDemo") {
        return new Razorpay({ key_id, key_secret });
    }
    return null;
};

// =========================================================================
// Core capture logic — called once per hourly cycle
// =========================================================================
export const runPaymentCaptureJob = async () => {
    const jobStart = new Date();
    console.log(`[CaptureService] ⏰ Job started at ${jobStart.toISOString()}`);

    try {
        const now            = Date.now();
        const cutoff24h      = new Date(now - CAPTURE_DELAY_MS);   // older than 24h → eligible
        const dedupeGuard    = new Date(now - DEDUPE_WINDOW_MS);   // recently captured guard

        // ----------------------------------------------------------------
        // Step 1: Find all bookings that are:
        //   • payment is "paid" (customer has paid and signature verified)
        //   • captureStatus is still "authorized" (not yet captured/refunded)
        //   • captureMode is "manual_hold" (created with payment_capture: 0)
        //   • authorizedAt is older than 24 hours
        //   • paymentGateway is razorpay (we only capture via Razorpay API)
        // ----------------------------------------------------------------
        const eligibleBookings = await Booking.find({
            paymentStatus:  { $in: ["paid", "partially_paid"] },
            captureStatus:  "authorized",
            captureMode:    "manual_hold",
            paymentGateway: "razorpay",
            authorizedAt:   { $lte: cutoff24h, $exists: true, $ne: null },
        }).select("_id razorpayPaymentId price paymentOption advanceAmount amountPaid authorizedAt customerName customerPhone");

        if (eligibleBookings.length === 0) {
            console.log(`[CaptureService] ✅ No payments due for capture this run.`);
            return { captured: 0, skipped: 0, failed: 0 };
        }

        console.log(`[CaptureService] 🔍 Found ${eligibleBookings.length} payment(s) due for capture.`);

        const razorpay = getRazorpayInstance();
        let captured   = 0;
        let skipped    = 0;
        let failed     = 0;

        // ----------------------------------------------------------------
        // Step 2: Process each eligible booking
        // ----------------------------------------------------------------
        for (const booking of eligibleBookings) {
            const bookingId  = booking._id.toString();
            const paymentId  = booking.razorpayPaymentId;
            const payableAmount = booking.paymentOption === "partial" && booking.advanceAmount > 0
                ? Number(booking.advanceAmount)
                : Number(booking.amountPaid || booking.price || 0);
            const amountPaise = Math.round(payableAmount * 100);

            // Safety: skip if amount is invalid
            if (!amountPaise || amountPaise <= 0) {
                console.warn(`[CaptureService] ⚠️  Booking ${bookingId} — invalid amount (${payableAmount}). Skipping.`);
                skipped++;
                continue;
            }

            // Safety: skip if no payment ID (means it was never actually authorized via Razorpay API)
            if (!paymentId || paymentId.startsWith("pay_sim_") || paymentId.startsWith("pay_test_")) {
                console.warn(`[CaptureService] ⚠️  Booking ${bookingId} — test/simulated payment ID (${paymentId}). Skipping.`);
                skipped++;
                continue;
            }

            try {
                // --------------------------------------------------------
                // Step 3: Call Razorpay Capture API
                // POST /v1/payments/<paymentId>/capture
                // --------------------------------------------------------
                if (razorpay) {
                    await razorpay.payments.capture(paymentId, amountPaise, "INR");
                    console.log(`[CaptureService] ✅ Captured payment ${paymentId} for booking ${bookingId} — ₹${payableAmount}`);
                } else {
                    // No live Razorpay credentials — log and mark captured for test mode only
                    console.log(`[CaptureService] 🧪 TEST MODE — Would capture payment ${paymentId} for booking ${bookingId} — ₹${payableAmount}`);
                }

                // --------------------------------------------------------
                // Step 4: Update booking status in DB regardless of test/live
                // --------------------------------------------------------
                await Booking.findByIdAndUpdate(booking._id, {
                    captureStatus: "captured",
                    capturedAt:    new Date(),
                });

                captured++;

            } catch (captureErr) {
                const errCode    = captureErr?.error?.code || captureErr?.statusCode || "UNKNOWN";
                const errDesc    = captureErr?.error?.description || captureErr?.message || "Unknown error";

                // --------------------------------------------------------
                // Step 5: Handle known Razorpay error codes gracefully
                // --------------------------------------------------------
                if (
                    errDesc.includes("already captured") ||
                    errDesc.includes("BAD_REQUEST_ERROR") ||
                    errCode === "BAD_REQUEST_ERROR"
                ) {
                    // Payment was already captured (possibly via webhook or manual admin action)
                    console.log(`[CaptureService] ℹ️  Booking ${bookingId} — already captured. Marking as captured in DB.`);
                    await Booking.findByIdAndUpdate(booking._id, {
                        captureStatus: "captured",
                        capturedAt:    new Date(),
                    });
                    skipped++;

                } else if (errDesc.includes("expired") || errDesc.includes("authorization expired")) {
                    // Authorization window expired before we could capture
                    console.error(`[CaptureService] ❌ Booking ${bookingId} — authorization expired. Payment ${paymentId} cannot be captured. Manual review needed.`);
                    await Booking.findByIdAndUpdate(booking._id, {
                        captureStatus: "voided",
                    });
                    failed++;

                } else {
                    // Unexpected error — log for manual review but don't mark as captured
                    console.error(`[CaptureService] ❌ Booking ${bookingId} — capture failed [${errCode}]: ${errDesc}`);
                    failed++;
                }
            }
        }

        // ----------------------------------------------------------------
        // Step 6: Summary log
        // ----------------------------------------------------------------
        const elapsed = ((Date.now() - jobStart.getTime()) / 1000).toFixed(2);
        console.log(
            `[CaptureService] 📊 Job complete in ${elapsed}s — ` +
            `Captured: ${captured} | Already done / skipped: ${skipped} | Failed: ${failed}`
        );

        return { captured, skipped, failed };

    } catch (error) {
        console.error(`[CaptureService] 💥 Fatal error in capture job:`, error.message);
        return { captured: 0, skipped: 0, failed: 0, error: error.message };
    }
};

// =========================================================================
// Bootstrap — call this from server.js once on startup
// =========================================================================
export const startPaymentCaptureScheduler = () => {
    const CAPTURE_ENABLED = process.env.PAYMENT_CAPTURE_MODE === "manual_hold";

    if (!CAPTURE_ENABLED) {
        console.log(
            `[CaptureService] ℹ️  Auto-capture scheduler is DISABLED. ` +
            `Set PAYMENT_CAPTURE_MODE=manual_hold in .env to enable it.`
        );
        return;
    }

    console.log(
        `[CaptureService] 🚀 24-Hour Auto-Capture scheduler started. ` +
        `Runs every hour. First run in 60 minutes (or restart server to run immediately).`
    );

    // Optionally run immediately on boot if enabled
    if (process.env.CAPTURE_RUN_ON_BOOT === "true") {
        console.log(`[CaptureService] 🔁 Running capture job immediately on boot (CAPTURE_RUN_ON_BOOT=true)...`);
        runPaymentCaptureJob();
    }

    // Schedule: run every hour
    setInterval(() => {
        runPaymentCaptureJob();
    }, RUN_INTERVAL_MS);
};
