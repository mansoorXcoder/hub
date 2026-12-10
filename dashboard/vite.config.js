import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages repository name is 'hub'
  // When running locally, Vite handles absolute or relative paths seamlessly
  base: process.env.NODE_ENV === 'production' ? '/hub/' : '/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets/dashboard',
    sourcemap: false
  }
});
