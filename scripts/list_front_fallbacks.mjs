import fs from 'fs';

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

// Raw image groups BEFORE the fallback loop
const rawGroups = {};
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
  if (!rawGroups[carKey]) rawGroups[carKey] = {};
  if (!rawGroups[carKey][view] || isPng) {
    rawGroups[carKey][view] = file;
  }
}

// Aliases from carViewImages.js
if (rawGroups['hyundaiamazefront']?.front && !rawGroups['hyundaiamaze']?.front) {
  rawGroups['hyundaiamaze'].front = rawGroups['hyundaiamazefront'].front;
}
if (rawGroups['bmw7s'] && !rawGroups['bmw7series']) rawGroups['bmw7series'] = rawGroups['bmw7s'];
if (rawGroups['porsche718cayman']) rawGroups['porshe718cayman'] = rawGroups['porsche718cayman'];

// Read fleet CSV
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

function resolveRawGroup(car) {
  const nameLower = (car.name || `${car.brand || ''} ${car.model || ''}`).toLowerCase();
  if (nameLower.includes('fortuner') && rawGroups['toyotafortuner']) return rawGroups['toyotafortuner'];
  if (nameLower.includes('byd') && rawGroups['bydevsuv']) return rawGroups['bydevsuv'];
  if (nameLower.includes('camry') && rawGroups['toyotacamry']) return rawGroups['toyotacamry'];
  if (nameLower.includes('v class') || nameLower.includes('v-class') || nameLower.includes('vclass')) {
    if (rawGroups['mercedesvclass']) return rawGroups['mercedesvclass'];
  }

  const brandNorm = normalize(car.brand || '');
  const modelNorm = normalize(car.model || '');
  const nameNorm = normalize(car.name || '');
  const key = normalize(`${car.brand || ''}${car.model || ''}`);
  const cleanNorm = normalize((car.name || car.model || '').replace(/\s*\([A-Z0-9]{3,4}\)/gi, ''));

  if (rawGroups[key]) return rawGroups[key];
  if (rawGroups[cleanNorm]) return rawGroups[cleanNorm];
  if (rawGroups[nameNorm]) return rawGroups[nameNorm];
  if (rawGroups[modelNorm]) return rawGroups[modelNorm];

  const foundKey = Object.keys(rawGroups).find((k) => {
    if (cleanNorm && (cleanNorm.includes(k) || k.includes(cleanNorm))) return true;
    if (key && (key.includes(k) || k.includes(key))) return true;
    if (nameNorm && (nameNorm.includes(k) || k.includes(nameNorm))) return true;
    if (modelNorm && (modelNorm.includes(k) || k.includes(modelNorm))) return true;
    if (brandNorm && modelNorm && k.includes(brandNorm) && k.includes(modelNorm)) return true;
    return false;
  });

  if (foundKey) return rawGroups[foundKey];
  return {};
}

const withDedicatedFront = [];
const fallbackToF3qv = [];

cars.forEach(car => {
  const g = resolveRawGroup(car);
  const label = `${car.brand} ${car.name}`;
  if (g.front) {
    withDedicatedFront.push({ label, frontFile: g.front, f3qvFile: g.f3qv });
  } else {
    fallbackToF3qv.push({ label, f3qvFile: g.f3qv });
  }
});

console.log('Total Cars:', cars.length);
console.log('Cars WITH dedicated dead-on Front view:', withDedicatedFront.length);
console.log('Cars using F3QV as Front fallback:', fallbackToF3qv.length);
console.log('\n======================================================');
console.log('LIST OF VEHICLES USING F3QV UNDER "FRONT" TAB:');
console.log('======================================================');
fallbackToF3qv.forEach((c, idx) => {
  console.log(`${idx + 1}. ${c.label} (f3qv asset: ${c.f3qvFile || 'none'})`);
});

