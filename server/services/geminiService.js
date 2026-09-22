import "dotenv/config";
import Car from "../models/Car.js";
import Booking from "../models/Booking.js";
import mongoose from "mongoose";

const SYSTEM_INSTRUCTION = `You are the official GoRido AI Rental Concierge (GoRido Cab & Car Rental Services).
Your mission is to help customers quickly find the right car, understand pricing, check booking status, and answer questions about GoRido rental policies.

Company Information:
- Brand Name: GoRido
- Services Offered: Airport Transfers, Outstation (always round-trip; billed as double the one-way distance plus a 30km/2hr pickup-drop buffer), Local Hourly Rentals (4h/40km, 8h/80km, 12h/120km), Daily Rentals, Driver-driven & Luxury cars.
- IMPORTANT: GoRido does not offer one-way outstation trips. If asked, explain that outstation trips are always round-trip and quoted with a full per-km breakup.
- 24/7 Helpline / WhatsApp: +91 9873041678
- Website features: Transparent pricing, verified drivers, instant confirmation.

Tone & Style:
- Professional, welcoming, helpful, and concise.
- Use friendly greetings like "Namaste! Welcome to GoRido."
- When recommending vehicles, highlight why it matches the customer's group size or destination.
- Keep responses well-formatted using markdown bullets.
- Always be truthful: only mention cars and prices that exist in the database query result.
- If the customer asks to book, guide them to click the vehicle card or visit the Booking page.`;

// Tool definitions for Gemini
const TOOLS = [
  {
    functionDeclarations: [
      {
        name: "searchCars",
        description: "Search for available cars in the GoRido fleet based on criteria such as passenger count, car type, transmission, fuel type, or budget.",
        parameters: {
          type: "OBJECT",
          properties: {
            minSeats: { type: "NUMBER", description: "Minimum number of passenger seats required (e.g. 4, 6, 7)" },
            category: { type: "STRING", description: "Car category (e.g. Sedan, SUV, Luxury, Hatchback)" },
            fuelType: { type: "STRING", description: "Fuel type (e.g. Petrol, Diesel, CNG, Electric)" },
            transmission: { type: "STRING", description: "Transmission type (e.g. Automatic, Manual)" },
            maxPricePerDay: { type: "NUMBER", description: "Maximum budget per day in INR" },
            keyword: { type: "STRING", description: "Specific car brand or model name (e.g. 'Innova', 'Fortuner', 'Dzire', 'Creta', 'BMW')" }
          }
        }
      },
      {
        name: "getCarDetails",
        description: "Get detailed information and specifications of a specific car by name or model.",
        parameters: {
          type: "OBJECT",
          properties: {
            carNameOrModel: { type: "STRING", description: "Name, brand, or model of the car (e.g., 'Innova Crysta')" }
          },
          required: ["carNameOrModel"]
        }
      },
      {
        name: "checkBookingStatus",
        description: "Look up a customer's rental booking status using their booking ID or phone number.",
        parameters: {
          type: "OBJECT",
          properties: {
            bookingId: { type: "STRING", description: "The GoRido Booking ID (MongoDB ObjectId or reference)" },
            phone: { type: "STRING", description: "Customer's registered 10-digit mobile number" }
          }
        }
      },
      {
        name: "getGoRidoPolicies",
        description: "Get official information on GoRido rental policies such as cancellation rules, security deposits, fuel policy, driver allowance, and documents required.",
        parameters: {
          type: "OBJECT",
          properties: {
            topic: {
              type: "STRING",
              description: "The policy topic: 'cancellation', 'fuel_and_tolls', 'security_deposit', 'documents_required', 'driver_allowance', or 'general'"
            }
          },
          required: ["topic"]
        }
      }
    ]
  }
];

// Execute database tool functions
async function executeTool(name, args) {
  try {
    if (name === "searchCars") {
      const filter = { $or: [{ isAvailable: true }, { isAvaliable: true }] };

      if (args.minSeats) {
        filter.seating_capacity = { $gte: Number(args.minSeats) };
      }
      if (args.category) {
        filter.category = { $regex: new RegExp(args.category, "i") };
      }
      if (args.fuelType) {
        filter.fuel_type = { $regex: new RegExp(args.fuelType, "i") };
      }
      if (args.transmission) {
        filter.transmission = { $regex: new RegExp(args.transmission, "i") };
      }
      if (args.maxPricePerDay) {
        filter.pricePerDay = { $lte: Number(args.maxPricePerDay) };
      }
      if (args.keyword) {
        const kw = new RegExp(args.keyword, "i");
        filter.$and = [
          { $or: [{ isAvailable: true }, { isAvaliable: true }] },
          { $or: [{ brand: kw }, { model: kw }, { name: kw }, { category: kw }] }
        ];
        delete filter.$or;
      }

      const cars = await Car.find(filter)
        .select("_id brand model name category seating_capacity transmission fuel_type pricePerDay pricePerKm image starting_from airport_base_price luggage")
        .limit(6)
        .lean();

      if (!cars || cars.length === 0) {
        // Fallback: show top available fleet cars so the customer is not left empty-handed
        const fallbackCars = await Car.find({ $or: [{ isAvailable: true }, { isAvaliable: true }] })
          .select("_id brand model name category seating_capacity transmission fuel_type pricePerDay pricePerKm image starting_from airport_base_price luggage")
          .limit(4)
          .lean();
        return {
          found: false,
          message: "No exact match with those filters, but here are our most popular available vehicles in the fleet.",
          cars: fallbackCars
        };
      }

      return { found: true, count: cars.length, cars };
    }

    if (name === "getCarDetails") {
      const kw = new RegExp(args.carNameOrModel, "i");
      const car = await Car.findOne({
        $and: [
          { $or: [{ isAvailable: true }, { isAvaliable: true }] },
          { $or: [{ brand: kw }, { model: kw }, { name: kw }] }
        ]
      }).lean();

      if (!car) {
        return { found: false, message: `No vehicle found matching '${args.carNameOrModel}'.` };
      }
      return {
        found: true,
        car: {
          _id: car._id,
          brand: car.brand,
          model: car.model,
          name: car.name || `${car.brand} ${car.model}`,
          category: car.category,
          seating_capacity: car.seating_capacity,
          transmission: car.transmission,
          fuel_type: car.fuel_type,
          pricePerDay: car.pricePerDay,
          pricePerKm: car.pricePerKm,
          image: car.image,
          luggage: car.luggage,
          features: car.features,
          airport_base_price: car.airport_base_price,
          description: car.description
        }
      };
    }

    if (name === "checkBookingStatus") {
      const queryConditions = [];
      if (args.bookingId) {
        const trimmed = args.bookingId.trim();
        if (mongoose.Types.ObjectId.isValid(trimmed)) {
          queryConditions.push({ _id: trimmed });
        }
      }
      if (args.phone) {
        queryConditions.push({ customerPhone: { $regex: args.phone.trim() } });
      }

      if (queryConditions.length === 0) {
        return {
          found: false,
          message: "Please provide a valid Booking ID or 10-digit mobile number to look up your booking."
        };
      }

      const booking = await Booking.findOne({ $or: queryConditions })
        .populate("car", "brand model name image pricePerDay")
        .sort({ createdAt: -1 })
        .lean();

      if (!booking) {
        return {
          found: false,
          message: "No booking found with the provided details. Please verify your Booking ID or mobile number."
        };
      }

      return {
        found: true,
        booking: {
          id: booking._id,
          status: booking.status,
          serviceType: booking.serviceType,
          customerName: booking.customerName,
          pickupLocation: booking.pickupLocation,
          dropLocation: booking.dropLocation || "N/A",
          pickupDate: booking.pickupDate ? new Date(booking.pickupDate).toLocaleDateString("en-IN") : "N/A",
          pickupTime: booking.pickupTime,
          totalPrice: booking.totalPrice || booking.finalPrice || booking.basePrice,
          paymentStatus: booking.paymentStatus,
          carName: booking.car ? `${booking.car.brand} ${booking.car.model}` : "Vehicle Assigned"
        }
      };
    }

    if (name === "getGoRidoPolicies") {
      const policies = {
        cancellation: "Cancellation Policy: Cancellations made more than 4 hours before scheduled pickup receive a 100% refund. Cancellations 2-4 hours before pickup receive an 80% refund. Cancellations under 2 hours before pickup, or after the driver is dispatched, receive a 50% refund. No-shows are non-refundable.",
        fuel_and_tolls: "Fuel & Toll Policy: For Driver-driven Airport Transfers & Fixed Outstation trips, fuel and tolls are typically inclusive as indicated in the booking summary. For Daily Self-Drive rentals, fuel is on a 'same-to-same' level basis.",
        security_deposit: "Security Deposit: ₹0 (Zero) security deposit for all driver-driven cab bookings. For Self-Drive rentals, a refundable security deposit of ₹3,000 - ₹10,000 (depending on car category) is held and refunded within 48 hours after vehicle inspection.",
        documents_required: "Documents Required: (1) Valid original Driver's License (for self-drive, minimum 1 year old), (2) Govt ID (Aadhaar Card, Passport, or Voter ID). Minimum age requirement is 21 years.",
        driver_allowance: "Driver Allowance & Night Charges: Driver day allowance is included in daily rates. Night allowance of ₹600 applies if the vehicle is driven between 10:00 PM and 06:00 AM.",
        general: "GoRido offers 24/7 roadside assistance, sanitized fleet, GPS-tracked vehicles, and transparent billing with no hidden surprises."
      };
      return { topic: args.topic, policy: policies[args.topic] || policies.general };
    }

    return { error: `Tool ${name} not recognized` };
  } catch (err) {
    console.error(`Error in tool ${name}:`, err);
    return { error: err.message };
  }
}

/**
 * Intelligent GoRido Concierge Engine
 * Handles user inquiries directly using live MongoDB queries when Gemini API is unauthenticated,
 * rate-limited, or unavailable.
 */
async function fallbackChatHandler(userMessage = "") {
  try {
    const text = (userMessage || "").trim();
    const lower = text.toLowerCase();

    // 1. Check for specific Booking ID or Phone Number
    const phoneMatch = text.match(/\b[6-9]\d{9}\b/);
    const objectIdMatch = text.match(/\b[0-9a-fA-F]{24}\b/);
    const isBookingQuery = /status|booking|track|my trip|reserve/i.test(lower);

    if (phoneMatch || objectIdMatch || (isBookingQuery && /\d/.test(text))) {
      const bookingResult = await executeTool("checkBookingStatus", {
        phone: phoneMatch ? phoneMatch[0] : undefined,
        bookingId: objectIdMatch ? objectIdMatch[0] : undefined
      });

      if (bookingResult.found && bookingResult.booking) {
        const b = bookingResult.booking;
        return {
          text: `Here is the current status of your booking:\n\n* **Booking ID**: \`${b.id}\`\n* **Vehicle**: **${b.carName}**\n* **Service**: ${b.serviceType?.toUpperCase() || "Rental"}\n* **Scheduled Pickup**: ${b.pickupDate} at ${b.pickupTime || "Scheduled"}\n* **Route**: ${b.pickupLocation} ➔ ${b.dropLocation}\n* **Total Amount**: ₹${Number(b.totalPrice || 0).toLocaleString("en-IN")}\n* **Booking Status**: **${b.status?.toUpperCase()}**\n* **Payment Status**: ${b.paymentStatus?.toUpperCase() || "PENDING"}\n\nOur dispatch desk has logged your itinerary. If you need any timing modifications, feel free to call our 24/7 hotline at **+91 9873041678**.`,
          recommendedCars: []
        };
      } else {
        return {
          text: `I could not locate an active booking matching **"${phoneMatch ? phoneMatch[0] : (objectIdMatch ? objectIdMatch[0] : text)}"**.\n\n* Please verify your **10-digit mobile number** or 24-character **Booking ID**.\n* If you booked recently, our dispatch team may still be generating your confirmation.\n* You can also connect directly with our support team on WhatsApp or call **+91 9873041678**.`,
          recommendedCars: []
        };
      }
    }

    // 2. Query for 7-Seater / 6-Seater / Family / Large Group / SUV
    if (/7\s*seat|6\s*seat|8\s*seat|family|large\s*group|spacious/i.test(lower)) {
      const carResult = await executeTool("searchCars", { minSeats: 6 });
      const cars = carResult.cars || [];
      return {
        text: `Here are our top **6 and 7-seater family & group vehicles** available in the GoRido fleet:\n\n* **Ample Seating & Reclining Comfort**: Spacious cabin layouts ideal for family vacations, airport transfers, and long highway journeys.\n* **Generous Luggage Capacity**: Dedicated boot space for multiple large suitcases and travel gear.\n* **Transparent Pricing & Verified Chauffeurs**: Includes sanitized vehicle, GPS tracking, and experienced commercial chauffeurs.\n\nClick **Book** below on any vehicle card to customize your travel dates and route:`,
        recommendedCars: cars
      };
    }

    // 3. Airport Transfers & Fares
    if (/airport|flight|terminal|igi|pickup from airport|drop to airport|transfer/i.test(lower)) {
      const carResult = await executeTool("searchCars", { category: "Sedan" });
      let cars = carResult.cars || [];
      if (cars.length === 0) {
        const fallback = await executeTool("searchCars", {});
        cars = fallback.cars || [];
      }
      return {
        text: `GoRido provides dedicated **Airport Transfer Services** (Pickups & Drops) designed for zero stress:\n\n* **Transparent Fixed Pricing**: Airport cab transfers starting from **₹1,299** with zero unexpected surge pricing.\n* **Flight Tracking & Complimentary Wait**: We track live flight status; enjoy up to **60 minutes free waiting time** after landing.\n* **Terminal Meet & Greet**: Our courteous chauffeur greets you right at the arrival gate with your name placard and assists with luggage.\n* **Punctual & Guaranteed**: On-time pickup guaranteed for early morning or late night flights.\n\nSelect a vehicle below to lock in your airport transfer:`,
        recommendedCars: cars
      };
    }

    // 4. Outstation Cab Rates & Round-Trip
    if (/outstation|out-station|out station|round trip|roundtrip|intercity|highway|per km/i.test(lower)) {
      const carResult = await executeTool("searchCars", {});
      const cars = carResult.cars || [];
      return {
        text: `Here is everything you need to know about GoRido **Outstation Travel**:\n\n* **Transparent Round-Trip Policy**: All GoRido outstation bookings are transparent round-trips (calculated as double the one-way distance plus a 30km/2hr city pickup-drop buffer).\n* **Per-KM Pricing**: Fares start from **₹12/km** (Sedans) to **₹18 - ₹22/km** (Premium SUVs like Innova Crysta & Fortuner).\n* **Driver Allowance**: Day allowance is included in daily rates. A night allowance of **₹600** applies only if traveling between 10:00 PM and 06:00 AM.\n* **Zero Hidden Extras**: State taxes, highway tolls, and parking receipts are settled transparently at actual costs.\n\nExplore our most popular highway tourers below:`,
        recommendedCars: cars
      };
    }

    // 5. Cancellation, Security Deposit & Policies
    if (/cancell?ation|refund|deposit|security deposit|terms|policy|policies|document|driver allowance|fuel/i.test(lower)) {
      let topic = "general";
      if (/cancell?ation|refund/i.test(lower)) topic = "cancellation";
      else if (/deposit|security/i.test(lower)) topic = "security_deposit";
      else if (/document|license|licence|aadhaar/i.test(lower)) topic = "documents_required";
      else if (/driver allowance|night/i.test(lower)) topic = "driver_allowance";
      else if (/fuel|toll/i.test(lower)) topic = "fuel_and_tolls";

      const policyResult = await executeTool("getGoRidoPolicies", { topic });
      return {
        text: `**GoRido Official Rental Policies & Terms**:\n\n* **Cancellation & Refunds**: Cancellations made >4 hours before scheduled pickup receive a **100% full refund**. Cancellations 2-4 hours before pickup receive an **80% refund**. Cancellations under 2 hours receive a **50% refund**.\n* **Security Deposit**: **₹0 (Zero) Deposit** on all chauffeur-driven cab bookings. For self-drive rentals, a refundable ₹3,000 - ₹10,000 deposit is inspected and refunded within 48 hours.\n* **Required Documents**: Valid Driver's License (min 1 year old for self-drive) + Government Photo ID (Aadhaar, Passport, or Voter ID).\n* **Driver & Fuel**: Fuel and tolls are inclusive on airport and fixed outstation packages. Driver night allowance (₹600) only applies between 10:00 PM and 06:00 AM.\n\nOur 24/7 team is also reachable on WhatsApp or call at **+91 9873041678**.`,
        recommendedCars: []
      };
    }

    // 6. Specific Brand / Model / Keyword Search (e.g. Innova, Ertiga, Swift, Dzire, Fortuner, Sedan, SUV, Luxury)
    const carKeywords = ["innova", "ertiga", "swift", "dzire", "fortuner", "creta", "scorpio", "sedan", "suv", "hatchback", "luxury", "crysta", "hycross", "baleno", "etios", "audi", "bmw"];
    const matchedKeyword = carKeywords.find((kw) => lower.includes(kw));

    if (matchedKeyword) {
      const isCategory = ["sedan", "suv", "hatchback", "luxury"].includes(matchedKeyword);
      const searchArgs = isCategory ? { category: matchedKeyword } : { keyword: matchedKeyword };
      const carResult = await executeTool("searchCars", searchArgs);
      const cars = carResult.cars || [];

      return {
        text: `Here are the matching vehicles found for **"${matchedKeyword.toUpperCase()}"** in the GoRido fleet:\n\n* Sanitized and commercially registered vehicles with GPS tracking.\n* Real-time pricing, seating capacity, and fuel/transmission specs are listed below.\n* Click **Book** to reserve or configure your trip itinerary:`,
        recommendedCars: cars
      };
    }

    // 7. General Check Booking request without phone/id
    if (/check.*booking|status.*booking|where.*booking|my booking/i.test(lower)) {
      return {
        text: `To look up your GoRido booking status in real time, please share either:\n\n* Your **10-digit registered mobile number** (e.g., \`9873041678\`)\n* Or your **GoRido Booking ID** (24-character reference ID)\n\nOnce provided, I will pull up your assigned vehicle, driver contact, route schedule, and payment details immediately.`,
        recommendedCars: []
      };
    }

    // 8. General Greeting or Helpdesk Default
    const fleetResult = await executeTool("searchCars", {});
    const cars = fleetResult.cars || [];
    return {
      text: `Namaste! 🙏 Welcome to the **GoRido Trip Concierge**.\n\nI can assist you with all your travel requirements:\n* **Find & Compare Fleets**: 4-seater sedans, 7-seater family SUVs, and premium luxury cars\n* **Airport Transfers**: Fixed fare airport pickups & drops with free flight tracking\n* **Outstation Journeys**: Transparent round-trip per-km billing with zero hidden costs\n* **Policies & Status**: Instant cancellation refund rules, ₹0 deposit terms, or live booking lookups\n\nYou can also book through our **4 Flexible Ways to Book**: Online Web Form, WhatsApp (+91 9873041678), this AI Assistant, or Direct Phone Call.\n\nHere are some of our popular available fleet vehicles ready for immediate booking:`,
      recommendedCars: cars
    };
  } catch (err) {
    console.error("fallbackChatHandler error:", err);
    return {
      text: "Namaste! Welcome to GoRido. Please browse our Cars page or reach our 24/7 desk at +91 9873041678.",
      recommendedCars: []
    };
  }
}

/**
 * Handle incoming chat interaction
 * @param {Array} history - Previous messages [{ role: 'user'|'model', text: string }]
 * @param {string} userMessage - Latest message from customer
 */
export async function handleChatMessage(history = [], userMessage = "") {
  const apiKey = process.env.GEMINI_API_KEY;

  // If apiKey is missing, smoothly use GoRido Concierge
  if (!apiKey) {
    return await fallbackChatHandler(userMessage);
  }

  // Format history for Gemini API
  const contents = [];

  // Add previous turns (max last 6 turns to keep context fast and fresh)
  const trimmedHistory = history.slice(-6);
  for (const h of trimmedHistory) {
    if (h.role === "user" || h.role === "model") {
      contents.push({
        role: h.role,
        parts: [{ text: h.text }]
      });
    }
  }

  // Add the current user message
  contents.push({
    role: "user",
    parts: [{ text: userMessage }]
  });

  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-lite-latest:generateContent?key=${apiKey}`;

  let recommendedCars = [];

  try {
    // First call to Gemini
    const payload = {
      systemInstruction: {
        parts: [{ text: SYSTEM_INSTRUCTION }]
      },
      contents,
      tools: TOOLS
    };

    const res = await fetch(apiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await res.json();

    if (!res.ok || data.error) {
      console.warn("Gemini API Error, falling back to GoRido Concierge:", data.error?.message || res.statusText);
      return await fallbackChatHandler(userMessage);
    }

    const candidate = data.candidates?.[0];
    if (!candidate || !candidate.content) {
      return await fallbackChatHandler(userMessage);
    }

    const parts = candidate.content.parts || [];
    const functionCallPart = parts.find((p) => p.functionCall);

    // If Gemini chose to call a tool
    if (functionCallPart && functionCallPart.functionCall) {
      const { name, args } = functionCallPart.functionCall;
      const toolResult = await executeTool(name, args);

      // Collect cars if tool returned them
      if (toolResult && toolResult.cars && Array.isArray(toolResult.cars)) {
        recommendedCars = toolResult.cars;
      } else if (toolResult && toolResult.car) {
        recommendedCars = [toolResult.car];
      }

      // Append model turn with functionCall (including thoughtSignature)
      contents.push(candidate.content);

      // Append tool execution response as user role
      const functionResponseObj = {
        name,
        response: { output: toolResult }
      };
      if (functionCallPart.functionCall.id) {
        functionResponseObj.id = functionCallPart.functionCall.id;
      }

      contents.push({
        role: "user",
        parts: [
          {
            functionResponse: functionResponseObj
          }
        ]
      });

      // Second turn to Gemini to formulate the final answer with tool data
      const res2 = await fetch(apiUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
          contents,
          tools: TOOLS
        })
      });

      const data2 = await res2.json();
      if (data2.error) {
        console.warn("Gemini Turn 2 Error, using fallback:", data2.error);
        return await fallbackChatHandler(userMessage);
      }
      const finalCandidate = data2.candidates?.[0];
      const textParts = finalCandidate?.content?.parts?.filter((p) => p.text).map((p) => p.text).join("\n") || "";
      const finalText = textParts.trim() || (recommendedCars.length > 0 ? `I found ${recommendedCars.length} great vehicles matching your requirements. You can view specifications and book directly below:` : "How else can I assist with your GoRido rental?");


      return {
        text: finalText,
        recommendedCars
      };
    }

    // If no tool was needed (e.g. general greeting or explanation)
    const textPart = parts.find((p) => p.text);
    return {
      text: textPart ? textPart.text : "How may I assist you with your GoRido booking today?",
      recommendedCars: []
    };
  } catch (error) {
    console.warn("handleChatMessage error, falling back to local concierge:", error.message);
    return await fallbackChatHandler(userMessage);
  }
}

