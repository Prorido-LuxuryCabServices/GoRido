import express from "express";
import {
    getAvailableGateways,
    createPaymentOrder,
    verifyPayment,
    capturePayment,
    createEstimatePaymentOrder,
    getPaymentTransactions,
    handleRazorpayWebhook
} from "../controllers/paymentController.js";
import { protect, protectOptional, authorizeRoles } from "../middleware/auth.js";

// Admin panel endpoints: logged in AND owner/admin role
const adminOnly = [protect, authorizeRoles("owner", "admin")];

const paymentRouter = express.Router();

// Public / Guest Payment Endpoints
paymentRouter.get("/gateways", getAvailableGateways);
paymentRouter.post("/create-order", protectOptional, createPaymentOrder);
paymentRouter.post("/verify", protectOptional, verifyPayment);
paymentRouter.post("/estimate-order", createEstimatePaymentOrder);
paymentRouter.post("/webhook", handleRazorpayWebhook);

// Protected Admin Endpoints
paymentRouter.post("/capture", adminOnly, capturePayment);
paymentRouter.get("/transactions", adminOnly, getPaymentTransactions);

export default paymentRouter;


