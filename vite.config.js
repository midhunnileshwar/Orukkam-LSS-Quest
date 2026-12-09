import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { randomBytes } from 'crypto';

const release = process.env.GITHUB_SHA || randomBytes(20).toString('hex');

// https://vitejs.dev/config/
export default defineConfig(({ command }) => ({
  define: { __ORUKKAM_RELEASE__: JSON.stringify(release) },
  plugins: [react(), {
    name: 'orukkam-release',
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'release.json', source: JSON.stringify({ release }) });
    },
  }],
  base: command === 'serve' ? '/' : './',
  build: {
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-motion': ['framer-motion'],
          'vendor-firebase': ['firebase/app', 'firebase/auth', 'firebase/firestore'],
        },
      },
    },
  },
  server: {
    port: 5173,
    host: '0.0.0.0',
    headers: {
      'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
      'Cross-Origin-Embedder-Policy': 'unsafe-none',
    },
  },
  preview: {
    port: 5173,
    host: '0.0.0.0',
    headers: {
      'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
      'Cross-Origin-Embedder-Policy': 'unsafe-none',
    },
  },
}));
