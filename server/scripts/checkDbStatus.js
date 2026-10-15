import 'dotenv/config';
import connectDB from '../configs/db.js';
import Car from '../models/Car.js';
import Airport from '../models/Airport.js';
import PricingRule from '../models/PricingRule.js';
import Coupon from '../models/Coupon.js';
import mongoose from 'mongoose';

async function check() {
  await connectDB();
  console.log('Connected to DB:', mongoose.connection.name);

  const cars = await Car.find({});
  let ikCount = 0;
  let nonIk = [];
  cars.forEach(c => {
    if (c.image && c.image.includes('ik.imagekit.io')) {
      ikCount++;
    } else {
      nonIk.push({ name: c.name, image: c.image });
    }
  });
  console.log(`Cars: total=${cars.length}, ImageKit=${ikCount}, Non-IK=${nonIk.length}`);
  if (nonIk.length > 0) {
    console.log('Sample Non-IK cars:', nonIk.slice(0, 5));
  }

  const airports = await Airport.find({});
  console.log(`Airports: total=${airports.length}`);
  const sampleAirports = airports.slice(0, 5).map(a => ({
    name: a.name,
    city: a.city,
    iata: a.iata,
    toll_car: a.toll_car,
    parking_charge_1: a.parking_charge_1,
    free_wait: a.free_wait
  }));
  console.log('Sample airports:', sampleAirports);

  const rules = await PricingRule.find({});
  console.log(`PricingRules: total=${rules.length}`);
  rules.forEach(r => console.log(` - [${r.serviceType}] ${r.vehicleCategory} (${r.city}): base=₹${r.baseFare}, km=₹${r.perKmRate}, active=${r.isActive}`));

  const coupons = await Coupon.find({});
  console.log(`Coupons: total=${coupons.length}`);
  coupons.forEach(c => console.log(` - ${c.code}: ${c.discountPercentage}% off, max=₹${c.maxDiscount}, min=₹${c.minBookingAmount}, active=${c.isActive}, expires=${c.expiresAt}`));

  await mongoose.disconnect();
}

check().catch(console.error);
