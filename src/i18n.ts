// The home page exists in English (/) and French (/fr/). Both are built from
// the same component (src/components/Home.astro), with each English text next
// to its French text, so a change to one is hard to miss in the other.
// Everything else on the site (blog, 404) is English only.

export type Lang = 'en' | 'fr';

/** Home page URL for each language. */
export const HOME: Record<Lang, string> = { en: '/', fr: '/fr/' };

/** Language of the page at this URL. */
export const langOf = (url: URL): Lang =>
  url.pathname === '/fr' || url.pathname.startsWith('/fr/') ? 'fr' : 'en';

/** Picks the text for the page language: t(lang, 'English', 'Français'). */
export const t = (lang: Lang, en: string, fr: string) => (lang === 'fr' ? fr : en);

const MONTHS: Record<Lang, string[]> = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  fr: ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'],
};

/** 'YYYY-MM' to "Jan 2026" or "janv. 2026". */
export const month = (lang: Lang, ym: string) => {
  const [y, m] = ym.split('-').map(Number);
  return `${MONTHS[lang][m - 1]} ${y}`;
};

/** Word for an end date that hasn't come yet. */
export const present = (lang: Lang) => t(lang, 'present', "aujourd'hui");
