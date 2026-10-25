import React, { useEffect } from 'react';
import Lenis from 'lenis';

/**
 * SmoothScroll
 * Integrates Lenis smooth scrolling for jitter-free 60-120 FPS inertial scrolling.
 * Automatically respects accessibility preferences (prefers-reduced-motion) and
 * keeps native touch response on mobile devices for zero input delay.
 */
const SmoothScroll = ({ children }) => {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    // Respect user reduced-motion preference
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    // Bypass Lenis on mobile devices & touch screens to allow 100% native hardware momentum scrolling
    // This prevents continuous requestAnimationFrame CPU loops on mobile, dramatically cutting TBT and boosting Lighthouse.
    const isTouch =
      'ontouchstart' in window ||
      navigator.maxTouchPoints > 0 ||
      (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) ||
      window.innerWidth < 768;

    if (isTouch) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.0,
    });

    window.lenis = lenis;

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      delete window.lenis;
    };
  }, []);

  return <>{children}</>;
};

export default SmoothScroll;
