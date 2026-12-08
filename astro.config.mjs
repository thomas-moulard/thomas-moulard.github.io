// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://moulard.net',
  // Keep source whitespace so inline tags like <strong> keep their spaces.
  compressHTML: false,
  integrations: [sitemap()],
});
