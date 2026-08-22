import Booking from "../models/Booking.js";
import Car from "../models/Car.js";
import { computeFareBreakdown } from "./pricingController.js";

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
        const { _id: userId } = req.user;
        const {
            car: carId,
            serviceType = "daily_rental",
            pickupLocation,
            dropLocation = "",
            pickupDate,
            returnDate,
            pickupTime = "10:00 AM",
            passengerCount = 1,
            customerName = "",
            customerPhone = "",
            customerEmail = "",
            additionalRequirements = "",
            distanceKm = 0,
            packageHours = 8,
            couponCode = "",
            paymentMethod = "pay_on_pickup"
        } = req.body;

        if (!carId || !pickupDate || !returnDate || !pickupLocation) {
            return res.json({ success: false, message: "Please fill all required booking details" });
        }

        const carData = await Car.findById(carId);
        if (!carData) {
            return res.json({ success: false, message: "Selected car not found" });
        }

        const isAvailable = await checkAvailability(carId, pickupDate, returnDate);
        if (!isAvailable) {
            return res.json({ success: false, message: "Selected vehicle is already booked for these dates" });
        }

        // Calculate authoritative fare breakdown via Pricing Engine
        const fare = await computeFareBreakdown({
            serviceType,
            carId,
            distanceKm,
            packageHours,
            pickupDate,
            returnDate,
            pickupTime,
            couponCode
        });

        const ownerId = carData.owner || userId;

        const booking = await Booking.create({
            car: carId,
            owner: ownerId,
            user: userId,
            serviceType,
            pickupLocation,
            dropLocation,
            pickupDate: new Date(pickupDate),
            returnDate: new Date(returnDate),
            pickupTime,
            passengerCount: Number(passengerCount) || 1,
            customerName: customerName || req.user.name,
            customerPhone: customerPhone || req.user.phone || "",
            customerEmail: customerEmail || req.user.email,
            additionalRequirements,
            distanceKm: Number(distanceKm) || 0,
            packageHours: Number(packageHours) || 0,
            basePrice: fare.basePrice,
            extraKmRate: fare.perKmRate,
            driverAllowance: fare.driverAllowance,
            taxAmount: fare.taxAmount,
            discountAmount: fare.discountAmount,
            couponCode: fare.appliedCoupon ? fare.appliedCoupon.code : "",
            price: fare.totalPrice,
            paymentMethod,
            paymentStatus: paymentMethod === "razorpay" ? "pending" : "pending",
            status: "pending"
        });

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

        // Allow owner/admin or the booked user to view
        const isUser = req.user && booking.user && booking.user._id.toString() === req.user._id.toString();
        const isOwner = req.user && (req.user.role === "owner" || req.user.role === "admin");

        if (!isUser && !isOwner) {
            return res.json({ success: false, message: "Unauthorized access to this booking" });
        }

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
