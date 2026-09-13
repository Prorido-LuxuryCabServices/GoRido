import express from "express";
import {
    getAllAirports,
    getAirportByIdOrCode,
    saveAirport,
    deleteAirport
} from "../controllers/airportController.js";
import { protect } from "../middleware/auth.js";

const airportRouter = express.Router();

// Public Routes
airportRouter.get("/", getAllAirports);
airportRouter.get("/:identifier", getAirportByIdOrCode);

// Admin Routes
airportRouter.post("/save", protect, saveAirport);
airportRouter.delete("/:id", protect, deleteAirport);

export default airportRouter;
