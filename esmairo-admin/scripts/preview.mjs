// Disposable, network-isolated demo. This server is not part of the Worker bundle.
import { createServer } from 'node:http';
import { pathToFileURL } from 'node:url';
import { extname, resolve, sep } from 'node:path';
import { readFile } from 'node:fs/promises';
import { adapters, api } from '../build/preview/worker.js';
import { assets } from '../worker/index.js';
import { existsSync } from 'node:fs';

const origin = 'https://preview.example.test';
const env = { SESSION_SECRET: crypto.randomUUID() };
const root = resolve('build/preview/public');
const types = { '.css': 'text/css', '.html': 'text/html', '.js': 'text/javascript', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const spaces = new Map();

async function createSite(id) {
  const key = crypto.randomUUID();
  const dir = id === 'demo-store' ? 'template/module' : `tabs/${id}`;
  const fixture = resolve(dir, 'preview.js');
  if (!existsSync(fixture)) return () => Response.json({ err: 'preview' }, { status: 403 });
  const { createPreview } = await import(pathToFileURL(fixture));
  const send = await createPreview(key, adapters.get(id).tab);
  if (typeof send !== 'function') throw new Error('Invalid preview handler');
  const headers = { 'content-type': 'application/json', 'x-esmairo': 'hub', origin };
  async function invoke(method, body) {
    const request = new Request(`${origin}/api/${id}/${method}`, { method: 'POST', headers,
      body: method === 'login' ? JSON.stringify({ key }) : body });
    const result = await api(request, env, adapters, send);
    if (result.headers.has('set-cookie')) {
      headers.cookie = result.headers.get('set-cookie').split(';')[0];
      result.headers.delete('set-cookie');
    }
    return result;
  }
  await invoke('login', '{}');
  return invoke;
}
async function handle(req) {
  let path = new URL(req.url, origin).pathname;
  if (path.startsWith('/api/')) {
    const match = /^\/api\/([a-z0-9-]+)\/(session|login|call|logout)$/.exec(path);
    const space = req.headers['x-preview-space'];
    if (!match || !adapters.has(match[1]) || !space || !/^[0-9-]{7,50}$/.test(space) || req.method !== 'POST') {
      return Response.json({ err: 'preview' }, { status: 403 });
    }
    let body = '';
    for await (const chunk of req) {
      body += chunk;
      if (body.length > 16384) return new Response(null, { status: 413 });
    }
    const tag = space + ':' + match[1];
    if (!spaces.has(tag)) {
      if (spaces.size >= 60) spaces.delete(spaces.keys().next().value);
      spaces.set(tag, createSite(match[1]));
    }
    return (await spaces.get(tag))(match[2], body);
  }
  if (['/admin', '/admin/'].includes(path)) path = '/';
  if (path.endsWith('/')) path += 'index.html';
  const file = resolve(root, '.' + path);
  const type = types[extname(file)];
  if (!type || !file.startsWith(root + sep)) return new Response('Not found', { status: 404 });
  const body = await readFile(file);
  return assets(new Response(body, { headers: { 'content-type': type } }), path, true);
}
export const previewServer = createServer(async (req, res) => {
  try {
    const response = await handle(req);
    res.writeHead(response.status, Object.fromEntries(response.headers));
    res.end(Buffer.from(await response.arrayBuffer()));
  } catch (err) {
    res.writeHead(err.code === 'ENOENT' ? 404 : 500);
    res.end('Unavailable');
  }
});
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT || 4173);
  previewServer.listen(port, '0.0.0.0', () => console.log(`ESMAIRO Admin preview :${port} · ${process.env.PARTY_WORKER ? 'local Party Worker' : 'in-memory fixture'}`));
}
