import express from "express";
import {
    getAllAirports,
    getAirportByIdOrCode,
    saveAirport,
    deleteAirport
} from "../controllers/airportController.js";
import { protect, authorizeRoles } from "../middleware/auth.js";

// Admin panel endpoints: logged in AND owner/admin role
const adminOnly = [protect, authorizeRoles("owner", "admin")];

const airportRouter = express.Router();

// Public Routes
airportRouter.get("/", getAllAirports);
airportRouter.get("/:identifier", getAirportByIdOrCode);

// Admin Routes
airportRouter.post("/save", adminOnly, saveAirport);
airportRouter.delete("/:id", adminOnly, deleteAirport);

export default airportRouter;
