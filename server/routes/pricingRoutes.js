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
import { protect, authorizeRoles } from "../middleware/auth.js";

// Admin panel endpoints: logged in AND owner/admin role
const adminOnly = [protect, authorizeRoles("owner", "admin")];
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
pricingRouter.post("/rules/save", adminOnly, savePricingRule);
pricingRouter.delete("/rules/:id", adminOnly, deletePricingRule);
pricingRouter.get("/coupons", adminOnly, getCoupons);
pricingRouter.post("/coupons/save", adminOnly, saveCoupon);
pricingRouter.delete("/coupons/:id", adminOnly, deleteCoupon);

// Admin CSV Bulk Pricing Import
pricingRouter.post("/upload-fleet-csv", adminOnly, upload.single("file"), uploadFleetCsv);
pricingRouter.post("/upload-airports-csv", adminOnly, upload.single("file"), uploadAirportsCsv);

export default pricingRouter;

