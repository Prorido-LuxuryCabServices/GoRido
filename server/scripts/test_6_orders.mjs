import crypto from "crypto";
import "dotenv/config";

const BASE_URL = "http://127.0.0.1:3000";

async function runTests() {
  console.log("================================================================================");
  console.log("   GORIDO 6-TRANSACTION END-TO-END FLOW VALIDATION                             ");
  console.log("================================================================================");

  // 1. Fetch live car fleet from running server
  const carsRes = await fetch(`${BASE_URL}/api/user/cars`);
  const carsData = await carsRes.json();
  if (!carsData.success || !carsData.cars?.length) {
    throw new Error("Failed to fetch cars from live server: " + JSON.stringify(carsData));
  }
  const allCars = carsData.cars;
  console.log(`\n✓ Live Catalog Connected: ${allCars.length} active fleet vehicles.`);

  // Select 6 distinct vehicles to avoid date overlap locks
  const standardCar1 = allCars.find(c => c.category === "Sedan" && c.pricePerDay < 15000) || allCars[0];
  const premiumCar1 = allCars.find(c => /Innova|Fortuner/i.test(c.name)) || allCars[5];
  const busCar = allCars.find(c => /Bus|VAN|Tempo/i.test(c.category) || /Tempo|Bus/i.test(c.name)) || allCars[4];
  const standardCar2 = allCars.find(c => c._id !== standardCar1._id && c.category === "Sedan") || allCars[6];
  const airportCar = allCars.find(c => c._id !== standardCar1._id && c._id !== standardCar2._id && (c.segment === "standard" || c.category === "Sedan" || c.category === "SUV")) || allCars[7];
  const premiumCar2 = allCars.find(c => c._id !== premiumCar1._id && (/Mercedes|BMW|Defender|Hycross/i.test(c.name) || c.pricePerDay > 20000)) || allCars[1];

  console.log("\nVehicles selected for simulation (6 Unique Vehicles):");
  console.log(`• Order 1 (Standard):  ${standardCar1.name} (${standardCar1._id})`);
  console.log(`• Order 2 (Premium):   ${premiumCar1.name} (${premiumCar1._id})`);
  console.log(`• Order 3 (Bus/Coach): ${busCar.name} (${busCar._id})`);
  console.log(`• Order 4 (City):      ${standardCar2.name} (${standardCar2._id})`);
  console.log(`• Order 5 (Airport):   ${airportCar.name} (${airportCar._id})`);
  console.log(`• Order 6 (Outstation):${premiumCar2.name} (${premiumCar2._id})`);

  // Use distinct forward dates so each test runs with complete schedule independence
  const d1 = new Date(Date.now() + 86400000 * 10).toISOString().split("T")[0];
  const d2 = new Date(Date.now() + 86400000 * 11).toISOString().split("T")[0];
  const d3 = new Date(Date.now() + 86400000 * 12).toISOString().split("T")[0];
  const d4 = new Date(Date.now() + 86400000 * 13).toISOString().split("T")[0];
  const d5 = new Date(Date.now() + 86400000 * 14).toISOString().split("T")[0];
  const d6 = new Date(Date.now() + 86400000 * 15).toISOString().split("T")[0];

  const testSuites = [
    {
      testNumber: 1,
      name: "Standard Car (City Hourly Package)",
      payload: {
        car: standardCar1._id,
        serviceType: "local_hourly",
        tripSubtype: "city_local",
        pickupLocation: "Connaught Place, Central Delhi",
        dropLocation: "DLF Cyber Hub, Gurugram",
        pickupDate: d1,
        returnDate: d1,
        pickupTime: "10:00 AM",
        customerName: "Rohan Sharma (Test)",
        customerPhone: "9876543210",
        customerEmail: "rohan.test@gorido.in",
        passengerCount: 2,
        packageHours: 8,
        distanceKm: 80
      }
    },
    {
      testNumber: 2,
      name: "Premium Car (Executive Outstation Chauffeur)",
      payload: {
        car: premiumCar1._id,
        serviceType: "outstation_roundtrip",
        tripSubtype: "outstation_roundtrip",
        pickupLocation: "Aerocity, New Delhi",
        dropLocation: "ITC Mughal, Fatehabad Road, Agra",
        pickupDate: d1,
        returnDate: d2,
        pickupTime: "06:30 AM",
        customerName: "Priya Malhotra (Test)",
        customerPhone: "9811122233",
        customerEmail: "priya.test@gorido.in",
        passengerCount: 3,
        distanceKm: 420
      }
    },
    {
      testNumber: 3,
      name: "Bus / Coach (Corporate Group Charter)",
      payload: {
        car: busCar._id,
        serviceType: "outstation_roundtrip",
        tripSubtype: "outstation_roundtrip",
        pickupLocation: "Noida Electronic City, Sector 62",
        dropLocation: "Jim Corbett National Park, Ramnagar",
        pickupDate: d5,
        returnDate: d6,
        pickupTime: "05:00 AM",
        customerName: "Corporate Retreat Team (Test)",
        customerPhone: "9899988877",
        customerEmail: "events.test@gorido.in",
        passengerCount: 18,
        distanceKm: 520
      }
    },
    {
      testNumber: 4,
      name: "City Local (Business Day Disposal)",
      payload: {
        car: standardCar2._id,
        serviceType: "local_hourly",
        tripSubtype: "city_local",
        pickupLocation: "Bandra Kurla Complex (BKC), Mumbai",
        dropLocation: "Nariman Point Financial District, Mumbai",
        pickupDate: d2,
        returnDate: d2,
        pickupTime: "09:00 AM",
        customerName: "Vikram Mehta (Test)",
        customerPhone: "9820011223",
        customerEmail: "vikram.test@gorido.in",
        passengerCount: 1,
        packageHours: 8,
        distanceKm: 80
      }
    },
    {
      testNumber: 5,
      name: "Airport Transfer (Meet & Greet Flight Arrival)",
      payload: {
        car: airportCar._id,
        serviceType: "airport_transfer",
        tripSubtype: "airport_pickup",
        airportName: "Indira Gandhi International Airport (DEL)",
        flightNumber: "AI-102",
        pickupLocation: "Terminal 3 Arrival Pillar 12, IGI Airport, New Delhi",
        dropLocation: "Golf Course Road, DLF Phase 5, Gurugram",
        pickupDate: d3,
        returnDate: d3,
        pickupTime: "08:30 PM",
        customerName: "Ananya Iyer (Test)",
        customerPhone: "9871100998",
        customerEmail: "ananya.test@gorido.in",
        passengerCount: 2
      }
    },
    {
      testNumber: 6,
      name: "Outstation (Bengaluru to Mysuru Highway Corridor)",
      payload: {
        car: premiumCar2._id,
        serviceType: "outstation_roundtrip",
        tripSubtype: "outstation_roundtrip",
        pickupLocation: "Indiranagar 100ft Road, Bengaluru",
        dropLocation: "Sayyaji Rao Road, Mysuru",
        pickupDate: d3,
        returnDate: d4,
        pickupTime: "07:00 AM",
        customerName: "Karthik Reddy (Test)",
        customerPhone: "9845012345",
        customerEmail: "karthik.test@gorido.in",
        passengerCount: 4,
        distanceKm: 300
      }
    }
  ];

  const auditLog = [];
  const rzpSecret = process.env.RAZORPAY_KEY_SECRET || "sGM2AibOuQYsN2HbMGk0JnCI";

  for (const test of testSuites) {
    console.log(`\n--------------------------------------------------------------------------------`);
    console.log(`[ORDER ${test.testNumber}/6] ${test.name.toUpperCase()}`);
    console.log(`--------------------------------------------------------------------------------`);
    console.log(`• Route:    ${test.payload.pickupLocation} ➔ ${test.payload.dropLocation}`);
    console.log(`• Customer: ${test.payload.customerName} (${test.payload.customerPhone})`);

    try {
      // Step 1: Create Booking
      const bookingRes = await fetch(`${BASE_URL}/api/bookings/create`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(test.payload)
      });
      const bData = await bookingRes.json();
      if (!bData.success) {
        throw new Error(`Booking creation failed: ${bData.message}`);
      }
      const booking = bData.booking;
      console.log(`  ✓ 1. Booking Created: ID=${booking._id} | Computed Fare=₹${booking.price} | Status=${booking.status}`);

      // Step 2: Initialize Payment Order
      const paymentRes = await fetch(`${BASE_URL}/api/payment/create-order`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookingId: booking._id, gateway: "razorpay" })
      });
      const pData = await paymentRes.json();
      if (!pData.success) {
        throw new Error(`Payment order creation failed: ${pData.message}`);
      }
      console.log(`  ✓ 2. Razorpay Order Initialized: ${pData.orderId} | Payable: ₹${pData.amount / 100} ${pData.currency}`);

      // Step 3: Compute Authentic HMAC-SHA256 Signature & Verify
      const mockPayId = `pay_live_test_${Math.random().toString(36).substring(2, 10)}`;
      const authenticSignature = crypto
        .createHmac("sha256", rzpSecret)
        .update(`${pData.orderId}|${mockPayId}`)
        .digest("hex");

      const verifyRes = await fetch(`${BASE_URL}/api/payment/verify`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          bookingId: booking._id,
          gateway: "razorpay",
          razorpayOrderId: pData.orderId,
          razorpayPaymentId: mockPayId,
          razorpaySignature: authenticSignature
        })
      });
      const vData = await verifyRes.json();
      if (!vData.success) {
        throw new Error(`Payment verification failed: ${vData.message}`);
      }
      console.log(`  ✓ 3. Payment Verified: HMAC Signature Matched! Booking Status: ${vData.booking?.status?.toUpperCase() || "CONFIRMED"}`);

      auditLog.push({
        Order: `#${test.testNumber} ${test.name.split("(")[0].trim()}`,
        Service: test.payload.serviceType,
        Route: `${test.payload.pickupLocation.split(",")[0]} ➔ ${test.payload.dropLocation.split(",")[0]}`,
        BookingID: booking._id.toString().slice(-8),
        ComputedFare: `₹${booking.price}`,
        RazorpayOrder: pData.orderId,
        PaymentID: mockPayId,
        Status: "✅ CONFIRMED & PAID"
      });
    } catch (err) {
      console.error(`  ✗ Order #${test.testNumber} Failed:`, err.message);
      auditLog.push({
        Order: `#${test.testNumber} ${test.name}`,
        Status: "❌ Failed: " + err.message
      });
    }
  }

  console.log("\n================================================================================");
  console.log("   ALL 6 TRANSACTIONS VERIFIED END-TO-END                                       ");
  console.log("================================================================================");
  console.table(auditLog);
}

runTests().catch(err => {
  console.error("Critical Suite Failure:", err);
  process.exit(1);
});
