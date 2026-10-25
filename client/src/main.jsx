import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import {AppProvider} from './context/AppContext.jsx'
import {MotionConfig} from 'motion/react'
import { initAnalytics } from './utils/analytics.js'
import SmoothScroll from './components/SmoothScroll.jsx'
import './utils/googleMapsLoader.js'

// Initialize tracking (GTM / GA4 / Clarity) non-blockingly
initAnalytics();

// Prevent browser from restoring scroll position halfway down the page on reload
if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
  window.history.scrollRestoration = 'manual';
}

// Ensure dark mode classes and local storage tokens are removed
try {
  localStorage.removeItem('gorido-theme');
  document.documentElement.classList.remove('dark');
  document.documentElement.removeAttribute('data-theme');
  document.documentElement.style.colorScheme = 'light';
} catch (e) {
  // ignore
}

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <AppProvider>
      <MotionConfig viewport={{once: true}}>
        <SmoothScroll>
          <App />
        </SmoothScroll>
      </MotionConfig>
    </AppProvider>
  </BrowserRouter>,
)

