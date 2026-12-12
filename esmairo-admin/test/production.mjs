import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { Miniflare, convertV4MiniflareOptions } from 'miniflare';
import { chromium } from 'playwright-core';
import { createPreview } from '../tabs/party/preview.js';
import tab from '../tabs/party/tab.json' with { type: 'json' };

// Exercise the *production* asset router, real WebCrypto/HttpOnly cookie flow, CSP
// and service worker. Both workerd egress and the browser's external URLs are mocked.
test('production Worker: login, PWA, session refresh and isolated web tab', { timeout: 60000 }, async t => {
  const config = JSON.parse(await readFile('wrangler.jsonc', 'utf8'));
  const key = crypto.randomUUID();
  const send = await createPreview(key);
  const mf = new Miniflare(convertV4MiniflareOptions({
    scriptPath: config.main, modules: true, compatibilityDate: config.compatibility_date, cf: false, port: 0,
    assets: { ...config.assets, routerConfig: { has_user_worker: true } },
    ratelimits: { LOGIN_LIMIT: config.ratelimits[0] }, bindings: { SESSION_SECRET: crypto.randomUUID() },
    outboundService: async request => {
      assert.equal(new URL(request.url).origin, tab.url);
      return send(request.url, { method: request.method, headers: Object.fromEntries(request.headers),
        body: request.method === 'GET' ? undefined : await request.text() });
    },
  }));
  t.after(() => mf.dispose());
  const site = await mf.ready;
  const browser = await chromium.launch({ executablePath: process.env.CHROME_BIN });
  t.after(() => browser.close());
  const page = await browser.newPage({ permissions: ['clipboard-write','clipboard-read'] });
  page.setDefaultTimeout(8000);
  const errors = [];
  page.on('pageerror', err => errors.push(err.message));
  const address = 'https://independent.example.test/admin';
  await page.route('**/*', async route => {
    const req = route.request();
    if (new URL(req.url()).origin === site.origin) return route.continue();
    if (req.url() !== address) return route.abort();
    const headers = await req.allHeaders();
    if (headers.cookie || headers['x-admin-key'] || headers['x-esmairo'] || headers.referer) errors.push('forwarded headers');
    return route.fulfill({ contentType: 'text/html', body: '<input id="independent">' });
  });
  const btn = (scope, name) => scope.getByRole('button', { name, exact: true });
  await page.goto(site.href);
  assert.equal(await page.locator('#tab-demo-store').count(), 0);
  const party = page.locator('#space-party');
  await page.locator('#tab-party').click();
  await party.locator('input[type=password]').fill('incorrect');
  await btn(party, 'ورود').click();
  await party.getByRole('alert').waitFor();
  await party.locator('input[type=password]').fill(key);
  await btn(party, 'ورود').click();
  const frame = page.frameLocator('#space-party iframe');
  await frame.locator('.person').first().waitFor();
  await page.waitForFunction(async () => (await navigator.serviceWorker.getRegistration())?.active?.state === 'activated');
  const session = (await page.context().cookies()).find(c => c.name === '__Host-ea-party');
  assert(session?.secure && session.httpOnly && session.sameSite === 'Strict');
  assert(!session.value.includes(key));
  const storage = await page.evaluate(() => JSON.stringify([localStorage,sessionStorage,document.cookie]));
  assert(!storage.includes(key));
  await page.reload();
  await page.locator('#tab-party').click();
  await frame.locator('.person').first().waitFor();
  await frame.locator('.inline-code').first().click();
  await page.waitForFunction(async () => (await navigator.clipboard.readText()).startsWith('SEN-'));
  const dialog = page.locator('dialog');
  await btn(page, 'افزودن برنامه').click();
  await dialog.locator('input').first().fill('وب آزمایشی مستقل');
  await dialog.locator('input[type=url]').fill(address);
  await btn(dialog, 'افزودن تب').click();
  const web = page.frameLocator('.web-frame iframe[title="پنل وب آزمایشی مستقل"]').locator('#independent');
  await web.fill('not shared');
  await page.locator('#tab-party').click();
  await btn(frame, 'خروج از پارتی').click();
  await btn(dialog, 'خروج').click();
  await party.locator('.login').waitFor();
  await page.getByRole('tab', { name: 'وب آزمایشی مستقل' }).click();
  assert.equal(await web.inputValue(), 'not shared');
  await page.reload();
  await page.locator('#tab-party').click();
  await party.locator('.login').waitFor();
  assert.deepEqual(errors, []);
});
