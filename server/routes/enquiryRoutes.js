import express from "express";
import {
    createEnquiry,
    getEnquiries,
    updateEnquiryStatus,
    deleteEnquiry
} from "../controllers/enquiryController.js";
import { protect } from "../middleware/auth.js";

const enquiryRouter = express.Router();

// Public: Submit enquiry
enquiryRouter.post("/create", createEnquiry);

// Admin: Manage enquiries
enquiryRouter.get("/list", protect, getEnquiries);
enquiryRouter.post("/update-status", protect, updateEnquiryStatus);
enquiryRouter.delete("/:id", protect, deleteEnquiry);

export default enquiryRouter;
