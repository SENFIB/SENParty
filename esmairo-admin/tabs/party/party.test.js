import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as adapter from './api.js';
import { DAY, license, matchUsers, orderStatus, overview } from './model.js';
import tab from './tab.json' with { type: 'json' };
import { client } from '../../test/client.js';
import { mockParty, withPartyWorker } from './preview.js';

test('Party license boundaries, order expiry, manual income exclusion and case-insensitive search', () => {
  const now = Date.now();
  const users = [0, .1, 7, 7.001, 20000, 20001].map((days,index) => ({ name: 'name' + index, created: now, exp: now + days * DAY }));
  const orders = [
    { st: 'paid', amount: 2999000, tx: 'manual' }, { st: 'paid', amount: 2999000, tx: 'test' },
    { st: 'pending', created: now }, { st: 'pending', created: now - DAY / 8 },
  ];
  assert.equal(license(users[3],now).days, 8);
  assert.equal(orderStatus(orders[3],now), 'expired');
  const { sales, metrics } = overview(users,orders,now);
  assert.deepEqual(sales, { paid: 2, pending: 1, income: 2999000 });
  assert.deepEqual(Object.values(metrics).map(m => m.count), [6,5,2,1,1]);
  assert.equal(metrics.total.recent.at(-1), 6);
  const codes = [{ code: 'SEN-FIND', used: { by: 'Name5', at: now } }];
  assert.equal(matchUsers(users,codes,'active','find','days',now)[0].name, 'name5');
  assert.equal(matchUsers(users,codes,'expired','NAME','days',now)[0].name, 'name0');
});

for (const [name, create] of [
  ['standalone fixture', mockParty],
  ...(process.env.PARTY_WORKER ? [['local Party Worker + AuthDO', key => withPartyWorker(process.env.PARTY_WORKER, key)]] : []),
]) test('all 13 admin routes + config via ' + name, async () => {
  const key = crypto.randomUUID();
  const server = await create(key);
  const routes = new Set();
  const { request, call } = client(new Map([[tab.id, { tab, ...adapter }]]), (url, options) => {
    const target = new URL(url);
    assert.equal(target.origin, tab.url);
    routes.add(target.pathname);
    if (target.pathname === '/api/config') assert.equal(options.headers['x-admin-key'], undefined);
    return server(url, options);
  });
  const act = (op, body) => call(tab.id, op, body);
  const read = () => act('read');
  assert.equal((await request(tab.id + '/login', { key: 'incorrect' })).status, 401);
  assert.equal((await request(tab.id + '/login', { key })).status, 200);
  const initial = await read();
  const u = 'new.user';
  const user = async () => (await read()).users.find(x => x.name === u);
  await assert.rejects(act('createUser', { u, p:'abc', days: 5 }), /short_pass/);
  await act('createUser', { u, p: crypto.randomUUID(), days: 30 });
  await assert.rejects(act('createUser', { u: u.toUpperCase(), p: crypto.randomUUID(), days: 0 }), /taken/);
  const expiry = (await user()).exp;
  await act('addDays', { u, days: -3 });
  assert.equal((await user()).exp, expiry - 3 * DAY);
  await act('setDays', { u, days: 36500 });
  assert.equal(license(await user()).status, 'unlimited');
  await act('setDays', { u, days: 5 });
  assert(Math.abs((await user()).exp - Date.now() - 5 * DAY) < 5000);
  await act('resetPass', { u, p: crypto.randomUUID() });
  assert(!('hash' in (await user())));
  await act('revoke', { u });
  assert.equal((await user()).exp, 0);
  await act('delUser', { u });
  assert.equal(await user(), undefined);
  await assert.rejects(act('gen', { days: 5, count: 101 }), /invalid/);
  const { codes } = await act('gen', { days: 5, count: 2 });
  assert.equal(codes.length, 2);
  assert.match(codes[0], /^SEN-\w{4}-\w{4}-\w{4}$/);
  await act('delCode', { code: codes[0] });
  assert(!(await read()).codes.some(c => c.code === codes[0]));
  const pending = initial.orders.find(order => order.st === 'pending');
  const before = initial.users.find(x => x.name === pending.u).exp;
  await act('orderOk', { id: pending.id });
  await assert.rejects(act('orderOk', { id: pending.id }), /done/);
  const paid = await read();
  assert.equal(paid.orders.find(o => o.id === pending.id).tx, 'manual');
  assert.equal(paid.users.find(x => x.name === pending.u).exp, before + 30 * DAY);
  await act('delOrder', { id: pending.id });
  assert.equal((await read()).orders.length, initial.orders.length - 1);
  const config = { ...initial.config, brand: 'نام آزمایشی', contact: 'متن نمونه' };
  await assert.rejects(act('setCfg', { ...config, site: 'javascript:1' }), /bad_site/);
  await act('setCfg', config);
  assert.deepEqual((await read()).config, config);
  await assert.rejects(act('login'), /unknown/);
  assert.equal(routes.size, 14);
});
