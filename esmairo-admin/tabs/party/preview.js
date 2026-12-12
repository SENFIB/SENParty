// Preview and integration tests only. Never imported by the deployed Worker or by a tab.
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { DAY, SETTINGS } from './model.js';

export function fixture() {
  const now = Date.now();
  const users = [], codes = [];
  const first = ['nima.r', 'Sara_A', 'amirhossein', 'Niloofar', 'مهدی', 'Shayan.91', 'Parsa_82', 'Maryam'];
  const names = ['Hana', 'Mohsen', 'Shiva', 'Alireza', 'Tara', 'Behnam', 'Baran', 'Dariush', 'Arash', 'Roxana'];
  let seed = 87;
  const random = n => Math.floor(((seed = seed * 16807 % 2147483647) / 2147483647) * n);
  let i = 0;
  const group = () => Array.from({ length: 4 }, () => 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'[random(32)]).join('');
  const code = () => `SEN-${group()}-${group()}-${group()}`;
  for (const [day, count] of [9,14,7,5,13,9,11,6,8,14,10,8,13,7,6,8,12,7,5,2].entries()) {
    for (let n = 0; n < count; n++, i++) {
      const name = first[i] || `${names[i % names.length]}_${i}`;
      const remaining = [24,3,36500,0,12,5,71,36500][i] ?? (random(10) < 2 ? 0 : random(7) === 0 ? 36500 : random(40) + 1);
      const created = now - day * DAY - n * 60000;
      const tr = i === 5 || (i > first.length && remaining > 0 && remaining <= 7 && i % 2);
      users.push({ name, created, exp: remaining ? now + remaining * DAY : 0, tr: !!tr, paid: !tr });
      if (!tr && i % 4 !== 2) codes.push({ code: code(), created, days: i % 3 ? 30 : 90, used: { by: name, at: created + 500 } });
    }
  }
  for (let n = 0; n < 7; n++) codes.unshift({ code: code(), days: n % 2 ? 30 : 90, created: now - n * 2000, used: null });
  const orders = [0,1,1,0,0,1,0].map((paid, i) => ({ id: `test-${i}`, u: users[i].name, months: i % 2 ? 3 : 1,
    days: i % 2 ? 90 : 30, amount: (i % 2 ? 7990000 : 2990000) + (i + 1) * 1000,
    tx: paid ? (i === 2 ? 'manual' : `example-${i}-payment`) : '',
    created: now - i * 30 * 60000 - 60000, st: paid ? 'paid' : 'pending' }));
  const config = Object.fromEntries(SETTINGS.map(key => [key, '']));
  config.brand = 'اسمایرو پارتی'; config.brandEn = 'ESMAIRO Party';
  return { users, orders, codes, config };
}

// Optional live-code test adapter. Pass a local file path for the Party Worker, NOT a URL.
// Workers operate on the in-memory maps; no Cloudflare deployment, account or data is used.
export async function withPartyWorker(file, key, data = fixture()) {
  const module = pathToFileURL(resolve(file));
  const { default: party, AuthDO } = await import(module);
  const map = new Map([['cfg', data.config]]);
  for (const user of data.users) map.set('a:' + user.name.toLowerCase(), user);
  for (const order of data.orders) map.set('o:' + order.id, order);
  for (const code of data.codes) map.set('k:' + code.code, code);
  const storage = {
    async put(k, v) { map.set(k, structuredClone(v)); },
    async get(k) { return structuredClone(map.get(k)); },
    async delete(k) { return map.delete(k); },
    async list({ prefix }) { return structuredClone(new Map([...map].filter(([k]) => k.startsWith(prefix)))); },
  };
  const env = { ADMIN_KEY: key, AUTH: {
    idFromName: id => id,
    get: () => ({ fetch: (url, options) => auth.fetch(new Request(url, options)) }),
  } };
  const auth = new AuthDO({ storage }, env);
  return (url, options) => party.fetch(new Request(url, options), env);
}

// Standalone mock for machines without the Party repository. No passwords are retained.
export function mockParty(key, data = fixture()) {
  const { users, orders, codes, config } = data;
  return async (url, options) => {
    const path = new URL(url).pathname;
    if (path === '/api/config') return Response.json(config);
    if (options.headers['x-admin-key'] !== key) return Response.json({}, { status: 401 });
    const body = JSON.parse(options.body);
    const { u, id, days } = body;
    const user = users.find(item => item.name.toLowerCase() === u?.toLowerCase());
    const order = orders.find(item => item.id === id);
    const remove = (list, item) => { if (item) list.splice(list.indexOf(item), 1); };
    const now = Date.now();
    switch (path.split('/').pop()) {
      case 'users': return Response.json({ users });
      case 'codes': return Response.json({ codes });
      case 'orders': return Response.json({ orders });
      case 'addDays': user.exp = Math.max(0, (days > 0 ? Math.max(now,user.exp) : user.exp) + days * DAY); if (days > 0) user.paid = true; break;
      case 'revoke': user.exp = 0; user.tr = true; break;
      case 'createUser':
        if (user) return Response.json({ err: 'taken' });
        users.unshift({ name: u, exp: days ? now + days * DAY : 0, created: now, paid: days > 0 }); break;
      case 'resetPass': break;
      case 'delUser': remove(users, user); break;
      case 'delCode': remove(codes, codes.find(c => c.code === body.code)); break;
      case 'gen': {
        const generated = Array.from({ length: body.count }, () => 'SEN-' + crypto.randomUUID().replaceAll('-', '').slice(0,12).toUpperCase().match(/.{4}/g).join('-'));
        for (const code of generated) codes.unshift({ code, days, created: now, used: null });
        return Response.json({ ok: 1, codes: generated });
      }
      case 'delOrder': remove(orders, order); break;
      case 'orderOk': {
        if (order.st === 'paid') return Response.json({ err: 'done' });
        const account = users.find(row => row.name === order.u);
        if (!account) return Response.json({ err: 'nf' });
        account.exp = Math.max(account.exp, now) + order.days * DAY;
        account.paid = true; order.st = 'paid'; order.tx = 'manual'; break;
      }
      case 'setCfg': Object.assign(config, body); return Response.json({ ok: 1, cfg: config });
      default: return Response.json({}, { status: 404 });
    }
    return Response.json({ ok: 1 });
  };
}

export async function createPreview(key) {
  if (!process.env.PARTY_WORKER) return mockParty(key);
  const data = fixture();
  const send = await withPartyWorker(process.env.PARTY_WORKER, key, data);
  // The upstream Worker caches config at module scope. Keep each preview space private.
  return async (url, init) => {
    const path = new URL(url).pathname;
    if (path === '/api/config') return Response.json(data.config);
    const result = await send(url, init);
    if (path === '/api/admin/setCfg' && result.ok) data.config = (await result.clone().json()).cfg;
    return result;
  };
}
