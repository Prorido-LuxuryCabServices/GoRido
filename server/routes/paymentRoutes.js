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
import { protect, protectOptional } from "../middleware/auth.js";

const paymentRouter = express.Router();

// Public / Guest Payment Endpoints
paymentRouter.get("/gateways", getAvailableGateways);
paymentRouter.post("/create-order", protectOptional, createPaymentOrder);
paymentRouter.post("/verify", protectOptional, verifyPayment);
paymentRouter.post("/estimate-order", createEstimatePaymentOrder);
paymentRouter.post("/webhook", handleRazorpayWebhook);

// Protected Admin Endpoints
paymentRouter.post("/capture", protect, capturePayment);
paymentRouter.get("/transactions", protect, getPaymentTransactions);

export default paymentRouter;


