import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true
      }
    }
  },
  build: {
    target: 'esnext',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react-router-dom') || id.includes('react-dom') || id.includes('react/')) {
              return 'vendor-react';
            }
            if (id.includes('lucide-react')) {
              return 'vendor-icons';
            }
            if (id.includes('motion')) {
              return 'vendor-motion';
            }
            if (id.includes('three')) {
              return 'vendor-three';
            }
            if (id.includes('gsap') || id.includes('lenis')) {
              return 'vendor-animations';
            }
            if (id.includes('axios') || id.includes('react-hot-toast')) {
              return 'vendor-utils';
            }
          }
          if (id.includes('/data/airportsData') || id.includes('\\data\\airportsData')) {
            return 'data-airports';
          }
          if (id.includes('/data/citiesData') || id.includes('\\data\\citiesData')) {
            return 'data-cities';
          }
          if (id.includes('/data/cloudinaryAssets') || id.includes('\\data\\cloudinaryAssets')) {
            return 'data-cloudinary';
          }
        }
      }
    },
    chunkSizeWarningLimit: 1000
  }
})
