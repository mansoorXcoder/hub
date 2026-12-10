import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { writeStaticPages } from './scripts/staticPages.js';

function staticPages() {
  let buildDirectory;
  return {
    name: 'hub-static-pages',
    apply: 'build',
    configResolved(config) {
      buildDirectory = resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      await writeStaticPages(buildDirectory);
    },
  };
}

export default defineConfig({
  plugins: [react(), staticPages()],
  base: process.env.NODE_ENV === 'production' ? '/hub/' : '/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets/dashboard',
    sourcemap: false,
  },
});
