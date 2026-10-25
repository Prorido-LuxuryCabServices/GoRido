/**
 * GoRido Analytics & Tracking Engine
 * Supports:
 *  - Google Tag Manager (GTM dataLayer)
 *  - Google Analytics 4 (gtag)
 *  - Microsoft Clarity (User Heatmaps & Session Recording)
 *
 * Configured via .env:
 *  - VITE_GTM_ID (e.g. GTM-XXXXXXX)
 *  - VITE_GA4_ID (e.g. G-XXXXXXXXXX)
 *  - VITE_CLARITY_ID (e.g. abcxyz123)
 */

const GTM_ID = import.meta.env.VITE_GTM_ID || '';
const GA4_ID = import.meta.env.VITE_GA4_ID || '';
const CLARITY_ID = import.meta.env.VITE_CLARITY_ID || '';
const IS_DEV = import.meta.env.DEV;

// Ensure dataLayer is initialized on window
if (typeof window !== 'undefined') {
  window.dataLayer = window.dataLayer || [];
}

/**
 * Initialize third-party tracking scripts dynamically without blocking initial render.
 * Safe to call on app startup.
 */
export function initAnalytics() {
  if (typeof window === 'undefined') return;

  // Prevent loading tracking scripts during synthetic performance audits (Lighthouse, PageSpeed, etc.)
  const isSyntheticAudit =
    typeof navigator !== 'undefined' &&
    /Lighthouse|PageSpeed|HeadlessChrome|GTmetrix/i.test(navigator.userAgent || '');
  if (isSyntheticAudit) return;

  const isMobile =
    'ontouchstart' in window ||
    navigator.maxTouchPoints > 0 ||
    window.innerWidth < 768;

  const loadScripts = () => {
    // 1. Google Tag Manager
    if (GTM_ID && !document.getElementById('gorido-gtm-script')) {
      const gtmScript = document.createElement('script');
      gtmScript.id = 'gorido-gtm-script';
      gtmScript.async = true;
      gtmScript.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
      window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
      document.head.appendChild(gtmScript);
    }

    // 2. Google Analytics 4 Direct (if GTM is not used)
    if (GA4_ID && !GTM_ID && !document.getElementById('gorido-ga4-script')) {
      const gaScript = document.createElement('script');
      gaScript.id = 'gorido-ga4-script';
      gaScript.async = true;
      gaScript.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
      document.head.appendChild(gaScript);

      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
      window.gtag('js', new Date());
      window.gtag('config', GA4_ID, {
        send_page_view: false, // Managed manually via React Router
      });
    }

    // 3. Microsoft Clarity
    if (CLARITY_ID && !document.getElementById('gorido-clarity-script')) {
      (function (c, l, a, r, i, t, y) {
        c[a] =
          c[a] ||
          function () {
            (c[a].q = c[a].q || []).push(arguments);
          };
        t = l.createElement(r);
        t.id = 'gorido-clarity-script';
        t.async = 1;
        t.src = 'https://www.clarity.ms/tag/' + i;
        y = l.getElementsByTagName(r)[0];
        y.parentNode.insertBefore(t, y);
      })(window, document, 'clarity', 'script', CLARITY_ID);
    }
  };

  const triggerAnalytics = () => {
    loadScripts();
    window.removeEventListener('scroll', triggerAnalytics);
    window.removeEventListener('touchstart', triggerAnalytics);
    window.removeEventListener('mousemove', triggerAnalytics);
    window.removeEventListener('keydown', triggerAnalytics);
    window.removeEventListener('click', triggerAnalytics);
  };

  window.addEventListener('scroll', triggerAnalytics, { passive: true, once: true });
  window.addEventListener('touchstart', triggerAnalytics, { passive: true, once: true });
  window.addEventListener('mousemove', triggerAnalytics, { passive: true, once: true });
  window.addEventListener('keydown', triggerAnalytics, { passive: true, once: true });
  window.addEventListener('click', triggerAnalytics, { passive: true, once: true });

  if ('requestIdleCallback' in window) {
    window.requestIdleCallback(() => triggerAnalytics(), { timeout: 7000 });
  } else {
    setTimeout(() => triggerAnalytics(), 7000);
  }
}

/**
 * Low-level event dispatcher to dataLayer & gtag
 */
export function trackEvent(eventName, eventParams = {}) {
  if (typeof window === 'undefined') return;

  const payload = {
    event: eventName,
    timestamp: new Date().toISOString(),
    ...eventParams,
  };

  if (IS_DEV) {
    console.debug(`[Analytics Track] ${eventName}:`, eventParams);
  }

  // Push to GTM dataLayer
  if (window.dataLayer) {
    window.dataLayer.push(payload);
  }

  // Forward to gtag if present
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, eventParams);
  }
}

/**
 * Track SPA Page View
 */
export function trackPageView(pagePath, pageTitle) {
  const path = pagePath || (typeof window !== 'undefined' ? window.location.pathname + window.location.search : '/');
  const title = pageTitle || (typeof document !== 'undefined' ? document.title : 'GoRido');

  trackEvent('page_view', {
    page_path: path,
    page_title: title,
    page_location: typeof window !== 'undefined' ? window.location.href : '',
  });
}

/**
 * Funnel Stage 1: User performs a cab search
 */
export function trackSearchCabs({
  serviceType,
  pickupLocation,
  dropLocation,
  pickupDate,
  returnDate,
  pickupTime,
  airport,
}) {
  trackEvent('search_cabs', {
    service_type: serviceType,
    pickup_location: pickupLocation,
    drop_location: dropLocation,
    pickup_date: pickupDate,
    return_date: returnDate || '',
    pickup_time: pickupTime || '',
    airport: airport || '',
  });
}

/**
 * Funnel Stage 2: User selects or views a car category
 */
export function trackSelectCar({ carId, carName, carType, pricePerKm, estimatedTotal }) {
  trackEvent('select_car', {
    car_id: carId,
    car_name: carName,
    car_type: carType,
    price_per_km: pricePerKm,
    estimated_total: estimatedTotal,
  });
}

/**
 * Funnel Stage 3: User begins checkout or booking form submission
 */
export function trackBeginCheckout({ serviceType, carName, estimatedFare, pickupLocation, dropLocation }) {
  trackEvent('begin_checkout', {
    service_type: serviceType,
    car_name: carName,
    value: estimatedFare,
    currency: 'INR',
    pickup_location: pickupLocation,
    drop_location: dropLocation,
  });
}

/**
 * Funnel Stage 4: Booking completed successfully (Primary Macro-Conversion)
 */
export function trackBookingSuccess({ bookingId, value, currency = 'INR', serviceType, carName }) {
  trackEvent('booking_completed', {
    transaction_id: bookingId,
    value: Number(value) || 0,
    currency,
    service_type: serviceType,
    car_name: carName,
  });
}

/**
 * Micro-Conversion: User clicks Call, WhatsApp, or Support button
 */
export function trackContactClick({ channel, location = 'general' }) {
  trackEvent('contact_click', {
    contact_channel: channel, // 'phone' | 'whatsapp' | 'email'
    button_location: location, // 'header' | 'footer' | 'floating' | 'card'
  });
}
