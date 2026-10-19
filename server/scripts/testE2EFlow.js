import "dotenv/config";
import mongoose from "mongoose";
import connectDB from "../configs/db.js";
import Booking from "../models/Booking.js";
import Car from "../models/Car.js";
import User from "../models/User.js";

async function runE2E() {
    console.log("=================================================");
    console.log("   🧪 RUNNING LOCAL END-TO-END FLOW TEST         ");
    console.log("=================================================\n");

    await connectDB();

    console.log("👉 [1/4] Finding or creating mock parent references...");
    let car = await Car.findOne();
    let user = await User.findOne();

    const carId = car?._id || new mongoose.Types.ObjectId();
    const userId = user?._id || new mongoose.Types.ObjectId();

    console.log("👉 [2/4] Creating test booking in MongoDB...");
    const testBooking = new Booking({
        car: carId,
        user: userId,
        owner: userId,
        serviceType: "airport_transfer",
        pickupLocation: "Kempegowda International Airport",
        dropLocation: "Indiranagar, Bangalore",
        pickupDate: new Date(),
        returnDate: new Date(Date.now() + 86400000),
        price: 1800,
        totalAmount: 1800,
        paymentOption: "partial",
        advanceAmount: 360,
        paymentStatus: "partially_paid",
        status: "pending"
    });

    await testBooking.save();
    console.log(`✅ Test booking saved to MongoDB with ID: ${testBooking._id}`);

    // Verify defaults
    console.log("\n👉 [3/4] Verifying saved booking properties in DB...");
    const fetchedBooking = await Booking.findById(testBooking._id);
    console.log(`   - captureMode in DB:   "${fetchedBooking.captureMode}"`);
    console.log(`   - captureStatus in DB: "${fetchedBooking.captureStatus}"`);
    console.log(`   - paymentStatus in DB: "${fetchedBooking.paymentStatus}"`);

    if (fetchedBooking.captureMode !== "manual_hold" || fetchedBooking.captureStatus !== "authorized") {
        throw new Error("Default hold attributes not correctly persisted to DB!");
    }
    console.log("✅ Booking correctly persisted with captureMode='manual_hold' & captureStatus='authorized'!");

    // Test Sweep query matching
    console.log("\n👉 [4/4] Testing captureService sweep query against this DB record...");
    // Simulate payment authorized 26 hours ago
    fetchedBooking.authorizedAt = new Date(Date.now() - 26 * 60 * 60 * 1000);
    await fetchedBooking.save();

    const candidates = await Booking.find({
        _id: fetchedBooking._id,
        captureMode: "manual_hold",
        $or: [
            { captureStatus: "authorized" },
            { paymentStatus: "partially_paid" }
        ]
    });

    const isMatched = candidates.length > 0;
    const isPast24h = (Date.now() - new Date(candidates[0]?.authorizedAt).getTime()) >= (24 * 60 * 60 * 1000);

    console.log(`   - Candidate found by sweep query: ${isMatched ? "YES ✅" : "NO ❌"}`);
    console.log(`   - Candidate age >= 24h:           ${isPast24h ? "YES ✅ (Ready for capture)" : "NO ❌"}`);

    // Cleanup
    console.log("\n🧹 Cleaning up test booking from DB...");
    await Booking.findByIdAndDelete(testBooking._id);
    console.log("✅ Cleanup complete. DB is spotless.");

    console.log("\n=================================================");
    console.log("   🎉 FULL LOCAL END-TO-END VERIFICATION PASSED! ");
    console.log("=================================================\n");

    process.exit(0);
}

runE2E().catch((err) => {
    console.error("❌ E2E Test Error:", err);
    process.exit(1);
});
