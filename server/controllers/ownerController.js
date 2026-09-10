import imagekit from "../configs/imageKit.js";
import Booking from "../models/Booking.js";
import Car from "../models/Car.js";
import User from "../models/User.js";
import Enquiry from "../models/Enquiry.js";
import OwnerRequest from "../models/OwnerRequest.js";
import fs from "fs";
import { syncFleetFromGoogleSheet } from "../utils/sheetSync.js";
import { sendOwnerAccessRequestEmail, sendDriverAssignedEmail } from "../utils/emailService.js";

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
        if (req.user.role === 'owner' || req.user.role === 'admin' || reqEmail.toLowerCase() === 'rshekhar418@gmail.com' || reqEmail.toLowerCase() === 'hussainasghar017@gmail.com') {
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
export const addCar = async (req, res) => {
    try {
        const { _id } = req.user;
        let car = JSON.parse(req.body.carData || "{}");
        const files = req.files || {};
        const mainImageFile = files.f3qv?.[0] || files.image?.[0];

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
