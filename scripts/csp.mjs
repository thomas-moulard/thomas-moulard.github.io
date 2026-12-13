// Adds a Content Security Policy to every built page, as a <meta> tag
// (GitHub Pages can't send response headers). Run after `astro build`.
//
// Only this site's own scripts may run: each inline script is allowed by its
// SHA-256 hash, computed here from the built HTML, so the policy stays right
// when a script changes. Third parties: Google Analytics (only loaded after
// the visitor allows it) and the video/slide players loaded on click.
import { createHash } from 'node:crypto';
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;

const GA = ['https://*.google-analytics.com', 'https://*.analytics.google.com', 'https://*.googletagmanager.com'];

function policy(scriptHashes) {
  return [
    "default-src 'self'",
    `script-src 'self' https://www.googletagmanager.com ${scriptHashes.join(' ')}`.trim(),
    // Inlined stylesheet and style="" attributes (timeline bar positions).
    "style-src 'self' 'unsafe-inline'",
    // Thumbnails are self-hosted; the CDNs are a fallback if a build couldn't fetch them.
    `img-src 'self' data: https://i.ytimg.com https://i.vimeocdn.com https://cdn.slidesharecdn.com ${GA.join(' ')}`,
    "font-src 'self'",
    `connect-src 'self' ${GA.join(' ')}`,
    'frame-src https://www.youtube-nocookie.com https://player.vimeo.com https://www.slideshare.net',
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'none'",
    'upgrade-insecure-requests',
  ].join('; ');
}

async function htmlFiles(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await htmlFiles(path)));
    else if (entry.name.endsWith('.html')) out.push(path);
  }
  return out;
}

let count = 0;
for (const file of await htmlFiles(DIST)) {
  let html = await readFile(file, 'utf8');
  if (html.includes('http-equiv="Content-Security-Policy"')) continue;
  const hashes = new Set();
  for (const [, attrs, body] of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
    if (/\bsrc\s*=/i.test(attrs) || /application\/ld\+json/i.test(attrs)) continue;
    hashes.add(`'sha256-${createHash('sha256').update(body, 'utf8').digest('base64')}'`);
  }
  const meta = `<meta http-equiv="Content-Security-Policy" content="${policy([...hashes])}">`;
  // Right after <meta charset>, before any script.
  const next = html.replace(/(<meta charset="[^"]*">)/i, `$1\n  ${meta}`);
  if (next === html) throw new Error(`No <meta charset> in ${file}`);
  await writeFile(file, next);
  count++;
}
console.log(`Content Security Policy added to ${count} page(s).`);
