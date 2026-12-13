// The home page exists in English (/), French (/fr/) and Japanese (/ja/).
// All three are built from the same component (src/components/Home.astro),
// with each English text next to its translations, so a change to one is
// hard to miss in the others. The "Earlier work" page works the same way
// (src/components/EarlierWork.astro). Everything else on the site (talks,
// blog, 404) is English only.

export type Lang = 'en' | 'fr' | 'ja';
export const LANGS: Lang[] = ['en', 'fr', 'ja'];

/** Home page URL for each language. */
export const HOME: Record<Lang, string> = { en: '/', fr: '/fr/', ja: '/ja/' };

/** The "Earlier work" page URL for each language. */
export const EARLIER: Record<Lang, string> = { en: '/earlier-work/', fr: '/fr/earlier-work/', ja: '/ja/earlier-work/' };

/** Each language's name, written in that language (for the language links). */
export const LANG_NAME: Record<Lang, string> = { en: 'English', fr: 'Français', ja: '日本語' };

/** Thomas's name in each language. In Japanese it is always ムラー　トマ
 * (family name first, full-width space), as Thomas asked. */
export const NAME: Record<Lang, string> = { en: 'Thomas Moulard', fr: 'Thomas Moulard', ja: 'ムラー\u3000トマ' };

/** Open Graph locale of each language. */
export const OG_LOCALE: Record<Lang, string> = { en: 'en_US', fr: 'fr_FR', ja: 'ja_JP' };

/** Language of the page at this URL. */
export const langOf = (url: URL): Lang => {
  for (const lang of ['fr', 'ja'] as const) {
    if (url.pathname === `/${lang}` || url.pathname.startsWith(`/${lang}/`)) return lang;
  }
  return 'en';
};

/** Picks the text for the page language: t(lang, 'English', 'Français', '日本語'). */
export const t = (lang: Lang, en: string, fr: string, ja: string) =>
  lang === 'fr' ? fr : lang === 'ja' ? ja : en;

const MONTHS: Record<'en' | 'fr', string[]> = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  fr: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'],
};

/** 'YYYY-MM' to "Jan 2026", "janv. 2026" or "2026年1月". */
export const month = (lang: Lang, ym: string) => {
  const [y, m] = ym.split('-').map(Number);
  return lang === 'ja' ? `${y}年${m}月` : `${MONTHS[lang][m - 1]} ${y}`;
};

/** Word for an end date that hasn't come yet. */
export const present = (lang: Lang) => t(lang, 'present', "aujourd'hui", '現在');

/** "Label: " with the page language's colon and spacing. */
export const colon = (lang: Lang) => t(lang, ': ', ' : ', '：');
