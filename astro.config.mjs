// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://moulard.net',
  // Keep source whitespace so inline tags like <strong> keep their spaces.
  compressHTML: false,
  // The stylesheet is small (~15 KB): inline it so the first paint doesn't
  // wait for a separate CSS request.
  build: { inlineStylesheets: 'always' },
  integrations: [
    // The home page also exists in French (/fr/) and Japanese (/ja/), see
    // src/i18n.ts: list all versions with hreflang links in the sitemap.
    sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', fr: 'fr', ja: 'ja' } } }),
  ],
  // Video and slide thumbnails are downloaded at build time and served from
  // this site (src/components/ClickToLoad.astro).
  image: { domains: ['i.ytimg.com', 'i.vimeocdn.com', 'cdn.slidesharecdn.com'] },
});
