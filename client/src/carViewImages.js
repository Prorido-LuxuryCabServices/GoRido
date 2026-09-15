import cloudinaryAssets from './data/cloudinaryAssets.json';

const imageFiles = import.meta.glob('./CarImages/*.webp', {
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
  const fileName        = fileNameWithExt.replace(/\.webp$/i, '')
  const normalizedName  = normalize(fileName)

  const hit = VIEW_PATTERNS.find(([, pattern]) => pattern.test(normalizedName))
  if (!hit) return groups

  const [view, suffix] = hit

  // Prefer Cloudinary CDN URL, fallback to local Vite asset
  const cdnUrl         = cloudinaryAssets[`CarImages/${fileNameWithExt}`] || cloudinaryAssets[fileNameWithExt]
  const resolvedImage  = cdnUrl || localFallback

  const carKey = normalizedName.replace(suffix, '')
  groups[carKey] = { ...groups[carKey], [view]: resolvedImage }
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
  mercedeseqss:           'bmwi7ev',
  mgcyberster:            'bydevsuv',

  // SUVs
  bmwx7:                  'bmwx5',

  // Vans
  mercedesvclass:         'toyotavipcommuter',
  mgm9:                   'toyotavipcommuter',

  // Sports
  porshe718cayman:        'mercedeseclass',
}

for (const [alias, source] of Object.entries(MANUAL_ALIASES)) {
  if (!imageGroups[alias] && imageGroups[source]) {
    imageGroups[alias] = imageGroups[source]
  }
}

// ─── Public API ───────────────────────────────────────────────────────────────
export const getCarViewImages = (car) => {
  if (!car) return {}

  // Prefer images uploaded directly via the owner dashboard
  const uploadedViews = car.images || {}
  if (Object.values(uploadedViews).some(Boolean)) return uploadedViews

  const brandNorm = normalize(car.brand || '')
  const modelNorm = normalize(car.model || '')
  const key       = normalize(`${car.brand || ''}${car.model || ''}`)

  // 1. Direct key match
  if (imageGroups[key]) return imageGroups[key]

  // 2. Fuzzy match: substring containment on brand+model composite or model alone
  const foundKey = Object.keys(imageGroups).find(k => {
    if (key      && (k.includes(key)       || key.includes(k)))       return true
    if (modelNorm && (k.includes(modelNorm) || modelNorm.includes(k))) return true
    if (brandNorm && modelNorm && k.includes(brandNorm) && k.includes(modelNorm)) return true
    return false
  })

  if (foundKey) return imageGroups[foundKey]

  return {}
}

/**
 * Resolves the primary clean display image for any car object.
 * Priority:
 * 1. Explicit car.image (clean cut-out photo from database/seed)
 * 2. Uploaded / matched perspective view (f3qv -> front -> side -> rear)
 * 3. Empty string fallback
 */
export const getCarDisplayImage = (car) => {
  if (!car) return ''
  if (car.image && typeof car.image === 'string' && car.image.trim().length > 0) {
    return car.image
  }
  const views = getCarViewImages(car)
  return views?.f3qv || views?.front || views?.side || views?.rear || ''
}

