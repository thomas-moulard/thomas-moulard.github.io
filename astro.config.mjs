// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://moulard.net',
  // Keep source whitespace so inline tags like <strong> keep their spaces.
  compressHTML: false,
  integrations: [
    // The home page also exists in French at /fr/ (src/i18n.ts): list both
    // versions with hreflang links in the sitemap.
    sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', fr: 'fr' } } }),
  ],
  // Video and slide thumbnails are downloaded at build time and served from
  // this site (src/components/ClickToLoad.astro).
  image: { domains: ['i.ytimg.com', 'i.vimeocdn.com', 'cdn.slidesharecdn.com'] },
});
