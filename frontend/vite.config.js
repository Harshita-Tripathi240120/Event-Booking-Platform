import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: 'http://localhost:5001',
        changeOrigin: true,
        secure: false,
        // Increase the timeout to prevent ECONNABORTED on slow uploads
        timeout: 60000, 
        proxyTimeout: 60000,
      },
      '/uploads': {
        target: 'http://localhost:5001',
        changeOrigin: true,
      }
    },
  },
});