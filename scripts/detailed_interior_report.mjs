import fs from 'fs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const sharp = require('../client/node_modules/sharp');
import { FLEET_RATES } from '../client/src/data/fleetRates.js';

async function main() {
  console.log(`Found ${FLEET_RATES.length} cars in FLEET_RATES`);

  // Build the image groups like carViewImages.js
  const imageFiles = fs.readdirSync('./client/src/CarImages');
  const normalize = (value = '') => value.toLowerCase().replace(/[^a-z0-9]/g, '');

  const VIEW_PATTERNS = [
    ['f3qv',   /(f3qv|f3vq)$/],
    ['front',  /front(?:view)?$/],
    ['inside', /insideview\d*$/],
    ['side',   /sideview\d*$/],
    ['rear',   /(r3qv|r3vq)$/],
  ];

  const imageGroups = {};
  for (const file of imageFiles) {
    const isPng = file.toLowerCase().endsWith('.png');
    const isWebp = file.toLowerCase().endsWith('.webp');
    if (!isPng && !isWebp) continue;

    const fileName = file.replace(/\.(webp|png)$/i, '');
    const norm = normalize(fileName);

    const hit = VIEW_PATTERNS.find(([, pat]) => pat.test(norm));
    if (!hit) continue;

    const [view, suffix] = hit;
    const carKey = norm.replace(suffix, '');

    if (!imageGroups[carKey]) imageGroups[carKey] = {};
    if (!imageGroups[carKey][view] || isPng) {
      imageGroups[carKey][view] = file;
    }
  }

  // Aliases
  if (imageGroups['bmw7s'] && !imageGroups['bmw7series']) imageGroups['bmw7series'] = imageGroups['bmw7s'];
  if (imageGroups['porsche718cayman']) imageGroups['porshe718cayman'] = imageGroups['porsche718cayman'];

  function resolveCarViews(car) {
    const brandNorm = normalize(car.brand || '');
    const modelNorm = normalize(car.model || '');
    const nameNorm  = normalize(car.name || '');
    const key       = normalize(`${car.brand || ''}${car.model || ''}`);
    const cleanNorm = normalize((car.name || car.model || '').replace(/\s*\([A-Z0-9]{3,4}\)/gi, ''));

    if (imageGroups[key]) return { matchedKey: key, views: imageGroups[key] };
    if (imageGroups[cleanNorm]) return { matchedKey: cleanNorm, views: imageGroups[cleanNorm] };
    if (imageGroups[nameNorm]) return { matchedKey: nameNorm, views: imageGroups[nameNorm] };
    if (imageGroups[modelNorm]) return { matchedKey: modelNorm, views: imageGroups[modelNorm] };

    const foundKey = Object.keys(imageGroups).find((k) => {
      if (cleanNorm && (cleanNorm.includes(k) || k.includes(cleanNorm))) return true;
      if (key       && (key.includes(k)       || k.includes(key)))       return true;
      if (nameNorm  && (nameNorm.includes(k)  || k.includes(nameNorm)))  return true;
      if (modelNorm && (modelNorm.includes(k) || k.includes(modelNorm))) return true;
      if (brandNorm && modelNorm && k.includes(brandNorm) && k.includes(modelNorm)) return true;
      return false;
    });

    if (foundKey) return { matchedKey: foundKey, views: imageGroups[foundKey] };
    return { matchedKey: null, views: {} };
  }

  // Check each car's inside view
  const results = [];

  for (const car of FLEET_RATES) {
    const { matchedKey, views } = resolveCarViews(car);
    const insideFile = views.inside;
    if (!insideFile) {
      results.push({
        car: car.name,
        insideFile: 'MISSING',
        isTransparent: false,
        resolution: 'N/A',
        notes: 'No inside view file found'
      });
      continue;
    }

    const filePath = './client/src/CarImages/' + insideFile;
    const meta = await sharp(filePath).metadata();
    
    // Check transparency
    let isTrans = false;
    let transPct = 0;
    if (meta.hasAlpha) {
      const { data } = await sharp(filePath)
        .resize(30, 30, { fit: 'fill' })
        .ensureAlpha()
        .raw()
        .toBuffer({ resolveWithObject: true });
      let transCount = 0;
      for (let i = 3; i < data.length; i += 4) {
        if (data[i] < 128) transCount++;
      }
      transPct = Math.round((transCount / 900) * 100);
      if (transPct >= 5) isTrans = true;
    }

    results.push({
      car: car.name,
      matchedKey,
      insideFile,
      isTransparent: isTrans,
      transPct,
      width: meta.width,
      height: meta.height,
      format: meta.format
    });
  }

  console.log('\n======================================================');
  console.log(`FLEET INTERIOR AUDIT TOTAL: ${results.length} FLEETS`);
  console.log('======================================================\n');

  const solidInteriors = results.filter(r => !r.isTransparent && r.insideFile !== 'MISSING');
  console.log(`--- SOLID / NON-TRANSPARENT INTERIORS (${solidInteriors.length}) ---`);
  solidInteriors.forEach((r, idx) => {
    console.log(`${idx + 1}. [${r.car}] -> ${r.insideFile} (${r.width}x${r.height}, trans: ${r.transPct}%)`);
  });

  const transparentInteriors = results.filter(r => r.isTransparent);
  console.log(`\n--- TRANSPARENT INTERIORS (${transparentInteriors.length}) ---`);
  transparentInteriors.forEach((r, idx) => {
    console.log(`${idx + 1}. [${r.car}] -> ${r.insideFile} (${r.width}x${r.height}, trans: ${r.transPct}%)`);
  });

  const missingInteriors = results.filter(r => r.insideFile === 'MISSING');
  if (missingInteriors.length > 0) {
    console.log(`\n--- MISSING INTERIORS (${missingInteriors.length}) ---`);
    missingInteriors.forEach((r, idx) => {
      console.log(`${idx + 1}. [${r.car}]`);
    });
  }
}

main().catch(console.error);
