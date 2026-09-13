import cloudinaryAssets from '../data/cloudinaryAssets.json';

/**
 * Resolves a local path (e.g. '/videos/hero_background.mp4' or 'hero_background.mp4')
 * to its Cloudinary CDN URL if uploaded, or returns the original path.
 * 
 * @param {string} path - Local asset path or filename
 * @param {string} [fallback] - Optional fallback URL
 * @returns {string} The live Cloudinary URL or original path
 */
export const getCloudinaryUrl = (path, fallback = null) => {
  if (!path) return fallback || '';
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  return cloudinaryAssets[path] || fallback || path;
};

export default cloudinaryAssets;
