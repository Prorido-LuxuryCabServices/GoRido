import Car from "../models/Car.js";
import Coupon from "../models/Coupon.js";

/**
 * Automated Monthly Promotions Service
 * Automatically selects 3-4 vehicles each month to receive 5-10% discounts
 * with promotional badges and auto-provisions a matching monthly coupon code.
 */
export const runMonthlyPromotionCheck = async () => {
    try {
        const now = new Date();
        const monthNames = [
            "January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"
        ];
        const currentMonthName = monthNames[now.getMonth()];
        const currentYear = now.getFullYear();
        const currentMonthYear = `${currentMonthName} ${currentYear}`;
        const couponMonthCode = `DEAL${now.getMonth() + 1}${String(currentYear).slice(-2)}`; // e.g. DEAL926

        // Check if current month promotion is already applied
        const existingPromos = await Car.find({
            "monthlyPromo.active": true,
            "monthlyPromo.monthYear": currentMonthYear
        });

        if (existingPromos.length >= 2) {
            // Already initialized for this month
            return {
                status: "active",
                monthYear: currentMonthYear,
                promoCarsCount: existingPromos.length
            };
        }

        console.log(`[PromoService] Initializing automatic monthly promotions for ${currentMonthYear}...`);

        // Reset previous months
        await Car.updateMany(
            { "monthlyPromo.monthYear": { $ne: currentMonthYear } },
            { $set: { "monthlyPromo.active": false } }
        );

        // Fetch eligible cars (prefer popular budget & family cars like Dzire, Ertiga, Innova, Aura, City)
        const allCars = await Car.find({ $or: [{ isAvailable: true }, { isAvaliable: true }] });
        if (!allCars.length) {
            console.log("[PromoService] No cars found to apply monthly promo.");
            return;
        }

        // Shuffle and pick 3-4 cars
        const shuffled = [...allCars].sort(() => 0.5 - Math.random());
        const selectedCars = shuffled.slice(0, Math.min(4, shuffled.length));

        // Promotional discount set to standard economy 5%
        const promoPercentages = [5, 5, 5, 5];

        for (let i = 0; i < selectedCars.length; i++) {
            const car = selectedCars[i];
            const discount = promoPercentages[i % promoPercentages.length];
            await Car.findByIdAndUpdate(car._id, {
                monthlyPromo: {
                    active: true,
                    discountPercent: discount,
                    badge: `${currentMonthName} Special • ${discount}% OFF`,
                    monthYear: currentMonthYear
                }
            });
        }

        // Ensure active monthly coupon exists
        const existingCoupon = await Coupon.findOne({ code: couponMonthCode });
        if (!existingCoupon) {
            // Next month expiry
            const nextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);
            await Coupon.create({
                code: couponMonthCode,
                discountPercentage: 5,
                maxDiscount: 350,
                minBookingAmount: 1200,
                isActive: true,
                description: `Official ${currentMonthYear} Monthly Promo (5% Flat Off)`,
                expiresAt: nextMonth
            });
            console.log(`[PromoService] Created automated monthly coupon: ${couponMonthCode}`);
        }

        console.log(`[PromoService] Successfully activated monthly promotions for ${selectedCars.length} cars (${currentMonthYear})`);
        return {
            status: "created",
            monthYear: currentMonthYear,
            promoCarsCount: selectedCars.length,
            couponCode: couponMonthCode
        };
    } catch (error) {
        console.error("[PromoService] Error running monthly promotion check:", error.message);
    }
};

/**
 * Start the recurring promotion background interval (checks every 12 hours)
 */
export const startMonthlyPromotionScheduler = () => {
    // Run immediately on boot
    runMonthlyPromotionCheck();

    // Check every 12 hours for month rollover
    const TWELVE_HOURS = 12 * 60 * 60 * 1000;
    setInterval(() => {
        runMonthlyPromotionCheck();
    }, TWELVE_HOURS);
};
