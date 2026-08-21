const imageFiles = import.meta.glob('./CarImages/*.webp', {
  eager: true,
  import: 'default',
  query: '?url',
})

const normalize = (value = '') => value.toLowerCase().replace(/[^a-z0-9]/g, '')

const imageGroups = Object.entries(imageFiles).reduce((groups, [path, image]) => {
  const fileName = path.split('/').pop().replace(/\.webp$/i, '')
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

  const carKey = normalizedName.replace(suffix, '')
  groups[carKey] = { ...groups[carKey], [view]: image }
  return groups
}, {})

export const getCarViewImages = (car) => {
  const uploadedViews = car.images || {}

  if (Object.values(uploadedViews).some(Boolean)) return uploadedViews

  return imageGroups[normalize(`${car.brand}${car.model}`)] || {}
}
