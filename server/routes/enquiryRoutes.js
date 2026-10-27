import express from "express";
import {
    createEnquiry,
    createQuickLead,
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
import { protect, authorizeRoles } from "../middleware/auth.js";

// Admin panel endpoints: logged in AND owner/admin role
const adminOnly = [protect, authorizeRoles("owner", "admin")];

const enquiryRouter = express.Router();

// Public: Submit enquiry & customer estimate checkout
enquiryRouter.post("/create", createEnquiry);
enquiryRouter.post("/quick-lead", createQuickLead);
enquiryRouter.get("/estimate/:token", getEstimateByToken);
enquiryRouter.post("/convert-estimate", convertEstimateToBooking);

// Admin: Manage enquiries & estimate dispatch
enquiryRouter.get("/list", adminOnly, getEnquiries);
enquiryRouter.post("/update-status", adminOnly, updateEnquiryStatus);
enquiryRouter.post("/estimate", adminOnly, generateEstimate);
enquiryRouter.post("/send-estimate", adminOnly, sendEstimate);
enquiryRouter.delete("/:id", adminOnly, deleteEnquiry);

// Public: Lead-to-invoice estimate & payment flow
enquiryRouter.post("/estimate/:token/create-order", createEstimateOrder);
enquiryRouter.post("/estimate/verify", verifyEstimatePayment);

export default enquiryRouter;
