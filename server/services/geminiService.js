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
 * Handle incoming chat interaction
 * @param {Array} history - Previous messages [{ role: 'user'|'model', text: string }]
 * @param {string} userMessage - Latest message from customer
 */
export async function handleChatMessage(history = [], userMessage = "") {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return {
      text: "GoRido AI is temporarily unavailable. Please contact our 24/7 team at +91 9873041678 for assistance.",
      recommendedCars: []
    };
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
      console.error("Gemini API Error:", data.error);
      return {
        text: "I am having trouble connecting right now. Please browse our Cars page or reach us at +91 9873041678.",
        recommendedCars: []
      };
    }

    const candidate = data.candidates?.[0];
    if (!candidate || !candidate.content) {
      return {
        text: "I didn't quite catch that. How can I help you with your car rental today?",
        recommendedCars: []
      };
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
      contents.push({
        role: "user",
        parts: [
          {
            functionResponse: {
              name,
              response: toolResult
            }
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
        console.error("Gemini Turn 2 Error:", data2.error);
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
    console.error("handleChatMessage error:", error);
    return {
      text: "Sorry, I ran into an error while processing your request. Please try again or explore our fleet directly on the Cars page.",
      recommendedCars: []
    };
  }
}
