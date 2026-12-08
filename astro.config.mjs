// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Change `site` once the custom domain is live; it feeds canonical URLs, the sitemap and RSS.
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://personal-portfolio.vercel.app',
  // GitHub Pages serves project sites under /<repo>/; the Pages workflow sets BASE_PATH.
  base: process.env.BASE_PATH ?? '/',
  integrations: [sitemap()],
  trailingSlash: 'ignore',
});
