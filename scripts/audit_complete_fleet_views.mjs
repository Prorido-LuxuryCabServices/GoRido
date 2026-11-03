import fs from 'fs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const mongoose = require('../server/node_modules/mongoose');

const MONGO_URI = 'mongodb+srv://rental:rental@cluster0.p71b2.mongodb.net/CarRental?retryWrites=true&w=majority';

async function runAudit() {
  await mongoose.connect(MONGO_URI);
  console.log('Connected to MongoDB');

  const cars = await mongoose.connection.db.collection('cars').find({}).toArray();
  console.log(`Found ${cars.length} cars in MongoDB database.`);

  const localFiles = fs.readdirSync('./client/src/CarImages');
  const normalize = (v = '') => v.toLowerCase().replace(/[^a-z0-9]/g, '');

  const VIEW_PATTERNS = [
    ['f3qv', /(f3qv|f3vq)$/],
    ['front', /front(?:view)?$/],
    ['inside', /insideview\d*$/],
    ['side', /sideview\d*$/],
    ['rear', /(r3qv|r3vq)$/],
  ];

  const imageGroups = {};
  for (const f of localFiles) {
    const isPng = f.toLowerCase().endsWith('.png');
    const isWebp = f.toLowerCase().endsWith('.webp');
    if (!isPng && !isWebp) continue;

    const base = f.replace(/\.(webp|png)$/i, '');
    const norm = normalize(base);

    const hit = VIEW_PATTERNS.find(([, pat]) => pat.test(norm));
    if (!hit) continue;

    const [view, pat] = hit;
    const carKey = norm.replace(pat, '');

    if (!imageGroups[carKey]) imageGroups[carKey] = {};
    if (!imageGroups[carKey][view] || isPng) {
      imageGroups[carKey][view] = f;
    }
  }

  // Apply Aliases
  if (imageGroups['bmw7s']) imageGroups['bmw7series'] = imageGroups['bmw7s'];
  if (imageGroups['mercedeseqs']) {
    imageGroups['mercedeseqss'] = { ...imageGroups['mercedeseqs'], ...(imageGroups['mercedeseqss'] || {}) };
  }
  if (imageGroups['toyotaurbancrusader'] || imageGroups['toyotaurbancruiser']) {
    const m = { ...(imageGroups['toyotaurbancrusader'] || {}), ...(imageGroups['toyotaurbancruiser'] || {}) };
    imageGroups['toyotaurbancruiser'] = m;
    imageGroups['toyotaurbancrusader'] = m;
  }
  if (imageGroups['mgzs'] || imageGroups['mgzsev']) {
    const m = { ...(imageGroups['mgzs'] || {}), ...(imageGroups['mgzsev'] || {}) };
    imageGroups['mgzs'] = m;
    imageGroups['mgzsev'] = m;
  }
  if (imageGroups['minicoopercountrymen'] || imageGroups['minicoopercountryman']) {
    const m = { ...(imageGroups['minicoopercountrymen'] || {}), ...(imageGroups['minicoopercountryman'] || {}) };
    imageGroups['minicoopercountrymen'] = m;
    imageGroups['minicoopercountryman'] = m;
  }
  if (imageGroups['mercedesgls350'] || imageGroups['mercedesgls450']) {
    const m = { ...(imageGroups['mercedesgls350'] || {}), ...(imageGroups['mercedesgls450'] || {}) };
    imageGroups['mercedesgls350'] = m;
    imageGroups['mercedesgls450'] = m;
  }
  if (imageGroups['porsche718cayman']) {
    imageGroups['porshe718cayman'] = imageGroups['porsche718cayman'];
  }

  let missingFront = [];
  let missingF3qv = [];
  let missingSide = [];
  let missingRear = [];
  let missingInside = [];

  for (const car of cars) {
    const brandModel = normalize(`${car.brand || ''}${car.model || ''}`);
    const name = normalize(car.name || '');
    const grp = imageGroups[name] || imageGroups[brandModel] || {};

    if (!grp.front) missingFront.push(`${car.brand} ${car.name || car.model}`);
    if (!grp.f3qv) missingF3qv.push(`${car.brand} ${car.name || car.model}`);
    if (!grp.side) missingSide.push(`${car.brand} ${car.name || car.model}`);
    if (!grp.rear) missingRear.push(`${car.brand} ${car.name || car.model}`);
    if (!grp.inside) missingInside.push(`${car.brand} ${car.name || car.model}`);
  }

  console.log('--- AUDIT RESULTS ---');
  console.log(`Total Live Cars: ${cars.length}`);
  console.log(`Cars Missing Dead-On Front View: ${missingFront.length}`);
  if (missingFront.length) console.log('Missing Front:', missingFront);
  console.log(`Cars Missing Front 3/4 (F3QV): ${missingF3qv.length}`);
  if (missingF3qv.length) console.log('Missing F3QV:', missingF3qv);
  console.log(`Cars Missing Side View: ${missingSide.length}`);
  if (missingSide.length) console.log('Missing Side:', missingSide);
  console.log(`Cars Missing Rear View: ${missingRear.length}`);
  if (missingRear.length) console.log('Missing Rear:', missingRear);
  console.log(`Cars Missing Inside View: ${missingInside.length}`);
  if (missingInside.length) console.log('Missing Inside:', missingInside);

  await mongoose.disconnect();
}

runAudit().catch(console.error);
