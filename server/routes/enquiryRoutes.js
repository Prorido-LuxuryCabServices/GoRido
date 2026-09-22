import express from "express";
import {
    createEnquiry,
    getEnquiries,
    updateEnquiryStatus,
    generateEstimate,
    sendEstimate,
    getEstimateByToken,
    convertEstimateToBooking,
    createEstimateOrder,
    verifyEstimatePayment,
    deleteEnquiry
} from "../controllers/enquiryController.js";
import { protect } from "../middleware/auth.js";

const enquiryRouter = express.Router();

// Public: Submit enquiry & customer estimate checkout
enquiryRouter.post("/create", createEnquiry);
enquiryRouter.get("/estimate/:token", getEstimateByToken);
enquiryRouter.post("/convert-estimate", convertEstimateToBooking);

// Admin: Manage enquiries & estimate dispatch
enquiryRouter.get("/list", protect, getEnquiries);
enquiryRouter.post("/update-status", protect, updateEnquiryStatus);
enquiryRouter.post("/estimate", protect, generateEstimate);
enquiryRouter.post("/send-estimate", protect, sendEstimate);
enquiryRouter.delete("/:id", protect, deleteEnquiry);

// Public: Lead-to-invoice estimate & payment flow
enquiryRouter.post("/estimate/:token/create-order", createEstimateOrder);
enquiryRouter.post("/estimate/verify", verifyEstimatePayment);

export default enquiryRouter;
