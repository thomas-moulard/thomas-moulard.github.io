// When each page's content last changed, from git history. Used for the
// sitemap's <lastmod> and the home page's structured data (dateModified), so
// search engines can tell when a page was really updated.
//
// Needs the full git history: the workflows check out with fetch-depth: 0.
// Without git (or in a shallow clone) the date is left out rather than guessed.
import { execFileSync } from 'node:child_process';

/** Source files whose edits change each page's content. */
export const PAGE_SOURCES = {
  home: ['src/components/Home.astro', 'src/data/timeline.ts', 'src/data/featured-papers.ts'],
  talks: ['src/pages/talks.astro', 'src/data/talks.ts'],
  earlier: ['src/components/EarlierWork.astro'],
};

const cache = new Map();

/** ISO date of the last commit that touched any of these files, or undefined. */
export function lastModified(files) {
  const key = files.join('\n');
  if (!cache.has(key)) {
    let date;
    try {
      const shallow = execFileSync('git', ['rev-parse', '--is-shallow-repository'], { encoding: 'utf8' }).trim();
      if (shallow === 'false') {
        date = execFileSync('git', ['log', '-1', '--format=%cI', '--', ...files], { encoding: 'utf8' }).trim() || undefined;
      }
    } catch {
      date = undefined;
    }
    cache.set(key, date);
  }
  return cache.get(key);
}

/** Last-modified date of the page at this path ('/', '/fr/', '/talks/'...). */
export function pageLastModified(pathname) {
  if (pathname === '/' || pathname === '/fr/' || pathname === '/ja/') return lastModified(PAGE_SOURCES.home);
  if (/^\/((fr|ja)\/)?earlier-work\/$/.test(pathname)) return lastModified(PAGE_SOURCES.earlier);
  if (pathname === '/talks/') return lastModified(PAGE_SOURCES.talks);
  return undefined;
}
