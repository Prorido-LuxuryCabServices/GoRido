import Booking from "../models/Booking.js";
import Car from "../models/Car.js";
import User from "../models/User.js";
import { computeFareBreakdown, computeAirportFareBreakdown } from "./pricingController.js";
import { sendBookingConfirmationEmail } from "../utils/emailService.js";
import { generateInvoicePDF } from "../utils/invoiceGenerator.js";
import { resolveStateFromLocation } from "../utils/gstUtils.js";
import { syncBooking } from "../services/crmSync.js";
import { linkBookingToLead } from "./crmController.js";

// Function to Check Availability of Car for a given Date
const checkAvailability = async (carId, pickupDate, returnDate) => {
    const PENDING_HOLD_MS = 30 * 60 * 1000; // 30 minutes reservation hold window for pending bookings
    const cutoff = new Date(Date.now() - PENDING_HOLD_MS);

    const bookings = await Booking.find({
        car: carId,
        pickupDate: { $lte: new Date(returnDate) },
        returnDate: { $gte: new Date(pickupDate) },
        $or: [
            { status: "confirmed" },
            { status: "pending", createdAt: { $gte: cutoff } }
        ]
    });
    return bookings.length === 0;
};

// API to Check Availability of Cars for given Date and location
export const checkAvailabilityOfCar = async (req, res) => {
    try {
        const { location, pickupDate, returnDate } = req.body;

        const query = { $or: [{ isAvailable: true }, { isAvaliable: true }] };
        if (location) {
            query.location = { $regex: new RegExp(location, "i") };
        }

        const cars = await Car.find(query);

        if (!pickupDate || !returnDate) {
            return res.json({ success: true, availableCars: cars });
        }

        const availableCarsPromises = cars.map(async (car) => {
            const isAvailable = await checkAvailability(car._id, pickupDate, returnDate);
            return { ...car._doc, isAvailable };
        });

        let availableCars = await Promise.all(availableCarsPromises);
        availableCars = availableCars.filter(car => car.isAvailable === true);

        res.json({ success: true, availableCars });
    } catch (error) {
        console.error("Availability error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// API to Create Booking with Dynamic Pricing Calculation
export const createBooking = async (req, res) => {
    try {
        const userId = req.user ? req.user._id : null;
        const {
            car: carId,
            serviceType = "airport_transfer",
            tripSubtype = "airport_pickup",
            airportName = "",
            flightNumber = "",
            pickupLocation,
            dropLocation = "",
            addressState = "",
            addressCity = "",
            addressPinCode = "",
            pickupDate,
            returnDate,
            pickupTime = "10:00 AM",
            dropTime = "08:00 PM",
            passengerCount = 1,
            customerName = "",
            customerPhone = "",
            customerEmail = "",
            isTraveller = true,
            passengerDetails = {},
            addons = {},
            extraKm = 0,
            additionalRequirements = "",
            distanceKm = 0,
            packageHours = 8,
            couponCode = "",
            paymentMethod = "razorpay",
            paymentOption = "full",
            bookingMode = "category",
            bookedSegment = "standard",
            bookedTierName = "",
            bookedModels = ""
        } = req.body;

        if (!carId || !pickupDate || (!pickupLocation && !dropLocation)) {
            return res.json({ success: false, message: "Please fill all required booking details" });
        }

        if (serviceType === "outstation_oneway" || serviceType === "self_drive") {
            return res.json({ success: false, message: "This service is no longer offered. Outstation trips are booked as round trips only — please select Outstation." });
        }

        const carData = await Car.findById(carId);
        if (!carData) {
            return res.json({ success: false, message: "Selected car not found" });
        }

        const effectiveReturnDate = returnDate || pickupDate;
        const isAvailable = await checkAvailability(carId, pickupDate, effectiveReturnDate);
        if (!isAvailable) {
            return res.json({ success: false, message: "Selected vehicle is already booked for these dates" });
        }

        let calculatedPrice = 0;
        let fareBreakdownData = {};
        let baseFare = 0;
        let extraKmRateVal = 0;
        let discountAmountVal = 0;

        if (serviceType === "airport_transfer") {
            const airportFare = await computeAirportFareBreakdown({
                carId,
                tripSubtype,
                airportName,
                extraKm,
                addons,
                couponCode
            });
            calculatedPrice = airportFare.fareBreakdown.totalPayable;
            fareBreakdownData = airportFare.fareBreakdown;
            baseFare = airportFare.fareBreakdown.baseFare;
            extraKmRateVal = airportFare.fareBreakdown.extraKmRate;
            discountAmountVal = airportFare.fareBreakdown.discount;
        } else {
            const generalFare = await computeFareBreakdown({
                serviceType,
                carId,
                city: addressCity || pickupLocation || "All",
                pickupLocation,
                distanceKm,
                packageHours,
                pickupDate,
                returnDate: effectiveReturnDate,
                pickupTime,
                dropTime,
                couponCode
            });
            calculatedPrice = generalFare.totalPrice;
            baseFare = generalFare.basePrice;
            extraKmRateVal = generalFare.perKmRate;
            discountAmountVal = generalFare.discountAmount;
            fareBreakdownData = {
                baseFare: generalFare.basePrice,
                subtotal: generalFare.subtotal,
                discount: generalFare.discountAmount,
                totalPayable: generalFare.totalPrice
            };
        }

        const ownerId = carData.owner || userId || carData._id;

        // Resolve place-of-supply state for GST (CGST+SGST vs IGST) when not explicitly provided
        const resolvedAddressState = addressState
            || resolveStateFromLocation(addressCity)
            || resolveStateFromLocation(pickupLocation)
            || resolveStateFromLocation(airportName)
            || "";

        const booking = await Booking.create({
            car: carId,
            owner: ownerId,
            user: userId,
            bookingMode,
            bookedSegment,
            bookedTierName,
            bookedModels,
            serviceType,
            tripSubtype,
            airportName,
            flightNumber,
            pickupLocation: pickupLocation || airportName,
            dropLocation: dropLocation || airportName,
            addressState: resolvedAddressState,
            addressCity,
            addressPinCode,
            pickupDate: new Date(pickupDate),
            returnDate: new Date(effectiveReturnDate),
            pickupTime,
            passengerCount: Number(passengerCount) || 1,
            customerName: customerName || (req.user ? req.user.name : "Guest Customer"),
            customerPhone: customerPhone || (req.user ? req.user.phone : ""),
            customerEmail: customerEmail || (req.user ? req.user.email : ""),
            isTraveller: isTraveller !== false,
            passengerDetails: passengerDetails || {},
            addons: addons || {},
            selectedColor: "Any",
            extraKm: Number(extraKm) || 0,
            additionalRequirements,
            distanceKm: Number(distanceKm) || 50,
            packageHours: Number(packageHours) || 2,
            basePrice: baseFare,
            airportEntryFee: fareBreakdownData.airportEntryFee || 0,
            airportToll: fareBreakdownData.airportToll || 0,
            extraKmRate: extraKmRateVal,
            extraKmCharges: fareBreakdownData.extraKmAmount || 0,
            discountAmount: discountAmountVal,
            couponCode: couponCode ? couponCode.toUpperCase() : "",
            price: calculatedPrice,
            fareBreakdown: fareBreakdownData,
            paymentOption: paymentOption === "partial" ? "partial" : "full",
            advanceAmount: paymentOption === "partial"
                ? (calculatedPrice > 500 ? Math.max(500, Math.round(calculatedPrice * 0.20)) : calculatedPrice)
                : calculatedPrice,
            remainingAmount: paymentOption === "partial"
                ? Math.max(0, calculatedPrice - (calculatedPrice > 500 ? Math.max(500, Math.round(calculatedPrice * 0.20)) : calculatedPrice))
                : 0,
            amountPaid: 0,
            paymentMethod: "razorpay",
            paymentStatus: "pending",
            status: "pending"
        });

        syncBooking(booking, "booking.created", "website");
        linkBookingToLead(booking);

        // Populate car data for the email notification
        const populatedBooking = await Booking.findById(booking._id).populate("car");
        const recipientEmail = customerEmail || (req.user ? req.user.email : "");
        if (recipientEmail) {
            sendBookingConfirmationEmail({
                booking: populatedBooking || booking,
                customerEmail: recipientEmail
            }).catch(err => console.error("Async confirmation email error:", err.message));
        }

        res.json({
            success: true,
            message: "Booking initiated successfully",
            bookingId: booking._id,
            booking
        });
    } catch (error) {
        console.error("Create booking error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};


// API to List User Bookings
export const getUserBookings = async (req, res) => {
    try {
        const { _id } = req.user;
        const bookings = await Booking.find({ user: _id }).populate("car").sort({ createdAt: -1 });
        res.json({ success: true, bookings });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// API to get one user's booking for the confirmation and receipt page
export const getBookingById = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.bookingId).populate("car user");

        if (!booking) {
            return res.status(404).json({ success: false, message: "Booking not found" });
        }

        // Authorization check to protect customer PII against IDOR
        if (req.user) {
            const isAuthorized =
                req.user.role === "admin" ||
                req.user.role === "owner" ||
                (booking.user && booking.user._id.toString() === req.user._id.toString()) ||
                (booking.customerEmail && booking.customerEmail.toLowerCase().trim() === req.user.email.toLowerCase().trim());

            if (!isAuthorized) {
                return res.status(403).json({ success: false, message: "Unauthorized access to this booking" });
            }
        } else if (booking.user) {
            // Guest attempting to access a booking linked to an existing registered user
            const verifyPhone = req.query.phone ? req.query.phone.replace(/\D/g, "") : "";
            const verifyEmail = req.query.email ? req.query.email.toLowerCase().trim() : "";
            const bPhone = (booking.customerPhone || "").replace(/\D/g, "");
            const bEmail = (booking.customerEmail || "").toLowerCase().trim();

            const phoneMatches = verifyPhone.length >= 10 && bPhone.endsWith(verifyPhone.slice(-10));
            const emailMatches = verifyEmail && bEmail === verifyEmail;

            if (!phoneMatches && !emailMatches) {
                return res.status(401).json({
                    success: false,
                    message: "This booking is linked to a registered account. Please log in or provide registered phone/email to view."
                });
            }
        }

        res.json({ success: true, booking });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// API to track/lookup a booking for guest users (verified by Booking ID + matching Phone or Email)
export const trackBooking = async (req, res) => {
    try {
        const { bookingId, identifier } = req.body;

        if (!bookingId || !identifier) {
            return res.status(400).json({
                success: false,
                message: "Please provide both your Booking ID and your registered phone number or email."
            });
        }

        const trimmedId = String(bookingId).trim().replace(/^#/, "");
        const trimmedIdentifier = String(identifier).trim().toLowerCase();
        const identifierDigits = trimmedIdentifier.replace(/\D/g, "");

        let booking = null;
        if (/^[0-9a-fA-F]{24}$/.test(trimmedId)) {
            booking = await Booking.findById(trimmedId).populate("car user");
        } else if (/^[0-9a-fA-F]{6,12}$/i.test(trimmedId)) {
            // Find recent candidate bookings matching phone or email and match the suffix
            const query = {};
            if (trimmedIdentifier.includes("@")) {
                query.customerEmail = new RegExp(`^${trimmedIdentifier}$`, "i");
            } else if (identifierDigits.length >= 10) {
                query.customerPhone = new RegExp(`${identifierDigits.slice(-10)}$`);
            }
            const candidates = await Booking.find(query).sort({ createdAt: -1 }).limit(15).populate("car user");
            booking = candidates.find(b => b._id.toString().toLowerCase().endsWith(trimmedId.toLowerCase()));
        } else {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid Booking ID (e.g., DE7C2625 or 24-character ID) from your confirmation screen."
            });
        }

        if (!booking) {
            return res.status(404).json({
                success: false,
                message: "No booking found matching this Reference ID and customer details. Please verify and try again."
            });
        }

        // Verification check against phone or email to protect customer privacy
        const bookingPhoneDigits = (booking.customerPhone || "").replace(/\D/g, "");
        const bookingEmail = (booking.customerEmail || "").trim().toLowerCase();

        const phoneMatches = identifierDigits.length >= 10 && bookingPhoneDigits.endsWith(identifierDigits.slice(-10));
        const emailMatches = trimmedIdentifier.includes("@") && bookingEmail === trimmedIdentifier;

        if (!phoneMatches && !emailMatches) {
            return res.status(401).json({
                success: false,
                message: "Verification failed. The phone number or email does not match the details for this booking."
            });
        }

        res.json({
            success: true,
            booking
        });
    } catch (error) {
        console.error("trackBooking error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// API to Cancel User Booking
export const cancelUserBooking = async (req, res) => {
    try {
        const { _id: userId } = req.user;
        const { bookingId, reason } = req.body;

        const booking = await Booking.findById(bookingId);
        if (!booking) {
            return res.json({ success: false, message: "Booking not found" });
        }

        if (!booking.user || booking.user.toString() !== userId.toString()) {
            return res.json({ success: false, message: "Unauthorized" });
        }

        if (booking.status === "completed") {
            return res.json({ success: false, message: "Cannot cancel a completed booking" });
        }

        booking.status = "cancelled";
        booking.cancellationReason = reason || "Cancelled by user";
        await booking.save();
        syncBooking(booking, "booking.cancelled");

        res.json({ success: true, message: "Booking cancelled successfully", booking });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// API to get Owner / Admin Bookings with optional Pagination
export const getOwnerBookings = async (req, res) => {
    try {
        if (req.user.role !== "owner" && req.user.role !== "admin") {
            return res.json({ success: false, message: "Unauthorized" });
        }

        const page = parseInt(req.query.page, 10) || 1;
        const limit = parseInt(req.query.limit, 10) || 0; // 0 means return all (backwards compatible)

        let query = Booking.find({})
            .populate("car user")
            .select("-user.password")
            .sort({ createdAt: -1 });

        const totalBookings = await Booking.countDocuments();

        if (limit > 0) {
            const skip = (page - 1) * limit;
            query = query.skip(skip).limit(limit);
        }

        const bookings = await query;

        res.json({
            success: true,
            bookings,
            pagination: limit > 0 ? {
                total: totalBookings,
                page,
                limit,
                pages: Math.ceil(totalBookings / limit)
            } : null
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// API to change booking status and payment status (Admin)
export const changeBookingStatus = async (req, res) => {
    try {
        const { bookingId, status, paymentStatus } = req.body;

        const booking = await Booking.findById(bookingId);
        if (!booking) {
            return res.json({ success: false, message: "Booking not found" });
        }

        if (status) {
            booking.status = status;
        }
        if (paymentStatus) {
            booking.paymentStatus = paymentStatus;
        }

        await booking.save();
        syncBooking(booking, "booking.status_changed");

        res.json({ success: true, message: "Booking updated successfully", booking });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// API: Customer Submit Trip Review & Rating
export const submitReview = async (req, res) => {
    try {
        const { bookingId, rating, review } = req.body;

        if (!bookingId || !rating) {
            return res.json({ success: false, message: "Booking ID and numeric rating (1-5) are required" });
        }

        const booking = await Booking.findById(bookingId);
        if (!booking) {
            return res.json({ success: false, message: "Booking not found" });
        }

        // Verify authorization: check either req.user._id or customerEmail
        const isOwnerOfBooking =
            (req.user && booking.user && booking.user.toString() === req.user._id.toString()) ||
            (req.user && booking.customerEmail && booking.customerEmail.toLowerCase().trim() === req.user.email.toLowerCase().trim());

        if (!isOwnerOfBooking && req.user.role !== "admin") {
            return res.json({ success: false, message: "You can only review your own trips" });
        }

        booking.rating = Number(rating);
        booking.review = (review || "").trim();
        booking.reviewedAt = new Date();
        await booking.save();

        // Award 50 bonus loyalty points to user for reviewing!
        if (req.user) {
            await User.findByIdAndUpdate(req.user._id, { $inc: { loyaltyPoints: 50 } });
        }

        res.json({
            success: true,
            message: "Thank you for your feedback! 50 GoRido Reward Points have been added to your account.",
            booking
        });
    } catch (error) {
        console.error("submitReview error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// API: Modify Booking Dates & Times
export const modifyBooking = async (req, res) => {
    try {
        const { bookingId, pickupDate, returnDate, pickupTime, notes } = req.body;

        if (!bookingId || !pickupDate || !returnDate) {
            return res.json({ success: false, message: "Booking ID, new pickup and return dates are required" });
        }

        const booking = await Booking.findById(bookingId);
        if (!booking) {
            return res.json({ success: false, message: "Booking not found" });
        }

        const isOwnerOfBooking =
            (req.user && booking.user && booking.user.toString() === req.user._id.toString()) ||
            (req.user && booking.customerEmail && booking.customerEmail.toLowerCase().trim() === req.user.email.toLowerCase().trim()) ||
            req.user.role === "admin" || req.user.role === "owner";

        if (!isOwnerOfBooking) {
            return res.json({ success: false, message: "Unauthorized to modify this booking" });
        }

        if (booking.status === "cancelled" || booking.status === "completed") {
            return res.json({ success: false, message: `Cannot modify a ${booking.status} trip` });
        }

        // Check if car is available for the new date range (excluding current booking)
        const conflictingBookings = await Booking.find({
            _id: { $ne: booking._id },
            car: booking.car,
            status: { $in: ["pending", "confirmed"] },
            pickupDate: { $lte: new Date(returnDate) },
            returnDate: { $gte: new Date(pickupDate) }
        });

        if (conflictingBookings.length > 0) {
            return res.json({
                success: false,
                message: "Vehicle is already booked by another customer for the selected dates. Please choose alternative dates."
            });
        }

        // Log modification history
        booking.modificationHistory.push({
            modifiedAt: new Date(),
            previousPickupDate: booking.pickupDate,
            previousReturnDate: booking.returnDate,
            previousPickupTime: booking.pickupTime,
            previousPrice: booking.price,
            priceDifference: 0,
            notes: notes || "Dates adjusted by user"
        });

        booking.pickupDate = new Date(pickupDate);
        booking.returnDate = new Date(returnDate);
        if (pickupTime) booking.pickupTime = pickupTime;

        await booking.save();

        res.json({
            success: true,
            message: "Your booking dates have been successfully updated!",
            booking
        });
    } catch (error) {
        console.error("modifyBooking error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// API: Get Booked Dates for Car Availability Calendar
export const getBookedDates = async (req, res) => {
    try {
        const { carId } = req.params;
        if (!carId) {
            return res.json({ success: false, message: "Car ID is required" });
        }

        // Fetch all upcoming confirmed/pending bookings
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const bookings = await Booking.find({
            car: carId,
            status: { $in: ["confirmed", "pending"] },
            returnDate: { $gte: today }
        }).select("pickupDate returnDate");

        const bookedRanges = bookings.map(b => ({
            from: b.pickupDate,
            to: b.returnDate
        }));

        res.json({ success: true, bookedRanges });
    } catch (error) {
        console.error("getBookedDates error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// API: Download PDF Tax Invoice
export const downloadInvoice = async (req, res) => {
    try {
        const { bookingId } = req.params;
        const booking = await Booking.findById(bookingId).populate("car user");

        if (!booking) {
            return res.status(404).json({ success: false, message: "Booking not found" });
        }

        // Authorization check
        if (req.user) {
            const isAuthorized =
                req.user.role === "admin" ||
                req.user.role === "owner" ||
                (booking.user && booking.user._id.toString() === req.user._id.toString()) ||
                (booking.customerEmail && booking.customerEmail.toLowerCase().trim() === req.user.email.toLowerCase().trim());

            if (!isAuthorized) {
                return res.status(403).json({ success: false, message: "Unauthorized access to this invoice" });
            }
        } else if (booking.user) {
            const verifyPhone = req.query.phone ? req.query.phone.replace(/\D/g, "") : "";
            const verifyEmail = req.query.email ? req.query.email.toLowerCase().trim() : "";
            const bPhone = (booking.customerPhone || "").replace(/\D/g, "");
            const bEmail = (booking.customerEmail || "").toLowerCase().trim();

            const phoneMatches = verifyPhone.length >= 10 && bPhone.endsWith(verifyPhone.slice(-10));
            const emailMatches = verifyEmail && bEmail === verifyEmail;

            if (!phoneMatches && !emailMatches) {
                return res.status(401).json({
                    success: false,
                    message: "Please log in or verify registered phone/email to download this invoice."
                });
            }
        }

        res.setHeader("Content-Type", "application/pdf");
        res.setHeader("Content-Disposition", `attachment; filename="GoRido-Invoice-${booking._id.toString().slice(-6).toUpperCase()}.pdf"`);

        generateInvoicePDF(booking, res);
    } catch (error) {
        console.error("downloadInvoice error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};
