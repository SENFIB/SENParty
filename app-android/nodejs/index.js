// ---- compatibility for old Node 12 inside the phone plugin ----
(function () {
  try {
    if (!String.prototype.replaceAll) {
      Object.defineProperty(String.prototype, 'replaceAll', {
        configurable: true,
        writable: true,
        value: function (a, b) {
          if (a instanceof RegExp) return this.replace(a, b);
          var re = new RegExp(String(a).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
          return this.replace(re, b);
        }
      });
    }
    var atFn = function (n) {
      n = Math.trunc(n) || 0;
      if (n < 0) n += this.length;
      if (n < 0 || n >= this.length) return undefined;
      return this[n];
    };
    [Array.prototype, String.prototype, Uint8Array.prototype].forEach(function (p) {
      if (!p.at) Object.defineProperty(p, 'at', { configurable: true, writable: true, value: atFn });
    });
    if (!Object.hasOwn) {
      Object.hasOwn = function (o, k) { return Object.prototype.hasOwnProperty.call(o, k); };
    }
    var _ts = Buffer.prototype.toString;
    Buffer.prototype.toString = function (enc, s, e) {
      if (enc === 'base64url') {
        return _ts.call(this, 'base64', s, e).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
      }
      return _ts.apply(this, arguments);
    };
    var _from = Buffer.from;
    Buffer.from = function () {
      if (arguments[1] === 'base64url') arguments[1] = 'base64';
      return _from.apply(Buffer, arguments);
    };
    var crypto = require('crypto');
    if (!crypto.randomUUID) {
      crypto.randomUUID = function () {
        var b = crypto.randomBytes(16);
        b[6] = (b[6] & 15) | 64;
        b[8] = (b[8] & 63) | 128;
        var h = b.toString('hex');
        return h.slice(0, 8) + '-' + h.slice(8, 12) + '-' + h.slice(12, 16) + '-' + h.slice(16, 20) + '-' + h.slice(20);
      };
    }
  } catch (e) {}
})();
const fs = require('fs');
const os = require('os');
const path = require('path');
const dgram = require('dgram');
const http = require('http');
const errs = [];
const logs = [];
function add(s) {
  try {
    logs.push(new Date().toISOString().slice(11, 19) + ' ' + String(s).slice(0, 300));
    if (logs.length > 120) logs.shift();
  } catch (x) {}
}
function note(e) {
  try {
    const t = String((e && e.stack) || e);
    errs.push(t);
    if (errs.length > 20) errs.shift();
    add('ERR ' + t.split('\n')[0]);
  } catch (x) {}
}
process.on('uncaughtException', note);
process.on('unhandledRejection', note);
const PORT = 8787;
const SITE = path.join(__dirname, 'site');
function dump() {
  return 'node ' + process.version + '\n' +
    'dir: ' + __dirname + '\n' +
    'time: ' + new Date().toISOString() + '\n\n' +
    'REQUESTS (old to new):\n' + logs.join('\n') + '\n\n' +
    'ERRORS:\n' + (errs.length ? errs.join('\n---\n') : 'none');
}
// ---- log every request, and answer 500 instead of hanging on a crash ----
(function () {
  try {
    const oe = http.Server.prototype.emit;
    http.Server.prototype.emit = function (ev, req, res) {
      if (ev === 'upgrade') {
        try { add('WS ' + String(req.url).slice(0, 80)); } catch (e) {}
      }
      if (ev === 'request') {
        try {
          if (req.url === '/_log') {
            res.writeHead(200, { 'content-type': 'text/plain; charset=utf-8', 'cache-control': 'no-store' });
            res.end(dump());
            return true;
          }
          const u = req.method + ' ' + String(req.url).slice(0, 100);
          let body = '';
          const oend = res.end;
          res.end = function (c) {
            try {
              if (c && (res.statusCode >= 400 || /^\/api\//.test(req.url))) body = String(c).slice(0, 200);
            } catch (e) {}
            return oend.apply(this, arguments);
          };
          res.on('finish', function () {
            add(u + ' -> ' + res.statusCode + (body ? ' ' + body : ''));
          });
        } catch (e) {}
        try {
          return oe.apply(this, arguments);
        } catch (e) {
          note(e);
          try {
            if (!res.headersSent) {
              res.writeHead(500, { 'content-type': 'application/json' });
              res.end('{"err":"server_error"}');
            }
          } catch (x) {}
          return true;
        }
      }
      return oe.apply(this, arguments);
    };
  } catch (e) {}
})();
function pickDir() {
  const list = [];
  if (process.env.DATADIR) list.push(path.join(process.env.DATADIR, 'sen-local'));
  list.push(path.join(__dirname, 'data'));
  list.push(path.join(os.tmpdir(), 'sen-local'));
  for (let i = 0; i < list.length; i++) {
    const d = list[i];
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
    const orig = fs.readFileSync(f, 'utf8');
    let h = orig;
    // remove the old debug button if an earlier run left it in the file
    h = h.replace(/<script data-sen-dbg="1">[\s\S]*?<\/script>/g, '');
    if (h.indexOf('/app4o.js') < 0) h = h.replace('</body>', '<script src="/app4o.js"></script></body>');
    if (h !== orig) fs.writeFileSync(f, h);
  } catch (e) { note(e); }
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
      const arr = n[k] || [];
      for (let j = 0; j < arr.length; j++) {
        const i = arr[j];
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
  for (let i = 0; i < got.length; i++) if (got[i]) all.push(got[i]);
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
  } catch (e) { note(e); }
}
function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}
function fallback(err) {
  note(err);
  write({ ok: 0, err: String((err && err.message) || err) });
  http.createServer(function (q, r) {
    r.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
    r.end('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
      '<body style="font:13px monospace;padding:14px;background:#111;color:#eee">' +
      '<h3>SENParty phone server: DIAGNOSTIC</h3>' +
      '<pre style="white-space:pre-wrap;word-break:break-all">' + esc(dump()) + '</pre></body>');
  }).on('error', note).listen(PORT, '0.0.0.0');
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
    add('server started on ' + port);
    refresh(port);
    setInterval(function () { refresh(port); }, 8000);
  } catch (e) {
    fallback(e);
  }
})();
