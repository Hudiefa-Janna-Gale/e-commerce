import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// During local `npm run dev`, proxy API calls to the Spring Boot backend.
// In Docker, nginx handles the /api proxy instead (see nginx.conf).
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
})
