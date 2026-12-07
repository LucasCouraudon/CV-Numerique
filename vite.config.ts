import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

export default defineConfig({
  base: '/',
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        projets: fileURLToPath(new URL('./projets.html', import.meta.url)),
        parcours: fileURLToPath(new URL('./parcours.html', import.meta.url))
      }
    }
  }
});