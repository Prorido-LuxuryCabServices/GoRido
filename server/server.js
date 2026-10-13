import express from "express";
import "dotenv/config";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import connectDB from "./configs/db.js";
import { validateEnv } from "./configs/validateEnv.js";
import userRouter from "./routes/userRoutes.js";
import ownerRouter from "./routes/ownerRoutes.js";
import bookingRouter from "./routes/bookingRoutes.js";
import pricingRouter from "./routes/pricingRoutes.js";
import serviceRouter from "./routes/serviceRoutes.js";
import enquiryRouter from "./routes/enquiryRoutes.js";
import paymentRouter from "./routes/paymentRoutes.js";
import aiRouter from "./routes/aiRoutes.js";
import blogRouter from "./routes/blogRoutes.js";
import airportRouter from "./routes/airportRoutes.js";
import crmRouter from "./routes/crmRoutes.js";
import statsRouter from "./routes/statsRoutes.js";
import flightRouter from "./routes/flightRoutes.js";
import { seedInitialData } from "./configs/seeder.js";
import { startMonthlyPromotionScheduler } from "./services/promoService.js";
import { startPaymentCaptureScheduler } from "./services/captureService.js";

// Validate Environment Variables
validateEnv();

// Initialize Express App
const app = express();

// Connect Database & Seed Data
await connectDB();
await seedInitialData();
startMonthlyPromotionScheduler();
startPaymentCaptureScheduler(); // 24-hour Razorpay manual-capture auto-job

// Security Headers via Helmet
// This server only ever returns JSON (no HTML/static files are served), so the
// default CSP has no functional effect on API consumers and is safe to keep on.
app.use(
    helmet({
        crossOriginResourcePolicy: { policy: "cross-origin" }
    })
);

// CORS Policy Configuration
const allowedOrigins = [
    process.env.CLIENT_URL,
    "https://gorido.in",
    "https://www.gorido.in",
    "http://gorido.in",
    "http://www.gorido.in",
    "https://gorido.com",
    "https://www.gorido.com",
    "http://localhost:5173",
    "http://localhost:5174",
    "http://127.0.0.1:5173"
].filter(Boolean);

// Restrict *.vercel.app allowance to this project's own preview deployments
const vercelProjectPrefix = process.env.VERCEL_PROJECT_PREFIX || "gorido";
const vercelPreviewPattern = new RegExp(`^https:\\/\\/${vercelProjectPrefix}[a-z0-9-]*\\.vercel\\.app$`, "i");
const goridoDomainPattern = /^https?:\/\/(www\.)?gorido\.(in|com)$/i;

app.use(
    cors({
        origin: function (origin, callback) {
            // Allow requests with no origin (mobile apps, curl, server-to-server)
            if (!origin) return callback(null, true);

            const isVercelPreview = vercelPreviewPattern.test(origin);
            const isGoridoDomain = goridoDomainPattern.test(origin);
            const isAllowed = allowedOrigins.includes(origin);

            if (isAllowed || isGoridoDomain || isVercelPreview || process.env.NODE_ENV !== "production") {
                callback(null, true);
            } else {
                callback(null, false);
            }
        },
        credentials: true
    })
);

// Body Parser with Raw Body capture for webhook signature verification
app.use(
    express.json({
        verify: (req, res, buf) => {
            req.rawBody = buf;
        }
    })
);

// Helper to skip rate limiting for local development or loopback addresses
const isLocalOrDev = (req) => {
    if (process.env.NODE_ENV !== 'production') return true;
    const ip = req.ip || req.connection?.remoteAddress || '';
    return ip === '127.0.0.1' || ip === '::1' || ip === '::ffff:127.0.0.1';
};

// Rate Limiters
const globalLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 500, // limit each IP to 500 requests per windowMs
    skip: isLocalOrDev,
    standardHeaders: true,
    legacyHeaders: false,
    message: { success: false, message: "Too many requests from this IP, please try again later." }
});

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 30, // 30 attempts per 15 minutes for auth endpoints
    skip: isLocalOrDev,
    standardHeaders: true,
    legacyHeaders: false,
    message: { success: false, message: "Too many login/registration attempts. Please wait 15 minutes." }
});

const aiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 60, // 60 chat queries per 15 minutes
    skip: isLocalOrDev,
    standardHeaders: true,
    legacyHeaders: false,
    message: { success: false, message: "AI assistant limit reached. Please try again shortly." }
});

const paymentLimiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 25, // 25 order/payment attempts per 15 minutes per IP
    skip: isLocalOrDev,
    standardHeaders: true,
    legacyHeaders: false,
    message: { success: false, message: "Too many payment attempts. Please wait a few minutes before trying again." }
});

// Apply Limiters
app.use("/api", globalLimiter);
app.use("/api/user/login", authLimiter);
app.use("/api/user/register", authLimiter);
app.use("/api/user/forgot-password", authLimiter);
app.use("/api/user/reset-password", authLimiter);
app.use("/api/payment/create-order", paymentLimiter);
app.use("/api/payment/verify", paymentLimiter);
app.use("/api/ai", aiLimiter);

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
app.use('/api/blogs', blogRouter);
app.use('/api/airports', airportRouter);
app.use('/api/crm', crmRouter);
app.use('/api/stats', statsRouter);
app.use('/api/flights', flightRouter);

// 404 Catch-All Handler for API endpoints
app.use("/api", (req, res) => {
    res.status(404).json({ success: false, message: `API route not found: ${req.method} ${req.originalUrl}` });
});

// Global Production Error Handling Middleware
app.use((err, req, res, next) => {
    console.error("Unhandled Server Error:", err);
    const statusCode = err.statusCode || err.status || 500;
    const message = process.env.NODE_ENV === "production"
        ? "An internal server error occurred. Please try again later."
        : (err.message || "Internal Server Error");

    res.status(statusCode).json({
        success: false,
        message
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`GoRido Server running on port ${PORT}`));
