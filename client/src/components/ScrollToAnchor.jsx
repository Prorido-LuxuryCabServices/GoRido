import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * ScrollToAnchor
 * Automatically scrolls smoothly to a target section when a URL hash is present (e.g. /services#luxury-fleet).
 * If no hash is present on route transition, it resets scroll position to the top of the page.
 */
const ScrollToAnchor = () => {
  const { pathname, hash } = useLocation();
  const lastScrolledHash = useRef('');

  useEffect(() => {
    // If the hash is '#hero' or '#booking-widget' on the homepage, clean it up and start from top
    if (hash === '#hero' || hash === '#booking-widget') {
      try {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      } catch (_) {}
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
      if (window.lenis) {
        window.lenis.scrollTo(0, { immediate: true });
      }
      return;
    }

    if (hash) {
      let targetId = hash.replace(/^#/, '');
      try {
        targetId = decodeURIComponent(targetId);
      } catch (_) {
        // Malformed hash (stray % not part of a valid escape) — fall back to the raw value
      }
      let attempts = 0;
      const maxAttempts = 25; // Poll up to 2.5s to account for framer-motion / dynamic renders

      const tryScroll = () => {
        const element =
          document.getElementById(targetId) ||
          document.querySelector(`[id="${CSS.escape ? CSS.escape(targetId) : targetId}"]`) ||
          document.querySelector(`[data-section="${targetId}"]`) ||
          document.querySelector(`[name="${targetId}"]`);

        if (element) {
          // Compute element top position with sticky navbar compensation
          const navbarHeight = 84;
          if (window.lenis) {
            window.lenis.scrollTo(element, { offset: -navbarHeight });
          } else {
            const elementRect = element.getBoundingClientRect();
            const targetY = elementRect.top + window.pageYOffset - navbarHeight;
            window.scrollTo({
              top: Math.max(0, targetY),
              behavior: 'smooth',
            });
          }
          lastScrolledHash.current = hash;
          return true;
        }
        return false;
      };

      // Try immediately
      if (!tryScroll()) {
        const timer = setInterval(() => {
          attempts += 1;
          if (tryScroll() || attempts >= maxAttempts) {
            clearInterval(timer);
          }
        }, 100);

        return () => clearInterval(timer);
      }
    } else {
      // Clean page transition with no hash: scroll instantly to top
      if (window.lenis) {
        window.lenis.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: 'instant',
        });
      }
      lastScrolledHash.current = '';
    }
  }, [pathname, hash]);

  return null;
};

export default ScrollToAnchor;
