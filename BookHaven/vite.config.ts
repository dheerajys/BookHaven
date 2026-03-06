/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

// https://vitejs.dev/config/
export default defineConfig({
  resolve: {
    alias: {
      api: path.resolve(__dirname, 'src/api'),
      pages: path.resolve(__dirname, 'src/pages'),
      constants: path.resolve(__dirname, 'src/constants'),
      store: path.resolve(__dirname, 'src/store'),
      utils: path.resolve(__dirname, 'src/utils'),
      components: path.resolve(__dirname, 'src/components'),
      theme: path.resolve(__dirname, 'src/theme'),
      server: path.resolve(__dirname, 'src/server'),
    },
  },
  plugins: [react()],
  build: {
    manifest: true,
    rollupOptions: {
      output: {
        inlineDynamicImports: false,
        manualChunks: {
          vendor: [
            'react',
            'react-dom',
            'react-router-dom',
            'react-redux',
            '@reduxjs/toolkit',
          ],
          ui: [
            '@mui/material',
            '@mui/icons-material',
            '@emotion/react',
            '@emotion/styled',
          ],
          formik: ['formik'],
        }
      },
    },
    modulePreload: false,
  },
  server: {
    hmr: {
      protocol: "ws",
    }
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './tests/setup.ts',
    include: ['src/**/*.{test,spec}.?(c|m)[jt]s?(x)'],
    coverage: {
      include: ['src/**'],
      exclude: ['**/index.ts', '**/types.ts'],
      all: true,
      reporter: ['json', 'lcov', 'text', 'clover', 'cobertura', 'html'],
    },
    deps: {
      inline: [
        'pvs-design-system',
      ]
    }
  },
  publicDir: 'src/assets/'
})
