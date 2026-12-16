// Smoke test for the planner: every tab renders without errors and key widgets exist.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { chromium } from 'playwright';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';

const PAGE = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;

test('all 7 tabs render, radar wheel works, edits persist locally', async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.route(u => !u.protocol.startsWith('file'), r => r.abort());
  await page.goto(PAGE + '#overview', { waitUntil: 'domcontentloaded' });
  page.setDefaultTimeout(10000);
  assert.equal(await page.locator('.wheel g.seg').count(), 8, 'radar has 8 areas');
  await page.locator('.wheel g.seg[data-id=money] .vd').click();
  assert.equal(await page.locator('.wheel g.seg.sel').getAttribute('data-id'), 'money');
  for (const t of ['goals', 'planner', 'today', 'habits', 'progress', 'reflect']) {
    await page.evaluate(h => { location.hash = h }, t);
    await page.waitForFunction(h => document.body.dataset.tab === h, t);
    assert.ok((await page.locator('#view').innerHTML()).length > 500, `${t} renders`);
  }
  await page.evaluate(() => { location.hash = 'today' });
  await page.locator('[data-a=day]').first().click();
  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem('faiq-2027-planner')));
  assert.ok(saved && Object.keys(saved.dd).length === 1, 'daily tick saved');
  const width = await page.evaluate(() => document.documentElement.scrollWidth);
  assert.ok(width <= 390, `no sideways scroll on phone (got ${width})`);
  assert.deepEqual(errors, []);
  await browser.close();
});
