import assert from 'node:assert/strict';
import test from 'node:test';
import { assets } from '../worker/index.js';
import * as adapter from '../template/module/api.js';
import { client } from './client.js';
import { createPreview } from '../template/module/preview.js';

function pair() {
  const modules = new Map();
  const servers = new Map();
  const keys = {};
  const log = [];
  for (const id of ['first','second']) {
    const url = `https://${id}.example.test`;
    keys[id] = crypto.randomUUID();
    servers.set(url, createPreview(keys[id], { auth: 'bearer' }));
    modules.set(id, { ...adapter, tab: { id, url, auth: 'bearer' } });
  }
  const browser = client(modules, (url, options) => {
    log.push({ url, options });
    return servers.get(new URL(url).origin)(url, options);
  });
  return { ...browser, keys, modules, servers, log };
}

test('independent encrypted sessions and scoped adapters for unrelated projects', async () => {
  const { request, call, keys, log } = pair();
  for (const name of ['first','second']) {
    const res = await request(name + '/login', { key: keys[name] });
    assert.equal(res.status, 200);
    const cookie = res.headers.get('set-cookie');
    assert.match(cookie, /Secure; HttpOnly; SameSite=Strict; Path=\//);
    assert(!cookie.includes(keys[name]) && !(await res.text()).includes(keys[name]));
    assert.equal(res.headers.get('cache-control'), 'private, no-store');
  }
  await call('first', 'publish', { id: 1, published: true, url: 'https://second.example.test', project: 'second' });
  const items = await call('first', 'products');
  assert.equal(items[1].published, true);
  assert.equal((await call('second', 'products'))[1].published, false);
  assert.deepEqual(JSON.parse(log[2].options.body), { id: 1, published: true });
  for (const { url, options } of log) {
    const id = new URL(url).hostname.split('.')[0];
    assert.equal(options.headers.authorization, 'Bearer ' + keys[id]);
    assert.equal(options.headers.cookie, undefined);
    assert.equal(options.redirect, 'manual');
  }
  await request('first/logout');
  await assert.rejects(call('first', 'products'), /session/);
  assert.deepEqual((await call('second', 'products'))[1].published, false);
  assert.equal((await request('web/session')).status, 404);
});

test('a copied cookie, origin change, expiry or rotation does not unlock another session', async t => {
  const { request, call, cookies, modules, keys, env } = pair();
  const login = () => request('first/login', { key: keys.first });
  const locked = async id => assert.equal((await (await request(id + '/session')).json()).expires, 0);
  await login();
  const cookie = cookies.get('__Host-ea-first');
  cookies.set('__Host-ea-second', cookie);
  await locked('second');
  cookies.set('__Host-ea-first', cookie.slice(0, -8) + '01234567');
  await locked('first');
  cookies.set('__Host-ea-first', cookie);
  modules.get('first').tab.url = 'https://changed.example.test';
  await locked('first');
  modules.get('first').tab.url = 'https://first.example.test';
  env.SESSION_SECRET = crypto.randomUUID();
  await assert.rejects(call('first','products'), /session/);
  await login();
  t.mock.timers.enable({ apis: ['Date'], now: Date.now() });
  t.mock.timers.tick(8 * 3600000 + 1);
  await locked('first');
});

test('login fails closed without configuration or valid credentials; limits are enforced', async () => {
  const { request, env, log } = pair();
  assert.equal((await request('first/login', { key: 'wrong' })).status, 401);
  env.LOGIN_LIMIT = { limit: () => ({ success: false }) };
  assert.equal((await request('first/login', { key: 'wrong' })).status, 429);
  env.SESSION_SECRET = '';
  assert.equal((await request('first/login', { key: 'wrong' })).status, 503);
  assert.equal(log.length, 1);
});

test('reject requests from other origins, oversized input, arbitrary routes and redirects', async () => {
  const { request, call, keys, servers, modules, log } = pair();
  const data = { key: keys.first };
  for (const headers of [{ origin: 'https://other.example.test' }, { origin: 'null' }, { 'x-esmairo': '' }]) {
    assert.equal((await request('first/login', data, headers)).status, 403);
  }
  assert.equal((await request('first/login', { key: 'a'.repeat(18000) })).status, 413);
  assert.equal(log.length, 0);
  const mod = modules.get('first');
  await request('first/login', data);
  await assert.rejects(call('first','publish', { id: 'bad', published: true }));
  await assert.rejects(call('first','arbitrary'));
  mod.handle = (action, input, api) => api.get('//second.example.test/path');
  await assert.rejects(call('first','anything'));
  assert.equal(log.length, 1);
  for (const response of [Response.redirect('https://second.example.test/'), new Response('upstream text'), Response.json({ err: keys.first }, { status: 503 })]) {
    servers.set(mod.tab.url, () => response);
    const res = await request('first/login', data);
    assert.equal(res.status, 502);
    assert(!(await res.text()).includes(keys.first));
  }
});

test('deployed shell cannot be framed; module documents have an opaque origin and no connect permission', () => {
  const policy = path => assets(new Response(''), path).headers.get('content-security-policy');
  assert.match(policy('/'), /frame-ancestors 'none'/);
  const panel = policy('/panels/first/');
  assert.match(panel, /default-src 'none'/);
  assert.match(panel, /frame-ancestors 'self'/);
  assert.doesNotMatch(panel, /allow-same-origin|connect-src/);
});
