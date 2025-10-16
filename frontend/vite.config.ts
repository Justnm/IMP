import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';

export default defineConfig({
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://api:8000',
        changeOrigin: true,
      },
      '/sanctum': {
        target: 'http://api:8000',
        changeOrigin: true,
      },
    },
  },
  plugins: [react()],
});
