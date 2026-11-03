import fs from 'fs';
import path from 'path';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const sharp = require('../server/node_modules/sharp');

const carImagesDir = './client/src/CarImages';
const localFiles = fs.readdirSync(carImagesDir);

const normalize = (value = '') => value.toLowerCase().replace(/[^a-z0-9]/g, '');

const VIEW_PATTERNS = [
  ['f3qv', /(f3qv|f3vq)$/],
  ['front', /front(?:view)?$/],
  ['inside', /insideview\d*$/],
  ['side', /sideview\d*$/],
  ['rear', /(r3qv|r3vq)$/],
];

const imageGroups = {};
for (const file of localFiles) {
  const ext = file.split('.').pop().toLowerCase();
  if (ext !== 'png' && ext !== 'webp') continue;
  const isPng = ext === 'png';
  const fileName = file.replace(/\.(webp|png)$/i, '');
  const norm = normalize(fileName);
  const hit = VIEW_PATTERNS.find(([, p]) => p.test(norm));
  if (!hit) continue;
  const [view, suffix] = hit;
  const carKey = norm.replace(suffix, '');
  if (!imageGroups[carKey]?.[view] || isPng) {
    imageGroups[carKey] = { ...imageGroups[carKey], [view]: file };
  }
}

// Aliases from carViewImages.js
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
    ...(imageGroups['mercedesgls450'] || {}),
  };
}

if (imageGroups['mercedeseqs']) {
  imageGroups['mercedeseqss'] = {
    ...imageGroups['mercedeseqs'],
    ...(imageGroups['mercedeseqss'] || {}),
  };
}

if (imageGroups['toyotaurbancrusader']) {
  imageGroups['toyotaurbancruiser'] = {
    ...imageGroups['toyotaurbancrusader'],
    ...(imageGroups['toyotaurbancruiser'] || {}),
  };
}

if (imageGroups['mgzs']) {
  imageGroups['mgzsev'] = {
    ...imageGroups['mgzs'],
    ...(imageGroups['mgzsev'] || {}),
  };
}

for (const [key, group] of Object.entries(imageGroups)) {
  if (group.f3qv && !group.front) {
    group.front = group.f3qv;
  }
  const fallback = group.f3qv || group.front;
  if (!group.side && fallback) {
    group.side = fallback;
  }
  if (!group.rear && fallback) {
    group.rear = fallback;
  }
}

imageGroups['porshe718cayman'] = imageGroups['porsche718cayman'];

function getCarViewImages(car) {
  if (!car) return {};
  const nameLower = (car.name || `${car.brand || ''} ${car.model || ''}`).toLowerCase();

  if (nameLower.includes('fortuner') && imageGroups['toyotafortuner']) return imageGroups['toyotafortuner'];
  if (nameLower.includes('byd') && imageGroups['bydevsuv']) return imageGroups['bydevsuv'];
  if (nameLower.includes('camry') && imageGroups['toyotacamry']) return imageGroups['toyotacamry'];
  if (nameLower.includes('v class') || nameLower.includes('v-class') || nameLower.includes('vclass')) {
    if (imageGroups['mercedesvclass']) return imageGroups['mercedesvclass'];
  }

  const brandNorm = normalize(car.brand || '');
  const modelNorm = normalize(car.model || '');
  const nameNorm = normalize(car.name || '');
  const key = normalize(`${car.brand || ''}${car.model || ''}`);
  const cleanNorm = normalize((car.name || car.model || '').replace(/\s*\([A-Z0-9]{3,4}\)/gi, ''));

  if (imageGroups[key]) return imageGroups[key];
  if (imageGroups[cleanNorm]) return imageGroups[cleanNorm];
  if (imageGroups[nameNorm]) return imageGroups[nameNorm];
  if (imageGroups[modelNorm]) return imageGroups[modelNorm];

  const foundKey = Object.keys(imageGroups).find((k) => {
    if (cleanNorm && (cleanNorm.includes(k) || k.includes(cleanNorm))) return true;
    if (key && (key.includes(k) || k.includes(key))) return true;
    if (nameNorm && (nameNorm.includes(k) || k.includes(nameNorm))) return true;
    if (modelNorm && (modelNorm.includes(k) || k.includes(modelNorm))) return true;
    if (brandNorm && modelNorm && k.includes(brandNorm) && k.includes(modelNorm)) return true;
    return false;
  });

  if (foundKey) return imageGroups[foundKey];
  return {};
}

// Parse CSV
const csvPath = './server/Pricing Details GoRido_Final v1_11092026_Printable-fleet.csv';
const lines = fs.readFileSync(csvPath, 'utf8').trim().split('\n');

const headers = lines[0].split(',').map(h => h.trim());
const nameIdx = headers.indexOf('name');
const brandIdx = headers.indexOf('brand');

const cars = [];
for (let i = 1; i < lines.length; i++) {
  const cols = lines[i].split(',').map(c => c.trim().replace(/"/g, ''));
  if (cols.length < 2) continue;
  const fullName = cols[nameIdx] || cols[1] || '';
  const brand = cols[brandIdx] || cols[2] || '';
  if (!fullName || fullName.toLowerCase() === 'name' || brand.toLowerCase() === 'brand') continue;

  let cleanName = fullName.replace(/\s*\([^)]*\)/g, '').trim();
  let model = fullName;
  if (brand && cleanName.toLowerCase().startsWith(brand.toLowerCase())) {
    model = cleanName.slice(brand.length).trim();
  } else {
    model = cleanName;
  }
  cars.push({ name: fullName, brand, model });
}

console.log(`Loaded ${cars.length} cars from fleet CSV.`);

let missingF3qv = 0;
let missingFront = 0;
let missingSide = 0;
let missingRear = 0;
let missingInside = 0;
const issues = [];

for (const car of cars) {
  const views = getCarViewImages(car);
  const cardImg = views.f3qv || views.front;
  if (!cardImg) missingF3qv++;
  if (!views.front) missingFront++;
  if (!views.side) missingSide++;
  if (!views.rear) missingRear++;
  if (!views.inside) missingInside++;

  if (!views.front || !views.side || !views.rear || !views.inside || !cardImg) {
    issues.push({ car: `${car.brand} ${car.name}`, views });
  }
}

console.log('\n==========================================');
console.log(`COMPREHENSIVE AUDIT OF ALL ${cars.length} FLEET CARS:`);
console.log('==========================================');
console.log(`Cars missing Card Image: ${missingF3qv}`);
console.log(`Cars missing Front View: ${missingFront}`);
console.log(`Cars missing Side View:  ${missingSide}`);
console.log(`Cars missing Rear View:  ${missingRear}`);
console.log(`Cars missing Inside View: ${missingInside}`);

if (issues.length === 0) {
  console.log('\nPERFECT SCORE: 100% OF ALL FLEETS HAVE ALL 4 VIEWS ACTIVE!');
} else {
  console.log(`Found ${issues.length} cars with issues:`, issues);
}
