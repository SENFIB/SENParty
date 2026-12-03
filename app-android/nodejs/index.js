const fs = require('fs');
const os = require('os');
const path = require('path');
const dgram = require('dgram');

process.on('uncaughtException', function () {});
process.on('unhandledRejection', function () {});

const PORT = 8787;
const SITE = path.join(__dirname, 'site');

function pickDir() {
  const list = [];
  if (process.env.DATADIR) list.push(path.join(process.env.DATADIR, 'sen-local'));
  list.push(path.join(__dirname, 'data'));
  list.push(path.join(os.tmpdir(), 'sen-local'));
  for (const d of list) {
    try {
      fs.mkdirSync(d, { recursive: true });
      fs.accessSync(d, fs.constants.W_OK);
      return d;
    } catch (e) {}
  }
  return list[list.length - 1];
}

function patchHtml() {
  try {
    const f = path.join(SITE, 'app4.html');
    let h = fs.readFileSync(f, 'utf8');
    if (h.indexOf('/app4o.js') < 0) {
      h = h.replace('</body>', '<script src="/app4o.js"></script></body>');
      fs.writeFileSync(f, h);
    }
  } catch (e) {}
}

function rank(a) {
  if (/^192\.168\./.test(a)) return 0;
  const m = /^172\.(\d+)\./.exec(a);
  if (m && +m[1] >= 16 && +m[1] <= 31) return 1;
  if (/^10\./.test(a)) return 2;
  return 3;
}

function fromIfaces() {
  const r = [];
  try {
    const n = os.networkInterfaces();
    for (const k in n) {
      for (const i of n[k] || []) {
        if (i && (i.family === 'IPv4' || i.family === 4) && !i.internal) r.push(i.address);
      }
    }
  } catch (e) {}
  return r;
}

function probe(host) {
  return new Promise(function (res) {
    let done = false;
    let s = null;
    function fin(v) {
      if (done) return;
      done = true;
      try { if (s) s.close(); } catch (e) {}
      res(v);
    }
    try {
      s = dgram.createSocket('udp4');
      s.on('error', function () { fin(null); });
      s.connect(53, host, function () {
        try {
          const a = s.address().address;
          fin(a && a !== '0.0.0.0' && a.indexOf('127.') !== 0 ? a : null);
        } catch (e) { fin(null); }
      });
      setTimeout(function () { fin(null); }, 1500);
    } catch (e) { fin(null); }
  });
}

async function ips() {
  let all = fromIfaces();
  const hosts = ['8.8.8.8', '192.168.43.1', '192.168.1.1', '192.168.0.1', '192.168.137.1', '172.20.10.1', '10.0.0.1'];
  const got = await Promise.all(hosts.map(probe));
  for (const g of got) if (g) all.push(g);
  const seen = {};
  all = all.filter(function (a) {
    if (!a || seen[a]) return false;
    seen[a] = 1;
    return true;
  });
  all.sort(function (a, b) { return rank(a) - rank(b); });
  return all.slice(0, 4);
}

function write(o) {
  try { fs.writeFileSync(path.join(SITE, '_info.json'), JSON.stringify(o)); } catch (e) {}
}

async function refresh(port) {
  try {
    const a = await ips();
    write({ ok: 1, port: port, addrs: a.map(function (x) { return 'http://' + x + ':' + port; }), ts: Date.now() });
  } catch (e) {}
}

(async function () {
  patchHtml();
  try {
    const mod = require('./localserver.js');
    const srv = await mod.startLocal({
      dir: pickDir(),
      port: PORT,
      siteDir: SITE,
      fontDir: path.join(__dirname, 'node_modules', 'vazirmatn')
    });
    const port = (srv && srv.port) || PORT;
    refresh(port);
    setInterval(function () { refresh(port); }, 8000);
  } catch (e) {
    write({ ok: 0, err: String((e && e.message) || e) });
  }
})();
