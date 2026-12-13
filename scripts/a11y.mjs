// Accessibility check: serves the built site (dist/) and runs axe-core
// (WCAG 2.2 A/AA rules) on every built page, in light and dark mode, at
// desktop and phone width.
// Run after `npm run build` with `npm run a11y`. Exits 1 on any violation.
//
// Set CHROMIUM_PATH to use an already installed Chromium instead of the one
// Playwright downloads (`npx playwright install chromium`).
import { createServer } from 'node:http';
import { readFile, readdir, stat } from 'node:fs/promises';
import { extname, join, relative, sep } from 'node:path';
import { chromium } from 'playwright';
import { AxeBuilder } from '@axe-core/playwright';

const DIST = new URL('../dist/', import.meta.url).pathname;
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];
const VIEWPORTS = {
  desktop: { width: 1440, height: 900 },
  phone: { width: 390, height: 844 },
};
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript',
  '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.xml': 'application/xml',
};

async function htmlFiles(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await htmlFiles(path)));
    else if (entry.name.endsWith('.html')) out.push(path);
  }
  return out;
}

// Pages to check: every built HTML page except public/ redirect stubs.
const pages = [];
for (const file of await htmlFiles(DIST)) {
  const html = await readFile(file, 'utf8');
  if (/http-equiv=["']?refresh/i.test(html)) continue;
  const rel = relative(DIST, file).split(sep).join('/');
  pages.push('/' + rel.replace(/(^|\/)index\.html$/, '$1'));
}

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
let failures = 0;
const summary = [];
for (const [device, viewport] of Object.entries(VIEWPORTS))
for (const colorScheme of ['light', 'dark']) {
  const context = await browser.newContext({ colorScheme, viewport });
  // Third-party embeds (YouTube thumbnails) are not part of the check.
  await context.route((url) => !url.href.startsWith(base), (route) => route.abort());
  for (const path of pages) {
    const page = await context.newPage();
    await page.goto(base + path, { waitUntil: 'load' });
    const { violations } = await new AxeBuilder({ page }).withTags(TAGS).analyze();
    await page.close();
    const label = `${path} (${device}, ${colorScheme})`;
    if (violations.length === 0) {
      console.log(`ok   ${label}`);
      continue;
    }
    failures += violations.length;
    console.log(`FAIL ${label}`);
    for (const v of violations) {
      console.log(`  ${v.id} [${v.impact}]: ${v.help}`);
      for (const node of v.nodes.slice(0, 5)) console.log(`    ${node.target.join(' ')}`);
      if (v.nodes.length > 5) console.log(`    ...and ${v.nodes.length - 5} more`);
      summary.push(`| \`${path}\` | ${device}, ${colorScheme} | ${v.id} | ${v.impact} | ${v.nodes.length} |`);
    }
  }
  await context.close();
}
await browser.close();
server.close();

if (process.env.GITHUB_STEP_SUMMARY) {
  const { appendFile } = await import('node:fs/promises');
  const body = failures
    ? ['## Accessibility check failed', '', '| Page | Mode | Rule | Impact | Elements |', '|---|---|---|---|---|', ...summary].join('\n')
    : `## Accessibility check passed\n\n${pages.length} pages, light and dark mode, desktop and phone width, WCAG 2.2 AA.`;
  await appendFile(process.env.GITHUB_STEP_SUMMARY, body + '\n');
}

console.log(failures ? `\n${failures} accessibility violation(s).` : `\nAll ${pages.length} pages pass in light and dark mode, at desktop and phone width.`);
process.exit(failures ? 1 : 0);
