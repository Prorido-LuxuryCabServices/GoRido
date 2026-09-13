import cloudinaryAssets from './data/cloudinaryAssets.json';

const imageFiles = import.meta.glob('./CarImages/*.webp', {
  eager: true,
  import: 'default',
  query: '?url',
})

const normalize = (value = '') => value.toLowerCase().replace(/[^a-z0-9]/g, '')

const imageGroups = Object.entries(imageFiles).reduce((groups, [path, localFallback]) => {
  const fileNameWithExt = path.split('/').pop()
  const fileName = fileNameWithExt.replace(/\.webp$/i, '')
  const normalizedName = normalize(fileName)
  const matches = [
    ['f3qv', /(f3qv|f3vq)$/],
    ['front', /front(?:view)?$/],
    ['inside', /insideview\d*$/],
    ['side', /sideview\d*$/],
    ['rear', /(r3qv|r3vq)$/],
  ]
  const [view, suffix] = matches.find(([, pattern]) => pattern.test(normalizedName)) || []

  if (!view) return groups

  // Prefer Cloudinary CDN URL, fallback to local Vite asset
  const cdnUrl = cloudinaryAssets[`CarImages/${fileNameWithExt}`] || cloudinaryAssets[fileNameWithExt]
  const resolvedImage = cdnUrl || localFallback

  const carKey = normalizedName.replace(suffix, '')
  groups[carKey] = { ...groups[carKey], [view]: resolvedImage }
  return groups
}, {})

export const getCarViewImages = (car) => {
  if (!car) return {}
  const uploadedViews = car.images || {}

  if (Object.values(uploadedViews).some(Boolean)) return uploadedViews

  const brandNorm = normalize(car.brand || '')
  const modelNorm = normalize(car.model || '')
  const key = normalize(`${car.brand || ''}${car.model || ''}`)

  if (imageGroups[key]) return imageGroups[key]

  // Secondary match: check if any group key contains brand and model or vice-versa
  const foundKey = Object.keys(imageGroups).find(k => {
    if (key && (k.includes(key) || key.includes(k))) return true
    if (modelNorm && (k.includes(modelNorm) || modelNorm.includes(k))) return true
    if (brandNorm && modelNorm && k.includes(brandNorm) && k.includes(modelNorm)) return true
    return false
  })

  if (foundKey) return imageGroups[foundKey]

  return {}
}
