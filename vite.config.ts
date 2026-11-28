import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // GitHub Pages project site: https://nuclearfessel.github.io/simple-ds/
  base: '/simple-ds/',
  plugins: [react()],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
})
