import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
  server: {
    // Forward all /api requests from the React dev server to Express
    proxy: {
      '/api': 'http://localhost:3000',
    },
  },
  test: {
    // A fake browser environment for testing React components
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
  },
})
