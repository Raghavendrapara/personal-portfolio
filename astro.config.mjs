// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Change `site` once the custom domain is live; it feeds canonical URLs, the sitemap and RSS.
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://personal-portfolio.vercel.app',
  integrations: [sitemap()],
  trailingSlash: 'ignore',
});
