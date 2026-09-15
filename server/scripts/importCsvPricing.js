import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Airport from '../models/Airport.js';
import Car from '../models/Car.js';
import User from '../models/User.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../.env') });

const MONGO_URI = process.env.MONGO_URI || process.env.MONGODB_URI || 'mongodb://localhost:27017/carrental';

// Robust CSV Line Parser that handles commas inside quotes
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

// Map car name & category to one of the 8 GoRido segments
function determineSegment(name, category, brand) {
  const n = (name + ' ' + category + ' ' + brand).toLowerCase();
  
  if (n.includes('rolls royce') || n.includes('bentley') || n.includes('lexus lx') || n.includes('maybach s680')) {
    return { segment: 'ultra-luxury', segment_name: 'Ultra Luxury Sedan / SUV' };
  }
  if (n.includes('maybach') || n.includes('defender') || n.includes('range rover') || n.includes('g 400') || n.includes('g wagon') || n.includes('cayman') || n.includes('cyberster') || n.includes('maserati')) {
    return { segment: 'mid-luxury', segment_name: 'Mid-Range Luxury Sedan / SUV' };
  }
  if (n.includes('eqs') || n.includes('i7') || n.includes('i4') || n.includes('ix') || n.includes('byd') || n.includes('electric') || n.includes('olectra')) {
    return { segment: 'electric-ev', segment_name: 'Electric Sedan / SUV / Bus' };
  }
  if (n.includes('volvo bus') || n.includes('sleeper coach') || n.includes('premium bus') || n.includes('premium coach') || (n.includes('bus') && !n.includes('airbus'))) {
    return { segment: 'luxury-coach', segment_name: 'Luxury Coaches / Bus' };
  }
  if (n.includes('v class') || n.includes('vellfire') || n.includes('alphard') || n.includes('urbania') || n.includes('tempo traveller') || n.includes('m9') || n.includes('vip commuter')) {
    return { segment: 'luxury-van', segment_name: 'Luxury Van & Commuters' };
  }
  if (n.includes('s class') || n.includes('e class') || n.includes('bmw 7') || n.includes('bmw 5') || n.includes('bmw x7') || n.includes('bmw x5') || n.includes('gls') || n.includes('audi a4') || n.includes('audi q8') || n.includes('jaguar') || n.includes('lexus es')) {
    return { segment: 'executive-luxury', segment_name: 'Executive Luxury Sedan / SUV' };
  }
  if (n.includes('fortuner') || n.includes('camry') || n.includes('carnival') || n.includes('hycross') || n.includes('invicto') || n.includes('mini cooper')) {
    return { segment: 'premium', segment_name: 'Premium Sedan / SUV' };
  }
  return { segment: 'standard', segment_name: 'Standard Sedan / SUV' };
}

// Default stock images for cars based on name/category
function getCarDefaultImage(name, category) {
  const n = name.toLowerCase();
  if (n.includes('rolls royce')) return 'https://images.unsplash.com/photo-1631295868223-63265b40d9e4?auto=format&fit=crop&w=1200&q=80';
  if (n.includes('maybach')) return 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=80';
  if (n.includes('defender')) return 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80';
  if (n.includes('range rover')) return 'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&w=1200&q=80';
  if (n.includes('bmw 7') || n.includes('i7')) return 'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1200&q=80';
  if (n.includes('bmw 5') || n.includes('i4')) return 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=80';
  if (n.includes('mercedes s')) return 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1200&q=80';
  if (n.includes('mercedes e')) return 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80';
  if (n.includes('gls') || n.includes('gle')) return 'https://images.unsplash.com/photo-1541348263662-e0c8de4259ba?auto=format&fit=crop&w=1200&q=80';
  if (n.includes('vellfire') || n.includes('alphard')) return 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80';
  if (n.includes('urbania')) return 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80';
  if (n.includes('tempo')) return 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1200&q=80';
  if (n.includes('volvo') && category.toLowerCase().includes('bus')) return 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80';
  if (n.includes('bus') || n.includes('coach')) return 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=1200&q=80';
  if (n.includes('fortuner')) return 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80';
  if (n.includes('camry')) return 'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?auto=format&fit=crop&w=1200&q=80';
  if (n.includes('carnival')) return 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80';
  if (n.includes('innova') || n.includes('crysta') || n.includes('hycross')) return 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80';
  if (n.includes('ertiga') || n.includes('carens')) return 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80';
  if (n.includes('byd')) return 'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1200&q=80';
  if (n.includes('city') || n.includes('ciaz')) return 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80';
  return 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80';
}

async function importAirports() {
  const airportsFilePath = path.resolve(__dirname, '../../Pricing Details GoRido_Final v1_11092026_Printable-airports.csv');
  if (!fs.existsSync(airportsFilePath)) {
    console.error('Airports CSV not found at:', airportsFilePath);
    return;
  }
  const content = fs.readFileSync(airportsFilePath, 'utf-8');
  const lines = content.split('\n').map(l => l.trim()).filter(l => l.length > 0);
  
  // Header: id,name,city,state,terminal,parking_charge_30,parking_charge_1,parking_charge_2,parking_charge_4,entry_fee,free_wait,overstay_penalty,toll_bus_30m,toll_car
  let count = 0;
  for (let i = 1; i < lines.length; i++) {
    const row = parseCsvLine(lines[i]);
    if (!row[0] || isNaN(parseInt(row[0]))) continue;

    const [
      csvId, name, city, state, terminal,
      parking_charge_30, parking_charge_1, parking_charge_2, parking_charge_4,
      entry_fee, free_wait, overstay_penalty, toll_bus_30m, toll_car
    ] = row;

    const airportDoc = {
      csvId: parseInt(csvId) || i,
      name: name || `Airport ${i}`,
      city: city || 'City',
      state: state || '',
      terminal: terminal || 'Main',
      parking_charge_30: parseFloat(parking_charge_30) || 0,
      parking_charge_1: parseFloat(parking_charge_1) || 0,
      parking_charge_2: parseFloat(parking_charge_2) || 0,
      parking_charge_4: parseFloat(parking_charge_4) || 0,
      entry_fee: parseFloat(entry_fee) || 0,
      free_wait: parseInt(free_wait) || 30,
      overstay_penalty: parseFloat(overstay_penalty) || 0,
      toll_bus_30m: parseFloat(toll_bus_30m) || 0,
      toll_car: parseFloat(toll_car) || 0,
    };

    await Airport.findOneAndUpdate(
      { $or: [{ csvId: airportDoc.csvId }, { name: airportDoc.name, terminal: airportDoc.terminal }] },
      airportDoc,
      { upsert: true, new: true }
    );
    count++;
  }
  console.log(`✅ Successfully imported/updated ${count} airports from CSV.`);
}

async function importFleet() {
  const fleetFilePath = path.resolve(__dirname, '../../Pricing Details GoRido_Final v1_11092026_Printable-fleet.csv');
  if (!fs.existsSync(fleetFilePath)) {
    console.error('Fleet CSV not found at:', fleetFilePath);
    return;
  }

  // Find or create default admin owner
  let adminUser = await User.findOne({ role: 'admin' });
  if (!adminUser) {
    adminUser = await User.findOne();
  }

  const content = fs.readFileSync(fleetFilePath, 'utf-8');
  const lines = content.split('\n').map(l => l.trim()).filter(l => l.length > 0);

  let count = 0;
  for (let i = 1; i < lines.length; i++) {
    const row = parseCsvLine(lines[i]);
    const csvId = parseInt(row[0]);
    if (!csvId || isNaN(csvId)) continue;

    const [
      id, name, category, brand, seatingRaw, airport, city_8_80, city_10_100, city_12_120, city_FD, outstation,
      dayDA, nightDA, extraHr, extraKm, waitingHr,
      airportKm, airportHr,
      cityKm1, cityHr1, cityKm2, cityHr2, cityKm3, cityHr3,
      cityFdKm, outstationKm, outstationHr, includes, excludes
    ] = row;

    const { segment, segment_name } = determineSegment(name, category, brand);
    const seatingNum = parseInt(String(seatingRaw).split(',')[0].replace(/[^0-9]/g, '')) || 4;

    const carData = {
      name: name.trim(),
      model: name.trim(),
      brand: brand ? brand.trim() : 'Premium',
      category: category ? category.trim() : 'Sedan',
      segment,
      segment_name,
      seating: String(seatingRaw).trim(),
      seating_capacity: seatingNum,
      baggage_capacity: seatingNum >= 6 ? 4 : 2,
      airport_base_price: parseFloat(airport) || 2985,
      city_base_price_1: parseFloat(city_8_80) || 2800,
      city_base_price_2: parseFloat(city_10_100) || 3640,
      city_base_price_3: parseFloat(city_12_120) || 4480,
      city_full_day_price: parseFloat(city_FD) || 5400,
      outstation_base_price: parseFloat(outstation) || 5400,
      pricePerDay: parseFloat(city_8_80) || 2800,
      pricePerKm: parseFloat(extraKm) || 18,
      extra_km_rate: parseFloat(extraKm) || 18,
      extra_hour_rate: parseFloat(extraHr) || 240,
      waiting_per_hour: parseFloat(waitingHr) || 240,
      driver_allowance_day: parseFloat(dayDA) || 500,
      driver_allowance_night: parseFloat(nightDA) || 500,
      airport_included_km: parseFloat(airportKm) || 50,
      airport_included_hours: parseFloat(airportHr) || 2,
      city_included_km_1: parseFloat(cityKm1) || 80,
      city_included_hours_1: parseFloat(cityHr1) || 8,
      city_included_km_2: parseFloat(cityKm2) || 100,
      city_included_hours_2: parseFloat(cityHr2) || 10,
      city_included_km_3: parseFloat(cityKm3) || 120,
      city_included_hours_3: parseFloat(cityHr3) || 12,
      city_full_day_km: parseFloat(cityFdKm) || 300,
      outstation_included_km: parseFloat(outstationKm) || 300,
      outstation_included_hours: parseFloat(outstationHr) || 24,
      isAvailable: true,
      owner: adminUser ? adminUser._id : undefined,
    };

    // Check if car already exists by name
    const existing = await Car.findOne({ name: carData.name });
    if (existing) {
      Object.assign(existing, carData);
      await existing.save();
    } else {
      carData.image = getCarDefaultImage(carData.name, carData.category);
      await Car.create(carData);
    }
    count++;
  }
  console.log(`✅ Successfully imported/updated ${count} fleet vehicles from CSV.`);
}

async function run() {
  try {
    console.log('Connecting to MongoDB:', MONGO_URI);
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB.');

    await importAirports();
    await importFleet();

    console.log('🎉 All CSV pricing data successfully imported!');
  } catch (error) {
    console.error('Import failed:', error);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB.');
    process.exit(0);
  }
}

run();
