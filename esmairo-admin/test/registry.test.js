import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, mkdir, cp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { validate, unique } from '../registry.js';
import { registry, releaseCheck } from '../scripts/registry.mjs';

const sample = { id: 'sample', version: 1, type: 'web', name: 'نمونه', url: 'https://app.example.com/admin', color: '#abc123', icon: 'app', order: 90 };
test('manifest is strict about identity, metadata and HTTPS origins', () => {
  assert.deepEqual(validate(sample), sample);
  for (const change of [{ secret: 'no' }, { id: '../party' }, { id: 'Other' }, { name: '<bad>' },
    { icon: 'url' }, { color: 'red' }, { order: '10' }, { version: 2 }, { auth: 'x-admin-key' }, { type: 'unknown' }]) {
    assert.throws(() => validate({ ...sample, ...change }));
  }
  for (const url of ['http://example.com','javascript:1','//example.com','https://username@site.test',
    'https://127.0.0.1','https://localhost','https://app.test:4010','https://site.test/?key=x','https://site.test/#foo']) {
    assert.throws(() => validate({ ...sample, url }));
  }
  assert.throws(() => validate({ ...sample, type: 'module', auth: 'bearer' }));
  assert.throws(() => validate(sample, 'mismatch'));
  assert.throws(() => unique([sample], { ...sample, name: 'two', id: 'two', url: sample.url + '/two' }));
});

test('scaffolder adds and orders independent tabs without writing to existing folders', async t => {
  const root = await mkdtemp(join(tmpdir(), 'esmairo-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  const tabs = join(root, 'tabs');
  await mkdir(join(tabs, sample.id), { recursive: true });
  await writeFile(join(tabs, sample.id, 'tab.json'), JSON.stringify(sample));
  await cp('template', join(root, 'template'), { recursive: true });
  const add = (...args) => execFileSync(process.execPath, [resolve('scripts/add-tab.mjs'), ...args], { cwd: root, stdio: 'pipe' });
  add('module', 'books', 'کتاب', 'https://books.example.test', '32');
  add('web', 'music', 'صدا', 'https://music.example.test/admin', '9');
  assert.deepEqual((await registry(tabs)).map(t => t.id), ['music','books','sample']);
  const file = join(tabs, 'books', 'api.js');
  const before = await readFile(file, 'utf8');
  await assert.rejects(releaseCheck([sample], tabs), /example origin/);
  await assert.rejects(releaseCheck([{ id: 'books', url: 'https://books.workers.dev', type: 'module' }], tabs), /sample api.js/);
  assert.throws(() => add('module', 'books', 'other', 'https://other.example.test'));
  assert.equal(await readFile(file, 'utf8'), before);
  await rm(file);
  await assert.rejects(registry(tabs), /Missing api.js/);
});
