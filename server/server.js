import express from "express";
import "dotenv/config";
import cors from "cors";
import connectDB from "./configs/db.js";
import userRouter from "./routes/userRoutes.js";
import ownerRouter from "./routes/ownerRoutes.js";
import bookingRouter from "./routes/bookingRoutes.js";
import pricingRouter from "./routes/pricingRoutes.js";
import serviceRouter from "./routes/serviceRoutes.js";
import enquiryRouter from "./routes/enquiryRoutes.js";
import paymentRouter from "./routes/paymentRoutes.js";
import aiRouter from "./routes/aiRoutes.js";
import { seedInitialData } from "./configs/seeder.js";
import { startMonthlyPromotionScheduler } from "./services/promoService.js";

// Initialize Express App
const app = express();

// Connect Database & Seed Data
await connectDB();
await seedInitialData();
startMonthlyPromotionScheduler();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.get('/', (req, res) => res.json({ success: true, message: "GoRido API Server is operational" }));
app.use('/api/user', userRouter);
app.use('/api/owner', ownerRouter);
app.use('/api/bookings', bookingRouter);
app.use('/api/pricing', pricingRouter);
app.use('/api/services', serviceRouter);
app.use('/api/enquiry', enquiryRouter);
app.use('/api/payment', paymentRouter);
app.use('/api/ai', aiRouter);


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`GoRido Server running on port ${PORT}`));