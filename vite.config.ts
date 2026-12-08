import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        projets: resolve(__dirname, 'projets.html'),
        parcours: resolve(__dirname, 'parcours.html'),
        cv: resolve(__dirname, 'cv.html'),
      },
    },
  },
});