import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      manifest: {
        short_name: 'Fertilization',
        name: 'Smart Fertilization',
        icons: [
          {
            src: '/plantimg.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: '/plantimg.png',
            sizes: '512x512',
            type: 'image/png',
          },
        ],
        start_url: '/',
        display: 'standalone',
        background_color: '#FAFAF8',
        theme_color: '#4CAF50',
      },
    }),
  ],
});