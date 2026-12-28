import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  build: { rollupOptions: { input: [fileURLToPath(new URL('./index.html', import.meta.url)),
    fileURLToPath(new URL('./about/index.html', import.meta.url)),
    fileURLToPath(new URL('./leadership/index.html', import.meta.url)),
    fileURLToPath(new URL('./our-work/index.html', import.meta.url)),
    fileURLToPath(new URL('./research/index.html', import.meta.url)),
    fileURLToPath(new URL('./research-and-projects/index.html', import.meta.url)),
    fileURLToPath(new URL('./insights/index.html', import.meta.url)),
    fileURLToPath(new URL('./learning-and-opportunities/index.html', import.meta.url)),
    fileURLToPath(new URL('./partner/index.html', import.meta.url)),
    fileURLToPath(new URL('./contact/index.html', import.meta.url)),
    fileURLToPath(new URL('./privacy-notice/index.html', import.meta.url))] } },
  plugins: [react()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
});
