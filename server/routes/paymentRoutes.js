import express from "express";
import {
    createRazorpayOrder,
    verifyRazorpayPayment,
    getPaymentTransactions,
    handleRazorpayWebhook
} from "../controllers/paymentController.js";
import { protect, protectOptional } from "../middleware/auth.js";

const paymentRouter = express.Router();

// Allow guests (protectOptional) to create and verify payments
paymentRouter.post("/create-order", protectOptional, createRazorpayOrder);
paymentRouter.post("/verify", protectOptional, verifyRazorpayPayment);
paymentRouter.post("/webhook", handleRazorpayWebhook);
paymentRouter.get("/transactions", protect, getPaymentTransactions);

export default paymentRouter;


