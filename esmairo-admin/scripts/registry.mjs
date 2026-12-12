import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { unique, validate } from '../registry.js';

// Discover without executing any panel or server code. Broken tabs must not be silently skipped.
export async function registry(root = 'tabs') {
  const tabs = [];
  for (const entry of await readdir(root, { withFileTypes: true })) {
    if (!entry.isDirectory()) throw new Error(`Unexpected file: ${root}/${entry.name}`);
    const folder = join(root, entry.name);
    try {
      const files = await readdir(folder, { withFileTypes: true, recursive: true });
      if (files.some(item => item.isSymbolicLink())) throw new Error('Symlinks are not allowed');
      const tab = validate(JSON.parse(await readFile(join(folder, 'tab.json'), 'utf8')), entry.name);
      if (tab.type === 'module') {
        for (const name of ['panel.jsx', 'api.js']) {
          if (!files.some(file => file.isFile() && file.name === name && file.parentPath === folder)) {
            throw new Error(`Missing ${name}`);
          }
        }
      } else if (files.some(item => !['tab.json', 'README.md'].includes(item.name))) {
        throw new Error('Web tabs support tab.json and README.md only. Use module for local code.');
      }
      unique(tabs, tab);
      tabs.push(tab);
    } catch (error) {
      throw new Error(`${folder}: ${error.message}`);
    }
  }
  if (!tabs.length) throw new Error('No tabs registered.');
  return tabs.sort((a,b) => a.order - b.order || a.id.localeCompare(b.id, 'en'));
}

// Allow the generated sample to run in tests. Never publish it or an example URL by accident.
export async function releaseCheck(tabs, root = 'tabs') {
  for (const tab of tabs) {
    if (/(?:^|\.)example\.(?:org|com|net)$|\.(?:test|example)$/.test(new URL(tab.url).hostname)) {
      throw new Error(`${tab.id}: replace the example origin before deployment`);
    }
    if (tab.type !== 'module') continue;
    for (const file of ['api.js','panel.jsx']) {
      const source = await readFile(join(root, tab.id, file), 'utf8');
      if (source.includes('ESMAIRO_SAMPLE_ONLY')) throw new Error(`${tab.id}: replace the sample ${file} before deployment`);
    }
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const tabs = await registry();
  if (process.argv.includes('--release')) await releaseCheck(tabs);
  for (const tab of tabs) console.log(`✓ ${tab.id}: ${tab.type} · ${tab.name}`);
}

