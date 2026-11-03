import fs from 'fs';
import { FLEET_RATES } from '../client/src/data/fleetRates.js';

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

if (imageGroups['bmw7s'] && !imageGroups['bmw7series']) imageGroups['bmw7series'] = imageGroups['bmw7s'];
if (imageGroups['porsche718cayman']) imageGroups['porshe718cayman'] = imageGroups['porsche718cayman'];

for (const [key, group] of Object.entries(imageGroups)) {
  if (group.f3qv && !group.front) {
    group.front = group.f3qv;
  }
}

function resolveCarViews(car) {
  const brandNorm = normalize(car.brand || '');
  const modelNorm = normalize(car.model || '');
  const nameNorm  = normalize(car.name || '');
  const key       = normalize((car.brand || '') + (car.model || ''));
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

const missingList = [];
for (const car of FLEET_RATES) {
  const views = resolveCarViews(car);
  const missing = [];
  if (!views.front) missing.push('front');
  if (!views.inside) missing.push('inside');
  if (!views.side) missing.push('side');
  if (!views.rear) missing.push('rear');
  if (missing.length > 0) {
    missingList.push({ name: car.name, missing, views });
  }
}

console.log(`Cars with missing views currently: ${missingList.length} of ${FLEET_RATES.length}`);
missingList.forEach((m, idx) => {
  console.log(`${idx + 1}. [${m.name}] missing: [${m.missing.join(', ')}] | has: [${Object.keys(m.views).join(', ')}]`);
});
