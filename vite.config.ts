import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    // Forward all /api requests from the React dev server to Express
    proxy: {
      '/api': 'http://localhost:3000',
    },
  },
})
