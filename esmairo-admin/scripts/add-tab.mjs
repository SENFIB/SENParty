import { copyFile, mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { COLORS, unique, validate } from '../registry.js';
import { registry } from './registry.mjs';

const [type, id, name, url, order] = process.argv.slice(2);
if (!url) {
  console.error('npm run add:tab -- <web|module> <id> "<name>" <https://...> [order]');
  process.exit(1);
}
const current = await registry();
const tab = validate({ version: 1, id, name, type, url, ...(type === 'module' && { auth: 'x-admin-key' }),
  icon: 'app', color: COLORS[current.length % COLORS.length], order: Number(order ?? Math.min(9999, current.at(-1).order + 10)) });
unique(current, tab);
const folder = join('tabs', id);
await mkdir(folder); // No recursive option: never overwrite an existing tab.
await writeFile(join(folder, 'tab.json'), JSON.stringify(tab, null, 2) + '\n');
if (type === 'module') {
  for (const file of ['panel.jsx', 'api.js', 'preview.js', 'contract.test.js']) await copyFile(join('template/module', file), join(folder, file));
  console.log('نمونهٔ فروشگاه را در api.js، panel.jsx، preview.js و تست با قرارداد واقعی برنامه جایگزین کنید.');
}
console.log(`✓ ${folder} — npm run check`);
