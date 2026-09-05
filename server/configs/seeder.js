import Service from "../models/Service.js";
import PricingRule from "../models/PricingRule.js";
import Coupon from "../models/Coupon.js";
import Car from "../models/Car.js";

export const seedInitialData = async () => {
    try {
        // 1. Seed Services if empty
        const serviceCount = await Service.countDocuments();
        if (serviceCount === 0) {
            const initialServices = [
                {
                    name: "Premium Airport Transfer",
                    slug: "premium-airport-transfer",
                    serviceType: "airport_transfer",
                    tagline: "On-time airport pickups and drop-offs with flight tracking",
                    description: "Flight delay tracking, complimentary 45-minute waiting time, and meet-and-greet service at terminal arrival gates for hassle-free airport transit.",
                    features: ["Flight Delay Tracking", "Meet & Greet Service", "Fixed Transparent Fares", "Luggage Assistance"],
                    startingPrice: 799,
                    pricingUnit: "fixed package",
                    icon: "location_icon",
                    image: "https://images.unsplash.com/photo-1506015391300-4802dc74de2e?q=80&w=800",
                    order: 1
                },
                {
                    name: "Chauffeur-Driven Luxury Car Rental",
                    slug: "chauffeur-luxury-rental",
                    serviceType: "luxury",
                    tagline: "Ultra-premium chauffeur-driven luxury sedans and flagship SUVs",
                    description: "Experience royal luxury with Rolls Royce, Mercedes Maybach, BMW 7-Series, Mercedes S-Class, and Audi A8 with trained elite suit-clad chauffeurs.",
                    features: ["Elite Suit-Clad Chauffeurs", "Rolls Royce & Maybach", "Complimentary Refreshments & Wi-Fi", "VIP Protocol Transit"],
                    startingPrice: 18999,
                    pricingUnit: "per package",
                    icon: "star_icon",
                    image: "https://images.unsplash.com/photo-1563720223185-11003d516935?q=80&w=800",
                    order: 2
                },
                {
                    name: "Wedding Car Rental",
                    slug: "wedding-car-rental",
                    serviceType: "wedding",
                    tagline: "Exquisite luxury bridal cars and coordinated guest convoys",
                    description: "Decorated vintage & luxury cars, vintage Rolls Royce, BMW 7-series, and Mercedes S-class with uniformed chauffeurs for your grand occasions.",
                    features: ["Custom Floral Decor", "Uniformed Professional Chauffeur", "Convoys Available", "Red Carpet Arrival"],
                    startingPrice: 7999,
                    pricingUnit: "per event",
                    icon: "star_icon",
                    image: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800",
                    order: 3
                },
                {
                    name: "Intercity Outstation Cabs",
                    slug: "intercity-outstation-cabs",
                    serviceType: "outstation_oneway",
                    tagline: "Comfortable intercity travel with verified chauffeurs",
                    description: "Book reliable one-way or round-trip cabs for outstation journeys across 100+ cities. Transparent per-km rates with zero hidden charges.",
                    features: ["Doorstep Pickup & Drop", "Zero Return Fare for One-Way", "All-India GPS-enabled Fleet", "Sanitized AC Vehicles"],
                    startingPrice: 12,
                    pricingUnit: "per km",
                    icon: "car_icon",
                    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=800",
                    order: 4
                },
                {
                    name: "Corporate Cab Service",
                    slug: "corporate-cab-service",
                    serviceType: "corporate",
                    tagline: "Executive travel solutions and employee fleet management",
                    description: "Dedicated account managers, monthly billing statements, premium executive sedans, and priority dispatch for corporate clients.",
                    features: ["Monthly Consolidated Invoicing", "Premium Luxury Executive Cars", "Priority Customer Support", "Dedicated Chauffeur Training"],
                    startingPrice: 2499,
                    pricingUnit: "per day",
                    icon: "users_icon",
                    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=800",
                    order: 5
                },
                {
                    name: "Hourly Cabs",
                    slug: "hourly-cabs",
                    serviceType: "local_hourly",
                    tagline: "Flexible local cabs for shopping, meetings, and errands",
                    description: "Rent a car with chauffeur for multiple stops across the city. Available in 4 hr / 40 km, 8 hr / 80 km, and 12 hr / 120 km customizable packages.",
                    features: ["Multiple Stops Allowed", "Chauffeur on Standby", "Flexible Hourly Extension", "Fuel & Toll Clear Policies"],
                    startingPrice: 1199,
                    pricingUnit: "per 4 hrs",
                    icon: "users_icon",
                    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800",
                    order: 6
                },
                {
                    name: "Private Group Van Rental",
                    slug: "private-group-van-rental",
                    serviceType: "van_rental",
                    tagline: "Spacious luxury vans & tempo travelers for family and group tours",
                    description: "Premium Force Urbania, Tempo Travelers (12 to 26 seats), and Toyota VIP Commuters with reclining pushback seats, dual AC, and luggage space.",
                    features: ["Pushback Reclining Seats", "Force Urbania & Tempo 12-26 Seats", "Massive Luggage Capacity", "Experienced Highway Drivers"],
                    startingPrice: 3499,
                    pricingUnit: "per day",
                    icon: "users_icon",
                    image: "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=800",
                    order: 7
                },
                {
                    name: "Luxury Group Charter Coach",
                    slug: "luxury-group-charter-coach",
                    serviceType: "charter_coach",
                    tagline: "Deluxe multi-axle Volvo & BharatBenz charter buses for large groups",
                    description: "Premium large-scale group transit for weddings, corporate offsites, and tours. Fleet includes 35 to 55-seater Volvo, Scania, and BharatBenz coaches.",
                    features: ["Volvo 9600 & BharatBenz Coaches", "35 to 55 Passenger Capacities", "On-board Charging & Screens", "2-Driver Crew for Highway Routes"],
                    startingPrice: 18500,
                    pricingUnit: "per day",
                    icon: "car_icon",
                    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=800",
                    order: 8
                }
            ];
            await Service.insertMany(initialServices);
            console.log("Seeded initial GoRido services");
        }

        // 2. Seed Pricing Rules if empty
        const ruleCount = await PricingRule.countDocuments();
        if (ruleCount === 0) {
            const initialRules = [
                {
                    serviceType: "outstation_oneway",
                    vehicleCategory: "Sedan",
                    title: "Outstation One-Way Sedan",
                    baseFare: 600,
                    includedKm: 0,
                    perKmRate: 13,
                    driverAllowance: 300,
                    nightCharge: 250,
                    gstPercentage: 5,
                    description: "Sedan outstation one-way pricing rule"
                },
                {
                    serviceType: "outstation_oneway",
                    vehicleCategory: "SUV",
                    title: "Outstation One-Way SUV",
                    baseFare: 800,
                    includedKm: 0,
                    perKmRate: 18,
                    driverAllowance: 400,
                    nightCharge: 250,
                    gstPercentage: 5,
                    description: "SUV outstation one-way pricing rule"
                },
                {
                    serviceType: "outstation_roundtrip",
                    vehicleCategory: "Sedan",
                    title: "Outstation Round-Trip Sedan",
                    baseFare: 500,
                    includedKm: 0,
                    perKmRate: 12,
                    driverAllowance: 300,
                    nightCharge: 250,
                    gstPercentage: 5,
                    description: "Sedan outstation round-trip (min 250km/day)"
                },
                {
                    serviceType: "outstation_roundtrip",
                    vehicleCategory: "SUV",
                    title: "Outstation Round-Trip SUV",
                    baseFare: 700,
                    includedKm: 0,
                    perKmRate: 16,
                    driverAllowance: 400,
                    nightCharge: 250,
                    gstPercentage: 5,
                    description: "SUV outstation round-trip (min 250km/day)"
                },
                {
                    serviceType: "local_hourly",
                    vehicleCategory: "All",
                    title: "Local City Hourly Package",
                    baseFare: 1199,
                    includedKm: 40,
                    perKmRate: 14,
                    perHourRate: 120,
                    driverAllowance: 0,
                    nightCharge: 200,
                    gstPercentage: 5,
                    description: "Local city rental package (4h/40km base)"
                },
                {
                    serviceType: "airport_transfer",
                    vehicleCategory: "All",
                    title: "Airport Transfer Standard",
                    baseFare: 799,
                    includedKm: 25,
                    perKmRate: 15,
                    driverAllowance: 0,
                    nightCharge: 200,
                    gstPercentage: 5,
                    description: "Airport pickup / drop standard package"
                },
                {
                    serviceType: "daily_rental",
                    vehicleCategory: "All",
                    title: "Daily Self-Drive Rental",
                    baseFare: 1499,
                    includedKm: 250,
                    perKmRate: 10,
                    driverAllowance: 0,
                    nightCharge: 0,
                    gstPercentage: 5,
                    description: "Standard daily rental rule"
                }
            ];
            await PricingRule.insertMany(initialRules);
            console.log("Seeded initial GoRido dynamic pricing rules");
        }

        // Ensure city-specific and peak festive holiday rules exist
        const cityRuleCount = await PricingRule.countDocuments({ city: { $ne: "All" } });
        if (cityRuleCount === 0) {
            await PricingRule.create([
                {
                    serviceType: "airport_transfer",
                    vehicleCategory: "Sedan",
                    city: "Mumbai",
                    title: "Mumbai Airport Prime Tariff",
                    baseFare: 899,
                    includedKm: 30,
                    perKmRate: 16,
                    driverAllowance: 0,
                    nightCharge: 200,
                    gstPercentage: 5,
                    peakDateRanges: [
                        {
                            name: "Diwali Festive Rush",
                            startDate: new Date("2026-10-25"),
                            endDate: new Date("2026-11-05"),
                            surgeMultiplier: 1.15,
                            surchargeAmount: 150
                        },
                        {
                            name: "Christmas & New Year Peak",
                            startDate: new Date("2026-12-20"),
                            endDate: new Date("2027-01-05"),
                            surgeMultiplier: 1.20,
                            surchargeAmount: 200
                        }
                    ],
                    description: "Mumbai airport transfer with festive date pricing"
                },
                {
                    serviceType: "outstation_oneway",
                    vehicleCategory: "Sedan",
                    city: "Delhi",
                    title: "Delhi NCR Outstation Prime Tariff",
                    baseFare: 650,
                    includedKm: 0,
                    perKmRate: 13.5,
                    driverAllowance: 300,
                    nightCharge: 250,
                    gstPercentage: 5,
                    peakDateRanges: [
                        {
                            name: "Diwali Festive Rush",
                            startDate: new Date("2026-10-25"),
                            endDate: new Date("2026-11-05"),
                            surgeMultiplier: 1.15,
                            surchargeAmount: 150
                        }
                    ],
                    description: "Delhi specific outstation one-way pricing rule"
                }
            ]);
            console.log("Seeded city-specific and festive holiday pricing rules");
        }

        // 3. Seed Promo Coupons if empty
        const couponCount = await Coupon.countDocuments();
        if (couponCount === 0) {
            const initialCoupons = [
                {
                    code: "GORIDO10",
                    discountPercentage: 10,
                    maxDiscount: 500,
                    minBookingAmount: 1000,
                    description: "Get 10% off up to ₹500 on all GoRido bookings"
                },
                {
                    code: "WELCOME500",
                    discountPercentage: 15,
                    maxDiscount: 500,
                    minBookingAmount: 2000,
                    description: "Welcome offer: 15% discount up to ₹500"
                },
                {
                    code: "OUTSTATION20",
                    discountPercentage: 20,
                    maxDiscount: 1000,
                    minBookingAmount: 4000,
                    description: "Special outstation discount: 20% off up to ₹1,000"
                }
            ];
            await Coupon.insertMany(initialCoupons);
            console.log("Seeded initial GoRido promo coupons");
        }

        // 4. Seed sample cars with dynamic pricing if cars empty
        const carCount = await Car.countDocuments();
        if (carCount === 0) {
            const sampleCars = [
                {
                    brand: "Honda",
                    model: "City",
                    image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?q=80&w=800",
                    year: 2023,
                    category: "Sedan",
                    seating_capacity: 4,
                    baggage_capacity: 3,
                    fuel_type: "Petrol",
                    transmission: "Automatic",
                    pricePerDay: 1800,
                    pricePerKm: 13,
                    baseFare: 600,
                    location: "New York",
                    description: "Spacious premium sedan with plush leather seats, quiet cabin, and outstanding mileage.",
                    features: ["GPS Navigation", "Air Conditioning", "Bluetooth Audio", "Dual Airbags", "Cruise Control"],
                    isAvaliable: true
                },
                {
                    brand: "Toyota",
                    model: "Innova Crysta",
                    image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=800",
                    year: 2024,
                    category: "SUV",
                    seating_capacity: 7,
                    baggage_capacity: 5,
                    fuel_type: "Diesel",
                    transmission: "Manual",
                    pricePerDay: 2800,
                    pricePerKm: 18,
                    baseFare: 800,
                    location: "Los Angeles",
                    description: "The gold standard of long-distance family travel. Captain seats, superior legroom, and powerful highway performance.",
                    features: ["Rear AC Vents", "Captain Seats", "Ample Boot Space", "Touchscreen Infotainment", "USB Charging Ports"],
                    isAvaliable: true
                },
                {
                    brand: "Mercedes-Benz",
                    model: "E-Class",
                    image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?q=80&w=800",
                    year: 2024,
                    category: "Luxury",
                    seating_capacity: 4,
                    baggage_capacity: 3,
                    fuel_type: "Petrol",
                    transmission: "Automatic",
                    pricePerDay: 6500,
                    pricePerKm: 35,
                    baseFare: 2000,
                    location: "Chicago",
                    description: "Executive luxury with ambient lighting, reclining rear seats, Burmester surround sound, and unmatched prestige.",
                    features: ["Panoramic Sunroof", "Burmester Audio", "Reclining Rear Seats", "Ambient Lighting", "360 Camera"],
                    isAvaliable: true
                },
                {
                    brand: "Maruti Suzuki",
                    model: "Swift Dzire",
                    image: "https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?q=80&w=800",
                    year: 2023,
                    category: "Sedan",
                    seating_capacity: 4,
                    baggage_capacity: 2,
                    fuel_type: "CNG / Petrol",
                    transmission: "Manual",
                    pricePerDay: 1300,
                    pricePerKm: 11,
                    baseFare: 450,
                    location: "Houston",
                    description: "Economical and reliable city and outstation cab. Highly fuel-efficient with comfortable legroom.",
                    features: ["Air Conditioning", "Power Windows", "Bluetooth System", "Clean Interiors"],
                    isAvaliable: true
                },
                {
                    brand: "Hyundai",
                    model: "Creta",
                    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?q=80&w=800",
                    year: 2024,
                    category: "SUV",
                    seating_capacity: 5,
                    baggage_capacity: 4,
                    fuel_type: "Diesel",
                    transmission: "Automatic",
                    pricePerDay: 2400,
                    pricePerKm: 16,
                    baseFare: 700,
                    location: "New York",
                    description: "Modern compact SUV with panoramic sunroof, ventilated front seats, and commanding road presence.",
                    features: ["Panoramic Sunroof", "Ventilated Seats", "Bose Premium Sound", "Drive Modes", "Traction Control"],
                    isAvaliable: true
                },
                {
                    brand: "Force",
                    model: "Urbania Luxury Tempo",
                    image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=800",
                    year: 2024,
                    category: "Tempo",
                    seating_capacity: 12,
                    baggage_capacity: 10,
                    fuel_type: "Diesel",
                    transmission: "Manual",
                    pricePerDay: 4800,
                    pricePerKm: 26,
                    baseFare: 1500,
                    location: "Los Angeles",
                    description: "Luxury group travel van with individual AC vents, reclining push-back seats, LED reading lights, and huge luggage bay.",
                    features: ["Pushback Luxury Seats", "Individual AC Vents", "Huge Luggage Compartment", "LED TV & Sound", "Air Suspension"],
                    isAvaliable: true
                }
            ];
            await Car.insertMany(sampleCars);
            console.log("Seeded initial GoRido fleet");
        }
    } catch (error) {
        console.error("Seeder error:", error.message);
    }
};
