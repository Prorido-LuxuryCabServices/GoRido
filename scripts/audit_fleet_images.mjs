import fs from 'fs';

async function run() {
  const res = await fetch('http://localhost:3000/api/user/cars');
  const { cars } = await res.json();

  const files = fs.readdirSync('./client/src/CarImages');
  const VIEW_PATTERNS = [
    ['f3qv',   /(f3qv|f3vq)$/],
    ['front',  /front(?:view)?$/],
    ['inside', /insideview\d*$/],
    ['side',   /sideview\d*$/],
    ['rear',   /(r3qv|r3vq)$/],
  ];

  const normalize = (value = '') => value.toLowerCase().replace(/[^a-z0-9]/g, '');

  const imageGroups = {};
  files.forEach(f => {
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

  // Replicate exact carViewImages post-processing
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

  const results = cars.map(car => {
    const views = resolveViews(car);
    const dbImage = car.image || '';
    const dbFileName = dbImage.split('/').pop().replace(/\.[^/.]+$/, '');
    
    // Check missing
    const missingViews = [];
    if (!views.front) missingViews.push('front');
    if (!views.inside) missingViews.push('inside');
    if (!views.side) missingViews.push('side');
    if (!views.rear) missingViews.push('rear');

    // Check if views don't look like car brand/model
    const carTerms = (car.brand + ' ' + car.model + ' ' + car.name).toLowerCase()
      .replace(/\s*\([a-z0-9]+\)/gi, '')
      .split(/[\s_-]+/)
      .filter(t => t.length > 2);

    let viewMismatch = null;
    if (views.front) {
      const frontLower = views.front.toLowerCase();
      // Test if front view contains completely alien brand
      const brands = ['toyota', 'hyundai', 'maruti', 'honda', 'mercedes', 'bmw', 'audi', 'lexus', 'porsche', 'rollsroyce', 'force', 'volvo', 'kia', 'maserati', 'mg'];
      const myBrand = (car.brand || '').toLowerCase();
      const detectedBrandInFront = brands.find(b => frontLower.includes(b));
      if (detectedBrandInFront && myBrand && !myBrand.includes(detectedBrandInFront) && !detectedBrandInFront.includes(myBrand)) {
        // Special case: Tempo traveller brands, etc.
        if (!car.name.toLowerCase().includes(detectedBrandInFront)) {
          viewMismatch = `Front has ${detectedBrandInFront} but car brand is ${myBrand}`;
        }
      }
    }

    return {
      id: car._id,
      name: car.name,
      city: car.city,
      brand: car.brand,
      model: car.model,
      dbImage: dbFileName,
      views,
      missingViews,
      viewMismatch
    };
  });

  const missingAny = results.filter(r => r.missingViews.length > 0);
  const mismatched = results.filter(r => r.viewMismatch);
  const complete = results.filter(r => r.missingViews.length === 0 && !r.viewMismatch);

  console.log('TOTAL FLEET CARS AUDITED:', results.length);
  console.log('100% COMPLETE & VERIFIED:', complete.length);
  console.log('WITH MISSING VIEWS:', missingAny.length);
  console.log('WITH BRAND MISMATCH:', mismatched.length);

  console.log('\n=============================================================');
  console.log('DETAILED BREAKDOWN OF CARS MISSING VIEWS (' + missingAny.length + ')');
  console.log('=============================================================');
  missingAny.forEach((r, idx) => {
    console.log(`\n${idx + 1}. ${r.name} [City: ${r.city}]`);
    console.log(`   Available: ${Object.keys(r.views).join(', ')}`);
    console.log(`   MISSING:   ${r.missingViews.join(', ').toUpperCase()}`);
    console.log(`   Front file:  ${r.views.front || 'NONE'}`);
    console.log(`   Inside file: ${r.views.inside || 'NONE'}`);
    console.log(`   Side file:   ${r.views.side || 'NONE'}`);
    console.log(`   Rear file:   ${r.views.rear || 'NONE'}`);
  });

  console.log('\n=============================================================');
  console.log('ALL 100% PERFECT FLEETS (' + complete.length + ')');
  console.log('=============================================================');
  complete.forEach(r => console.log(`✓ ${r.name} (${r.city}) -> ${Object.keys(r.views).join('/')}`));
}

run().catch(console.error);
