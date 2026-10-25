/**
 * googleMapsLoader.js
 * On-demand, lazy-loading utility for Google Maps Places API.
 * Prevents Google Maps from blocking the main thread during initial page load,
 * boosting mobile Lighthouse performance while guaranteeing instant autocomplete
 * on user interaction or input focus.
 */

let loadPromise = null;

export const loadGoogleMaps = () => {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Window is not defined'));
  }

  // Already loaded and ready
  if (window.google?.maps?.places) {
    return Promise.resolve(window.google.maps);
  }

  // Return ongoing loading promise
  if (loadPromise) {
    return loadPromise;
  }

  loadPromise = new Promise((resolve, reject) => {
    // Check if script element already exists
    const existing = document.getElementById('gorido-google-maps');
    if (existing) {
      if (window.google?.maps?.places) {
        return resolve(window.google.maps);
      }
      existing.addEventListener('load', () => resolve(window.google.maps), { once: true });
      existing.addEventListener('error', (err) => reject(err), { once: true });
      return;
    }

    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
    if (!apiKey) {
      console.warn('Google Maps API key missing (VITE_GOOGLE_MAPS_API_KEY)');
      return resolve(null);
    }

    const script = document.createElement('script');
    script.id = 'gorido-google-maps';
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
    script.async = true;
    script.defer = true;

    script.onload = () => {
      resolve(window.google.maps);
    };

    script.onerror = (err) => {
      loadPromise = null;
      console.warn('Failed to load Google Maps Places script:', err);
      reject(err);
    };

    document.head.appendChild(script);
  });

  return loadPromise;
};

// Self-register passive interaction listeners to prewarm Google Maps when user interacts
if (typeof window !== 'undefined') {
  const triggerPassiveLoad = () => {
    loadGoogleMaps().catch(() => {});
    window.removeEventListener('scroll', triggerPassiveLoad);
    window.removeEventListener('touchstart', triggerPassiveLoad);
    window.removeEventListener('click', triggerPassiveLoad);
    window.removeEventListener('keydown', triggerPassiveLoad);
    window.removeEventListener('focusin', triggerPassiveLoad);
  };

  window.addEventListener('scroll', triggerPassiveLoad, { passive: true, once: true });
  window.addEventListener('touchstart', triggerPassiveLoad, { passive: true, once: true });
  window.addEventListener('click', triggerPassiveLoad, { passive: true, once: true });
  window.addEventListener('keydown', triggerPassiveLoad, { passive: true, once: true });
  window.addEventListener('focusin', triggerPassiveLoad, { passive: true, once: true });

  // Fallback to idle callback after 3.5 seconds to guarantee availability
  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(() => loadGoogleMaps().catch(() => {}), { timeout: 3500 });
  } else {
    setTimeout(() => loadGoogleMaps().catch(() => {}), 3500);
  }
}
