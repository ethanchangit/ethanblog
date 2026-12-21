// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

// ethanchang.io is a one-page business card. Static files only; public/_worker.js
// redirects cn. and www. to ethanchang.io and every old URL to the home page.
export default defineConfig({
  site: 'https://ethanchang.io',
  output: 'static',
  build: { format: 'file' },
  vite: { plugins: [tailwindcss()] },
});
