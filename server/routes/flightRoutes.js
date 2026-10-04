import express from "express";
import { lookupFlight } from "../controllers/flightController.js";

const flightRouter = express.Router();
flightRouter.get("/lookup", (req, res) => lookupFlight(req, res));

export default flightRouter;
