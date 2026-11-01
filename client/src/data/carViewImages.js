import cloudinaryAssets from './cloudinaryAssets.json';

const imageFiles = import.meta.glob(['../CarImages/*.webp', '../CarImages/*.png'], {
  eager: true,
  import: 'default',
  query: '?url',
})

const normalize = (value = '') => value.toLowerCase().replace(/[^a-z0-9]/g, '')

// ─── View-suffix patterns ─────────────────────────────────────────────────────
const VIEW_PATTERNS = [
  ['f3qv',   /(f3qv|f3vq)$/],
  ['front',  /front(?:view)?$/],
  ['inside', /insideview\d*$/],
  ['side',   /sideview\d*$/],
  ['rear',   /(r3qv|r3vq)$/],
]

// ─── Build imageGroups from local CarImages/ files ────────────────────────────
const imageGroups = Object.entries(imageFiles).reduce((groups, [path, localFallback]) => {
  const fileNameWithExt = path.split('/').pop()
  const isPng           = fileNameWithExt.toLowerCase().endsWith('.png')
  const fileName        = fileNameWithExt.replace(/\.(webp|png)$/i, '')
  const normalizedName  = normalize(fileName)

  const hit = VIEW_PATTERNS.find(([, pattern]) => pattern.test(normalizedName))
  if (!hit) return groups

  const [view, suffix] = hit

  // Transparent local PNG cutouts take precedence over legacy CDN URLs
  const cdnUrl         = isPng ? null : (cloudinaryAssets[`CarImages/${fileNameWithExt}`] || cloudinaryAssets[fileNameWithExt])
  const resolvedImage  = isPng ? localFallback : (cdnUrl || localFallback)

  const carKey = normalizedName.replace(suffix, '')
  if (!groups[carKey]?.[view] || isPng) {
    groups[carKey] = { ...groups[carKey], [view]: resolvedImage }
  }
  return groups
}, {})


// ─── Post-processing fixes ────────────────────────────────────────────────────

// 1. HyundaiAmaze: front is in a separate "HyundaiAmazeFront_FRONT.webp" key
//    Merge hyundaiamazefront.front → hyundaiamaze.front
if (imageGroups['hyundaiamazefront']?.front && !imageGroups['hyundaiamaze']?.front) {
  imageGroups['hyundaiamaze'] = {
    ...imageGroups['hyundaiamaze'],
    front: imageGroups['hyundaiamazefront'].front,
  }
}
delete imageGroups['hyundaiamazefront']

// 2. HyundaiAura: no front photo — use f3qv as front fallback
if (imageGroups['hyundaiaura'] && !imageGroups['hyundaiaura'].front && imageGroups['hyundaiaura'].f3qv) {
  imageGroups['hyundaiaura'].front = imageGroups['hyundaiaura'].f3qv
}

// 3. MercedesGLS_SideView.webp was parsed into a standalone "mercedesgls" key;
//    assign its side view to mercedesgls350 and remove the orphan key.
if (imageGroups['mercedesgls']?.side && imageGroups['mercedesgls350'] && !imageGroups['mercedesgls350'].side) {
  imageGroups['mercedesgls350'].side = imageGroups['mercedesgls'].side
}
delete imageGroups['mercedesgls']

// 4. BMW 7 Series key: DB produces "bmw7series", files produce "bmw7s" — add alias
if (imageGroups['bmw7s'] && !imageGroups['bmw7series']) {
  imageGroups['bmw7series'] = imageGroups['bmw7s']
}

// 5. Mercedes GLS 450 key: DB produces "mercedesgls450", no matching files —
//    alias to mercedesgls350 (closest available)
if (imageGroups['mercedesgls350'] && !imageGroups['mercedesgls450']) {
  imageGroups['mercedesgls450'] = imageGroups['mercedesgls350']
}

// 6. Mercedes EQS S key: DB produces "mercedeseqss", files produce "mercedeseqs"
if (imageGroups['mercedeseqs'] && !imageGroups['mercedeseqss']) {
  imageGroups['mercedeseqss'] = imageGroups['mercedeseqs']
}

// ─── Manual aliases for cars that have NO local images ───────────────────────
// These map normalised DB key → existing imageGroup key that looks similar.
const MANUAL_ALIASES = {
  // Standard / compact sedans
  toyotaurbancrusader:    'toyotainnova',
  mgzs:                   'bydevsuv',
  hyundaikona:            'hyundaiaccent',

  // Mini Cooper (no local images at all)
  minicoopercountrymen:   'kiacarnival',
  minicoopersconvertible: 'kiacarnival',

  // Executive luxury sedans/SUVs without local shots
  bmw5series:             'bmw7series',
  audia4:                 'audiq7',
  jaguarxf:              'mercedessclass',
  lexuses300h:            'lexuslx570',
  volvos60:              'mercedessclass',
  maseratiquattroporte:   'mercedessclass',
  mercedesc300cabriolet:  'mercedeseclass',

  // Electric vehicles
  bmwi4:                  'bmwi7ev',
  bmwix:                  'bmwx5',
  mercedeseqss:           'mercedeseqs',
  mgcyberster:            'bydevsuv',

  // SUVs
  bmwx7:                  'bmwx5',

  // Vans
  mgm9:                   'toyotavipcommuter',

  // Sports
  porsche718cayman:       'mercedeseclass',
  porshe718cayman:        'mercedeseclass',
}

for (const [alias, source] of Object.entries(MANUAL_ALIASES)) {
  if (!imageGroups[alias] && imageGroups[source]) {
    imageGroups[alias] = imageGroups[source]
  }
}

// 6. Land Rover Defender: fallback side view to f3qv if missing
if (imageGroups['landroverdefender'] && !imageGroups['landroverdefender'].side && imageGroups['landroverdefender'].f3qv) {
  imageGroups['landroverdefender'].side = imageGroups['landroverdefender'].f3qv;
}

// Dedicated Mercedes-Benz V-Class asset (with VIP van interior)
if (!imageGroups['mercedesvclass']?.f3qv) {
  imageGroups['mercedesvclass'] = {
    f3qv: 'https://ik.imagekit.io/8ey1bwidl/gorido/fleet/MercedesVClass-1.png',
    front: 'https://ik.imagekit.io/8ey1bwidl/gorido/fleet/MercedesVClass-1.png',
    side: 'https://ik.imagekit.io/8ey1bwidl/gorido/fleet/MercedesVClass-1.png',
    rear: 'https://ik.imagekit.io/8ey1bwidl/gorido/fleet/MercedesVClass-1.png',
    inside: imageGroups['toyotavipcommuter']?.inside || '',
  };
} else {
  imageGroups['mercedesvclass'].inside = imageGroups['toyotavipcommuter']?.inside || imageGroups['mercedesvclass'].inside || '';
  if (!imageGroups['mercedesvclass'].front) imageGroups['mercedesvclass'].front = imageGroups['mercedesvclass'].f3qv;
  if (!imageGroups['mercedesvclass'].side) imageGroups['mercedesvclass'].side = imageGroups['mercedesvclass'].f3qv;
}

// Dedicated Porsche 718 Cayman asset (so it uses real Cayman rather than sedan)
if (!imageGroups['porsche718cayman']?.f3qv) {
  imageGroups['porsche718cayman'] = {
    f3qv: 'https://ik.imagekit.io/8ey1bwidl/gorido/fleet/Porshe_718_Cayman.png',
    front: 'https://ik.imagekit.io/8ey1bwidl/gorido/fleet/Porshe_718_Cayman.png',
    side: 'https://ik.imagekit.io/8ey1bwidl/gorido/fleet/Porshe_718_Cayman.png',
    rear: 'https://ik.imagekit.io/8ey1bwidl/gorido/fleet/Porshe_718_Cayman.png',
    inside: imageGroups['mercedeseclass']?.inside || '',
  };
} else {
  imageGroups['porsche718cayman'].inside = imageGroups['mercedeseclass']?.inside || imageGroups['porsche718cayman'].inside || '';
  if (!imageGroups['porsche718cayman'].front) imageGroups['porsche718cayman'].front = imageGroups['porsche718cayman'].f3qv;
  if (!imageGroups['porsche718cayman'].side) imageGroups['porsche718cayman'].side = imageGroups['porsche718cayman'].f3qv;
}
imageGroups['porshe718cayman'] = imageGroups['porsche718cayman'];

// ─── Public API ───────────────────────────────────────────────────────────────
export const getCarViewImages = (car) => {
  if (!car) return {}

  const nameLower = (car.name || `${car.brand || ''} ${car.model || ''}`).toLowerCase();

  // Explicit priority for models that had wrong photos seeded in DB:
  if (nameLower.includes('fortuner') && imageGroups['toyotafortuner']) {
    return imageGroups['toyotafortuner'];
  }
  if (nameLower.includes('byd') && imageGroups['bydevsuv']) {
    return imageGroups['bydevsuv'];
  }
  if (nameLower.includes('camry') && imageGroups['toyotacamry']) {
    return imageGroups['toyotacamry'];
  }
  if (nameLower.includes('v class') || nameLower.includes('v-class') || nameLower.includes('vclass')) {
    if (imageGroups['mercedesvclass']) return imageGroups['mercedesvclass'];
  }

  // Prefer images uploaded directly via the owner dashboard
  const uploadedViews = car.images || {}
  if (Object.values(uploadedViews).some(Boolean)) return uploadedViews

  const brandNorm = normalize(car.brand || '');
  const modelNorm = normalize(car.model || '');
  const nameNorm  = normalize(car.name || '');
  const key       = normalize(`${car.brand || ''}${car.model || ''}`);
  const cleanNorm = normalize((car.name || car.model || '').replace(/\s*\([A-Z0-9]{3,4}\)/gi, ''));

  // 1. Direct key match
  if (imageGroups[key]) return imageGroups[key];
  if (imageGroups[cleanNorm]) return imageGroups[cleanNorm];
  if (imageGroups[nameNorm]) return imageGroups[nameNorm];
  if (imageGroups[modelNorm]) return imageGroups[modelNorm];

  // 2. Fuzzy match: substring containment on cleanNorm, key, or modelNorm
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

/**
 * Resolves the primary clean display image for any car object.
 * Priority:
 * 1. Verified genuine multi-view angle (f3qv -> front -> side) for known cars (Fortuner, BYD, Camry, V-Class)
 * 2. Explicit car.image (if not a known corrupted/mismatched seed asset)
 * 3. Matched perspective view
 * 4. Empty string fallback
 */
export const getCarDisplayImage = (car) => {
  if (!car) return ''

  const nameLower = (car.name || `${car.brand || ''} ${car.model || ''}`).toLowerCase();

  // Guard against corrupted seed/database images:
  // 1. Fortuner: must show genuine Fortuner SUV (never Corolla sedan)
  if (nameLower.includes('fortuner')) {
    const views = getCarViewImages(car);
    if (views?.f3qv || views?.front) return views.f3qv || views.front;
  }

  // 2. BYD EV: must show genuine BYD EV SUV (never Carnival van)
  if (nameLower.includes('byd')) {
    const views = getCarViewImages(car);
    if (views?.f3qv || views?.front) return views.f3qv || views.front;
  }

  // 3. Toyota Camry: must show genuine Camry (never Mercedes)
  if (nameLower.includes('camry')) {
    const views = getCarViewImages(car);
    if (views?.f3qv || views?.front) return views.f3qv || views.front;
  }

  // 4. Mercedes V-Class
  if (nameLower.includes('v class') || nameLower.includes('v-class') || nameLower.includes('vclass')) {
    const views = getCarViewImages(car);
    if (views?.f3qv || views?.front) return views.f3qv || views.front;
  }

  const views = getCarViewImages(car);
  if (views?.f3qv || views?.front) {
    return views.f3qv || views.front;
  }

  if (car.image && typeof car.image === 'string' && car.image.trim().length > 0) {
    const imgLower = car.image.toLowerCase();
    const isCorrupted =
      (nameLower.includes('fortuner') && (imgLower.includes('corolla') || imgLower.includes('533473359331'))) ||
      (nameLower.includes('byd') && (imgLower.includes('carnival') || imgLower.includes('563720223185')));
    if (!isCorrupted) {
      return car.image;
    }
  }

  return views?.side || views?.rear || '';
}

