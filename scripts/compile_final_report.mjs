import fs from 'fs';
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const sharp = require('../client/node_modules/sharp');
import { FLEET_RATES } from '../client/src/data/fleetRates.js';

const metadataList = JSON.parse(fs.readFileSync('./scripts/images_metadata.json', 'utf8'));
const metaMap = {};
metadataList.forEach(m => {
  metaMap[m.file.toLowerCase()] = m;
});

// Upscaled from tiny low-res originals
const UPSCALED_ORIGINALS = {
  'minicoopercountrymen_f3qv.png': { origRes: '471x269', origFile: 'MiniCooperCountrymen_F3QV.webp', size: '30KB', issue: 'Stretched 471px thumbnail: soft headlights, blurry grille & pixelated wheels' },
  'minicoopersconvertible_f3qv.png': { origRes: '466x252', origFile: 'MiniCooperSConvertible_F3QV.webp', size: '26KB', issue: 'Stretched 466px thumbnail: blurry bumper, jagged hood stripes & soft badges' },
  'porsche718cayman_f3qv.png': { origRes: '460x205', origFile: 'Porsche718Cayman_F3QV.webp', size: '20KB', issue: 'Stretched 460px thumbnail: muddy front bumper, blurry headlights & wheel spokes' },
  'mercedesvclass_f3qv.png': { origRes: '459x244', origFile: 'MercedesVClass_F3QV.webp', size: '23KB', issue: 'Stretched 459px thumbnail: indistinct grille slats, soft chrome & blurry windshield' },
  'mercedeseqs_f3qv.png': { origRes: '497x236', origFile: 'MercedesEQS_F3QV.webp', size: '23KB', issue: 'Stretched 497px thumbnail: low detail on Mercedes star black panel, blurry LED strip' },
  'bmwi4_f3qv.png': { origRes: '485x219', origFile: 'BMWi4_F3QV.webp', size: '24KB', issue: 'Stretched 485px thumbnail: soft EV closed kidney grille, blurry shadow' },
  'bmwix_f3qv.png': { origRes: '462x246', origFile: 'BMWiX_F3QV.webp', size: '27KB', issue: 'Stretched 462px thumbnail: pixelated polygon grille & fuzzy headlight contours' },
  'mg_zs_f3qv.png': { origRes: '493x259', origFile: 'MG_ZS_F3QV.webp', size: '27KB', issue: 'Stretched 493px thumbnail: blurry MG octagonal badge, pixelated fog light surrounds' },
  'maseratiquattroporte_f3qv.png': { origRes: '501x231', origFile: 'MaseratiQuattroporte_F3QV.webp', size: '24KB', issue: 'Stretched 501px thumbnail: blurry trident emblem & soft fender vents' },
  'mgcyberster_f3qv.png': { origRes: '497x250', origFile: 'MGCyberster_F3QV.webp', size: '28KB', issue: 'Stretched 497px thumbnail: soft roadster nose & fuzzy front splitter' },
  'jaguarxf_f3qv.png': { origRes: '617x292', origFile: 'JaguarXF_F3QV.webp', size: '36KB', issue: 'Stretched 617px thumbnail: blurry mesh grille & low contrast leaper badge' },
  'toyotavellfire_insideview.png': { origRes: '480x320', origFile: 'ToyotaVellfire_InsideView.webp', size: '32KB', issue: 'Stretched 480px low-res interior: blurry VIP captain chairs & pixelated ceiling lights' },
  'toyotavipcommuter_insideview.png': { origRes: '480x320', origFile: 'ToyotaVipCommuter_InsideView.webp', size: '34KB', issue: 'Stretched 480px low-res cabin: fuzzy executive recliner seating details' },
  'travellermaharaja_insideview.png': { origRes: '900x868', origFile: 'TravellerMaharaja_INSideView.webp', size: '120KB', issue: 'Upscaled interior photo with soft ambient ceiling lighting & fuzzy upholstery' },
};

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

// Post processing matching carViewImages.js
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

// Detailed analysis for each car
const issuesDetailed = [];

// Deduplicate car names (e.g. if city variants exist, fleetRates has unique models)
const seenModels = new Set();

for (const car of FLEET_RATES) {
  if (seenModels.has(car.name)) continue;
  seenModels.add(car.name);

  const views = resolveViews(car);

  for (const viewType of ['front', 'side', 'rear', 'inside']) {
    const fileName = views[viewType];
    if (!fileName) continue; // Skip missing views (handled separately if needed)

    const lower = fileName.toLowerCase();
    const meta = metaMap[lower];
    if (!meta) continue;

    // Check 1: Artificially upscaled from tiny low-res thumbnail
    if (UPSCALED_ORIGINALS[lower]) {
      const u = UPSCALED_ORIGINALS[lower];
      issuesDetailed.push({
        vehicle: car.name,
        category: car.category,
        view: viewType.toUpperCase(),
        fileName,
        effectiveRes: `${meta.width}x${meta.height}`,
        sourceRes: u.origRes,
        fileSizeKB: meta.sizeKB,
        severity: 'CRITICAL',
        type: 'Artificially Upscaled Low-Res Thumbnail',
        description: u.issue
      });
      continue;
    }

    // Check 2: Low resolution source files
    // Front views: should be >= 800px width and >= 450px height
    if (viewType === 'front') {
      if (meta.width < 650 || meta.height < 320) {
        issuesDetailed.push({
          vehicle: car.name,
          category: car.category,
          view: 'FRONT',
          fileName,
          effectiveRes: `${meta.width}x${meta.height}`,
          sourceRes: `${meta.width}x${meta.height}`,
          fileSizeKB: meta.sizeKB,
          severity: 'CRITICAL',
          type: 'Very Low Resolution Source File',
          description: `Extremely low source dimensions (${meta.width}x${meta.height}, ${meta.sizeKB}KB); appears heavily pixelated and blurry on desktop display.`
        });
      } else if (meta.width < 750 || meta.height < 450) {
        issuesDetailed.push({
          vehicle: car.name,
          category: car.category,
          view: 'FRONT',
          fileName,
          effectiveRes: `${meta.width}x${meta.height}`,
          sourceRes: `${meta.width}x${meta.height}`,
          fileSizeKB: meta.sizeKB,
          severity: 'MODERATE',
          type: 'Sub-HD Resolution (<750px width)',
          description: `Sub-optimal resolution (${meta.width}x${meta.height}, ${meta.sizeKB}KB); lacks high-definition clarity compared to 1024px+ standards.`
        });
      }
    }

    // Side views: wide aspect ratio (2.5:1 - 3.5:1), but width should be >= 950px and height >= 280px
    if (viewType === 'side') {
      if (meta.width < 850 || meta.height < 260) {
        issuesDetailed.push({
          vehicle: car.name,
          category: car.category,
          view: 'SIDE',
          fileName,
          effectiveRes: `${meta.width}x${meta.height}`,
          sourceRes: `${meta.width}x${meta.height}`,
          fileSizeKB: meta.sizeKB,
          severity: 'CRITICAL',
          type: 'Low-Resolution Side Profile',
          description: `Narrow/low-res side cut (${meta.width}x${meta.height}, ${meta.sizeKB}KB); door seams, alloys, and handles appear blurred.`
        });
      } else if (meta.width < 950 || meta.height < 300) {
        issuesDetailed.push({
          vehicle: car.name,
          category: car.category,
          view: 'SIDE',
          fileName,
          effectiveRes: `${meta.width}x${meta.height}`,
          sourceRes: `${meta.width}x${meta.height}`,
          fileSizeKB: meta.sizeKB,
          severity: 'MODERATE',
          type: 'Sub-HD Side Profile (<950px)',
          description: `Below standard 1200px side profile resolution (${meta.width}x${meta.height}, ${meta.sizeKB}KB).`
        });
      }
    }

    // Rear views: should be >= 800px width and >= 380px height
    if (viewType === 'rear') {
      if (meta.width < 800 || meta.height < 350) {
        issuesDetailed.push({
          vehicle: car.name,
          category: car.category,
          view: 'REAR',
          fileName,
          effectiveRes: `${meta.width}x${meta.height}`,
          sourceRes: `${meta.width}x${meta.height}`,
          fileSizeKB: meta.sizeKB,
          severity: 'CRITICAL',
          type: 'Low-Resolution Rear View',
          description: `Low rear resolution (${meta.width}x${meta.height}, ${meta.sizeKB}KB); tail lamps and rear badging lack sharpness.`
        });
      } else if (meta.width < 900 || meta.height < 400) {
        issuesDetailed.push({
          vehicle: car.name,
          category: car.category,
          view: 'REAR',
          fileName,
          effectiveRes: `${meta.width}x${meta.height}`,
          sourceRes: `${meta.width}x${meta.height}`,
          fileSizeKB: meta.sizeKB,
          severity: 'MODERATE',
          type: 'Sub-HD Rear View (<900px)',
          description: `Below standard rear resolution (${meta.width}x${meta.height}, ${meta.sizeKB}KB).`
        });
      }
    }

    // Inside views: check if low-res or unclear
    if (viewType === 'inside') {
      if (meta.width < 800 || meta.height < 600) {
        issuesDetailed.push({
          vehicle: car.name,
          category: car.category,
          view: 'INSIDE',
          fileName,
          effectiveRes: `${meta.width}x${meta.height}`,
          sourceRes: `${meta.width}x${meta.height}`,
          fileSizeKB: meta.sizeKB,
          severity: 'CRITICAL',
          type: 'Low-Resolution Interior Cabin',
          description: `Interior cockpit resolution is below standard (${meta.width}x${meta.height}, ${meta.sizeKB}KB); dashboard and steering details lack sharpness.`
        });
      }
    }
  }
}

fs.writeFileSync('./scripts/final_unclear_images_list.json', JSON.stringify(issuesDetailed, null, 2));

console.log('Total issues found:', issuesDetailed.length);
const critical = issuesDetailed.filter(i => i.severity === 'CRITICAL');
const moderate = issuesDetailed.filter(i => i.severity === 'MODERATE');
console.log('Critical (Very Low-Res / Upscaled Thumbnails / Blurry):', critical.length);
console.log('Moderate (Sub-HD / Below 1024px Standard):', moderate.length);

