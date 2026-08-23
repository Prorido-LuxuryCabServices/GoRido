import imagekit from "../configs/imageKit.js";
import Booking from "../models/Booking.js";
import Car from "../models/Car.js";
import User from "../models/User.js";
import Enquiry from "../models/Enquiry.js";
import fs from "fs";
import { syncFleetFromGoogleSheet } from "../utils/sheetSync.js";

// API to Sync Fleet Directly from Google Sheet
export const syncGoogleSheetFleet = async (req, res) => {
    try {
        const result = await syncFleetFromGoogleSheet();
        res.json(result);
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// API to Change Role of User to Owner / Admin
export const changeRoleToOwner = async (req, res) => {
    try {
        const { _id } = req.user;
        await User.findByIdAndUpdate(_id, { role: "owner" });
        res.json({ success: true, message: "Role changed to owner. You can now access the admin panel." });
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

        car.isAvaliable = !car.isAvaliable;
        await car.save();

        res.json({ success: true, message: `Car marked as ${car.isAvaliable ? 'Available' : 'Unavailable'}`, isAvaliable: car.isAvaliable });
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
        const users = await User.find({}).select("-password").sort({ createdAt: -1 });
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

        res.json({ success: true, customers: customerList });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// API to update user image
export const updateUserImage = async (req, res) => {
    try {
        const { _id } = req.user;
        const imageFile = req.file;

        if (!imageFile) {
            return res.json({ success: false, message: "No image uploaded" });
        }

        const fileBuffer = fs.readFileSync(imageFile.path);
        const response = await imagekit.upload({
            file: fileBuffer,
            fileName: imageFile.originalname,
            folder: '/users'
        });

        const optimizedImageUrl = imagekit.url({
            path: response.filePath,
            transformation: [
                { width: '400' },
                { quality: 'auto' },
                { format: 'webp' }
            ]
        });

        await User.findByIdAndUpdate(_id, { image: optimizedImageUrl });
        res.json({ success: true, message: "Profile image updated successfully", image: optimizedImageUrl });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
