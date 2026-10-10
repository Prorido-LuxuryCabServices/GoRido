import imagekit from "../configs/imageKit.js";
import Booking from "../models/Booking.js";
import Car from "../models/Car.js";
import User from "../models/User.js";
import Enquiry from "../models/Enquiry.js";
import OwnerRequest from "../models/OwnerRequest.js";
import Vendor from "../models/Vendor.js";
import fs from "fs";
import crypto from "crypto";
import bcrypt from "bcrypt";
import { syncFleetFromGoogleSheet } from "../utils/sheetSync.js";
import { sendOwnerAccessRequestEmail, sendDriverAssignedEmail } from "../utils/emailService.js";
import { computeFareBreakdown } from "./pricingController.js";
import { syncBooking } from "../services/crmSync.js";

// API to Sync Fleet Directly from Google Sheet
export const syncGoogleSheetFleet = async (req, res) => {
    try {
        const result = await syncFleetFromGoogleSheet();
        res.json(result);
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// API to Request Owner / Partner Access (Dispatches email to hussainasghar017@gmail.com)
export const requestOwnerAccess = async (req, res) => {
    try {
        const { _id, email: userEmail, name: userName } = req.user;
        const { name, email, phone, city, fleetSize, message } = req.body;

        const reqName = name || userName || "Partner Requester";
        const reqEmail = email || userEmail;
        const reqPhone = phone || req.user.phone || "";

        // If user is already the primary admin or owner
        if (req.user.role === 'owner' || req.user.role === 'admin' || reqEmail.toLowerCase() === 'cs@gorido.in' || reqEmail.toLowerCase() === 'rshekhar418@gmail.com' || reqEmail.toLowerCase() === 'hussainasghar017@gmail.com') {
            return res.json({
                success: true,
                isAlreadyOwner: true,
                message: "You already have owner/admin privileges."
            });
        }

        // Create or update OwnerRequest record
        const newRequest = await OwnerRequest.create({
            user: _id,
            name: reqName,
            email: reqEmail,
            phone: reqPhone,
            city: city || "",
            fleetSize: fleetSize || "1-5 Vehicles",
            message: message || "",
            status: "pending"
        });

        // Dispatch email notification to hussainasghar017@gmail.com
        const emailResult = await sendOwnerAccessRequestEmail({
            name: reqName,
            email: reqEmail,
            phone: reqPhone,
            city: city || "",
            fleetSize: fleetSize || "1-5 Vehicles",
            message: message || ""
        });

        if (emailResult.sent) {
            await OwnerRequest.findByIdAndUpdate(newRequest._id, { emailSent: true });
        }

        res.json({
            success: true,
            message: "Access request submitted! An email has been sent to hussainasghar017@gmail.com for review."
        });
    } catch (error) {
        console.error("Owner access request error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// API to View all Owner Access Requests (For Hussain in Admin Panel)
export const getOwnerRequests = async (req, res) => {
    try {
        const requests = await OwnerRequest.find({}).populate('user', 'name email role').sort({ createdAt: -1 });
        res.json({ success: true, requests });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// API to Approve an Owner Access Request
export const approveOwnerRequest = async (req, res) => {
    try {
        const { requestId } = req.body;
        const request = await OwnerRequest.findById(requestId);
        if (!request) {
            return res.json({ success: false, message: "Request not found" });
        }

        await User.findByIdAndUpdate(request.user, { role: "owner" });
        await OwnerRequest.findByIdAndUpdate(requestId, { status: "approved" });

        res.json({ success: true, message: `Access granted! ${request.name} is now an owner.` });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// API to Reject an Owner Access Request
export const rejectOwnerRequest = async (req, res) => {
    try {
        const { requestId } = req.body;
        await OwnerRequest.findByIdAndUpdate(requestId, { status: "rejected" });
        res.json({ success: true, message: "Request rejected." });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Protected Role Switch (Only allows hussainasghar017@gmail.com or already verified owners)
export const changeRoleToOwner = async (req, res) => {
    try {
        const { _id, email, role } = req.user;
        if (email?.toLowerCase() === 'hussainasghar017@gmail.com' || role === 'owner' || role === 'admin') {
            await User.findByIdAndUpdate(_id, { role: "owner" });
            return res.json({ success: true, message: "Welcome to GoRido Admin Panel." });
        }
        res.json({
            success: false,
            requiresRequest: true,
            message: "Owner access requires administrator approval. Please submit an access request."
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// API to List / Add Car
// Uploads one car photo to ImageKit and returns a resized WebP URL
const uploadCarImage = async (imageFile) => {
    const fileBuffer = fs.readFileSync(imageFile.path);
    const response = await imagekit.upload({
        file: fileBuffer,
        fileName: imageFile.originalname,
        folder: '/cars'
    });

    return imagekit.url({
        path: response.filePath,
        transformation: [
            { width: '1280' },
            { quality: 'auto' },
            { format: 'webp' }
        ]
    });
};

export const addCar = async (req, res) => {
    try {
        const { _id } = req.user;
        let car = JSON.parse(req.body.carData || "{}");
        const files = req.files || {};
        const mainImageFile = files.f3qv?.[0] || files.image?.[0];

        let image = car.image || "";
        let images = car.images || {};

        if (mainImageFile) {
            image = await uploadCarImage(mainImageFile);
            images.f3qv = image;
        }

        const viewFields = ['front', 'inside', 'side', 'rear'];
        for (const view of viewFields) {
            const imageFile = files[view]?.[0];
            if (imageFile) {
                images[view] = await uploadCarImage(imageFile);
            }
        }

        if (!image && !car.image) {
            return res.json({ success: false, message: "A main car image or image URL is required" });
        }

        const newCar = await Car.create({
            ...car,
            owner: _id,
            image: image || car.image,
            images,
            pricePerKm: car.pricePerKm || 12,
            baseFare: car.baseFare || 450,
            features: car.features || ['GPS Navigation', 'Air Conditioning', 'Bluetooth', 'Airbags']
        });

        res.json({ success: true, message: "Car added successfully", car: newCar });
    } catch (error) {
        console.error("Add car error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Fields an admin may change on an existing car (everything the pricing engine and fleet pages read)
const EDITABLE_CAR_TEXT = ["brand", "model", "name", "category", "segment", "segment_name", "luggage", "fuel_type", "transmission", "location", "description", "image"];
const EDITABLE_CAR_NUMBERS = [
    "year", "seating_capacity", "baggage_capacity",
    "pricePerDay", "pricePerKm", "baseFare", "starting_from",
    "outstation_base_price", "outstation_included_km", "extra_km_rate", "extra_hour_rate", "waiting_per_hour",
    "driver_allowance_day", "driver_allowance_night",
    "airport_base_price", "airport_included_km", "airport_included_hours",
    "city_base_price_1", "city_included_km_1", "city_included_hours_1",
    "city_base_price_2", "city_included_km_2", "city_included_hours_2",
    "city_base_price_3", "city_included_km_3", "city_included_hours_3",
    "city_full_day_price", "city_full_day_km",
];

// API to Update an existing Car (details, pricing, photos)
export const updateCar = async (req, res) => {
    try {
        const input = JSON.parse(req.body.carData || "{}");
        const carId = input._id || input.id || req.body.carId;
        const car = carId ? await Car.findById(carId) : null;
        if (!car) {
            return res.json({ success: false, message: "Car not found" });
        }

        for (const key of EDITABLE_CAR_TEXT) {
            if (typeof input[key] === "string") car[key] = input[key].trim();
        }
        for (const key of EDITABLE_CAR_NUMBERS) {
            if (input[key] === undefined || input[key] === "") continue;
            const value = Number(input[key]);
            if (!Number.isFinite(value) || value < 0) {
                return res.json({ success: false, message: `"${key}" must be a positive number` });
            }
            car[key] = value;
        }
        if (Array.isArray(input.features)) car.features = input.features.map(String).filter(Boolean);
        if (typeof input.isAvailable === "boolean") {
            car.isAvailable = input.isAvailable;
            car.isAvaliable = input.isAvailable;
        }

        // new photos replace old ones view by view; views without a new file are kept
        const files = req.files || {};
        const mainImageFile = files.f3qv?.[0] || files.image?.[0];
        const images = { ...(car.images?.toObject ? car.images.toObject() : car.images || {}) };
        if (mainImageFile) {
            car.image = await uploadCarImage(mainImageFile);
            images.f3qv = car.image;
        }
        for (const view of ["front", "inside", "side", "rear"]) {
            const imageFile = files[view]?.[0];
            if (imageFile) images[view] = await uploadCarImage(imageFile);
        }
        car.images = images;
        if (!car.name) car.name = `${car.brand} ${car.model}`;

        await car.save();
        res.json({ success: true, message: "Car updated successfully", car });
    } catch (error) {
        console.error("Update car error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// API to List Owner Cars
export const getOwnerCars = async (req, res) => {
    try {
        const cars = await Car.find({}).sort({ createdAt: -1 });
        res.json({ success: true, cars });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// API to Toggle Car Availability
export const toggleCarAvailability = async (req, res) => {
    try {
        const { carId } = req.body;
        const car = await Car.findById(carId);

        if (!car) {
            return res.json({ success: false, message: "Car not found" });
        }

        const currentVal = (car.isAvailable !== undefined ? car.isAvailable : car.isAvaliable);
        car.isAvailable = !currentVal;
        car.isAvaliable = !currentVal;
        await car.save();

        res.json({
            success: true,
            message: `Car marked as ${car.isAvailable ? 'Available' : 'Unavailable'}`,
            isAvailable: car.isAvailable,
            isAvaliable: car.isAvaliable
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// API to delete a car
export const deleteCar = async (req, res) => {
    try {
        const { carId } = req.body;
        await Car.findByIdAndDelete(carId);
        res.json({ success: true, message: "Car removed from platform" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// API to get Dashboard Data
export const getDashboardData = async (req, res) => {
    try {
        const cars = await Car.find({});
        const bookings = await Booking.find({}).populate('car user').sort({ createdAt: -1 });
        const users = await User.find({ role: 'user' });
        const enquiries = await Enquiry.find({});

        const pendingBookings = bookings.filter(b => b.status === "pending").length;
        const confirmedBookings = bookings.filter(b => b.status === "confirmed").length;
        const completedBookings = bookings.filter(b => b.status === "completed").length;
        const cancelledBookings = bookings.filter(b => b.status === "cancelled").length;

        const totalRevenue = bookings
            .filter(b => b.status === 'confirmed' || b.status === 'completed' || b.paymentStatus === 'paid')
            .reduce((acc, b) => acc + (b.price || 0), 0);

        // Revenue by service type
        const serviceRevenue = bookings.reduce((acc, b) => {
            const type = b.serviceType || 'daily_rental';
            acc[type] = (acc[type] || 0) + (b.price || 0);
            return acc;
        }, {});

        const dashboardData = {
            totalCars: cars.length,
            totalBookings: bookings.length,
            totalCustomers: users.length,
            totalEnquiries: enquiries.length,
            pendingEnquiries: enquiries.filter(e => e.status === 'new').length,
            pendingBookings,
            confirmedBookings,
            completedBookings,
            cancelledBookings,
            recentBookings: bookings.slice(0, 5),
            monthlyRevenue: totalRevenue,
            serviceRevenue
        };

        res.json({ success: true, dashboardData });
    } catch (error) {
        console.error("Dashboard error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// API to get all customers with booking statistics
export const getAllCustomers = async (req, res) => {
    try {
        const page = parseInt(req.query.page, 10) || 1;
        const limit = parseInt(req.query.limit, 10) || 0;

        let query = User.find({}).select("-password").sort({ createdAt: -1 });
        const totalCustomers = await User.countDocuments();

        if (limit > 0) {
            const skip = (page - 1) * limit;
            query = query.skip(skip).limit(limit);
        }

        const users = await query;
        const bookings = await Booking.find({});

        const customerList = users.map(user => {
            const userBookings = bookings.filter(b => b.user && b.user.toString() === user._id.toString());
            const totalSpent = userBookings
                .filter(b => b.status === 'confirmed' || b.status === 'completed' || b.paymentStatus === 'paid')
                .reduce((sum, b) => sum + (b.price || 0), 0);

            return {
                ...user._doc,
                bookingCount: userBookings.length,
                totalSpent,
                lastBooking: userBookings[0]?.createdAt || null
            };
        });

        res.json({
            success: true,
            customers: customerList,
            pagination: limit > 0 ? {
                total: totalCustomers,
                page,
                limit,
                pages: Math.ceil(totalCustomers / limit)
            } : null
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// API to update user image
export const updateUserImage = async (req, res) => {
    try {
        const { _id } = req.user;
        const imageFile = req.file;
        let finalImageUrl = "";

        if (imageFile) {
            const fileBuffer = fs.readFileSync(imageFile.path);

            if (process.env.IMAGEKIT_PUBLIC_KEY && process.env.IMAGEKIT_PRIVATE_KEY && process.env.IMAGEKIT_URL_ENDPOINT) {
                try {
                    const response = await imagekit.upload({
                        file: fileBuffer,
                        fileName: imageFile.originalname,
                        folder: '/users'
                    });

                    finalImageUrl = imagekit.url({
                        path: response.filePath,
                        transformation: [
                            { width: '400' },
                            { quality: 'auto' },
                            { format: 'webp' }
                        ]
                    });
                } catch (ikErr) {
                    console.warn("ImageKit upload error, falling back to data URL:", ikErr.message);
                }
            }

            // Resilient Fallback: Convert to Base64 data URL
            if (!finalImageUrl) {
                const mime = imageFile.mimetype || 'image/jpeg';
                finalImageUrl = `data:${mime};base64,${fileBuffer.toString('base64')}`;
            }

            // Cleanup local temp file
            try {
                if (fs.existsSync(imageFile.path)) {
                    fs.unlinkSync(imageFile.path);
                }
            } catch (cleanupErr) {
                // Ignore cleanup errors
            }
        } else if (req.body && req.body.imageUrl) {
            finalImageUrl = req.body.imageUrl;
        } else {
            return res.json({ success: false, message: "No image provided" });
        }

        const updatedUser = await User.findByIdAndUpdate(
            _id,
            { image: finalImageUrl },
            { new: true }
        ).select("-password");

        res.json({
            success: true,
            message: "Profile photo updated successfully",
            image: finalImageUrl,
            user: updatedUser
        });
    } catch (error) {
        console.error("updateUserImage error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// API to Assign Driver to Booking & Dispatch Customer Notification
export const assignDriver = async (req, res) => {
    try {
        const { bookingId, driverName, driverPhone, vehicleNumber, driverETA } = req.body;

        if (!bookingId || !driverName || !driverPhone) {
            return res.json({ success: false, message: "Booking ID, Driver Name, and Driver Phone are required." });
        }

        const booking = await Booking.findById(bookingId).populate("car user");
        if (!booking) {
            return res.json({ success: false, message: "Booking not found" });
        }

        booking.driverName = driverName.trim();
        booking.driverPhone = driverPhone.trim();
        booking.vehicleNumber = (vehicleNumber || "").trim().toUpperCase();
        booking.driverETA = (driverETA || "").trim();
        booking.driverAssignedAt = new Date();
        if (booking.status === "pending") {
            booking.status = "confirmed";
        }
        await booking.save();

        // Dispatch Email Notification to Customer
        const targetEmail = booking.customerEmail || (booking.user ? booking.user.email : "");
        if (targetEmail) {
            sendDriverAssignedEmail({
                booking,
                customerEmail: targetEmail
            }).catch(err => console.error("Async driver assign email error:", err.message));
        }

        res.json({
            success: true,
            message: `Driver ${driverName} assigned to Booking #${booking._id.toString().slice(-6).toUpperCase()} and customer notified!`,
            booking
        });
    } catch (error) {
        console.error("Assign driver error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// ==========================================
// VENDOR MANAGEMENT & WHITELISTING (ADM-01, ADM-02)
// ==========================================

// Get all vendors with optional search & filter
export const getVendors = async (req, res) => {
    try {
        const { search = "", whitelistedOnly = "false" } = req.query;
        const query = {};

        if (whitelistedOnly === "true") {
            query.isWhitelisted = true;
        }

        if (search.trim()) {
            const regex = new RegExp(search.trim(), "i");
            query.$or = [
                { companyName: regex },
                { name: regex },
                { phone: regex },
                { city: regex }
            ];
        }

        const vendors = await Vendor.find(query).sort({ isWhitelisted: -1, createdAt: -1 });
        res.json({ success: true, vendors });
    } catch (error) {
        console.error("getVendors error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Add single vendor
export const addVendor = async (req, res) => {
    try {
        const { name, companyName, phone, email, city, fleetSize, isWhitelisted, rating, notes } = req.body;

        if (!name || !companyName || !phone) {
            return res.json({ success: false, message: "Name, Company Name, and Phone number are required." });
        }

        const existing = await Vendor.findOne({ phone: phone.trim() });
        if (existing) {
            return res.json({ success: false, message: `A vendor with phone ${phone} already exists (${existing.companyName}).` });
        }

        const vendor = await Vendor.create({
            name: name.trim(),
            companyName: companyName.trim(),
            phone: phone.trim(),
            email: (email || "").trim(),
            city: (city || "All India").trim(),
            fleetSize: Number(fleetSize) || 5,
            isWhitelisted: isWhitelisted !== undefined ? Boolean(isWhitelisted) : true,
            rating: Number(rating) || 4.8,
            notes: (notes || "").trim()
        });

        res.json({ success: true, message: `Vendor '${vendor.companyName}' added successfully!`, vendor });
    } catch (error) {
        console.error("addVendor error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Update vendor
export const updateVendor = async (req, res) => {
    try {
        const { id, name, companyName, phone, email, city, fleetSize, isWhitelisted, rating, notes } = req.body;
        if (!id) return res.json({ success: false, message: "Vendor ID is required." });

        const vendor = await Vendor.findByIdAndUpdate(
            id,
            { name, companyName, phone, email, city, fleetSize, isWhitelisted, rating, notes },
            { new: true }
        );

        if (!vendor) return res.json({ success: false, message: "Vendor not found." });
        res.json({ success: true, message: `Vendor '${vendor.companyName}' updated!`, vendor });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Delete vendor
export const deleteVendor = async (req, res) => {
    try {
        const { id } = req.body;
        if (!id) return res.json({ success: false, message: "Vendor ID is required." });
        await Vendor.findByIdAndDelete(id);
        res.json({ success: true, message: "Vendor removed successfully." });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Toggle Vendor Whitelist status
export const toggleVendorWhitelist = async (req, res) => {
    try {
        const { id } = req.body;
        if (!id) return res.json({ success: false, message: "Vendor ID is required." });

        const vendor = await Vendor.findById(id);
        if (!vendor) return res.json({ success: false, message: "Vendor not found." });

        vendor.isWhitelisted = !vendor.isWhitelisted;
        await vendor.save();

        res.json({
            success: true,
            message: `Vendor '${vendor.companyName}' is now ${vendor.isWhitelisted ? "Whitelisted (Active Partner)" : "Standard (Non-Whitelisted)"}.`,
            vendor
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Bulk Import Vendors from Excel / CSV (ADM-02)
export const bulkImportVendors = async (req, res) => {
    try {
        const { vendors } = req.body;
        if (!Array.isArray(vendors) || vendors.length === 0) {
            return res.json({ success: false, message: "No valid vendor records provided for import." });
        }

        let createdCount = 0;
        let updatedCount = 0;

        for (const item of vendors) {
            if (!item.companyName || !item.phone) continue;
            const phoneStr = String(item.phone).trim();
            const existing = await Vendor.findOne({ phone: phoneStr });

            if (existing) {
                existing.companyName = item.companyName.trim();
                existing.name = (item.name || existing.name).trim();
                existing.city = (item.city || existing.city).trim();
                existing.email = (item.email || existing.email).trim();
                existing.fleetSize = Number(item.fleetSize) || existing.fleetSize;
                existing.isWhitelisted = item.isWhitelisted !== undefined ? Boolean(item.isWhitelisted) : true;
                await existing.save();
                updatedCount++;
            } else {
                await Vendor.create({
                    companyName: item.companyName.trim(),
                    name: (item.name || item.companyName).trim(),
                    phone: phoneStr,
                    city: (item.city || "All India").trim(),
                    email: (item.email || "").trim(),
                    fleetSize: Number(item.fleetSize) || 5,
                    isWhitelisted: item.isWhitelisted !== undefined ? Boolean(item.isWhitelisted) : true,
                    rating: Number(item.rating) || 4.8
                });
                createdCount++;
            }
        }

        res.json({
            success: true,
            message: `Bulk import completed: ${createdCount} created, ${updatedCount} updated.`,
            createdCount,
            updatedCount
        });
    } catch (error) {
        console.error("bulkImportVendors error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Toggle Customer Whitelist Status (ADM-02)
export const toggleCustomerWhitelist = async (req, res) => {
    try {
        const { userId } = req.body;
        if (!userId) return res.json({ success: false, message: "User ID is required." });

        const user = await User.findById(userId);
        if (!user) return res.json({ success: false, message: "User not found." });

        user.isWhitelisted = !user.isWhitelisted;
        await user.save();

        res.json({
            success: true,
            message: `Customer '${user.name}' is now ${user.isWhitelisted ? "Whitelisted (Priority Client)" : "Standard Client"}.`,
            isWhitelisted: user.isWhitelisted
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Admin: add or update one customer (for bookings that come in by phone or WhatsApp).
// The customer gets a random password and can set their own with "Forgot password".
const upsertCustomer = async ({ name, email, phone, isWhitelisted }) => {
    const cleanPhone = String(phone || "").replace(/\D/g, "").slice(-10);
    const cleanEmail = String(email || "").trim().toLowerCase();
    if (!name || (!cleanEmail && !cleanPhone)) return { status: "skipped" };
    const existing = cleanEmail
        ? await User.findOne({ email: cleanEmail })
        : await User.findOne({ phone: cleanPhone });
    if (existing) {
        existing.name = String(name).trim() || existing.name;
        if (cleanPhone) existing.phone = cleanPhone;
        if (isWhitelisted !== undefined) existing.isWhitelisted = isWhitelisted === true || String(isWhitelisted).toLowerCase() === "true";
        await existing.save();
        return { status: "updated", user: existing };
    }
    const user = await User.create({
        name: String(name).trim(),
        // phone-only customers get a placeholder address until they give us a real one
        email: cleanEmail || `phone-${cleanPhone}@noemail.gorido.in`,
        phone: cleanPhone,
        password: await bcrypt.hash(crypto.randomBytes(16).toString("hex"), 10),
        role: "user",
        isWhitelisted: isWhitelisted === undefined ? true : isWhitelisted === true || String(isWhitelisted).toLowerCase() === "true",
    });
    return { status: "created", user };
};

export const addCustomer = async (req, res) => {
    try {
        const result = await upsertCustomer(req.body || {});
        if (result.status === "skipped") {
            return res.json({ success: false, message: "Customer name and an email or 10-digit mobile number are required." });
        }
        const { password, ...customer } = result.user.toObject();
        res.json({ success: true, message: `Customer ${result.status}.`, customer });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const bulkImportCustomers = async (req, res) => {
    try {
        const { customers } = req.body;
        if (!Array.isArray(customers) || customers.length === 0) {
            return res.json({ success: false, message: "No customer rows found in the file." });
        }
        const counts = { created: 0, updated: 0, skipped: 0 };
        for (const row of customers) {
            try {
                const { status } = await upsertCustomer(row);
                counts[status]++;
            } catch {
                counts.skipped++;
            }
        }
        res.json({
            success: true,
            message: `Import done: ${counts.created} added, ${counts.updated} updated, ${counts.skipped} skipped.`,
            ...counts
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// Assign Vendor to Booking (ADM-01)
export const assignVendor = async (req, res) => {
    try {
        const { bookingId, vendorId, vendorName, vendorCompany, vendorPhone } = req.body;
        if (!bookingId) return res.json({ success: false, message: "Booking ID is required." });

        const booking = await Booking.findById(bookingId);
        if (!booking) return res.json({ success: false, message: "Booking not found." });

        if (vendorId) {
            const vendorObj = await Vendor.findById(vendorId);
            if (vendorObj) {
                booking.vendor = vendorObj._id;
                booking.vendorName = vendorObj.name;
                booking.vendorCompany = vendorObj.companyName;
                booking.vendorPhone = vendorObj.phone;
            }
        } else {
            booking.vendorName = (vendorName || "").trim();
            booking.vendorCompany = (vendorCompany || "").trim();
            booking.vendorPhone = (vendorPhone || "").trim();
        }

        booking.vendorAssignedAt = new Date();
        await booking.save();

        res.json({
            success: true,
            message: `Vendor '${booking.vendorCompany || booking.vendorName}' assigned to Booking #${booking._id.toString().slice(-6).toUpperCase()}!`,
            booking
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// ==========================================
// MANUAL STAFF / AGENT BOOKING CREATION (ADM-03)
// ==========================================
export const createManualBooking = async (req, res) => {
    try {
        const {
            serviceType: requestedServiceType = "outstation_roundtrip",
            carId,
            pickupLocation,
            dropLocation = "",
            pickupDate,
            returnDate,
            pickupTime = "10:00 AM",
            dropTime = "08:00 PM",
            passengerCount = 1,
            customerName,
            customerPhone,
            customerEmail = "",
            userId,
            driverName = "",
            driverPhone = "",
            vehicleNumber = "",
            vendorId,
            vendorName = "",
            vendorCompany = "",
            vendorPhone = "",
            paymentStatus = "pending",
            paymentMethod = "offline",
            notes = ""
        } = req.body;

        // Outstation is round trip only; map old admin ids onto the pricing engine's service types
        const serviceType = {
            outstation_oneway: "outstation_roundtrip",
            airport: "airport_transfer",
            local: "local_hourly"
        }[requestedServiceType] || requestedServiceType;

        if (!carId || !pickupLocation || !pickupDate || !customerName || !customerPhone) {
            return res.json({
                success: false,
                message: "Vehicle, Pickup Location, Pickup Date, Customer Name, and Customer Phone are required."
            });
        }

        const car = await Car.findById(carId);
        if (!car) {
            return res.json({ success: false, message: "Selected vehicle not found." });
        }

        // Exact system pricing computation via pricing engine (PRC-01 to PRC-06)
        const fareData = await computeFareBreakdown({
            serviceType,
            carId,
            pickupLocation,
            pickupDate,
            returnDate: serviceType === "outstation_roundtrip" ? (returnDate || pickupDate) : pickupDate,
            pickupTime,
            dropTime,
            distanceKm: Number(req.body.distanceKm) || 0,
            packageHours: req.body.packageHours || 8
        });

        const finalPrice = fareData.totalPrice;
        if (!finalPrice || finalPrice <= 0) {
            return res.json({ success: false, message: "Could not calculate a fare for this trip. Check the vehicle and trip details." });
        }

        // Resolve vendor if vendorId provided
        let resolvedVendor = null;
        let vName = vendorName;
        let vCompany = vendorCompany;
        let vPhone = vendorPhone;

        if (vendorId) {
            resolvedVendor = await Vendor.findById(vendorId);
            if (resolvedVendor) {
                vName = resolvedVendor.name;
                vCompany = resolvedVendor.companyName;
                vPhone = resolvedVendor.phone;
            }
        }

        // Create booking document
        const newBooking = await Booking.create({
            car: car._id,
            user: userId || null,
            owner: req.user._id,
            serviceType,
            tripSubtype: serviceType,
            bookingMode: "individual",
            bookedTierName: car.category || "Standard",
            bookedModels: `${car.brand} ${car.model}`,
            pickupLocation: pickupLocation.trim(),
            dropLocation: (dropLocation || "").trim(),
            pickupDate: new Date(pickupDate),
            returnDate: new Date(returnDate || pickupDate),
            pickupTime,
            passengerCount: Number(passengerCount) || 1,
            customerName: customerName.trim(),
            customerPhone: customerPhone.trim(),
            customerEmail: (customerEmail || "").trim(),
            selectedColor: "Any",
            additionalRequirements: (notes || "").trim(),
            price: finalPrice,
            basePrice: fareData.baseFare || finalPrice,
            extraKmRate: fareData.perKmRate || 18,
            driverAllowance: fareData.driverAllowance || 500,
            fareBreakdown: {
                baseFare: fareData.baseFare || finalPrice,
                extraKmRate: fareData.perKmRate || 18,
                extraKm: fareData.extraKm || 0,
                extraKmAmount: fareData.extraKmCharges || 0,
                subtotal: fareData.subtotal || finalPrice,
                totalPayable: finalPrice
            },
            status: "confirmed",
            paymentStatus: paymentStatus || "pending",
            source: "admin",
            paymentMethod: paymentMethod || "offline",
            driverName: driverName.trim(),
            driverPhone: driverPhone.trim(),
            vehicleNumber: (vehicleNumber || "").trim().toUpperCase(),
            driverAssignedAt: driverName ? new Date() : null,
            vendor: resolvedVendor ? resolvedVendor._id : null,
            vendorName: vName,
            vendorCompany: vCompany,
            vendorPhone: vPhone,
            vendorAssignedAt: vName ? new Date() : null
        });

        syncBooking(newBooking, "booking.created", "admin");
        res.json({
            success: true,
            message: `Manual Booking #${newBooking._id.toString().slice(-6).toUpperCase()} created successfully!`,
            booking: newBooking
        });
    } catch (error) {
        console.error("createManualBooking error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

