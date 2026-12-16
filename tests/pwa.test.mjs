// Full-screen (PWA) setup: manifest, icons and phone layout.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

test('manifest asks for standalone and every icon exists', () => {
  assert.match(html, /<link rel="manifest" href="manifest\.webmanifest">/);
  const m = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.webmanifest'), 'utf8'));
  assert.equal(m.display, 'standalone');
  assert.equal(m.start_url, './');
  assert.ok(m.short_name.length <= 12);
  for (const i of m.icons) assert.ok(fs.existsSync(path.join(ROOT, i.src)), i.src);
  const apple = html.match(/rel="apple-touch-icon" href="([^"]+)"/)[1];
  assert.ok(fs.existsSync(path.join(ROOT, apple)), apple);
  assert.match(html, /viewport-fit=cover/);
});

test('fills a 390x844 phone with no sideways scroll', async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  await p.route(u => !u.protocol.startsWith('file'), r => r.abort());
  await p.goto(pathToFileURL(path.join(ROOT, 'index.html')).href, { waitUntil: 'domcontentloaded' });
  const r = await p.evaluate(() => ({ w: document.documentElement.scrollWidth, top: document.querySelector('.top').getBoundingClientRect() }));
  assert.ok(r.w <= 390, `scrollWidth ${r.w}`);
  assert.equal(Math.round(r.top.width), 390);
  await b.close();
});
