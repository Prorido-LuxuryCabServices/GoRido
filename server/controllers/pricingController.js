import fs from "fs";
import PricingRule from "../models/PricingRule.js";
import Coupon from "../models/Coupon.js";
import Car from "../models/Car.js";
import Airport from "../models/Airport.js";
import { isHomeStateLocation } from "../utils/gstUtils.js";

// The client capped promo codes at 10% (5, 8 or 10%). Older coupons saved with a higher value are
// also held to this cap when applied.
const MAX_COUPON_PERCENT = 10;

// Helper to parse date and time strings accurately
export const parseDateTime = (dateStr, timeStr) => {
    if (!dateStr) return new Date();
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return new Date();
    if (!timeStr) return d;

    const match = timeStr.trim().match(/^(\d{1,2}):(\d{2})(?:\s*(AM|PM))?$/i);
    if (match) {
        let hours = parseInt(match[1], 10);
        const minutes = parseInt(match[2], 10);
        const meridiem = match[3]?.toUpperCase();

        if (meridiem === "PM" && hours < 12) hours += 12;
        if (meridiem === "AM" && hours === 12) hours = 0;

        d.setHours(hours, minutes, 0, 0);
    }
    return d;
};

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
    dropTime = "08:00 PM",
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

    let baseFare = rule ? rule.baseFare : (car ? car.baseFare || 5400 : 5400);
    let perKmRate = rule ? rule.perKmRate : (car ? car.extra_km_rate || car.pricePerKm || 18 : 18);
    let includedKm = rule ? rule.includedKm : 0;
    let includedHours = 8;
    let perHourRate = rule ? rule.perHourRate : (car ? car.extra_hour_rate || 240 : 240);
    let driverAllowance = (car && car.driver_allowance_day !== undefined) ? car.driver_allowance_day : (rule ? rule.driverAllowance : 500);
    const nightChargeAmount = (car && car.driver_allowance_night !== undefined) ? car.driver_allowance_night : (rule ? rule.nightCharge : 500);
    const gstPercentage = rule ? rule.gstPercentage : 5;

    let basePrice = 0;
    let extraKmCharges = 0;
    let durationCharges = 0;
    let allowance = 0;
    let nightCharges = 0;
    let totalDays = 1;

    if (pickupDate && returnDate) {
        const pStr = String(pickupDate).split("T")[0];
        const rStr = String(returnDate).split("T")[0];
        if (pStr === rStr) {
            totalDays = 1;
        } else {
            const pDate = new Date(pStr);
            const rDate = new Date(rStr);
            const diffDays = Math.round((rDate - pDate) / (1000 * 60 * 60 * 24)) + 1;
            totalDays = Math.max(1, diffDays);
        }
    }

    if (car) {
        // EXACT INDIVIDUAL FLEET PRICING FROM CSV
        switch (serviceType) {
            case "daily_rental": {
                const dailyRate = car.pricePerDay || car.city_full_day_price || 4999;
                basePrice = dailyRate * totalDays;
                perKmRate = car.extra_km_rate || 18;
                perHourRate = car.extra_hour_rate || 240;
                break;
            }
            case "outstation_oneway":
            case "outstation_roundtrip": {
                // Outstation is strictly round-trip + 30 km garage buffer (15 km pickup + 15 km drop)
                const dailyKm = car.outstation_included_km || 300;
                includedKm = dailyKm * totalDays;
                basePrice = (car.outstation_base_price || 5400) * totalDays;
                perKmRate = car.extra_km_rate || car.pricePerKm || 18;
                perHourRate = car.extra_hour_rate || 240;
                driverAllowance = car.driver_allowance_day || 500;
                allowance = driverAllowance * totalDays;

                const rawOneWayKm = Number(distanceKm) || 0;
                const roundTripRoadKm = rawOneWayKm * 2;
                const totalTravelWithGarageKm = roundTripRoadKm + 30; // 30 km operational garage-to-garage travel
                const effectiveKm = Math.max(totalTravelWithGarageKm, includedKm);
                extraKmCharges = Math.max(0, effectiveKm - includedKm) * perKmRate;

                // Outstation includes 24 hours per calendar day as per CSV specifications
                const dailyHours = car.outstation_included_hours || 24;
                includedHours = totalDays * dailyHours;

                if (pickupDate && pickupTime) {
                    try {
                        const startDt = parseDateTime(pickupDate, pickupTime);
                        const endDt = parseDateTime(returnDate || pickupDate, dropTime || "08:00 PM");
                        const diffHrs = (endDt - startDt) / (1000 * 60 * 60);
                        if (diffHrs > includedHours) {
                            const extraHrs = Math.ceil(diffHrs - includedHours);
                            durationCharges = extraHrs * perHourRate;
                        }
                    } catch (e) {
                        // ignore parse errors
                    }
                }
                break;
            }
            case "local_hourly": {
                const pkgHours = Number(packageHours) || 8;
                perKmRate = car.extra_km_rate || 18;
                perHourRate = car.extra_hour_rate || 240;

                if (pkgHours <= 4) {
                    basePrice = Math.round((car.city_base_price_1 || 2800) * 0.65);
                    includedKm = 40;
                    includedHours = 4;
                } else if (pkgHours <= 8) {
                    basePrice = car.city_base_price_1 || 2800;
                    includedKm = car.city_included_km_1 || 80;
                    includedHours = car.city_included_hours_1 || 8;
                } else if (pkgHours <= 10) {
                    basePrice = car.city_base_price_2 || 3640;
                    includedKm = car.city_included_km_2 || 100;
                    includedHours = car.city_included_hours_2 || 10;
                } else if (pkgHours <= 12) {
                    basePrice = car.city_base_price_3 || 4480;
                    includedKm = car.city_included_km_3 || 120;
                    includedHours = car.city_included_hours_3 || 12;
                } else {
                    basePrice = car.city_full_day_price || 5400;
                    includedKm = car.city_full_day_km || 300;
                    includedHours = 24;
                }

                const billableKm = Math.max(0, Number(distanceKm) - includedKm);
                extraKmCharges = billableKm * perKmRate;
                if (pkgHours > includedHours) {
                    durationCharges = (pkgHours - includedHours) * perHourRate;
                }
                break;
            }
            case "airport_transfer": {
                basePrice = car.airport_base_price || 2985;
                includedKm = car.airport_included_km || 50;
                includedHours = car.airport_included_hours || 2;
                perKmRate = car.extra_km_rate || 18;
                perHourRate = car.extra_hour_rate || 240;
                const billableKm = Math.max(0, Number(distanceKm) - includedKm);
                extraKmCharges = billableKm * perKmRate;
                break;
            }
            default: {
                const dailyRate = car.pricePerDay || car.city_full_day_price || 4999;
                basePrice = dailyRate * totalDays;
                perKmRate = car.extra_km_rate || 18;
                perHourRate = car.extra_hour_rate || 240;
                break;
            }
        }
    } else {
        // CATEGORY / RULE-BASED FALLBACK
        switch (serviceType) {
            case "daily_rental": {
                basePrice = 1500 * totalDays;
                break;
            }
            case "outstation_oneway":
            case "outstation_roundtrip": {
                basePrice = baseFare * totalDays;
                const minKm = totalDays * 300;
                const rawKm = Number(distanceKm) || 0;
                const totalTravelWithGarageKm = (rawKm * 2) + 30;
                const effectiveKm = Math.max(totalTravelWithGarageKm, minKm);
                extraKmCharges = Math.max(0, effectiveKm - minKm) * perKmRate;
                allowance = driverAllowance * totalDays;
                includedHours = totalDays * 24;
                if (pickupDate && pickupTime) {
                    try {
                        const startDt = parseDateTime(pickupDate, pickupTime);
                        const endDt = parseDateTime(returnDate || pickupDate, dropTime || "08:00 PM");
                        const diffHrs = (endDt - startDt) / (1000 * 60 * 60);
                        if (diffHrs > includedHours) {
                            const extraHrs = Math.ceil(diffHrs - includedHours);
                            durationCharges = extraHrs * perHourRate;
                        }
                    } catch (e) {
                        // ignore parse errors
                    }
                }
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
                basePrice = 1500 * totalDays;
                break;
            }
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

    // Toll / parking / inter-state permit set by admin on the pricing rule (itemised, never hidden)
    const tollCharges = Number(rule?.tollCharge) || 0;
    const parkingCharges = Number(rule?.parkingCharge) || 0;
    const permitCharges = Number(rule?.permitCharge) || 0;

    const subtotal = basePrice + extraKmCharges + durationCharges + allowance + nightCharges + peakSurgeCharges
        + tollCharges + parkingCharges + permitCharges;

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
            discountAmount = Math.min((subtotal * Math.min(Number(coupon.discountPercentage) || 0, MAX_COUPON_PERCENT)) / 100, coupon.maxDiscount);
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

    const isUttarakhand = isHomeStateLocation(pickupLocation, matchedCity);
    const halfTax = Math.round((taxAmount / 2) * 100) / 100;
    const taxBreakup = isUttarakhand ? {
        taxType: "Intra-state (Uttarakhand)",
        cgst: halfTax,
        sgst: Math.round((taxAmount - halfTax) * 100) / 100,
        igst: 0,
        cgstRate: "2.5%",
        sgstRate: "2.5%",
        igstRate: "0%"
    } : {
        taxType: "Inter-state",
        cgst: 0,
        sgst: 0,
        igst: taxAmount,
        cgstRate: "0%",
        sgstRate: "0%",
        igstRate: "5.0%"
    };

    return {
        serviceType,
        carCategory: category,
        city: matchedCity || "All",
        basePrice: Math.round(basePrice),
        extraKmCharges: Math.round(extraKmCharges),
        perKmRate,
        includedKm,
        includedHours,
        durationCharges: Math.round(durationCharges),
        driverAllowance: Math.round(allowance),
        driverAllowanceDay: car?.driver_allowance_day || (rule ? rule.driverAllowance : 500),
        driverAllowanceNight: car?.driver_allowance_night || (rule ? rule.nightCharge : 500),
        nightCharges: Math.round(nightCharges),
        isPeakDate,
        peakSeasonName,
        peakSurgeCharges,
        tollCharges,
        parkingCharges,
        permitCharges,
        subtotal: Math.round(subtotal),
        discountAmount: Math.round(discountAmount),
        taxableAmount: Math.round(taxableAmount),
        taxAmount: Math.round(taxAmount),
        gstPercentage,
        taxBreakup,
        totalPrice,
        totalDays,
        appliedCoupon,
        car: car ? {
            _id: car._id,
            brand: car.brand,
            model: car.model,
            name: car.name || `${car.brand} ${car.model}`,
            category: car.category,
            seating: car.seating || car.seating_capacity,
            image: car.image,
            images: car.images
        } : null,
        packageLimits: {
            includedKm,
            includedHours
        },
        extraRates: {
            extraKmRate: perKmRate,
            extraHourRate: perHourRate,
            waitingPerHour: car ? car.waiting_per_hour || perHourRate : perHourRate
        },
        inclusions: car?.includes?.length ? car.includes : ["Driver Allowance", "Fuel Charges"],
        exclusions: car?.excludes?.length ? car.excludes : ["Toll & State Taxes", "Parking Charges"]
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

    // Lookup Airport dynamically from database
    let airportDoc = null;
    if (airportName) {
        const cleanName = airportName.trim();
        const iataMatch = cleanName.match(/\b([A-Z]{3})\b/);
        const queryOr = [
            { name: new RegExp(cleanName, "i") },
            { city: new RegExp(cleanName, "i") }
        ];
        if (iataMatch) {
            queryOr.unshift({ iata_code: iataMatch[1].toUpperCase() });
        }
        airportDoc = await Airport.findOne({ $or: queryOr, isActive: true });
        if (!airportDoc) {
            const firstWord = cleanName.split(/\s+/)[0];
            if (firstWord && firstWord.length > 2) {
                airportDoc = await Airport.findOne({
                    $or: [
                        { name: new RegExp(firstWord, "i") },
                        { city: new RegExp(firstWord, "i") }
                    ],
                    isActive: true
                });
            }
        }
    }

    const baseFare = Number(car.airport_base_price) || Number(car.starting_from) || Number(car.pricePerDay) || 2985;
    
    // Check if vehicle is bus or large van
    const catLower = (car.category || "").toLowerCase();
    const isBusOrLargeVan = catLower.includes("bus") || catLower.includes("coach") || (car.seating_capacity || 4) > 10;

    // Use DB airport fee or standard fallback
    const airportEntryFee = airportDoc ? Number(airportDoc.entry_fee) : 150;
    const airportToll = airportDoc
        ? (isBusOrLargeVan ? Number(airportDoc.toll_bus_30m) || 250 : Number(airportDoc.toll_car) || 170)
        : 170;
    const freeWaitMins = airportDoc ? Number(airportDoc.free_wait) || 30 : 30;
    const parkingCharge30 = airportDoc ? Number(airportDoc.parking_charge_30) || 0 : 0;
    const overstayPenalty = airportDoc?.overstay_penalty || "0";

    const extraKmRate = Number(car.extra_km_rate) || 18;
    const extraHourRate = Number(car.extra_hour_rate) || 240;
    const waitingPerHour = Number(car.waiting_per_hour) || 240;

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
            discountAmount = Math.min((subtotal * Math.min(Number(coupon.discountPercentage) || 0, MAX_COUPON_PERCENT)) / 100, coupon.maxDiscount);
            appliedCoupon = {
                code: coupon.code,
                discountPercentage: coupon.discountPercentage,
                discount: Math.round(discountAmount)
            };
        }
    }

    const totalPayable = Math.max(0, Math.round(subtotal - discountAmount));

    const standardInclusions = [
        `${freeWaitMins} mins complimentary airport wait`,
        "Verified Driver Charges",
        "Fuel & Standard Baggage Assistance"
    ];
    if (airportEntryFee > 0) standardInclusions.push(`Airport Authority Entry Fee (₹${airportEntryFee})`);
    if (airportToll > 0) standardInclusions.push(`Expressway Toll (₹${airportToll})`);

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
        airport: airportDoc ? {
            _id: airportDoc._id,
            name: airportDoc.name,
            city: airportDoc.city,
            iata_code: airportDoc.iata_code,
            terminal: airportDoc.terminal,
            entry_fee: airportEntryFee,
            toll: airportToll,
            free_wait: freeWaitMins,
            parking_charge_30: parkingCharge30,
            overstay_penalty: overstayPenalty
        } : null,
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
            totalPayable,
            parkingChargeEstimate: parkingCharge30
        },
        appliedCoupon,
        inclusions: car.includes?.length ? car.includes : standardInclusions,
        exclusions: car.excludes?.length ? car.excludes : ["Parking Charges (after free wait)", "State Permit (Inter-state)", "GST Taxes"]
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

        const discount = Math.min((bookingAmount * Math.min(Number(coupon.discountPercentage) || 0, MAX_COUPON_PERCENT)) / 100, coupon.maxDiscount);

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
        const tollCharge = Number(req.body.tollCharge) || 0;
        const parkingCharge = Number(req.body.parkingCharge) || 0;
        const permitCharge = Number(req.body.permitCharge) || 0;

        if (!serviceType || !title || baseFare === undefined || perKmRate === undefined) {
            return res.json({ success: false, message: "Please fill all required pricing fields" });
        }

        let rule;
        if (id) {
            rule = await PricingRule.findByIdAndUpdate(
                id,
                { serviceType, vehicleCategory, city: (city || "All").trim(), title, baseFare, includedKm, perKmRate, perHourRate, driverAllowance, nightCharge, gstPercentage, tollCharge, parkingCharge, permitCharge, peakDateRanges, isActive, description },
                { new: true }
            );
        } else {
            rule = await PricingRule.create({
                serviceType, vehicleCategory, city: (city || "All").trim(), title, baseFare, includedKm, perKmRate, perHourRate, driverAllowance, nightCharge, gstPercentage, tollCharge, parkingCharge, permitCharge, peakDateRanges, isActive, description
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
        const { id, code, discountPercentage, maxDiscount, minBookingAmount, isActive, description, expiresAt, isPublic } = req.body;

        if (!code || !discountPercentage) {
            return res.json({ success: false, message: "Code and discount percentage are required" });
        }

        if (Number(discountPercentage) > MAX_COUPON_PERCENT) {
            return res.json({ success: false, message: "Discounts are capped at 10%. Please use 5%, 8% or 10%." });
        }

        let coupon;
        if (id) {
            coupon = await Coupon.findByIdAndUpdate(
                id,
                { code: code.toUpperCase().trim(), discountPercentage, maxDiscount, minBookingAmount, isActive, description, expiresAt, isPublic: Boolean(isPublic) },
                { new: true }
            );
        } else {
            coupon = await Coupon.create({
                code: code.toUpperCase().trim(), discountPercentage, maxDiscount, minBookingAmount, isActive, description, expiresAt, isPublic: Boolean(isPublic)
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

// Helper to parse CSV string with quotes support
const parseCsvString = (csvText) => {
    const lines = csvText.trim().split("\n");
    let headers = null;
    const rows = [];

    for (let i = 0; i < lines.length; i++) {
        const rawLine = lines[i].trim();
        if (!rawLine) continue;

        const values = [];
        let current = "";
        let inQuotes = false;

        for (let j = 0; j < rawLine.length; j++) {
            const char = rawLine[j];
            if (char === '"') {
                inQuotes = !inQuotes;
            } else if (char === ',' && !inQuotes) {
                values.push(current.trim());
                current = "";
            } else {
                current += char;
            }
        }
        values.push(current.trim());

        if (values[0] === "id" && values[1] === "name") {
            headers = values.map(h => h.trim());
            continue;
        }

        if (!headers) continue;
        if (!values[0] || isNaN(values[0]) || !values[1]) continue;

        const row = {};
        headers.forEach((h, idx) => {
            if (h) row[h] = values[idx] || "";
        });
        rows.push(row);
    }
    return rows;
};

const parseNumSafe = (val, defaultVal = 0) => {
    if (!val || val === "#REF!" || val === "null" || isNaN(val)) return defaultVal;
    const cleaned = String(val).replace(/[^0-9.]/g, '');
    const parsed = parseFloat(cleaned);
    return isNaN(parsed) ? defaultVal : parsed;
};

// API: Admin Upload & Import Fleet Pricing CSV
export const uploadFleetCsv = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, message: "Please select a .csv file to upload" });
        }

        const csvContent = fs.readFileSync(req.file.path, "utf-8");
        // Remove temp file
        try { fs.unlinkSync(req.file.path); } catch (_) {}

        const rows = parseCsvString(csvContent);
        if (rows.length === 0) {
            return res.status(400).json({ success: false, message: "Uploaded CSV contains no valid vehicle data" });
        }

        const mode = req.body.mode || "upsert"; // "replace" or "upsert"

        if (mode === "replace") {
            await Car.deleteMany({});
        }

        let processedCount = 0;
        for (const item of rows) {
            const fullName = item.name ? item.name.trim() : "";
            if (!fullName) continue;

            const brand = item.brand ? item.brand.trim() : "GoRido";
            let model = fullName;
            if (brand && fullName.toLowerCase().startsWith(brand.toLowerCase())) {
                model = fullName.slice(brand.length).trim();
            }
            if (!model) model = fullName;

            const category = item.category ? item.category.trim() : "Sedan";
            const seatingStr = item.seating ? String(item.seating).trim() : "4";
            let seatingCapacity = 4;
            const seatMatches = seatingStr.match(/\d+/g);
            if (seatMatches && seatMatches.length > 0) {
                seatingCapacity = parseInt(seatMatches[seatMatches.length - 1], 10);
            }

            const airportBasePrice = parseNumSafe(item.airport, 2985);
            const cityBasePrice1 = parseNumSafe(item['city_8/80'], 2800);
            const cityBasePrice2 = parseNumSafe(item['city_10/100'], 3640);
            const cityBasePrice3 = parseNumSafe(item['city_12/120'], 4480);
            const cityFullDayPrice = parseNumSafe(item.city_FD, 5400);
            const outstationBasePrice = parseNumSafe(item.outstation, 5400);

            const driverAllowanceDay = parseNumSafe(item['Day DA'], 500);
            const driverAllowanceNight = parseNumSafe(item['Night DA'], 500);
            const extraHourRate = parseNumSafe(item['extra/hr'], 240);
            const extraKmRate = parseNumSafe(item['extra/km'], 18);
            const waitingPerHour = parseNumSafe(item.waiting_per_hour, 240);

            const airportIncludedKm = parseNumSafe(item.airport_included_km, 50);
            const airportIncludedHours = parseNumSafe(item.airport_included_hours, 2);
            const cityIncludedKm1 = parseNumSafe(item.city_included_km_1, 80);
            const cityIncludedHours1 = parseNumSafe(item.city_included_hours_1, 8);
            const cityIncludedKm2 = parseNumSafe(item.city_included_km_2, 100);
            const cityIncludedHours2 = parseNumSafe(item.city_included_hours_2, 10);
            const cityIncludedKm3 = parseNumSafe(item.city_included_km_3, 120);
            const cityIncludedHours3 = parseNumSafe(item.city_included_hours_3, 12);
            const cityFullDayKm = parseNumSafe(item.city_full_day_km, 300);
            const outstationIncludedKm = parseNumSafe(item.outstation_included_km, 300);
            const outstationIncludedHours = parseNumSafe(item.outstation_included_hours, 24);

            const startingFrom = Math.min(airportBasePrice, cityBasePrice1) || airportBasePrice;
            const pricePerDay = cityFullDayPrice || outstationBasePrice || startingFrom;

            const includes = item.includes ? item.includes.split(",").map(f => f.replace(/"/g, '').trim()).filter(Boolean) : ["Driver Charges", "Fuel"];
            const excludes = item.excludes ? item.excludes.split(",").map(f => f.replace(/"/g, '').trim()).filter(Boolean) : ["Toll", "Parking Charges", "State Permit", "Taxes"];

            const updateDoc = {
                brand,
                model,
                name: fullName,
                category,
                seating: seatingStr,
                seating_capacity: seatingCapacity,
                pricePerDay,
                pricePerKm: extraKmRate,
                baseFare: airportBasePrice,
                starting_from: startingFrom,
                airport_base_price: airportBasePrice,
                city_base_price_1: cityBasePrice1,
                city_base_price_2: cityBasePrice2,
                city_base_price_3: cityBasePrice3,
                city_full_day_price: cityFullDayPrice,
                outstation_base_price: outstationBasePrice,
                extra_km_rate: extraKmRate,
                extra_hour_rate: extraHourRate,
                waiting_per_hour: waitingPerHour,
                driver_allowance_day: driverAllowanceDay,
                driver_allowance_night: driverAllowanceNight,
                airport_included_km: airportIncludedKm,
                airport_included_hours: airportIncludedHours,
                city_included_km_1: cityIncludedKm1,
                city_included_hours_1: cityIncludedHours1,
                city_included_km_2: cityIncludedKm2,
                city_included_hours_2: cityIncludedHours2,
                city_included_km_3: cityIncludedKm3,
                city_included_hours_3: cityIncludedHours3,
                city_full_day_km: cityFullDayKm,
                outstation_included_km: outstationIncludedKm,
                outstation_included_hours: outstationIncludedHours,
                includes,
                excludes,
                isAvailable: true,
                isAvaliable: true
            };

            await Car.findOneAndUpdate(
                { name: new RegExp(`^${fullName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, "i") },
                { $set: updateDoc },
                { upsert: true, new: true, setDefaultsOnInsert: true }
            );
            processedCount++;
        }

        res.json({
            success: true,
            count: processedCount,
            message: `Successfully processed and synced ${processedCount} vehicles in GoRido fleet!`
        });
    } catch (error) {
        console.error("uploadFleetCsv error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// API: Admin Upload & Import Airports Pricing CSV
export const uploadAirportsCsv = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, message: "Please select a .csv file to upload" });
        }

        const csvContent = fs.readFileSync(req.file.path, "utf-8");
        try { fs.unlinkSync(req.file.path); } catch (_) {}

        const lines = csvContent.trim().split("\n");
        const headers = lines[0].split(",").map(h => h.trim());
        let count = 0;

        for (let i = 1; i < lines.length; i++) {
            const line = lines[i].trim();
            if (!line) continue;
            const values = line.split(",").map(v => v.trim());
            const row = {};
            headers.forEach((h, idx) => {
                row[h] = values[idx] !== undefined ? values[idx] : "";
            });

            if (!row.name || !row.city) continue;

            const doc = {
                csvId: parseInt(row.id, 10) || undefined,
                name: row.name,
                city: row.city,
                state: row.state,
                terminal: row.terminal || "Main",
                parking_charge_30: parseFloat(row.parking_charge_30) || 0,
                parking_charge_1: parseFloat(row.parking_charge_1) || 0,
                parking_charge_2: parseFloat(row.parking_charge_2) || 0,
                parking_charge_4: parseFloat(row.parking_charge_4) || 0,
                entry_fee: parseFloat(row.entry_fee) || 0,
                free_wait: parseInt(row.free_wait, 10) || 30,
                overstay_penalty: row.overstay_penalty ? String(row.overstay_penalty).trim() : "0",
                toll_bus_30m: parseFloat(row.toll_bus_30m) || 0,
                toll_car: parseFloat(row.toll_car) || 0,
                isActive: true
            };

            await Airport.findOneAndUpdate(
                { name: doc.name },
                { $set: doc },
                { upsert: true, new: true }
            );
            count++;
        }

        res.json({
            success: true,
            count,
            message: `Successfully synced ${count} airports with live pricing!`
        });
    } catch (error) {
        console.error("uploadAirportsCsv error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// API: Export Fleet Pricing CSV
export const exportFleetCsv = async (req, res) => {
    try {
        const cars = await Car.find({}).sort({ category: 1, name: 1 });
        const headers = [
            "id", "name", "category", "brand", "seating", "airport",
            "city_8/80", "city_10/100", "city_12/120", "city_FD", "outstation",
            "Day DA", "Night DA", "extra/hr", "extra/km", "waiting_per_hour",
            "airport_included_km", "airport_included_hours",
            "city_included_km_1", "city_included_hours_1",
            "city_included_km_2", "city_included_hours_2",
            "city_included_km_3", "city_included_hours_3",
            "city_full_day_km", "outstation_included_km", "outstation_included_hours",
            "includes", "excludes"
        ];

        const rows = cars.map((c, idx) => [
            idx + 1,
            `"${(c.name || '').replace(/"/g, '""')}"`,
            `"${c.category || 'Sedan'}"`,
            `"${c.brand || ''}"`,
            `"${c.seating || c.seating_capacity || 4}"`,
            c.airport_base_price || 0,
            c.city_base_price_1 || 0,
            c.city_base_price_2 || 0,
            c.city_base_price_3 || 0,
            c.city_full_day_price || 0,
            c.outstation_base_price || 0,
            c.driver_allowance_day || 0,
            c.driver_allowance_night || 0,
            c.extra_hour_rate || 0,
            c.extra_km_rate || 0,
            c.waiting_per_hour || 0,
            c.airport_included_km || 50,
            c.airport_included_hours || 2,
            c.city_included_km_1 || 80,
            c.city_included_hours_1 || 8,
            c.city_included_km_2 || 100,
            c.city_included_hours_2 || 10,
            c.city_included_km_3 || 120,
            c.city_included_hours_3 || 12,
            c.city_full_day_km || 300,
            c.outstation_included_km || 300,
            c.outstation_included_hours || 24,
            `"${(c.includes || []).join(', ')}"`,
            `"${(c.excludes || []).join(', ')}"`
        ].join(','));

        const csvData = [headers.join(','), ...rows].join('\n');
        res.setHeader("Content-Type", "text/csv");
        res.setHeader("Content-Disposition", 'attachment; filename="GoRido-Fleet-Pricing.csv"');
        res.send(csvData);
    } catch (error) {
        console.error("exportFleetCsv error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// API: Export Airport Pricing CSV
export const exportAirportsCsv = async (req, res) => {
    try {
        const airports = await Airport.find({}).sort({ city: 1, name: 1 });
        const headers = [
            "id", "name", "city", "state", "terminal",
            "parking_charge_30", "parking_charge_1", "parking_charge_2", "parking_charge_4",
            "entry_fee", "free_wait", "overstay_penalty", "toll_bus_30m", "toll_car"
        ];

        const rows = airports.map((a, idx) => [
            a.csvId || (idx + 1),
            `"${(a.name || '').replace(/"/g, '""')}"`,
            `"${(a.city || '').replace(/"/g, '""')}"`,
            `"${(a.state || '').replace(/"/g, '""')}"`,
            `"${(a.terminal || 'Main').replace(/"/g, '""')}"`,
            a.parking_charge_30 || 0,
            a.parking_charge_1 || 0,
            a.parking_charge_2 || 0,
            a.parking_charge_4 || 0,
            a.entry_fee || 0,
            a.free_wait || 30,
            `"${(a.overstay_penalty || '0').replace(/"/g, '""')}"`,
            a.toll_bus_30m || 0,
            a.toll_car || 0
        ].join(','));

        const csvData = [headers.join(','), ...rows].join('\n');
        res.setHeader("Content-Type", "text/csv");
        res.setHeader("Content-Disposition", 'attachment; filename="GoRido-Airports-Pricing.csv"');
        res.send(csvData);
    } catch (error) {
        console.error("exportAirportsCsv error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

