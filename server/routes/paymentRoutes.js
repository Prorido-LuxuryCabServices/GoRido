import express from "express";
import {
    createRazorpayOrder,
    verifyRazorpayPayment,
    getPaymentTransactions
} from "../controllers/paymentController.js";
import { protect } from "../middleware/auth.js";

const paymentRouter = express.Router();

paymentRouter.post("/create-order", protect, createRazorpayOrder);
paymentRouter.post("/verify", protect, verifyRazorpayPayment);
paymentRouter.get("/transactions", protect, getPaymentTransactions);

export default paymentRouter;
