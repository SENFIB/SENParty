import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve, sep } from 'node:path';
import { build } from 'esbuild';
import sharp from 'sharp';
import { registry } from './registry.mjs';

const preview = process.argv.includes('--preview');
// A preview never writes to the deployable asset or Worker directories.
const root = preview ? 'build/preview' : 'build';
const web = preview ? `${root}/public` : 'dist';
const tabs = await registry();
if (preview) tabs.push(JSON.parse(await readFile('template/module/tab.json', 'utf8')));
const modules = tabs.filter(tab => tab.type === 'module');
const folder = tab => tab.id === 'demo-store' ? 'template/module' : `tabs/${tab.id}`;

// Module authors can import their own files and the narrow SDK, not other tabs,
// a server adapter in the browser, or arbitrary dependencies in the Worker.
const boundaries = {
  name: 'tab-boundaries',
  setup(builder) {
    builder.onResolve({ filter: /.*/ }, ({ path, importer }) => {
      const app = modules.find(tab => importer.startsWith(resolve(folder(tab)) + sep));
      if (!app) return;
      const server = builder.initialOptions.platform === 'neutral';
      const here = resolve(folder(app));
      const target = resolve(dirname(importer), path);
      const allowed = server ? ['worker/security.js'] : ['ui/common.jsx'];
      if (allowed.some(file => resolve(file) === target)) return;
      if (!server && ['preact', 'preact/hooks', 'preact/jsx-runtime', 'lucide-preact'].includes(path)) return;
      if (path.startsWith('.') && target.startsWith(here + sep)) {
        // Require explicit extensions. Prevent accidental bundling of fixtures and test data.
        const local = target.slice(here.length + 1);
        const source = server ? /\.(js|json)$/ : /\.(js|json|jsx|css)$/;
        if (source.test(local) && !/(?:\.test|preview)\.js$/.test(local) && (server || local !== 'api.js')) return;
      }
      return { errors: [{ text: `Unsupported import in ${app.id}: ${path}` }] };
    });
  },
};

async function bundle(contents, outfile, worker = false) {
  await build({
    stdin: { contents, resolveDir: process.cwd(), loader: 'jsx' }, outfile, bundle: true,
    target: 'es2022', jsx: 'automatic', jsxImportSource: 'preact', minify: !worker,
    platform: worker ? 'neutral' : 'browser', format: worker ? 'esm' : 'iife',
    external: ['/vazir.woff2'], plugins: [boundaries],
  });
}

await rm(web, { recursive: true, force: true });
await mkdir(root, { recursive: true });
await cp('static', web, { recursive: true });
await cp('node_modules/vazirmatn/OFL.txt', `${web}/Vazirmatn-OFL.txt`);
await cp('node_modules/vazirmatn/fonts/webfonts/Vazirmatn[wght].woff2', `${web}/vazir.woff2`);
for (const size of [192, 512]) {
  await sharp('static/icon.svg', { density: 720 }).resize(size).png().toFile(`${web}/icon-${size}.png`);
}
if (preview) {
  const page = await readFile('static/index.html', 'utf8');
  await writeFile(`${web}/index.html`, page.replace('<html ', '<html data-preview '));
}
await bundle(`import { mount } from './ui/app.jsx'; mount(${JSON.stringify(tabs)});`, `${web}/app.js`);

for (const tab of modules) {
  const panel = `${web}/panels/${tab.id}`;
  await mkdir(panel, { recursive: true });
  await writeFile(`${panel}/index.html`, `<!doctype html><html lang="fa" dir="rtl"><head>
    <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
    <title>ESMAIRO Admin</title><link rel="stylesheet" href="./panel.css"></head>
    <body><main id="root"></main><script src="./panel.js"></script></body></html>`);
  await bundle(`import { start } from './ui/sdk.jsx';
    import Panel from './${folder(tab)}/panel.jsx'; start(Panel);`, `${panel}/panel.js`);
}
// Static named imports make a missing adapter/export fail the build. Only this bundle
// (outside of dist) contains the code for talking to upstream APIs.
await bundle(`import { createWorker } from './worker/index.js';
  ${modules.map((tab, i) => `import { verify as v${i}, handle as h${i} } from './${folder(tab)}/api.js';`).join('\n')}
  const adapters = new Map([${modules.map((tab, i) =>
    `[${JSON.stringify(tab.id)}, { tab: ${JSON.stringify(tab)}, verify: v${i}, handle: h${i} }]`).join(',')}]);
  export default createWorker(adapters);
  ${preview ? 'export { adapters }; export { api } from "./worker/index.js";' : ''}`, `${root}/worker.js`, true);
console.log(`✓ ESMAIRO Admin (${web}): ${tabs.map(t => t.id).join(', ')}`);
