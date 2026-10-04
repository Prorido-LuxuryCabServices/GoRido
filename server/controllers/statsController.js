// Public, honest "social proof" numbers for the homepage. Everything here comes from real records:
//  - bookings made in the last 24 hours (shown only once there are enough to be meaningful)
//  - the soonest-ending public coupon that has a real end date (drives the offer countdown)
import Booking from "../models/Booking.js";
import Coupon from "../models/Coupon.js";

const MIN_BOOKINGS_TO_SHOW = 3;
const CACHE_MS = 5 * 60 * 1000;
let cache = { at: 0, body: null };

export const buildPublicStats = async (now = new Date()) => {
    const since24 = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    const [count24, coupon] = await Promise.all([
        Booking.countDocuments({ createdAt: { $gte: since24 }, status: { $ne: "cancelled" } }),
        Coupon.findOne({ isActive: true, isPublic: true, expiresAt: { $gt: now } }).sort({ expiresAt: 1 }).lean(),
    ]);
    return {
        bookingsLast24h: count24 >= MIN_BOOKINGS_TO_SHOW ? count24 : 0,
        offer: coupon
            ? {
                code: coupon.code,
                percent: coupon.discountPercentage,
                maxDiscount: coupon.maxDiscount,
                minBookingAmount: coupon.minBookingAmount || 0,
                description: coupon.description || "",
                expiresAt: coupon.expiresAt,
            }
            : null,
    };
};

export const getPublicStats = async (req, res) => {
    try {
        if (cache.body && Date.now() - cache.at < CACHE_MS) {
            return res.json({ success: true, ...cache.body });
        }
        const body = await buildPublicStats();
        cache = { at: Date.now(), body };
        res.json({ success: true, ...body });
    } catch (error) {
        // Never let the stats strip break the page
        res.json({ success: true, bookingsLast24h: 0, offer: null });
    }
};
