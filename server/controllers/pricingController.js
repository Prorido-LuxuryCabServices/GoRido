import PricingRule from "../models/PricingRule.js";
import Coupon from "../models/Coupon.js";
import Car from "../models/Car.js";

// Helper function to calculate fare breakdown
export const computeFareBreakdown = async ({
    serviceType = "daily_rental",
    carId,
    city = "All",
    pickupLocation = "",
    distanceKm = 0,
    packageHours = 8,
    pickupDate,
    returnDate,
    pickupTime = "10:00 AM",
    couponCode = ""
}) => {
    let car = null;
    if (carId) {
        car = await Car.findById(carId);
    }

    const category = car ? car.category : "Sedan";

    // City resolution (extract from city or pickupLocation)
    let targetCity = (city || pickupLocation || "All").trim();
    const knownCities = ["Delhi", "Mumbai", "Pune", "Bangalore", "Bengaluru", "Hyderabad", "Chennai", "Kolkata", "Jaipur", "Dehradun", "Chandigarh", "Ahmedabad", "Goa"];
    const matchedCity = knownCities.find(c => new RegExp(c, "i").test(targetCity)) || targetCity;

    // Find city-specific rule first, falling back to All cities
    let rule = null;
    if (matchedCity && matchedCity.toLowerCase() !== "all") {
        rule = await PricingRule.findOne({ serviceType, vehicleCategory: category, city: new RegExp(`^${matchedCity}$`, "i"), isActive: true });
        if (!rule) {
            rule = await PricingRule.findOne({ serviceType, vehicleCategory: "All", city: new RegExp(`^${matchedCity}$`, "i"), isActive: true });
        }
    }
    if (!rule) {
        rule = await PricingRule.findOne({ serviceType, vehicleCategory: category, city: "All", isActive: true });
    }
    if (!rule) {
        rule = await PricingRule.findOne({ serviceType, vehicleCategory: category, isActive: true });
    }
    if (!rule) {
        rule = await PricingRule.findOne({ serviceType, vehicleCategory: "All", isActive: true });
    }

    // Default fallback values if no rule in DB yet
    const baseFare = rule ? rule.baseFare : (car ? car.baseFare || 500 : 500);
    const perKmRate = rule ? rule.perKmRate : (car ? car.pricePerKm || 12 : 12);
    const includedKm = rule ? rule.includedKm : 0;
    const perHourRate = rule ? rule.perHourRate : 100;
    const driverAllowance = rule ? rule.driverAllowance : 300;
    const nightChargeAmount = rule ? rule.nightCharge : 250;
    const gstPercentage = rule ? rule.gstPercentage : 5;

    let basePrice = 0;
    let extraKmCharges = 0;
    let durationCharges = 0;
    let allowance = 0;
    let nightCharges = 0;
    let totalDays = 1;

    if (pickupDate && returnDate) {
        const pDate = new Date(pickupDate);
        const rDate = new Date(returnDate);
        const diffDays = Math.ceil((rDate - pDate) / (1000 * 60 * 60 * 24));
        totalDays = Math.max(1, diffDays);
    }

    switch (serviceType) {
        case "daily_rental": {
            const dailyRate = car ? car.pricePerDay : 1500;
            basePrice = dailyRate * totalDays;
            break;
        }
        case "outstation_oneway": {
            basePrice = baseFare;
            const billableKm = Math.max(0, Number(distanceKm) - includedKm);
            extraKmCharges = billableKm * perKmRate;
            allowance = driverAllowance;
            break;
        }
        case "outstation_roundtrip": {
            basePrice = baseFare * totalDays;
            // Minimum 250 km per day for outstation round trip
            const minKm = totalDays * 250;
            const effectiveKm = Math.max(Number(distanceKm), minKm);
            extraKmCharges = effectiveKm * perKmRate;
            allowance = driverAllowance * totalDays;
            break;
        }
        case "local_hourly": {
            basePrice = baseFare;
            const billableKm = Math.max(0, Number(distanceKm) - includedKm);
            extraKmCharges = billableKm * perKmRate;
            if (packageHours > 8) {
                durationCharges = (packageHours - 8) * perHourRate;
            }
            break;
        }
        case "airport_transfer": {
            basePrice = baseFare;
            const billableKm = Math.max(0, Number(distanceKm) - includedKm);
            extraKmCharges = billableKm * perKmRate;
            break;
        }
        default: {
            const dailyRate = car ? car.pricePerDay : 1500;
            basePrice = dailyRate * totalDays;
            break;
        }
    }

    // Check night charge (between 10 PM and 6 AM)
    if (pickupTime) {
        const timeStr = pickupTime.toUpperCase();
        if (timeStr.includes("PM")) {
            const hour = parseInt(pickupTime);
            if (hour >= 10 && hour !== 12) nightCharges = nightChargeAmount;
        } else if (timeStr.includes("AM")) {
            const hour = parseInt(pickupTime);
            if (hour < 6 || hour === 12) nightCharges = nightChargeAmount;
        }
    }

    // Check Festive / Peak Date Pricing
    let isPeakDate = false;
    let peakSeasonName = "";
    let peakSurgeCharges = 0;
    if (pickupDate && rule?.peakDateRanges?.length) {
        const tripDate = new Date(pickupDate);
        const activePeak = rule.peakDateRanges.find(range => {
            const start = new Date(range.startDate);
            const end = new Date(range.endDate);
            return tripDate >= start && tripDate <= end;
        });
        if (activePeak) {
            isPeakDate = true;
            peakSeasonName = activePeak.name || "Festive/Holiday Peak";
            const multiplier = Number(activePeak.surgeMultiplier) || 1.15;
            const surcharge = Number(activePeak.surchargeAmount) || 0;
            peakSurgeCharges = Math.round((basePrice * (multiplier - 1)) + surcharge);
        }
    }

    const subtotal = basePrice + extraKmCharges + durationCharges + allowance + nightCharges + peakSurgeCharges;

    // Coupon discount calculation
    let discountAmount = 0;
    let appliedCoupon = null;

    if (couponCode) {
        const coupon = await Coupon.findOne({
            code: couponCode.trim().toUpperCase(),
            isActive: true,
            $or: [{ expiresAt: null }, { expiresAt: { $gte: new Date() } }]
        });

        if (coupon && subtotal >= coupon.minBookingAmount) {
            discountAmount = Math.min((subtotal * coupon.discountPercentage) / 100, coupon.maxDiscount);
            appliedCoupon = {
                code: coupon.code,
                discountPercentage: coupon.discountPercentage,
                maxDiscount: coupon.maxDiscount
            };
        }
    }

    const taxableAmount = Math.max(0, subtotal - discountAmount);
    const taxAmount = Math.round((taxableAmount * gstPercentage) / 100);
    const totalPrice = Math.round(taxableAmount + taxAmount);

    return {
        serviceType,
        carCategory: category,
        city: matchedCity || "All",
        basePrice: Math.round(basePrice),
        extraKmCharges: Math.round(extraKmCharges),
        perKmRate,
        includedKm,
        durationCharges: Math.round(durationCharges),
        driverAllowance: Math.round(allowance),
        nightCharges: Math.round(nightCharges),
        isPeakDate,
        peakSeasonName,
        peakSurgeCharges,
        subtotal: Math.round(subtotal),
        discountAmount: Math.round(discountAmount),
        taxAmount: Math.round(taxAmount),
        gstPercentage,
        totalPrice,
        totalDays,
        appliedCoupon
    };
};

// Helper for exact airport transfer fare calculation
export const computeAirportFareBreakdown = async ({
    carId,
    tripSubtype = "airport_pickup",
    airportName = "",
    extraKm = 0,
    addons = {},
    couponCode = ""
}) => {
    let car = null;
    if (carId) {
        car = await Car.findById(carId);
    }

    if (!car) {
        throw new Error("Vehicle not found for fare calculation");
    }

    const baseFare = Number(car.airport_base_price) || Number(car.pricePerDay) || 3870;
    const airportEntryFee = 150;
    const airportToll = 170;
    const extraKmRate = Number(car.extra_km_rate) || 23;
    const extraHourRate = Number(car.extra_hour_rate) || 230;
    const waitingPerHour = Number(car.waiting_per_hour) || 230;

    const includedKm = Number(car.airport_included_km) || 50;
    const includedHours = Number(car.airport_included_hours) || 2;

    const requestedExtraKm = Math.max(0, parseInt(extraKm, 10) || 0);
    const extraKmAmount = requestedExtraKm * extraKmRate;

    let addonAmount = 0;
    if (addons?.carDecorated) addonAmount += 500;
    if (addons?.petAccompanied) addonAmount += 300;

    const subtotal = baseFare + airportEntryFee + airportToll + extraKmAmount + addonAmount;

    let discountAmount = 0;
    let appliedCoupon = null;

    if (couponCode) {
        const coupon = await Coupon.findOne({
            code: couponCode.trim().toUpperCase(),
            isActive: true,
            $or: [{ expiresAt: null }, { expiresAt: { $gte: new Date() } }]
        });

        if (coupon && subtotal >= coupon.minBookingAmount) {
            discountAmount = Math.min((subtotal * coupon.discountPercentage) / 100, coupon.maxDiscount);
            appliedCoupon = {
                code: coupon.code,
                discountPercentage: coupon.discountPercentage,
                discount: Math.round(discountAmount)
            };
        }
    }

    const totalPayable = Math.max(0, Math.round(subtotal - discountAmount));

    return {
        car: {
            _id: car._id,
            brand: car.brand,
            model: car.model,
            name: car.name || `${car.brand} ${car.model}`,
            category: car.category,
            seating: car.seating || car.seating_capacity,
            luggage: car.luggage || `${car.baggage_capacity} bags`,
            image: car.image,
            images: car.images
        },
        packageLimits: {
            includedKm,
            includedHours
        },
        extraRates: {
            extraKmRate,
            extraHourRate,
            waitingPerHour
        },
        fareBreakdown: {
            baseFare,
            airportEntryFee,
            airportToll,
            extraKm: requestedExtraKm,
            extraKmRate,
            extraKmAmount,
            addonAmount,
            subtotal,
            discount: Math.round(discountAmount),
            totalPayable
        },
        appliedCoupon,
        inclusions: car.includes?.length ? car.includes : ["30 mins waiting", "Driver Charges", "Fuel"],
        exclusions: car.excludes?.length ? car.excludes : ["Toll", "Parking Charges", "State Permit", "Taxes"]
    };
};

// API: Airport Fare Calculation
export const calculateAirportFare = async (req, res) => {
    try {
        const result = await computeAirportFareBreakdown(req.body);
        res.json({ success: true, ...result });
    } catch (error) {
        console.error("Airport fare calculation error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// API: Dynamic Price Calculation
export const calculateFare = async (req, res) => {
    try {
        const breakdown = await computeFareBreakdown(req.body);
        res.json({ success: true, ...breakdown });
    } catch (error) {
        console.error("Fare calculation error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// API: Validate Promo Coupon
export const validateCoupon = async (req, res) => {
    try {
        const { code, bookingAmount = 0 } = req.body;
        if (!code) {
            return res.json({ success: false, message: "Coupon code is required" });
        }

        const coupon = await Coupon.findOne({
            code: code.trim().toUpperCase(),
            isActive: true,
            $or: [{ expiresAt: null }, { expiresAt: { $gte: new Date() } }]
        });

        if (!coupon) {
            return res.json({ success: false, message: "Invalid or expired coupon code" });
        }

        if (bookingAmount < coupon.minBookingAmount) {
            return res.json({
                success: false,
                message: `Coupon requires minimum booking amount of ₹${coupon.minBookingAmount}`
            });
        }

        const discount = Math.min((bookingAmount * coupon.discountPercentage) / 100, coupon.maxDiscount);

        res.json({
            success: true,
            coupon: {
                code: coupon.code,
                discountPercentage: coupon.discountPercentage,
                maxDiscount: coupon.maxDiscount,
                discount: Math.round(discount)
            },
            message: `Coupon '${coupon.code}' applied! You saved ₹${Math.round(discount)}`
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};


// API: Get All Pricing Rules
export const getPricingRules = async (req, res) => {
    try {
        const rules = await PricingRule.find({}).sort({ serviceType: 1 });
        res.json({ success: true, rules });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// API: Admin Create/Update Pricing Rule
export const savePricingRule = async (req, res) => {
    try {
        const { id, serviceType, vehicleCategory, city = "All", title, baseFare, includedKm, perKmRate, perHourRate, driverAllowance, nightCharge, gstPercentage, peakDateRanges = [], isActive, description } = req.body;

        if (!serviceType || !title || baseFare === undefined || perKmRate === undefined) {
            return res.json({ success: false, message: "Please fill all required pricing fields" });
        }

        let rule;
        if (id) {
            rule = await PricingRule.findByIdAndUpdate(
                id,
                { serviceType, vehicleCategory, city: (city || "All").trim(), title, baseFare, includedKm, perKmRate, perHourRate, driverAllowance, nightCharge, gstPercentage, peakDateRanges, isActive, description },
                { new: true }
            );
        } else {
            rule = await PricingRule.create({
                serviceType, vehicleCategory, city: (city || "All").trim(), title, baseFare, includedKm, perKmRate, perHourRate, driverAllowance, nightCharge, gstPercentage, peakDateRanges, isActive, description
            });
        }

        res.json({ success: true, message: "Pricing rule saved successfully", rule });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// API: Admin Delete Pricing Rule
export const deletePricingRule = async (req, res) => {
    try {
        const { id } = req.params;
        await PricingRule.findByIdAndDelete(id);
        res.json({ success: true, message: "Pricing rule deleted" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// API: Admin Get All Coupons
export const getCoupons = async (req, res) => {
    try {
        const coupons = await Coupon.find({}).sort({ createdAt: -1 });
        res.json({ success: true, coupons });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// API: Admin Save Coupon
export const saveCoupon = async (req, res) => {
    try {
        const { id, code, discountPercentage, maxDiscount, minBookingAmount, isActive, description, expiresAt } = req.body;

        if (!code || !discountPercentage) {
            return res.json({ success: false, message: "Code and discount percentage are required" });
        }

        let coupon;
        if (id) {
            coupon = await Coupon.findByIdAndUpdate(
                id,
                { code: code.toUpperCase().trim(), discountPercentage, maxDiscount, minBookingAmount, isActive, description, expiresAt },
                { new: true }
            );
        } else {
            coupon = await Coupon.create({
                code: code.toUpperCase().trim(), discountPercentage, maxDiscount, minBookingAmount, isActive, description, expiresAt
            });
        }

        res.json({ success: true, message: "Coupon saved successfully", coupon });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// API: Admin Delete Coupon
export const deleteCoupon = async (req, res) => {
    try {
        const { id } = req.params;
        await Coupon.findByIdAndDelete(id);
        res.json({ success: true, message: "Coupon deleted" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// API: Public Get Active Monthly Promotions
export const getMonthlyPromos = async (req, res) => {
    try {
        const promoCars = await Car.find({ "monthlyPromo.active": true });
        const now = new Date();
        const couponMonthCode = `DEAL${now.getMonth() + 1}${String(now.getFullYear()).slice(-2)}`;
        const coupon = await Coupon.findOne({ code: couponMonthCode, isActive: true });
        res.json({
            success: true,
            cars: promoCars,
            couponCode: coupon?.code || couponMonthCode,
            discountPercentage: coupon?.discountPercentage || 8
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};
