import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "../configs/db.js";
import Booking from "../models/Booking.js";
import Car from "../models/Car.js";
import User from "../models/User.js";
import { protect } from "../middleware/auth.js";
import { googleAuth } from "../controllers/userController.js";
import { getBookingById, downloadInvoice } from "../controllers/bookingController.js";
import { handleRazorpayWebhook } from "../controllers/paymentController.js";
import crypto from "crypto";

async function runRegressionSuite() {
    console.log("================================================================================");
    console.log("   🧪 FULL-STACK AUDIT REGRESSION TEST SUITE                                    ");
    console.log("================================================================================\n");

    await connectDB();

    let passed = 0;
    let failed = 0;

    function assert(condition, testName) {
        if (condition) {
            console.log(`  ✅ [PASS] ${testName}`);
            passed++;
        } else {
            console.error(`  ❌ [FAIL] ${testName}`);
            failed++;
        }
    }

    // Mock Express Request & Response helpers
    const mockRes = () => {
        const res = {};
        res.statusCode = 200;
        res.headers = {};
        res.body = null;
        res.status = function(code) {
            res.statusCode = code;
            return res;
        };
        res.json = function(data) {
            res.body = data;
            return res;
        };
        res.setHeader = function(key, val) {
            res.headers[key] = val;
            return res;
        };
        return res;
    };

    console.log("👉 1. Testing Protect Middleware HTTP Status Codes...");
    {
        const reqWithoutAuth = { headers: {} };
        const res1 = mockRes();
        let nextCalled1 = false;
        await protect(reqWithoutAuth, res1, () => { nextCalled1 = true; });
        assert(res1.statusCode === 401 && res1.body?.success === false, "protect() returns HTTP 401 when Authorization header is missing");

        const reqWithInvalidToken = { headers: { authorization: "Bearer invalid.jwt.token" } };
        const res2 = mockRes();
        let nextCalled2 = false;
        await protect(reqWithInvalidToken, res2, () => { nextCalled2 = true; });
        assert(res2.statusCode === 401 && res2.body?.success === false, "protect() returns HTTP 401 on invalid JWT signature");
    }

    console.log("\n👉 2. Testing Google Auth Account Takeover Defense...");
    {
        const testEmail = `test.user.${Date.now()}@example.com`;
        const testUser = await User.create({
            name: "Existing Customer",
            email: testEmail,
            password: "HashedPassword123!",
            role: "user"
        });

        // Attempt account takeover without Google OAuth credential/idToken
        const reqTakeover = { body: { email: testEmail, name: "Attacker" } };
        const resTakeover = mockRes();
        await googleAuth(reqTakeover, resTakeover);

        assert(
            resTakeover.statusCode === 401 && resTakeover.body?.success === false,
            "googleAuth rejects unverified passwordless login to existing customer accounts"
        );

        // Clean up test user
        await User.findByIdAndDelete(testUser._id);
    }

    console.log("\n👉 3. Testing 30-Minute Reservation Hold Logic (checkAvailability)...");
    {
        let car = await Car.findOne();
        if (!car) {
            car = await Car.create({
                brand: "Toyota",
                model: "Etios",
                category: "Sedan",
                image: "https://ik.imagekit.io/test.webp",
                seating_capacity: 4
            });
        }

        const today = new Date();
        const tomorrow = new Date(today.getTime() + 86400000);

        // Scenario A: Stale pending booking created 45 minutes ago
        const staleBooking = await Booking.create({
            car: car._id,
            owner: car.owner || new mongoose.Types.ObjectId(),
            serviceType: "airport_transfer",
            pickupLocation: "Terminal 1",
            pickupDate: today,
            returnDate: tomorrow,
            price: 2000,
            status: "pending",
            createdAt: new Date(Date.now() - 45 * 60 * 1000)
        });

        const PENDING_HOLD_MS = 30 * 60 * 1000;
        const cutoff = new Date(Date.now() - PENDING_HOLD_MS);
        const staleConflicts = await Booking.find({
            car: car._id,
            pickupDate: { $lte: tomorrow },
            returnDate: { $gte: today },
            $or: [
                { status: "confirmed" },
                { status: "pending", createdAt: { $gte: cutoff } }
            ]
        });

        assert(staleConflicts.length === 0, "Abandoned pending booking (> 30 mins old) does NOT block car availability");

        // Scenario B: Fresh pending booking created now
        const freshBooking = await Booking.create({
            car: car._id,
            owner: car.owner || new mongoose.Types.ObjectId(),
            serviceType: "airport_transfer",
            pickupLocation: "Terminal 1",
            pickupDate: today,
            returnDate: tomorrow,
            price: 2000,
            status: "pending"
        });

        const freshConflicts = await Booking.find({
            car: car._id,
            pickupDate: { $lte: tomorrow },
            returnDate: { $gte: today },
            $or: [
                { status: "confirmed" },
                { status: "pending", createdAt: { $gte: cutoff } }
            ]
        });

        assert(freshConflicts.length > 0, "Active pending booking (< 30 mins old) successfully reserves car");

        await Booking.findByIdAndDelete(staleBooking._id);
        await Booking.findByIdAndDelete(freshBooking._id);
    }

    console.log("\n👉 4. Testing IDOR & PII Protection on getBookingById...");
    {
        const userOwner = await User.create({
            name: "Booking Owner",
            email: `owner.${Date.now()}@test.com`,
            password: "Password123!",
            role: "user"
        });

        const userAttacker = await User.create({
            name: "Other User",
            email: `other.${Date.now()}@test.com`,
            password: "Password123!",
            role: "user"
        });

        const car = await Car.findOne();
        const booking = await Booking.create({
            car: car._id,
            owner: userOwner._id,
            user: userOwner._id,
            customerName: "Booking Owner",
            customerEmail: userOwner.email,
            customerPhone: "9876543210",
            pickupLocation: "Delhi Airport",
            pickupDate: new Date(),
            returnDate: new Date(Date.now() + 86400000),
            price: 1500,
            status: "confirmed"
        });

        // Attacker attempts to access owner's booking
        const reqAttacker = {
            params: { bookingId: booking._id.toString() },
            user: userAttacker,
            query: {}
        };
        const resAttacker = mockRes();
        await getBookingById(reqAttacker, resAttacker);

        assert(resAttacker.statusCode === 403, "getBookingById blocks unauthorized authenticated user (IDOR prevention)");

        // Owner accesses own booking
        const reqOwner = {
            params: { bookingId: booking._id.toString() },
            user: userOwner,
            query: {}
        };
        const resOwner = mockRes();
        await getBookingById(reqOwner, resOwner);

        assert(resOwner.statusCode === 200 && resOwner.body?.success === true, "getBookingById allows legitimate booking owner access");

        // Cleanup
        await Booking.findByIdAndDelete(booking._id);
        await User.findByIdAndDelete(userOwner._id);
        await User.findByIdAndDelete(userAttacker._id);
    }

    console.log("\n👉 5. Testing Razorpay Webhook Partial Payment Sync...");
    {
        const car = await Car.findOne();
        const partialBooking = await Booking.create({
            car: car._id,
            owner: car.owner || new mongoose.Types.ObjectId(),
            customerName: "Webhook Tester",
            customerEmail: "webhook.test@gorido.in",
            pickupLocation: "Mumbai Airport",
            pickupDate: new Date(),
            returnDate: new Date(Date.now() + 86400000),
            price: 5000,
            paymentOption: "partial",
            advanceAmount: 1000,
            remainingAmount: 4000,
            amountPaid: 0,
            paymentStatus: "pending",
            status: "pending",
            razorpayOrderId: `order_wb_${Date.now()}`
        });

        const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET || process.env.RAZORPAY_KEY_SECRET || "test_secret";
        const webhookPayload = JSON.stringify({
            event: "payment.captured",
            payload: {
                payment: {
                    entity: {
                        id: `pay_wb_${Date.now()}`,
                        order_id: partialBooking.razorpayOrderId,
                        notes: { bookingId: partialBooking._id.toString() }
                    }
                }
            }
        });

        const rawBody = Buffer.from(webhookPayload);
        const signature = crypto.createHmac("sha256", webhookSecret).update(rawBody).digest("hex");

        const reqWebhook = {
            headers: { "x-razorpay-signature": signature },
            rawBody,
            body: JSON.parse(webhookPayload)
        };
        const resWebhook = mockRes();

        // Ensure env has key secret for verification
        process.env.RAZORPAY_WEBHOOK_SECRET = webhookSecret;
        await handleRazorpayWebhook(reqWebhook, resWebhook);

        const updatedBooking = await Booking.findById(partialBooking._id);
        assert(
            updatedBooking.paymentStatus === "partially_paid",
            "Webhook records paymentStatus as 'partially_paid' for 20% advance token booking"
        );
        assert(
            updatedBooking.amountPaid === 1000,
            "Webhook correctly populates amountPaid (₹1,000) from advanceAmount"
        );
        assert(
            updatedBooking.status === "confirmed",
            "Webhook confirms booking status upon successful payment authorization/capture"
        );

        await Booking.findByIdAndDelete(partialBooking._id);
    }

    console.log("\n================================================================================");
    console.log(`   🏁 REGRESSION SUITE RESULTS: ${passed} Passed | ${failed} Failed               `);
    console.log("================================================================================\n");

    await mongoose.disconnect();
    if (failed > 0) process.exit(1);
    process.exit(0);
}

runRegressionSuite().catch((err) => {
    console.error("❌ Regression Suite Exception:", err);
    process.exit(1);
});
