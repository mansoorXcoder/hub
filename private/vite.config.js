import { resolve } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { writeStaticPages } from './scripts/staticPages.js';

function staticPages() {
  let buildDirectory, base;
  return {
    name: 'hub-static-pages',
    apply: 'build',
    configResolved(config) {
      base = config.base;
      buildDirectory = resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      await writeStaticPages(buildDirectory, base);
    },
  };
}

export default defineConfig({
  server: { fs: { allow: ['.', '../assets'] } },
  plugins: [react(), staticPages()],
  base: process.env.NODE_ENV === 'production' ? '/hub/' : '/',
  build: {
    outDir: 'dist',
    assetsDir: 'private/bundles',
    rollupOptions: {
      input: { index: resolve('index.html'), legacy: resolve('src/legacy.js') },
      output: {
        entryFileNames: chunk => chunk.name === 'legacy' ? 'private/bundles/legacy.js' : 'private/bundles/[name]-[hash].js',
        // Branch-based Pages already serves these files. Reuse their paths in dist.
        assetFileNames({ originalFileNames }) {
          const source = originalFileNames[0];
          if (source?.startsWith('src/assets/')) return 'private/' + source;
          if (source?.startsWith('../assets/')) return source.slice(3);
          return 'private/bundles/[name]-[hash][extname]';
        },
      },
    },
    sourcemap: false,
  },
});
