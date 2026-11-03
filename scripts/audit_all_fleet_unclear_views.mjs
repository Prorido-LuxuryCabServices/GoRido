import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const sharp = require('../client/node_modules/sharp');
import { FLEET_RATES } from '../client/src/data/fleetRates.js';

// Load image metadata
const metadataList = JSON.parse(fs.readFileSync('./scripts/images_metadata.json', 'utf8'));
const metaMap = {};
metadataList.forEach(m => {
  metaMap[m.file.toLowerCase()] = m;
});

// Load the 14 files that were artificially upscaled by enhance_lowres_fleet.mjs
const UPSCALED_ORIGINALS = {
  'minicoopercountrymen_f3qv.png': { origRes: '471x269', origFile: 'MiniCooperCountrymen_F3QV.webp' },
  'minicoopersconvertible_f3qv.png': { origRes: '466x252', origFile: 'MiniCooperSConvertible_F3QV.webp' },
  'porsche718cayman_f3qv.png': { origRes: '460x205', origFile: 'Porsche718Cayman_F3QV.webp' },
  'mercedesvclass_f3qv.png': { origRes: '459x244', origFile: 'MercedesVClass_F3QV.webp' },
  'mercedeseqs_f3qv.png': { origRes: '497x236', origFile: 'MercedesEQS_F3QV.webp' },
  'bmwi4_f3qv.png': { origRes: '485x219', origFile: 'BMWi4_F3QV.webp' },
  'bmwix_f3qv.png': { origRes: '462x246', origFile: 'BMWiX_F3QV.webp' },
  'mg_zs_f3qv.png': { origRes: '493x259', origFile: 'MG_ZS_F3QV.webp' },
  'maseratiquattroporte_f3qv.png': { origRes: '501x231', origFile: 'MaseratiQuattroporte_F3QV.webp' },
  'mgcyberster_f3qv.png': { origRes: '497x250', origFile: 'MGCyberster_F3QV.webp' },
  'jaguarxf_f3qv.png': { origRes: '617x292', origFile: 'JaguarXF_F3QV.webp' },
  'toyotavellfire_insideview.png': { origRes: '480x320', origFile: 'ToyotaVellfire_InsideView.webp' },
  'toyotavipcommuter_insideview.png': { origRes: '480x320', origFile: 'ToyotaVipCommuter_InsideView.webp' },
  'travellermaharaja_insideview.png': { origRes: '480x320', origFile: 'TravellerMaharaja_INSideView.webp' },
};

// Also check raw webp dimensions for all CarImages
const VIEW_PATTERNS = [
  ['f3qv',   /(f3qv|f3vq)$/],
  ['front',  /front(?:view)?$/],
  ['inside', /insideview\d*$/],
  ['side',   /sideview\d*$/],
  ['rear',   /(r3qv|r3vq)$/],
];

const normalize = (value = '') => value.toLowerCase().replace(/[^a-z0-9]/g, '');

const imageGroups = {};
metadataList.forEach(m => {
  const f = m.file;
  const isPng = f.toLowerCase().endsWith('.png');
  const baseName = f.replace(/\.(webp|png|jpg)$/i, '');
  const norm = normalize(baseName);
  const hit = VIEW_PATTERNS.find(([, p]) => p.test(norm));
  if (!hit) return;
  const [view, pattern] = hit;
  const carKey = norm.replace(pattern, '');
  if (!imageGroups[carKey]) imageGroups[carKey] = {};
  if (!imageGroups[carKey][view] || isPng) {
    imageGroups[carKey][view] = f;
  }
});

// Replicate carViewImages.js post-processing
if (imageGroups['hyundaiamazefront']?.front && !imageGroups['hyundaiamaze']?.front) {
  imageGroups['hyundaiamaze'] = {
    ...imageGroups['hyundaiamaze'],
    front: imageGroups['hyundaiamazefront'].front,
  };
}
delete imageGroups['hyundaiamazefront'];

if (imageGroups['hyundaiaura'] && !imageGroups['hyundaiaura'].front && imageGroups['hyundaiaura'].f3qv) {
  imageGroups['hyundaiaura'].front = imageGroups['hyundaiaura'].f3qv;
}

if (imageGroups['mercedesgls']?.side && imageGroups['mercedesgls350'] && !imageGroups['mercedesgls350'].side) {
  imageGroups['mercedesgls350'].side = imageGroups['mercedesgls'].side;
}
delete imageGroups['mercedesgls'];

if (imageGroups['bmw7s'] && !imageGroups['bmw7series']) {
  imageGroups['bmw7series'] = imageGroups['bmw7s'];
}

if (imageGroups['mercedesgls350']) {
  imageGroups['mercedesgls450'] = {
    ...imageGroups['mercedesgls350'],
    ...(imageGroups['mercedesgls450'] || {})
  };
}

if (imageGroups['mercedeseqs']) {
  imageGroups['mercedeseqss'] = {
    ...imageGroups['mercedeseqs'],
    ...(imageGroups['mercedeseqss'] || {})
  };
}

for (const [key, group] of Object.entries(imageGroups)) {
  if (group.f3qv && !group.front) {
    group.front = group.f3qv;
  }
}

imageGroups['porshe718cayman'] = imageGroups['porsche718cayman'];

function resolveViews(car) {
  const nameLower = (car.name || `${car.brand || ''} ${car.model || ''}`).toLowerCase();
  if (nameLower.includes('fortuner') && imageGroups['toyotafortuner']) return imageGroups['toyotafortuner'];
  if (nameLower.includes('byd') && imageGroups['bydevsuv']) return imageGroups['bydevsuv'];
  if (nameLower.includes('camry') && imageGroups['toyotacamry']) return imageGroups['toyotacamry'];
  if (nameLower.includes('v class') || nameLower.includes('v-class') || nameLower.includes('vclass')) {
    if (imageGroups['mercedesvclass']) return imageGroups['mercedesvclass'];
  }

  const brandNorm = normalize(car.brand || '');
  const modelNorm = normalize(car.model || '');
  const nameNorm  = normalize(car.name || '');
  const key       = normalize(`${car.brand || ''}${car.model || ''}`);
  const cleanNorm = normalize((car.name || car.model || '').replace(/\s*\([A-Z0-9]{3,4}\)/gi, ''));

  if (imageGroups[key]) return imageGroups[key];
  if (imageGroups[cleanNorm]) return imageGroups[cleanNorm];
  if (imageGroups[nameNorm]) return imageGroups[nameNorm];
  if (imageGroups[modelNorm]) return imageGroups[modelNorm];

  const foundKey = Object.keys(imageGroups).find((k) => {
    if (cleanNorm && (cleanNorm.includes(k) || k.includes(cleanNorm))) return true;
    if (key       && (key.includes(k)       || k.includes(key)))       return true;
    if (nameNorm  && (nameNorm.includes(k)  || k.includes(nameNorm)))  return true;
    if (modelNorm && (modelNorm.includes(k) || k.includes(modelNorm))) return true;
    if (brandNorm && modelNorm && k.includes(brandNorm) && k.includes(modelNorm)) return true;
    return false;
  });

  return foundKey ? imageGroups[foundKey] : {};
}

const audit = [];

for (const car of FLEET_RATES) {
  const views = resolveViews(car);
  const issues = [];

  for (const viewName of ['front', 'side', 'rear', 'inside']) {
    const fileName = views[viewName];
    if (!fileName) {
      issues.push({
        view: viewName,
        status: 'MISSING',
        reason: 'View not available in assets'
      });
      continue;
    }

    const lower = fileName.toLowerCase();
    const meta = metaMap[lower];
    if (!meta) {
      issues.push({
        view: viewName,
        status: 'FILE_NOT_FOUND',
        file: fileName,
        reason: 'File does not exist on disk'
      });
      continue;
    }

    // Check if it's an upscaled file that originated from a low-res thumbnail
    const upscaledInfo = UPSCALED_ORIGINALS[lower];
    if (upscaledInfo) {
      issues.push({
        view: viewName,
        status: 'UPSCALED_LOWRES',
        file: fileName,
        origFile: upscaledInfo.origFile,
        origRes: upscaledInfo.origRes,
        currentRes: `${meta.width}x${meta.height}`,
        reason: `Artificially upscaled from tiny ${upscaledInfo.origRes} thumbnail (pixelated/soft details)`
      });
      continue;
    }

    // Check raw resolution
    // Note: Exterior Front/F3QV and Interior views are expected to be at least 800px wide.
    // Side and Rear: Side views have wide aspect ratio (e.g. 3:1), but should have width >= 900px and height >= 300px.
    // If width < 700 or height < 280, it's very low res.
    let isUnclear = false;
    let reason = '';

    if (viewName === 'front' || viewName === 'inside') {
      if (meta.width < 600 || meta.height < 350) {
        isUnclear = true;
        reason = `Very low resolution (${meta.width}x${meta.height}, ${meta.sizeKB}KB)`;
      } else if (meta.width < 750 || meta.height < 420) {
        isUnclear = true;
        reason = `Sub-optimal resolution / soft (${meta.width}x${meta.height}, ${meta.sizeKB}KB)`;
      }
    } else if (viewName === 'side') {
      if (meta.width < 800 || meta.height < 250) {
        isUnclear = true;
        reason = `Very low side resolution (${meta.width}x${meta.height}, ${meta.sizeKB}KB)`;
      } else if (meta.width < 900 || meta.height < 300) {
        isUnclear = true;
        reason = `Low side resolution (${meta.width}x${meta.height}, ${meta.sizeKB}KB)`;
      }
    } else if (viewName === 'rear') {
      if (meta.width < 750 || meta.height < 350) {
        isUnclear = true;
        reason = `Low rear resolution (${meta.width}x${meta.height}, ${meta.sizeKB}KB)`;
      }
    }

    if (isUnclear) {
      issues.push({
        view: viewName,
        status: 'LOW_RES',
        file: fileName,
        res: `${meta.width}x${meta.height}`,
        sizeKB: meta.sizeKB,
        reason
      });
    }
  }

  audit.push({
    name: car.name,
    category: car.category,
    views,
    issues
  });
}

fs.writeFileSync('./scripts/fleet_quality_issues.json', JSON.stringify(audit, null, 2));

const vehiclesWithIssues = audit.filter(a => a.issues.length > 0);
console.log(`Vehicles with quality/clarity/missing issues: ${vehiclesWithIssues.length} / ${audit.length}`);

// Group by Issue Category:
const upscaledList = [];
const lowResList = [];
const missingList = [];

audit.forEach(v => {
  v.issues.forEach(iss => {
    if (iss.status === 'UPSCALED_LOWRES') {
      upscaledList.push({ car: v.name, view: iss.view, ...iss });
    } else if (iss.status === 'LOW_RES') {
      lowResList.push({ car: v.name, view: iss.view, ...iss });
    } else if (iss.status === 'MISSING') {
      missingList.push({ car: v.name, view: iss.view, ...iss });
    }
  });
});

console.log(`\n--- 1. ARTIFICIALLY UPSCALED LOW-RES THUMBNAILS (${upscaledList.length} views): ---`);
upscaledList.forEach(u => console.log(`- ${u.car} [${u.view}]: ${u.file} (Orig: ${u.origRes})`));

console.log(`\n--- 2. LOW RESOLUTION / UNCLEAR SOURCE VIEWS (${lowResList.length} views): ---`);
lowResList.forEach(l => console.log(`- ${l.car} [${l.view}]: ${l.file} (${l.res}, ${l.sizeKB}KB) - ${l.reason}`));

