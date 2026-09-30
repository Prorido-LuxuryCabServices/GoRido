import express from "express";
import {
    getServices,
    getAllServicesAdmin,
    saveService,
    deleteService
} from "../controllers/serviceController.js";
import { protect, authorizeRoles } from "../middleware/auth.js";

// Admin panel endpoints: logged in AND owner/admin role
const adminOnly = [protect, authorizeRoles("owner", "admin")];

const serviceRouter = express.Router();

// Public route
serviceRouter.get("/", getServices);

// Admin routes
serviceRouter.get("/admin/all", adminOnly, getAllServicesAdmin);
serviceRouter.post("/admin/save", adminOnly, saveService);
serviceRouter.delete("/admin/:id", adminOnly, deleteService);

export default serviceRouter;
