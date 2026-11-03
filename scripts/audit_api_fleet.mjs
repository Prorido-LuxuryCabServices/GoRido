import fs from 'fs';

async function runAudit() {
  const res = await fetch('http://localhost:3000/api/user/cars');
  const data = await res.json();
  const cars = data.cars || [];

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

  // Aliases from carViewImages.js
  if (imageGroups['hyundaiamazefront']?.front && !imageGroups['hyundaiamaze']?.front) {
    imageGroups['hyundaiamaze'] = { ...imageGroups['hyundaiamaze'], front: imageGroups['hyundaiamazefront'].front };
  }
  if (imageGroups['mercedesgls']?.side && imageGroups['mercedesgls350'] && !imageGroups['mercedesgls350'].side) {
    imageGroups['mercedesgls350'].side = imageGroups['mercedesgls'].side;
  }
  if (imageGroups['bmw7s'] && !imageGroups['bmw7series']) imageGroups['bmw7series'] = imageGroups['bmw7s'];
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

    if (foundKey) return imageGroups[foundKey];
    return {};
  }

  let missingFront = [];
  let missingF3qv = [];
  let missingSide = [];
  let missingRear = [];
  let missingInside = [];

  for (const car of cars) {
    const grp = getCarViewImages(car);
    const label = `${car.brand} ${car.name || car.model}`;

    if (!grp.front) missingFront.push(label);
    if (!grp.f3qv) missingF3qv.push(label);
    if (!grp.side) missingSide.push(label);
    if (!grp.rear) missingRear.push(label);
    if (!grp.inside) missingInside.push(label);
  }

  console.log('\n================ FULL LIVE FLEET AUDIT: 78 CARS ================');
  console.log(`Total Live Cars: ${cars.length}`);
  console.log(`Cars Missing Dead-On Front View: ${missingFront.length}`);
  if (missingFront.length) console.log('  ->', missingFront);
  console.log(`Cars Missing Front 3/4 (F3QV): ${missingF3qv.length}`);
  if (missingF3qv.length) console.log('  ->', missingF3qv);
  console.log(`Cars Missing Side View: ${missingSide.length}`);
  if (missingSide.length) console.log('  ->', missingSide);
  console.log(`Cars Missing Rear View: ${missingRear.length}`);
  if (missingRear.length) console.log('  ->', missingRear);
  console.log(`Cars Missing Inside View: ${missingInside.length}`);
  if (missingInside.length) console.log('  ->', missingInside);
  console.log('=================================================================\n');
}

runAudit().catch(console.error);
