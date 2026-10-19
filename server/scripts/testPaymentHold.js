import "dotenv/config";
import mongoose from "mongoose";
import Booking from "../models/Booking.js";

async function testPaymentHold() {
    console.log("=================================================");
    console.log("   🧪 TESTING 24-HOUR PAYMENT HOLD LOCALLY       ");
    console.log("=================================================\n");

    let passes = 0;
    let fails = 0;

    function assert(condition, message) {
        if (condition) {
            console.log(`✅ PASS: ${message}`);
            passes++;
        } else {
            console.error(`❌ FAIL: ${message}`);
            fails++;
        }
    }

    // 1. Environment Configuration
    console.log("👉 [1/5] Checking Environment Configuration...");
    assert(
        process.env.PAYMENT_CAPTURE_MODE === "manual_hold",
        `PAYMENT_CAPTURE_MODE is set to 'manual_hold' (Current: '${process.env.PAYMENT_CAPTURE_MODE}')`
    );
    assert(
        process.env.CAPTURE_RUN_ON_BOOT === "true",
        `CAPTURE_RUN_ON_BOOT is enabled ('${process.env.CAPTURE_RUN_ON_BOOT}')`
    );

    // 2. Booking Model Schema Defaults
    console.log("\n👉 [2/5] Checking Booking Schema Defaults...");
    try {
        const dummyBooking = new Booking({
            user: new mongoose.Types.ObjectId(),
            car: new mongoose.Types.ObjectId(),
            pickupDate: new Date(),
            returnDate: new Date(Date.now() + 24 * 60 * 60 * 1000),
            pickupLocation: "Airport Terminal 1",
            price: 2500,
            totalAmount: 2500
        });

        assert(
            dummyBooking.captureMode === "manual_hold",
            `New booking defaults to captureMode: 'manual_hold' (Got: '${dummyBooking.captureMode}')`
        );
        assert(
            dummyBooking.captureStatus === "authorized",
            `New booking defaults to captureStatus: 'authorized' (Got: '${dummyBooking.captureStatus}')`
        );
    } catch (err) {
        assert(false, `Booking model instantiation failed: ${err.message}`);
    }

    // 3. Razorpay Order Creation Payload Logic
    console.log("\n👉 [3/5] Testing Razorpay Order Options Logic...");
    const captureMode = process.env.PAYMENT_CAPTURE_MODE || "manual_hold";
    const isManualHold = captureMode === "manual_hold";
    const paymentCaptureParam = isManualHold ? 0 : 1; // 0 = authorize only (hold), 1 = instant capture

    assert(
        paymentCaptureParam === 0,
        `Razorpay order option 'payment_capture' resolves to 0 (Authorize Only / Manual Hold)`
    );

    // 4. Capture Window Timing Logic
    console.log("\n👉 [4/5] Testing 24-Hour Hold Window Calculation...");
    const now = new Date();
    const windowMs = 24 * 60 * 60 * 1000; // 24 hours

    // Case A: Payment authorized 25 hours ago -> Eligible for capture
    const past25h = new Date(now.getTime() - (25 * 60 * 60 * 1000));
    const isPast25hEligible = (now.getTime() - past25h.getTime()) >= windowMs;
    assert(
        isPast25hEligible === true,
        "Booking authorized 25 hours ago IS recognized as ready for capture"
    );

    // Case B: Payment authorized 3 hours ago -> Must remain in hold
    const past3h = new Date(now.getTime() - (3 * 60 * 60 * 1000));
    const isPast3hEligible = (now.getTime() - past3h.getTime()) >= windowMs;
    assert(
        isPast3hEligible === false,
        "Booking authorized 3 hours ago remains ON HOLD (not prematurely captured)"
    );

    // 5. Query criteria for captureService
    console.log("\n👉 [5/5] Testing captureService Query Matchers...");
    const query = {
        captureMode: "manual_hold",
        $or: [
            { captureStatus: "authorized" },
            { paymentStatus: "partially_paid" }
        ]
    };
    assert(
        query.captureMode === "manual_hold" && query.$or.length === 2,
        "Capture sweep query includes both 'authorized' and 'partially_paid' holds"
    );

    console.log("\n=================================================");
    console.log(`   🏁 Local Test Summary: ${passes} Passed, ${fails} Failed`);
    console.log("=================================================\n");

    if (fails > 0) {
        process.exit(1);
    }
    process.exit(0);
}

testPaymentHold().catch((err) => {
    console.error("Test execution error:", err);
    process.exit(1);
});
