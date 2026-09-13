import express from "express";
import {
    calculateFare,
    calculateAirportFare,
    validateCoupon,
    getPricingRules,
    savePricingRule,
    deletePricingRule,
    getCoupons,
    saveCoupon,
    deleteCoupon,
    getMonthlyPromos,
    uploadFleetCsv,
    uploadAirportsCsv,
    exportFleetCsv,
    exportAirportsCsv
} from "../controllers/pricingController.js";
import { protect } from "../middleware/auth.js";
import upload from "../middleware/multer.js";

const pricingRouter = express.Router();

// Public Routes
pricingRouter.post("/calculate", calculateFare);
pricingRouter.post("/calculate-airport", calculateAirportFare);
pricingRouter.post("/validate-coupon", validateCoupon);
pricingRouter.get("/rules", getPricingRules);
pricingRouter.get("/monthly-promos", getMonthlyPromos);
pricingRouter.get("/export-fleet-csv", exportFleetCsv);
pricingRouter.get("/export-airports-csv", exportAirportsCsv);

// Admin Routes
pricingRouter.post("/rules/save", protect, savePricingRule);
pricingRouter.delete("/rules/:id", protect, deletePricingRule);
pricingRouter.get("/coupons", protect, getCoupons);
pricingRouter.post("/coupons/save", protect, saveCoupon);
pricingRouter.delete("/coupons/:id", protect, deleteCoupon);

// Admin CSV Bulk Pricing Import
pricingRouter.post("/upload-fleet-csv", protect, upload.single("file"), uploadFleetCsv);
pricingRouter.post("/upload-airports-csv", protect, upload.single("file"), uploadAirportsCsv);

export default pricingRouter;

