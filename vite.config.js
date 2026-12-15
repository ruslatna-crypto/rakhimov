import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: false
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks(id) {
          const normalized = id.replace(/\\/g, '/');
          if (normalized.includes('/node_modules/')) {
            if (
              normalized.includes('/node_modules/react/') ||
              normalized.includes('/node_modules/react-dom/') ||
              normalized.includes('/node_modules/react-router-dom/') ||
              normalized.includes('/node_modules/react-router/') ||
              normalized.includes('/node_modules/scheduler/')
            ) {
              return 'vendor-react';
            }
            if (normalized.includes('/node_modules/lucide-react/')) {
              return 'vendor-icons';
            }
          }
          if (
            normalized.includes('/src/data/articles.json') ||
            normalized.includes('/src/data/articles/')
          ) {
            return 'data-articles';
          }
          if (normalized.includes('/src/data/conferences/')) {
            return 'data-conferences';
          }
          if (
            normalized.includes('/src/data/patents.json') ||
            normalized.includes('/src/data/akts.json') ||
            normalized.includes('/src/data/books.json') ||
            normalized.includes('/src/data/developments.json')
          ) {
            return 'data-registry';
          }
        }
      }
    }
  }
});
