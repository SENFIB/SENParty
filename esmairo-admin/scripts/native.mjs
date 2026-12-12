// Stage only the native shell + public URL and icons. Do not package the source tree.
import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import sharp from 'sharp';
import toIco from 'png-to-ico';
import { panelURL } from '../registry.js';
import { registry } from './registry.mjs';

const platform = process.argv[2];
if (!['windows','android'].includes(platform)) throw new Error('Choose windows or android.');
if (!process.env.ADMIN_URL) throw new Error('Set ADMIN_URL to the deployed ESMAIRO Admin HTTPS origin.');
const origin = panelURL(process.env.ADMIN_URL, 'module');
const tabs = await registry();
if (tabs.some(tab => new URL(tab.url).origin === origin)) throw new Error('Use the central app URL, not a project URL.');
const out = 'out/' + platform;
await rm(out, { recursive: true, force: true });
await cp('native/' + platform, out, { recursive: true });
const png = px => sharp('static/icon.svg', { density: 720 }).resize(px).png().toBuffer();
if (platform === 'windows') {
  const icons = await Promise.all([256,128,64,48,32,16].map(png));
  await writeFile(out + '/icon.ico', await toIco(icons));
  await writeFile(out + '/config.json', JSON.stringify({ origin }));
} else {
  const res = out + '/app/src/main/res';
  await mkdir(res + '/values', { recursive: true });
  await writeFile(res + '/values/config.xml', `<resources><string name="admin_origin" translatable="false">${origin}</string></resources>`);
  for (const [bucket, size] of Object.entries({ mdpi: 48, hdpi: 72, xhdpi: 96, xxhdpi: 144, xxxhdpi: 192 })) {
    const folder = `${res}/mipmap-${bucket}`;
    await mkdir(folder, { recursive: true });
    await writeFile(`${folder}/ic_launcher.png`, await png(size));
  }
}
console.log(`ESMAIRO Admin · ${platform} staged`);
