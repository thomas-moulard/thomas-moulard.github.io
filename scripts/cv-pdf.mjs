// Prints the built home page (dist/index.html) to dist/cv.pdf with the
// print stylesheet, so the CV PDF always matches the site.
// Run after `npm run build` with `npm run cv`.
//
// Set CHROMIUM_PATH to use an already installed Chromium instead of the one
// Playwright downloads (`npx playwright install chromium`).
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { chromium } from 'playwright';

const DIST = new URL('../dist/', import.meta.url).pathname;
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp',
  '.woff2': 'font/woff2', '.woff': 'font/woff',
};

const server = createServer(async (req, res) => {
  let path = join(DIST, decodeURIComponent(new URL(req.url, 'http://x').pathname));
  try {
    if ((await stat(path)).isDirectory()) path = join(path, 'index.html');
    res.writeHead(200, { 'content-type': TYPES[extname(path)] ?? 'application/octet-stream' });
    res.end(await readFile(path));
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const base = `http://127.0.0.1:${server.address().port}`;

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const context = await browser.newContext({ colorScheme: 'light' });
// Only the site's own files: no analytics, no YouTube.
await context.route((url) => !url.href.startsWith(base), (route) => route.abort());
const page = await context.newPage();
await page.goto(base + '/', { waitUntil: 'load' });
await page.evaluate(() => document.fonts.ready);
await page.pdf({
  path: join(DIST, 'cv.pdf'),
  format: 'Letter',
  margin: { top: '0.6in', bottom: '0.6in', left: '0.6in', right: '0.6in' },
  printBackground: false,
});
await browser.close();
server.close();
console.log('wrote dist/cv.pdf');
