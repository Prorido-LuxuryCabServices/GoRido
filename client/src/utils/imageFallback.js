// onError handler for <img>: swap a broken image to `fallback` once. If the fallback is broken too
// (or was already the image), hide the image so its container's background shows. Re-setting the
// same src on every error re-requests the image in an endless loop.
export function fallbackOnce(fallback) {
  return (e) => {
    const img = e.currentTarget;
    if (img.dataset.fallback === 'tried' || img.src === fallback) {
      img.style.visibility = 'hidden';
      return;
    }
    img.dataset.fallback = 'tried';
    img.src = fallback;
  };
}
