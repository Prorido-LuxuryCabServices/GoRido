import express from "express";
import {
    getServices,
    getAllServicesAdmin,
    saveService,
    deleteService
} from "../controllers/serviceController.js";
import { protect } from "../middleware/auth.js";

const serviceRouter = express.Router();

// Public route
serviceRouter.get("/", getServices);

// Admin routes
serviceRouter.get("/admin/all", protect, getAllServicesAdmin);
serviceRouter.post("/admin/save", protect, saveService);
serviceRouter.delete("/admin/:id", protect, deleteService);

export default serviceRouter;
