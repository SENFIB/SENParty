// Produce a clean repository root, not a dump of the developer's working directory.
// Never initialize git, overwrite another repo, copy .dev.vars or publish anything.
import { copyFile, mkdir, readdir } from 'node:fs/promises';
import { dirname, extname, join, resolve, sep } from 'node:path';
import { registry } from './registry.mjs';

await registry();
const target = resolve(process.argv[2] || 'out/ESMAIRO-Admin');
if (target.startsWith(process.cwd() + sep) && !target.startsWith(resolve('out') + sep)) {
  throw new Error('Choose a new directory outside this project or under out/.');
}
await mkdir(dirname(target), { recursive: true });
await mkdir(target); // Fail if the destination already exists.
const extensions = new Set(['.js','.mjs','.cjs','.jsx','.json','.md','.css','.svg','.webmanifest','.html','.java','.gradle','.xml','.yml']);
async function copyFolder(dir) {
  await mkdir(join(target, dir), { recursive: true });
  for (const file of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, file.name);
    if (file.name.startsWith('.') || ['node_modules','build','out','dist'].includes(file.name)) continue;
    if (file.isDirectory()) await copyFolder(path);
    else if (file.isFile() && extensions.has(extname(file.name))) await copyFile(path, join(target,path));
  }
}
for (const dir of ['.github/workflows','native','scripts','static','tabs','template','test','ui','worker']) await copyFolder(dir);
for (const file of ['.gitignore','AGENTS.md','README.md','CONTRIBUTING.md','package.json','package-lock.json','registry.js','wrangler.jsonc']) {
  await copyFile(file, join(target, file));
}
console.log(`✓ Standalone ESMAIRO Admin source: ${target}`);
