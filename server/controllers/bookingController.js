import Booking from "../models/Booking.js";
import Car from "../models/Car.js";
import { computeFareBreakdown, computeAirportFareBreakdown } from "./pricingController.js";
import { sendBookingConfirmationEmail } from "../utils/emailService.js";

// Function to Check Availability of Car for a given Date
const checkAvailability = async (carId, pickupDate, returnDate) => {
    const bookings = await Booking.find({
        car: carId,
        status: { $in: ["pending", "confirmed"] },
        pickupDate: { $lte: new Date(returnDate) },
        returnDate: { $gte: new Date(pickupDate) },
    });
    return bookings.length === 0;
};

// API to Check Availability of Cars for given Date and location
export const checkAvailabilityOfCar = async (req, res) => {
    try {
        const { location, pickupDate, returnDate } = req.body;

        const query = { isAvaliable: true };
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
            passengerCount = 1,
            customerName = "",
            customerPhone = "",
            customerEmail = "",
            isTraveller = true,
            passengerDetails = {},
            addons = {},
            extraKm = 0,
            additionalRequirements = "",
            selectedColor = "White",
            distanceKm = 50,
            packageHours = 2,
            couponCode = "",
            paymentMethod = "pay_on_pickup"
        } = req.body;

        if (!carId || !pickupDate || (!pickupLocation && !dropLocation)) {
            return res.json({ success: false, message: "Please fill all required booking details" });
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

        const booking = await Booking.create({
            car: carId,
            owner: ownerId,
            user: userId,
            serviceType,
            tripSubtype,
            airportName,
            flightNumber,
            pickupLocation: pickupLocation || airportName,
            dropLocation: dropLocation || airportName,
            addressState,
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
            selectedColor: selectedColor || "White",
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
            paymentMethod,
            paymentStatus: paymentMethod === "razorpay" ? "pending" : "pending",
            status: "pending"
        });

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
            return res.json({ success: false, message: "Booking not found" });
        }

        // Allow direct receipt view with valid booking ID or authenticated matching user
        res.json({ success: true, booking });
    } catch (error) {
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

        if (booking.user.toString() !== userId.toString()) {
            return res.json({ success: false, message: "Unauthorized" });
        }

        if (booking.status === "completed") {
            return res.json({ success: false, message: "Cannot cancel a completed booking" });
        }

        booking.status = "cancelled";
        booking.cancellationReason = reason || "Cancelled by user";
        await booking.save();

        res.json({ success: true, message: "Booking cancelled successfully", booking });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// API to get Owner / Admin Bookings
export const getOwnerBookings = async (req, res) => {
    try {
        if (req.user.role !== "owner" && req.user.role !== "admin") {
            return res.json({ success: false, message: "Unauthorized" });
        }

        const bookings = await Booking.find({})
            .populate("car user")
            .select("-user.password")
            .sort({ createdAt: -1 });

        res.json({ success: true, bookings });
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

        res.json({ success: true, message: "Booking updated successfully", booking });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
