import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import {AppProvider} from './context/AppContext.jsx'
import {MotionConfig} from 'motion/react'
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
        <App />
      </MotionConfig>
    </AppProvider>
  </BrowserRouter>,
)

