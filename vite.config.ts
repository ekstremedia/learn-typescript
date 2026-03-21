/// <reference types="vitest" />
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  optimizeDeps: {
    exclude: ['esbuild-wasm'],
  },
  test: {
    environment: 'jsdom',
  },
});
