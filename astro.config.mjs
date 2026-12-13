// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://moulard.net',
  // Keep source whitespace so inline tags like <strong> keep their spaces.
  compressHTML: false,
  integrations: [sitemap()],
  // Video and slide thumbnails are downloaded at build time and served from
  // this site (src/components/ClickToLoad.astro).
  image: { domains: ['i.ytimg.com', 'i.vimeocdn.com', 'cdn.slidesharecdn.com'] },
});
