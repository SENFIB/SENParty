// Replace these store-specific assertions alongside the sample API.
import test from 'node:test';
import assert from 'node:assert/strict';
import tab from './tab.json' with { type: 'json' };
import * as adapter from './api.js';
import { createPreview } from './preview.js';
import { client } from '../../test/client.js';

test(`${tab.id}: login, read, write and logout`, async () => {
  const key = crypto.randomUUID();
  const send = await createPreview(key, tab);
  const { request, call } = client(new Map([[tab.id, { tab, ...adapter }]]), send);
  await assert.rejects(call(tab.id, 'products'), /session/);
  assert.equal((await request(tab.id + '/login', { key })).status, 200);
  const [first] = await call(tab.id, 'products');
  await call(tab.id, 'publish', { id: first.id, published: !first.published });
  assert.equal((await call(tab.id, 'products'))[0].published, !first.published);
  await request(tab.id + '/logout');
  await assert.rejects(call(tab.id, 'products'), /session/);
});
