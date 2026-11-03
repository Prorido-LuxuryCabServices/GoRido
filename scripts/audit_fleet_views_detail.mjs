import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const sharp = require('../client/node_modules/sharp');
import { FLEET_RATES } from '../client/src/data/fleetRates.js';

const metadataList = JSON.parse(fs.readFileSync('./scripts/images_metadata.json', 'utf8'));
const metaMap = {};
metadataList.forEach(m => {
  metaMap[m.file.toLowerCase()] = m;
});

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

// Audit all cars in FLEET_RATES
const vehicleReports = [];

for (const car of FLEET_RATES) {
  const views = resolveViews(car);
  const viewDetails = {};

  for (const v of ['front', 'side', 'rear', 'inside']) {
    const fileName = views[v];
    if (!fileName) {
      viewDetails[v] = { status: 'MISSING' };
    } else {
      const meta = metaMap[fileName.toLowerCase()] || {};
      viewDetails[v] = {
        status: 'PRESENT',
        fileName,
        width: meta.width || 0,
        height: meta.height || 0,
        sizeKB: meta.sizeKB || 0,
        format: meta.format || '',
        hasAlpha: meta.hasAlpha,
        isLowRes: (meta.width < 800 || meta.height < 450),
        isVeryLowRes: (meta.width < 600 || meta.height < 350),
      };
    }
  }

  vehicleReports.push({
    name: car.name,
    category: car.category,
    views: viewDetails
  });
}

// Let's also check all raw files in CarImages
const allImagesCategorized = metadataList.map(m => {
  return {
    file: m.file,
    width: m.width,
    height: m.height,
    sizeKB: m.sizeKB,
    format: m.format,
    hasAlpha: m.hasAlpha,
    isLowRes: m.width < 800 || m.height < 450,
    isVeryLowRes: m.width < 600 || m.height < 350,
    isTinyKB: m.sizeKB < 25,
  };
});

fs.writeFileSync('./scripts/fleet_view_audit_summary.json', JSON.stringify({ vehicleReports, allImagesCategorized }, null, 2));

console.log('Audited', vehicleReports.length, 'fleet rate vehicles.');
const lowResImages = allImagesCategorized.filter(i => i.isLowRes);
console.log('Total images with width < 800 or height < 450:', lowResImages.length);
const veryLowResImages = allImagesCategorized.filter(i => i.isVeryLowRes);
console.log('Total images with width < 600 or height < 350:', veryLowResImages.length);

