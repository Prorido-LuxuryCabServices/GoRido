import express from "express";
import {
    createEnquiry,
    getEnquiries,
    updateEnquiryStatus,
    deleteEnquiry,
    sendEstimate,
    getEstimateByToken,
    createEstimateOrder,
    verifyEstimatePayment
} from "../controllers/enquiryController.js";
import { protect } from "../middleware/auth.js";

const enquiryRouter = express.Router();

// Public: Submit enquiry
enquiryRouter.post("/create", createEnquiry);

// Admin: Manage enquiries
enquiryRouter.get("/list", protect, getEnquiries);
enquiryRouter.post("/update-status", protect, updateEnquiryStatus);
enquiryRouter.post("/send-estimate", protect, sendEstimate);
enquiryRouter.delete("/:id", protect, deleteEnquiry);

// Public: Lead-to-invoice estimate & payment flow
enquiryRouter.get("/estimate/:token", getEstimateByToken);
enquiryRouter.post("/estimate/:token/create-order", createEstimateOrder);
enquiryRouter.post("/estimate/verify", verifyEstimatePayment);

export default enquiryRouter;
