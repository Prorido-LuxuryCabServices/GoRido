import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import connectDB from '../configs/db.js';
import Car from '../models/Car.js';
import Airport from '../models/Airport.js';
import PricingRule from '../models/PricingRule.js';
import Coupon from '../models/Coupon.js';
import { vehicleAssets } from './seedFleet.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// IATA mapping for 37 airports
const iataMap = {
  "delhi igi t1": "DEL",
  "delhi igi t2": "DEL",
  "delhi igi t3": "DEL",
  "mumbai csmia t1": "BOM",
  "mumbai csmia t2": "BOM",
  "bengaluru kia t1": "BLR",
  "bengaluru kia t2": "BLR",
  "hyderabad rgia": "HYD",
  "kolkata nsc bose": "CCU",
  "chennai maa": "MAA",
  "pune pnq": "PNQ",
  "jaipur jai": "JAI",
  "ahmedabad amd": "AMD",
  "chandigarh ixc": "IXC",
  "lucknow lko": "LKO",
  "indore idr": "IDR",
  "nagpur nag": "NAG",
  "surat stv": "STV",
  "vadodara bdq": "BDQ",
  "coimbatore cjb": "CJB",
  "dehradun ded": "DED",
  "visakhapatnam vtz": "VTZ",
  "patna pat": "PAT",
  "ranchi ixr": "IXR",
  "agra agr": "AGR",
  "goa goi": "GOI",
  "goa moa": "GOX",
  "kochi cok": "COK",
  "udaipur udr": "UDR",
  "varanasi vns": "VNS",
  "bhopal bho": "BHO",
  "kanpur knu": "KNU",
  "mysore myq": "MYQ",
  "thiruvananthapuram trv": "TRV",
  "puducherry py": "PNY",
  "guwahati gau": "GAU",
  "bhubaneswar bbi": "BBI"
};

// CSV Line Parser handling quotes
function parseCsvLine(line) {
  const result = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim().replace(/^"|"$/g, ''));
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current.trim().replace(/^"|"$/g, ''));
  return result;
}

function parseNum(val, fallback = 0) {
  if (val === undefined || val === null || val === '') return fallback;
  const cleaned = String(val).replace(/[^0-9.-]/g, '');
  const parsed = parseFloat(cleaned);
  return isNaN(parsed) ? fallback : parsed;
}

// 8 Official Segments
function determineSegment(name, category, brand) {
  const n = (name + ' ' + (category || '') + ' ' + (brand || '')).toLowerCase();
  if (n.includes('rolls royce') || n.includes('bentley') || n.includes('lexus lx') || n.includes('maybach s680')) {
    return { id: 'ultra-luxury', name: 'Ultra Luxury Sedan / SUV' };
  }
  if (n.includes('maybach') || n.includes('defender') || n.includes('range rover') || n.includes('g 400') || n.includes('g wagon') || n.includes('cayman') || n.includes('cyberster') || n.includes('maserati')) {
    return { id: 'mid-luxury', name: 'Mid-Range Luxury Sedan / SUV' };
  }
  if (n.includes('eqs') || n.includes('i7') || n.includes('i4') || n.includes('ix') || n.includes('byd') || n.includes('electric') || n.includes('olectra')) {
    return { id: 'electric-ev', name: 'Electric Sedan / SUV / Bus' };
  }
  if (n.includes('volvo bus') || n.includes('sleeper coach') || n.includes('premium bus') || n.includes('premium coach') || (n.includes('bus') && !n.includes('airbus'))) {
    return { id: 'luxury-coach', name: 'Luxury Coaches / Bus' };
  }
  if (n.includes('v class') || n.includes('vellfire') || n.includes('alphard') || n.includes('urbania') || n.includes('tempo traveller') || n.includes('m9') || n.includes('vip commuter')) {
    return { id: 'luxury-van', name: 'Luxury Van & Commuters' };
  }
  if (n.includes('s class') || n.includes('e class') || n.includes('bmw 7') || n.includes('bmw 5') || n.includes('bmw x7') || n.includes('bmw x5') || n.includes('gls') || n.includes('audi a4') || n.includes('audi q8') || n.includes('jaguar') || n.includes('lexus es')) {
    return { id: 'executive-luxury', name: 'Executive Luxury Sedan / SUV' };
  }
  if (n.includes('fortuner') || n.includes('camry') || n.includes('carnival') || n.includes('hycross') || n.includes('invicto') || n.includes('mini cooper')) {
    return { id: 'premium', name: 'Premium Sedan / SUV' };
  }
  return { id: 'standard', name: 'Standard Sedan / SUV' };
}

async function syncAll() {
  console.log('🚀 Starting GoRido Production Seeding & Sync...');
  await connectDB();
  console.log('✅ Connected to MongoDB Database:', mongoose.connection.name);

  // ---------------------------------------------------------
  // 1. SEED / SYNC AIRPORTS (37 HUB ROUTES)
  // ---------------------------------------------------------
  console.log('\n--- 1. Syncing Airports from CSV ---');
  const airportCsvPaths = [
    path.resolve(__dirname, '../Pricing Details GoRido_Final v1_11092026_Printable-airports.csv'),
    path.resolve(__dirname, '../../docs/Pricing Details GoRido_Final v1_11092026_Printable-airports.csv')
  ];
  const airportCsvPath = airportCsvPaths.find(p => fs.existsSync(p));
  if (!airportCsvPath) throw new Error('Airport CSV file not found!');

  const airportContent = fs.readFileSync(airportCsvPath, 'utf-8');
  const airportLines = airportContent.trim().split('\n').map(l => l.trim()).filter(Boolean);

  let airportCount = 0;
  for (let i = 1; i < airportLines.length; i++) {
    const row = parseCsvLine(airportLines[i]);
    const csvId = parseInt(row[0], 10);
    if (!csvId || isNaN(csvId)) continue;

    const [
      id, name, city, state, terminal,
      p30, p1, p2, p4, entry, freeWait, overstay, tollBus, tollCar
    ] = row;

    const nameLower = (name || '').toLowerCase();
    let iata = iataMap[nameLower];
    if (!iata) {
      const words = (name || '').split(/\s+/);
      const cand = words.find(w => w.length === 3 && /^[A-Z]{3}$/.test(w));
      iata = cand || (name || 'AIR').slice(0, 3).toUpperCase();
    }

    const airportDoc = {
      csvId,
      name: name.trim(),
      city: city.trim(),
      state: (state || '').trim(),
      terminal: (terminal || 'Main').trim(),
      iata_code: iata,
      parking_charge_30: parseNum(p30, 0),
      parking_charge_1: parseNum(p1, 0),
      parking_charge_2: parseNum(p2, 0),
      parking_charge_4: parseNum(p4, 0),
      entry_fee: parseNum(entry, 0),
      free_wait: parseInt(freeWait, 10) || 30,
      overstay_penalty: overstay ? String(overstay).trim() : '0',
      toll_bus_30m: parseNum(tollBus, 0),
      toll_car: parseNum(tollCar, 0),
      isActive: true
    };

    await Airport.findOneAndUpdate(
      { name: airportDoc.name },
      { $set: airportDoc },
      { upsert: true, new: true }
    );
    airportCount++;
  }
  console.log(`✅ Successfully synced ${airportCount} airport hubs with full toll & parking data.`);

  // ---------------------------------------------------------
  // 2. SEED / SYNC FLEET (78 CARS WITH IMAGEKIT & PRICING)
  // ---------------------------------------------------------
  console.log('\n--- 2. Syncing Fleet Vehicles from CSV ---');
  const fleetCsvPaths = [
    path.resolve(__dirname, '../Pricing Details GoRido_Final v1_11092026_Printable-fleet.csv'),
    path.resolve(__dirname, '../../docs/Pricing Details GoRido_Final v1_11092026_Printable-fleet.csv')
  ];
  const fleetCsvPath = fleetCsvPaths.find(p => fs.existsSync(p));
  if (!fleetCsvPath) throw new Error('Fleet CSV file not found!');

  const fleetContent = fs.readFileSync(fleetCsvPath, 'utf-8');
  const fleetLines = fleetContent.trim().split('\n').map(l => l.trim()).filter(Boolean);

  let carCount = 0;
  for (let i = 1; i < fleetLines.length; i++) {
    const row = parseCsvLine(fleetLines[i]);
    const csvId = parseInt(row[0], 10);
    if (!csvId || isNaN(csvId)) continue;

    const [
      id, name, categoryRaw, brandRaw, seatingRaw, airport, city_8_80, city_10_100, city_12_120, city_FD, outstation,
      dayDA, nightDA, extraHr, extraKm, waitingHr,
      airportKm, airportHr,
      cityKm1, cityHr1, cityKm2, cityHr2, cityKm3, cityHr3,
      cityFdKm, outstationKm, outstationHr, includes, excludes
    ] = row;

    const fullName = name.trim();
    const cleanName = fullName.replace(/\([^)]*\)/g, '').trim();
    const brand = brandRaw ? brandRaw.trim() : 'GoRido';
    const category = categoryRaw ? categoryRaw.trim() : 'Sedan';
    const segmentInfo = determineSegment(fullName, category, brand);

    // Seating calculation
    let seatingCapacity = 4;
    let seatingStr = seatingRaw ? String(seatingRaw).trim() : '4';
    const seatMatches = seatingStr.match(/\d+/g);
    if (seatMatches && seatMatches.length > 0) {
      seatingCapacity = parseInt(seatMatches[seatMatches.length - 1], 10);
    }

    // Asset and ImageKit lookup
    const lookupKey = cleanName.toLowerCase();
    const matchedAssetKey = Object.keys(vehicleAssets).find(k => lookupKey.includes(k) || k.includes(lookupKey));
    const assetMeta = matchedAssetKey ? vehicleAssets[matchedAssetKey] : null;

    const image = assetMeta?.image || 'https://ik.imagekit.io/8ey1bwidl/gorido/fleet/HyundaiAura.png';
    const productUrl = assetMeta?.product_url || '';
    const luggageStr = assetMeta?.luggage || (category === 'Sedan' ? '2 medium + 2 small' : category === 'SUV' ? '4 medium + 3 small' : '6+ large');

    let baggageCapacity = 2;
    const luggageMatch = luggageStr.match(/\d+/);
    if (luggageMatch) {
      baggageCapacity = parseInt(luggageMatch[0], 10);
    }

    // Fuel & Transmission
    let fuel_type = 'Petrol';
    let transmission = 'Automatic';
    const nameLower = fullName.toLowerCase();
    const catLower = category.toLowerCase();
    if (nameLower.includes('electric') || nameLower.includes('ev') || catLower.includes('electric')) {
      fuel_type = 'Electric';
    } else if (nameLower.includes('diesel') || catLower.includes('bus') || catLower.includes('van') || brand.toLowerCase() === 'volvo') {
      fuel_type = 'Diesel';
    } else if (nameLower.includes('hybrid') || nameLower.includes('h')) {
      fuel_type = 'Hybrid';
    } else if (nameLower.includes('cng')) {
      fuel_type = 'CNG / Petrol';
    }
    if (catLower.includes('bus') || catLower.includes('tempo')) {
      transmission = 'Manual';
    }

    const airportBasePrice = parseNum(airport, 2985);
    const cityBasePrice1 = parseNum(city_8_80, 2800);
    const cityBasePrice2 = parseNum(city_10_100, 3640);
    const cityBasePrice3 = parseNum(city_12_120, 4480);
    const cityFullDayPrice = parseNum(city_FD, 5400);
    const outstationBasePrice = parseNum(outstation, 5400);

    const extraKmRate = parseNum(extraKm, 18);
    const extraHourRate = parseNum(extraHr, 240);
    const waitingPerHour = parseNum(waitingHr, 240);
    const driverAllowanceDay = parseNum(dayDA, 500);
    const driverAllowanceNight = parseNum(nightDA, 500);

    const carData = {
      name: fullName,
      model: cleanName,
      brand: brand,
      category: category,
      segment: segmentInfo.id,
      segment_name: segmentInfo.name,
      seating: seatingStr,
      seating_capacity: seatingCapacity,
      luggage: luggageStr,
      baggage_capacity: baggageCapacity,
      fuel_type,
      transmission,
      image,
      product_url: productUrl,

      pricePerDay: cityBasePrice1,
      pricePerKm: extraKmRate,
      baseFare: airportBasePrice,
      starting_from: Math.min(airportBasePrice, cityBasePrice1),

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

      airport_included_km: parseNum(airportKm, 50),
      airport_included_hours: parseNum(airportHr, 2),
      city_included_km_1: parseNum(cityKm1, 80),
      city_included_hours_1: parseNum(cityHr1, 8),
      city_included_km_2: parseNum(cityKm2, 100),
      city_included_hours_2: parseNum(cityHr2, 10),
      city_included_km_3: parseNum(cityKm3, 120),
      city_included_hours_3: parseNum(cityHr3, 12),
      city_full_day_km: parseNum(cityFdKm, 300),
      outstation_included_km: parseNum(outstationKm, 300),
      outstation_included_hours: parseNum(outstationHr, 24),

      includes: includes ? String(includes).trim() : 'Driver Charges, Fuel',
      excludes: excludes ? String(excludes).trim() : 'Toll, Parking Charges, State Permit, Taxes',
      location: 'Pan India',
      description: `Experience luxury and peace of mind with our driver-driven ${fullName} (${category}, Seating: ${seatingStr}) across India. Fixed transparent tariffs, airport transfers, city packages and outstation journeys.`,
      features: ['Air Conditioning', 'Chauffeur Driven', 'Luggage Space', 'Clean & Sanitized', '24/7 Support'],
      isAvailable: true,
      isAvaliable: true
    };

    await Car.findOneAndUpdate(
      { name: carData.name },
      { $set: carData },
      { upsert: true, new: true }
    );
    carCount++;
  }
  console.log(`✅ Successfully synced ${carCount} fleet vehicles with exact CSV pricing and ImageKit CDN URLs.`);

  // ---------------------------------------------------------
  // 3. SEED / SYNC PRICING RULES (DYNAMIC FALLBACK & SURGE)
  // ---------------------------------------------------------
  console.log('\n--- 3. Syncing Dynamic Pricing Rules ---');
  const standardRules = [
    {
      serviceType: "outstation_roundtrip",
      vehicleCategory: "Sedan",
      city: "All",
      title: "Outstation Round-Trip Sedan",
      baseFare: 5400,
      includedKm: 300,
      perKmRate: 18,
      driverAllowance: 500,
      nightCharge: 500,
      gstPercentage: 5,
      isActive: true,
      description: "Sedan outstation round-trip (min 300km/day)"
    },
    {
      serviceType: "outstation_roundtrip",
      vehicleCategory: "SUV",
      city: "All",
      title: "Outstation Round-Trip SUV",
      baseFare: 7200,
      includedKm: 300,
      perKmRate: 24,
      driverAllowance: 600,
      nightCharge: 600,
      gstPercentage: 5,
      isActive: true,
      description: "SUV outstation round-trip (min 300km/day)"
    },
    {
      serviceType: "local_hourly",
      vehicleCategory: "All",
      city: "All",
      title: "Local City Hourly Package",
      baseFare: 2800,
      includedKm: 80,
      perKmRate: 18,
      perHourRate: 240,
      driverAllowance: 0,
      nightCharge: 250,
      gstPercentage: 5,
      isActive: true,
      description: "Local city rental package (8h/80km base)"
    },
    {
      serviceType: "airport_transfer",
      vehicleCategory: "All",
      city: "All",
      title: "Airport Transfer Standard",
      baseFare: 2985,
      includedKm: 50,
      perKmRate: 18,
      driverAllowance: 0,
      nightCharge: 250,
      gstPercentage: 5,
      isActive: true,
      description: "Airport pickup / drop standard package (50km base)"
    },
    {
      serviceType: "daily_rental",
      vehicleCategory: "All",
      city: "All",
      title: "Daily Self-Drive Rental",
      baseFare: 1499,
      includedKm: 250,
      perKmRate: 10,
      perHourRate: 100,
      driverAllowance: 0,
      nightCharge: 0,
      gstPercentage: 5,
      isActive: true,
      description: "Standard daily rental rule"
    },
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
      isActive: true,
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
      serviceType: "outstation_roundtrip",
      vehicleCategory: "Sedan",
      city: "Delhi",
      title: "Delhi NCR Outstation Prime Tariff",
      baseFare: 650,
      includedKm: 0,
      perKmRate: 13.5,
      driverAllowance: 300,
      nightCharge: 250,
      gstPercentage: 5,
      isActive: true,
      peakDateRanges: [
        {
          name: "Diwali Festive Rush",
          startDate: new Date("2026-10-25"),
          endDate: new Date("2026-11-05"),
          surgeMultiplier: 1.15,
          surchargeAmount: 150
        }
      ],
      description: "Delhi specific outstation round-trip pricing rule"
    }
  ];

  let ruleCount = 0;
  for (const r of standardRules) {
    await PricingRule.findOneAndUpdate(
      { serviceType: r.serviceType, vehicleCategory: r.vehicleCategory, city: r.city },
      { $set: r },
      { upsert: true, new: true }
    );
    ruleCount++;
  }
  console.log(`✅ Successfully synced ${ruleCount} dynamic and festive pricing rules.`);

  // ---------------------------------------------------------
  // 4. SEED / SYNC COUPONS (FOUNDER RULES CAPPED AT 10%)
  // ---------------------------------------------------------
  console.log('\n--- 4. Syncing Promo Coupons ---');
  const promoCoupons = [
    {
      code: "GORIDO10",
      discountPercentage: 10,
      maxDiscount: 500,
      minBookingAmount: 1000,
      isActive: true,
      description: "Get 10% off up to ₹500 on all GoRido bookings"
    },
    {
      code: "GORIDO5",
      discountPercentage: 5,
      maxDiscount: 250,
      minBookingAmount: 1000,
      isActive: true,
      description: "Get 5% off up to ₹250 on all GoRido bookings"
    },
    {
      code: "WELCOME5",
      discountPercentage: 5,
      maxDiscount: 300,
      minBookingAmount: 2000,
      isActive: true,
      description: "Welcome offer: 5% discount up to ₹300"
    },
    {
      code: "OUTSTATION5",
      discountPercentage: 5,
      maxDiscount: 500,
      minBookingAmount: 4000,
      isActive: true,
      description: "Special outstation discount: 5% off up to ₹500"
    },
    {
      code: "DEAL1026",
      discountPercentage: 5,
      maxDiscount: 350,
      minBookingAmount: 1200,
      isActive: true,
      expiresAt: new Date("2026-11-01T00:00:00.000Z"),
      description: "Official October 2026 Monthly Promo (5% Flat Off)"
    }
  ];

  let couponCount = 0;
  for (const cp of promoCoupons) {
    await Coupon.findOneAndUpdate(
      { code: cp.code },
      { $set: cp },
      { upsert: true, new: true }
    );
    couponCount++;
  }
  console.log(`✅ Successfully synced ${couponCount} promo coupons.`);

  console.log('\n🎉 ALL PRODUCTION CSV, PRICING, AIRPORT, AND COUPON DATA SEEDED SUCCESSFULLY!');
  await mongoose.disconnect();
}

syncAll().catch(err => {
  console.error('❌ Sync failed:', err);
  process.exit(1);
});
