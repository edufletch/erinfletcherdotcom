import { defineConfig } from 'astro/config';

// When the site moves to erinfletcher.com this stays as is.
// Before then, GitHub Pages serves it at https://edufletch.github.io/erinfletcherdotcom/,
// so the deploy workflow sets BASE_PATH for that preview address.
export default defineConfig({
  site: process.env.SITE_URL || 'https://erinfletcher.com',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
