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
    getMonthlyPromos
} from "../controllers/pricingController.js";
import { protect } from "../middleware/auth.js";

const pricingRouter = express.Router();

// Public Routes
pricingRouter.post("/calculate", calculateFare);
pricingRouter.post("/calculate-airport", calculateAirportFare);
pricingRouter.post("/validate-coupon", validateCoupon);
pricingRouter.get("/rules", getPricingRules);
pricingRouter.get("/monthly-promos", getMonthlyPromos);


// Admin Routes
pricingRouter.post("/rules/save", protect, savePricingRule);
pricingRouter.delete("/rules/:id", protect, deletePricingRule);
pricingRouter.get("/coupons", protect, getCoupons);
pricingRouter.post("/coupons/save", protect, saveCoupon);
pricingRouter.delete("/coupons/:id", protect, deleteCoupon);

export default pricingRouter;
