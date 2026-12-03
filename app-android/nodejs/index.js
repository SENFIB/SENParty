'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const dgram = require('dgram');
const { startLocal } = require('./localserver.js');

process.on('uncaughtException', () => {});
process.on('unhandledRejection', () => {});

const PORT = 8787;
const siteDir = path.join(__dirname, 'site');
const fontDir = path.join(__dirname, 'node_modules', 'vazirmatn');
let realPort = PORT;

function pickDir() {
  const c = [
    process.env.DATADIR && path.join(process.env.DATADIR, 'sen-local'),
    path.join(__dirname, 'data'),
    path.join(os.tmpdir(), 'sen-local'),
  ].filter(Boolean);
  for (const d of c) {
    try { fs.mkdirSync(d, { recursive: true }); fs.accessSync(d, fs.constants.W_OK); return d; } catch {}
  }
  return path.join(os.tmpdir(), 'sen-local');
}

/* اسکریپت نمایش آدرس را به صفحهٔ اصلی اضافه می‌کند (فقط روی نسخهٔ گوشی) */
function patchHtml() {
  try {
    const f = path.join(siteDir, 'app4.html');
    let t = fs.readFileSync(f, 'utf8');
    if (t.includes('/app4o.js')) return;
    const tag = '<script src="/app4o.js"></script>';
    t = /<\/body>/i.test(t) ? t.replace(/<\/body>/i, tag + '</body>') : t + tag;
    fs.writeFileSync(f, t);
  } catch {}
}

function probe(target) {
  return new Promise((res) => {
    let s;
    const fin = (a) => { try { if (s) s.close(); } catch {} res(a); };
    try {
      s = dgram.createSocket('udp4');
      s.on('error', () => fin(null));
      s.connect(53, target, () => { try { fin(s.address().address); } catch { fin(null); } });
      setTimeout(() => fin(null), 1500);
    } catch { fin(null); }
  });
}

const rank = (ip) => (ip.startsWith('192.168.') ? 0 : /^172\.(1[6-9]|2\d|3[01])\./.test(ip) ? 1 : ip.startsWith('10.') ? 2 : 3);

async function ips() {
  const out = new Set();
  try {
    const n = os.networkInterfaces();
    for (const k of Object.keys(n)) for (const a of n[k] || []) if (a.family === 'IPv4' && !a.internal) out.add(a.address);
  } catch {}
  const targets = ['8.8.8.8', '192.168.43.1', '192.168.1.1', '192.168.0.1', '192.168.137.1', '172.20.10.1', '10.0.0.1'];
  const r = await Promise.all(targets.map(probe));
  for (const a of r) if (a) out.add(a);
  return [...out]
    .filter((a) => a !== '0.0.0.0' && !a.startsWith('127.') && !a.startsWith('169.254.'))
    .sort((x, y) => rank(x) - rank(y))
    .slice(0, 4);
}

function writeInfo(o) {
  try { fs.writeFileSync(path.join(siteDir, '_info.json'), JSON.stringify(o)); } catch {}
}

async function refresh() {
  const a = await ips();
  writeInfo({ ok: 1, port: realPort, addrs: a.map((x) => 'http://' + x + ':' + realPort), ts: Date.now() });
}

(async () => {
  patchHtml();
  try {
    const srv = await startLocal({ dir: pickDir(), port: PORT, siteDir, fontDir });
    realPort = srv.port;
  } catch (e) {
    writeInfo({ ok: 0, err: String((e && e.message) || e) });
    return;
  }
  await refresh();
  setInterval(refresh, 8000);
})();
