const E = new TextEncoder();
const D = new TextDecoder();
const json = (o, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const b64u = (buf) => { let s = ''; const a = new Uint8Array(buf); for (let i = 0; i < a.length; i++) s += String.fromCharCode(a[i]); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const unb64u = (s) => { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; const b = atob(s); const a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; };
const safeEq = (a, b) => { a = String(a); b = String(b); if (a.length !== b.length) return false; let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i); return r === 0; };
const randTok = () => b64u(crypto.getRandomValues(new Uint8Array(12)));
const hashPw = async (p) => b64u(await crypto.subtle.digest('SHA-256', E.encode('sen-room|' + String(p))));
const hmacKey = (env) => crypto.subtle.importKey('raw', E.encode('sen4|' + (env.ADMIN_KEY || 'dev')), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
async function makeToken(env, u, s) {
  const p = b64u(E.encode(JSON.stringify({ u, i: Date.now(), s: s || '' })));
  const sig = b64u(await crypto.subtle.sign('HMAC', await hmacKey(env), E.encode(p)));
  return p + '.' + sig;
}
async function readToken(env, t) {
  try {
    const [p, s] = String(t || '').split('.');
    if (!p || !s) return null;
    if (!(await crypto.subtle.verify('HMAC', await hmacKey(env), unb64u(s), E.encode(p)))) return null;
    const o = JSON.parse(D.decode(unb64u(p)));
    if (Date.now() - o.i > 120 * 864e5) return null;
    if (!o.u) return null;
    return { u: o.u, s: o.s || '' };
  } catch { return null; }
}
const rpc = async (env, body) => {
  const st = env.AUTH.get(env.AUTH.idFromName('auth4'));
  const r = await st.fetch('https://auth/rpc', { method: 'POST', body: JSON.stringify(body) });
  return r.json();
};
function ice(env) {
  const l = [{ urls: ['stun:stun.l.google.com:19302', 'stun:stun1.l.google.com:19302'] }];
  if (env.TURN_HOST && env.TURN_USER && env.TURN_PASS) {
    const h = env.TURN_HOST;
    l.push({ urls: [`turn:${h}:80`, `turn:${h}:80?transport=tcp`, `turn:${h}:443`, `turns:${h}:443?transport=tcp`], username: env.TURN_USER, credential: env.TURN_PASS });
  }
  return l;
}
const normRoom = (x) => { const r = String(x || '').trim().toLowerCase().slice(0, 32); return /^[\p{L}\p{N}_-]{2,32}$/u.test(r) ? r : null; };
async function api(req, env, url) {
  const p = url.pathname;
  const body = req.method === 'POST' ? await req.json().catch(() => ({})) : {};
  if (p === '/api/config') return json({ contact: env.CONTACT_TEXT || '' });
  if (p === '/api/debug') return json({ v: 4, adminKeySet: !!env.ADMIN_KEY, turnSet: !!(env.TURN_HOST && env.TURN_USER && env.TURN_PASS) });
  if (p.startsWith('/api/admin/')) {
    const k = req.headers.get('x-admin-key') || '';
    if (!env.ADMIN_KEY || !safeEq(k, env.ADMIN_KEY)) return json({ err: 'unauthorized' }, 401);
    const op = p.slice(11);
    if (!['gen', 'codes', 'users', 'addDays', 'revoke', 'delUser', 'createUser', 'resetPass', 'delCode'].includes(op)) return json({ err: 'nf' }, 404);
    return json(await rpc(env, { ...body, op }));
  }
  if (p === '/api/register' || p === '/api/login') {
    const r = await rpc(env, { op: p.slice(5), u: body.username, p: body.password });
    if (r.err) return json(r, 400);
    return json({ token: await makeToken(env, r.user.name, r.sv), user: r.user });
  }
  const bearer = (req.headers.get('authorization') || '').replace(/^Bearer\s+/i, '') || url.searchParams.get('token');
  const tk = await readToken(env, bearer);
  if (!tk) return json({ err: 'relogin' }, 401);
  const uname = tk.u;
  if (p === '/api/me') { const r = await rpc(env, { op: 'me', u: uname, s: tk.s }); return json(r, r.err ? 401 : 200); }
  if (p === '/api/redeem') { const r = await rpc(env, { op: 'redeem', u: uname, s: tk.s, code: body.code }); return json(r, r.err ? (r.err === 'relogin' ? 401 : 400) : 200); }
  if (p === '/api/ice') return json({ iceServers: ice(env) });
  if (p === '/api/room-info') {
    const room = normRoom(body.room);
    if (!room) return json({ err: 'bad_room' }, 400);
    const stub = env.ROOM.get(env.ROOM.idFromName('r4:' + room));
    const r = await stub.fetch('https://room/info');
    return json(await r.json());
  }
  return json({ err: 'nf' }, 404);
}
async function wsEntry(req, env, url) {
  if (req.headers.get('Upgrade') !== 'websocket') return new Response('websocket only', { status: 426 });
  const pair = new WebSocketPair();
  const [c, s] = Object.values(pair);
  const fail = (code, n) => { s.accept(); s.send(JSON.stringify({ t: 'err', code })); s.close(n, code); return new Response(null, { status: 101, webSocket: c }); };
  const tk = await readToken(env, url.searchParams.get('token'));
  if (!tk) return fail('relogin', 4001);
  const u = tk.u;
  const me = await rpc(env, { op: 'me', u, s: tk.s });
  if (me.err) return fail(me.why === 'other' ? 'kicked' : 'relogin', 4001);
  if (!me.user.active) return fail('sub', 4002);
  const room = normRoom(url.searchParams.get('room'));
  if (!room) return fail('bad_room', 4004);
  const du = new URL(req.url);
  du.searchParams.delete('token');
  du.searchParams.set('u', me.user.name);
  const stub = env.ROOM.get(env.ROOM.idFromName('r4:' + room));
  return stub.fetch(new Request(du.toString(), req));
}
export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    const p = url.pathname;
    try {
      if (p === '/ws') return await wsEntry(req, env, url);
      if (p.startsWith('/api/')) return await api(req, env, url);
    } catch (e) {
      return json({ err: 'server', msg: String((e && e.message) || e) }, 500);
    }
    let path = p;
    if (p === '/') path = '/app4';
    else if (p === '/admin' || p === '/admin/') path = '/admin4';
    return env.ASSETS.fetch(new Request(new URL(path, url).toString(), req));
  },
};
/* ───────────── حساب‌ها و کدها ───────────── */
export class AuthDO {
  constructor(state, env) { this.st = state.storage; this.env = env; }
  async fetch(req) { return json(await this.op(await req.json())); }
  async hash(p, salt) {
    const k = await crypto.subtle.importKey('raw', E.encode(p), 'PBKDF2', false, ['deriveBits']);
    return b64u(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 100000 }, k, 256));
  }
  async op(b) {
    const st = this.st;
    const now = Date.now();
    const key = (n) => 'a:' + String(n || '').trim().toLowerCase();
    const pub = (u) => ({ name: u.name, exp: u.exp, active: u.exp > now, created: u.created });
    const newSv = () => b64u(crypto.getRandomValues(new Uint8Array(9)));
    /* نشست دیگری جای این نشست را گرفته؟ (هر لایسنس فقط یک دستگاه) */
    const other = (u) => !!(u.sv && String(b.s || '') !== u.sv);
    const check = (n, p) => {
      if (!/^[\p{L}\p{N}_.-]{3,20}$/u.test(String(n || '').trim())) return 'bad_username';
      if (String(p || '').length < 6) return 'short_pass';
      return null;
    };
    const make = async (n, p, days) => {
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const u = { name: String(n).trim(), salt: b64u(salt), hash: await this.hash(String(p), salt), exp: days > 0 ? now + days * 864e5 : 0, created: now };
      await st.put(key(n), u);
      return u;
    };
    switch (b.op) {
      case 'register': {
        const e = check(b.u, b.p); if (e) return { err: e };
        if (await st.get(key(b.u))) return { err: 'taken' };
        const u = await make(b.u, b.p, 0);
        u.sv = newSv();
        await st.put(key(b.u), u);
        return { ok: 1, user: pub(u), sv: u.sv };
      }
      case 'login': {
        const u = await st.get(key(b.u));
        if (!u) return { err: 'bad_login' };
        if ((await this.hash(String(b.p || ''), unb64u(u.salt))) !== u.hash) return { err: 'bad_login' };
        u.sv = newSv();
        await st.put(key(b.u), u);
        return { ok: 1, user: pub(u), sv: u.sv };
      }
      case 'me': {
        const u = await st.get(key(b.u));
        if (!u) return { err: 'relogin' };
        if (other(u)) return { err: 'relogin', why: 'other' };
        return { ok: 1, user: pub(u) };
      }
      case 'redeem': {
        const code = String(b.code || '').trim().toUpperCase();
        const u = await st.get(key(b.u));
        if (!u) return { err: 'relogin' };
        if (other(u)) return { err: 'relogin', why: 'other' };
        const c = await st.get('k:' + code);
        if (!c) return { err: 'bad_code' };
        if (c.used) return { err: 'used_code' };
        u.exp = Math.max(u.exp, now) + c.days * 864e5;
        c.used = { by: u.name, at: now };
        await st.put(key(b.u), u);
        await st.put('k:' + code, c);
        return { ok: 1, user: pub(u) };
      }
      case 'gen': {
        const days = Math.min(3650, Math.max(1, parseInt(b.days) || 30));
        const count = Math.min(100, Math.max(1, parseInt(b.count) || 1));
        const A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        const out = [];
        for (let i = 0; i < count; i++) {
          const r = crypto.getRandomValues(new Uint8Array(12));
          let s = '';
          for (let j = 0; j < 12; j++) { s += A[r[j] % A.length]; if (j % 4 === 3 && j < 11) s += '-'; }
          const code = 'SEN-' + s;
          await st.put('k:' + code, { code, days, created: now, used: null });
          out.push(code);
        }
        return { ok: 1, codes: out, days };
      }
      case 'codes': {
        const m = await st.list({ prefix: 'k:' });
        return { codes: [...m.values()].sort((x, y) => y.created - x.created) };
      }
      case 'users': {
        const m = await st.list({ prefix: 'a:' });
        return { users: [...m.values()].map(pub).sort((x, y) => y.created - x.created) };
      }
      case 'addDays': {
        const u = await st.get(key(b.u)); if (!u) return { err: 'nf' };
        const d = Number(b.days) || 0;
        const base = d > 0 ? Math.max(u.exp, now) : u.exp;
        u.exp = Math.max(0, base + d * 864e5);
        await st.put(key(b.u), u);
        return { ok: 1, user: pub(u) };
      }
      case 'revoke': {
        const u = await st.get(key(b.u)); if (!u) return { err: 'nf' };
        u.exp = 0; await st.put(key(b.u), u);
        return { ok: 1 };
      }
      case 'delUser': { await st.delete(key(b.u)); return { ok: 1 }; }
      case 'createUser': {
        const e = check(b.u, b.p); if (e) return { err: e };
        if (await st.get(key(b.u))) return { err: 'taken' };
        return { ok: 1, user: pub(await make(b.u, b.p, Math.max(0, parseInt(b.days) || 0))) };
      }
      case 'resetPass': {
        const u = await st.get(key(b.u)); if (!u) return { err: 'nf' };
        if (String(b.p || '').length < 6) return { err: 'short_pass' };
        const salt = crypto.getRandomValues(new Uint8Array(16));
        u.salt = b64u(salt); u.hash = await this.hash(String(b.p), salt);
        await st.put(key(b.u), u);
        return { ok: 1 };
      }
      case 'delCode': { await st.delete('k:' + String(b.code || '').trim().toUpperCase()); return { ok: 1 }; }
    }
    return { err: 'bad_op' };
  }
}
/* ───────────── اتاق‌ها ───────────── */
const cm = (m) => {
  if (!m || typeof m !== 'object') return null;
  const mode = ['file', 'url', 'live'].includes(m.mode) ? m.mode : null;
  if (!mode) return null;
  const o = { mode, type: m.type === 'audio' ? 'audio' : 'video', name: String(m.name || '').slice(0, 160) };
  if (m.size) o.size = Number(m.size) || 0;
  if (m.dur) o.dur = Number(m.dur) || 0;
  if (m.key) o.key = String(m.key).slice(0, 200);
  if (m.q) o.q = String(m.q).slice(0, 12);
  if (mode === 'url') {
    const u = String(m.url || '');
    if (!/^https?:\/\//i.test(u) || u.length > 1500) return null;
    o.url = u;
  }
  return o;
};
const cleanAct = (a) => {
  if (!a || typeof a !== 'object') return null;
  if (a.type === 'seek') return { type: 'seek', pos: Math.max(0, Number(a.pos) || 0) };
  if (a.type === 'media') { const m = cm(a.media); return m && m.mode !== 'live' ? { type: 'media', media: m } : null; }
  return null;
};
/* تیزر گزینه‌ی نظرسنجی: لینک، یا کلید داده‌ای که کلاینت قبلاً در kv گذاشته */
const cleanTz = (z) => {
  if (!z || typeof z !== 'object') return null;
  const t = ['link', 'img', 'aud', 'vid'].includes(z.t) ? z.t : null;
  if (!t) return null;
  if (t === 'link') {
    const u = String(z.url || '').trim();
    return /^https?:\/\//i.test(u) && u.length <= 500 ? { t, url: u } : null;
  }
  const key = String(z.key || '');
  return /^tz_[\w-]{4,48}$/.test(key) ? { t, key } : null;
};
/* پاک‌سازی گزینه‌ها؛ cur = گزینه‌های موجود (برای جلوگیری از تکرار و سقف) */
function cleanOpts(list, cur, by, max) {
  const out = [];
  let nz = cur.filter((o) => o.tz && o.tz.key).length;
  const ks = new Set(cur.map((o) => o.k));
  const ls = new Set(cur.map((o) => String(o.label).trim().toLowerCase()));
  for (const o of (Array.isArray(list) ? list : [])) {
    if (cur.length + out.length >= max) break;
    const k = String((o && o.k) ?? '').slice(0, 40);
    const label = String((o && o.label) ?? '').slice(0, 100);
    const lk = label.trim().toLowerCase();
    if (!k || !lk || ks.has(k) || ls.has(lk)) continue;
    let tz = cleanTz(o && o.tz);
    if (tz && tz.key) { if (nz >= 6) tz = null; else nz++; }
    ks.add(k); ls.add(lk);
    out.push({ k, label, desc: String((o && o.desc) ?? '').slice(0, 200), tz, act: cleanAct(o && o.act), by });
  }
  return out;
}
/* رأی‌گیری ستاره‌ای: pv = فیلم، pa = آهنگ. مرحلهٔ معرفی (add) ← مرحلهٔ رأی (vote) ← پایانِ ادمین */
const isRate = (p) => !!p && (p.kind === 'pv' || p.kind === 'pa');
const rankKey = (k) => (k === 'pv' ? 'rank_v' : k === 'pa' ? 'rank_a' : '');
const lastKey = (k) => (k === 'pv' ? 'rank_lv' : k === 'pa' ? 'rank_la' : '');
const rateStats = (p) => p.options.map((o) => {
  const rs = (p.rates && p.rates[o.k]) || {};
  let s = 0, c = 0;
  for (const n of Object.keys(rs)) { s += rs[n]; c++; }
  return { o, s, c, a: c ? s / c : 0 };
}).sort((x, y) => y.a - x.a || y.c - x.c);
/* رتبهٔ کلی ماندگار: میانگین امتیاز همهٔ رأی‌گیری‌ها (موارد بدون رأی ثبت نمی‌شوند) */
function rankMerge(cur, stats) {
  const l = cur && Array.isArray(cur.l) ? cur.l.slice() : [];
  for (const x of stats) {
    if (!x.c) continue;
    const id = String(x.o.label).trim().toLowerCase();
    let e = l.find((y) => String(y.n).trim().toLowerCase() === id);
    if (!e) { e = { n: x.o.label, d: '', w: 0, s: 0, c: 0 }; l.push(e); }
    e.w = (e.w || 0) + 1;
    e.s = (e.s || 0) + x.s;
    e.c = (e.c || 0) + x.c;
    e.ts = Date.now();
    if (x.o.desc) e.d = x.o.desc;
    if (x.o.tz && x.o.tz.t === 'link') e.z = x.o.tz.url;
  }
  const av = (y) => (y.c ? y.s / y.c : 0);
  l.sort((a, b) => av(b) - av(a) || (b.c || 0) - (a.c || 0) || (b.ts || 0) - (a.ts || 0));
  return { l: l.slice(0, 150) };
}
/* نتیجهٔ آخرین رأی‌گیری، مرتب از ۱ تا آخر (همهٔ گزینه‌ها) */
const lastRes = (stats, by) => ({
  l: stats.map((x) => {
    const r = { n: x.o.label, d: x.o.desc || '', a: Math.round(x.a * 100) / 100, c: x.c };
    if (x.o.by) r.u = x.o.by;
    if (x.o.tz && x.o.tz.t === 'link') r.z = x.o.tz.url;
    return r;
  }),
  ts: Date.now(), by: by || '',
});
const freshS = () => ({ media: null, playing: false, pos: 0, at: Date.now(), polls: {}, owner: '', ownerName: '', open: false, allow: {}, pw: '', rk: '', inv: '', dep: '', depName: '', ban: {}, areq: {} });
export class RoomDO {
  constructor(ctx, env) {
    this.ctx = ctx; this.env = env;
    this.S = freshS();
    this.reqs = {};
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
    ctx.blockConcurrencyWhile(async () => {
      const s = await ctx.storage.get('S');
      if (s) this.S = Object.assign(freshS(), s);
      if (!this.S.ban || typeof this.S.ban !== 'object') this.S.ban = {};
      if (!this.S.areq || typeof this.S.areq !== 'object') this.S.areq = {};
    });
  }
  save() { this.ctx.storage.put('S', this.S); }
  cur() { const S = this.S; return S.playing ? S.pos + (Date.now() - S.at) / 1000 : S.pos; }
  playObj() { return { playing: this.S.playing, pos: this.cur(), at: Date.now() }; }
  /* اتصال عضو واقعی: id دارد، اخراج نشده و از نوع «درخواست دسترسی» نیست */
  live(a) { return !!a && !!a.id && !a.kicked && !a.areq; }
  members(exId) {
    return this.ctx.getWebSockets().map((w) => w.deserializeAttachment()).filter((a) => this.live(a) && a.id !== exId).map((a) => ({ id: a.id, name: a.name }));
  }
  bc(o, except) {
    const m = JSON.stringify(o);
    for (const w of this.ctx.getWebSockets()) {
      if (w === except) continue;
      if (!this.live(w.deserializeAttachment())) continue;
      try { w.send(m); } catch {}
    }
  }
  /* پاک‌کردن تیزرهای یک نظرسنجی تمام‌شده */
  dropTz(p) {
    for (const o of (p && p.options) || []) {
      if (o.tz && o.tz.key) {
        this.ctx.storage.delete('kv:' + o.tz.key);
        this.bc({ t: 'set', key: o.tz.key, value: null, by: '', id: '' });
      }
    }
  }
  /* ثبت نتیجهٔ رأی‌گیری ستاره‌ای در رتبهٔ کلی و «آخرین نتیجه» */
  async rankAdd(p, stats) {
    const key = rankKey(p.kind), lk = lastKey(p.kind);
    if (!key) return;
    const cur = await this.ctx.storage.get('kv:' + key);
    const val = rankMerge(cur, stats);
    const last = lastRes(stats, p.by);
    await this.ctx.storage.put('kv:' + key, val);
    await this.ctx.storage.put('kv:' + lk, last);
    this.bc({ t: 'set', key, value: val, by: '', id: '' });
    this.bc({ t: 'set', key: lk, value: last, by: '', id: '' });
  }
  /* ادمین، معاون و اجازه‌ها */
  roomInfo() { const S = this.S; return { owner: S.ownerName || '', dep: S.depName || '', open: !!S.open, allow: Object.keys(S.allow || {}), locked: !!S.pw }; }
  isOwner(a) { return !!a && !!a.name && !!this.S.owner && a.name.toLowerCase() === this.S.owner; }
  isDep(a) { return !!a && !!a.name && !!this.S.dep && a.name.toLowerCase() === this.S.dep; }
  priv(a) { return this.live(a) && (this.isOwner(a) || this.isDep(a)); }
  infoFor(a) {
    const S = this.S, o = this.roomInfo();
    if (this.isOwner(a)) o.inv = S.inv;
    if (this.priv(a)) {
      o.ban = Object.values(S.ban).map((x) => x.name);
      o.areq = Object.values(S.areq).map((x) => x.name);
    }
    return o;
  }
  bcRoom() {
    for (const w of this.ctx.getWebSockets()) {
      const b = w.deserializeAttachment();
      if (!this.live(b)) continue;
      try { w.send(JSON.stringify({ t: 'room', ...this.infoFor(b) })); } catch {}
    }
  }
  ownerOnline() { return this.members().some((x) => x.name.toLowerCase() === this.S.owner); }
  canPick(a) { const S = this.S; return this.isOwner(a) || S.open || !!S.allow[a.name.toLowerCase()] || !S.owner || !this.ownerOnline(); }
  findById(id) {
    for (const w of this.ctx.getWebSockets()) { const b = w.deserializeAttachment(); if (this.live(b) && b.id === id) return w; }
    return null;
  }
  sendOwner(o) {
    const m = JSON.stringify(o);
    for (const w of this.ctx.getWebSockets()) { const b = w.deserializeAttachment(); if (this.live(b) && this.isOwner(b)) { try { w.send(m); } catch {} } }
  }
  /* پاسخ به کاربر مسدودی که درخواست دسترسی داده */
  answer(low, ok) {
    const m = JSON.stringify({ t: 'areq', st: ok ? 'ok' : 'no' });
    for (const w of this.ctx.getWebSockets()) {
      const b = w.deserializeAttachment();
      if (b && b.areq && b.low === low) {
        try { w.send(m); } catch {}
        try { w.close(1000, 'done'); } catch {}
      }
    }
  }
  prune() { const n = Date.now(); for (const k of Object.keys(this.reqs)) if (n - this.reqs[k].ts > 300000) delete this.reqs[k]; }
  request(ws, a, o) {
    this.prune();
    for (const k of Object.keys(this.reqs)) if (this.reqs[k].mid === a.id) delete this.reqs[k];
    const rid = crypto.randomUUID().slice(0, 8);
    this.reqs[rid] = { rid, by: a.name, mid: a.id, media: o, ts: Date.now() };
    this.sendOwner({ t: 'perm-req', rid, by: a.name, name: o.name, type: o.type, mode: o.mode });
    try { ws.send(JSON.stringify({ t: 'perm', st: 'wait', owner: this.S.ownerName })); } catch {}
  }
  async fetch(req) {
    const url = new URL(req.url);
    const S = this.S;
    if (url.pathname === '/info') return json({ exists: !!S.owner, locked: !!S.pw });
    const name = (url.searchParams.get('u') || '?').slice(0, 30);
    const low = name.toLowerCase();
    const cid = (url.searchParams.get('cid') || '').slice(0, 40);
    const q = (k, n) => (url.searchParams.get(k) || '').slice(0, n);
    const pair = new WebSocketPair();
    const [c, s] = Object.values(pair);
    const rej = (code, n) => { s.accept(); s.send(JSON.stringify({ t: 'err', code })); s.close(n, code); return new Response(null, { status: 101, webSocket: c }); };
    /* اتصال ویژهٔ «درخواست دسترسی» برای کاربر مسدود */
    if (q('areq', 2) === '1') {
      if (!S.owner) return rej('no_room', 4007);
      if (S.owner !== low && S.ban[low]) {
        const old = Object.keys(S.areq);
        if (!S.areq[low] && old.length >= 30) delete S.areq[old[0]];
        S.areq[low] = { name, ts: Date.now() };
        this.ctx.acceptWebSocket(s);
        s.serializeAttachment({ areq: 1, low, name });
        s.send(JSON.stringify({ t: 'areq', st: 'sent' }));
        this.save();
        this.bcRoom();
        return new Response(null, { status: 101, webSocket: c });
      }
      s.accept();
      s.send(JSON.stringify({ t: 'areq', st: 'free' }));
      s.close(1000, 'free');
      return new Response(null, { status: 101, webSocket: c });
    }
    if (!S.owner) {
      if (q('create', 2) !== '1') return rej('no_room', 4007);
      const rp = q('rp', 40).trim();
      S.owner = low; S.ownerName = name;
      S.pw = rp.length >= 4 ? await hashPw(rp) : '';
      S.rk = randTok(); S.inv = randTok();
      this.save();
    } else {
      if (S.owner !== low && S.ban[low]) return rej('banned', 4009);
      if (!S.rk) { S.rk = randTok(); S.inv = randTok(); this.save(); }
      if (S.pw && S.owner !== low) {
        const rp = q('rp', 40), rk = q('rk', 60), inv = q('inv', 60);
        let ok = (rk && safeEq(rk, S.rk)) || (inv && safeEq(inv, S.inv));
        if (!ok && rp) ok = safeEq(await hashPw(rp), S.pw);
        if (!ok) return rej(rp ? 'bad_pw' : 'need_pw', 4008);
      }
    }
    let replaced = false;
    for (const w of this.ctx.getWebSockets()) {
      const a = w.deserializeAttachment();
      if (this.live(a) && cid && a.cid === cid && a.name === name) { replaced = true; try { w.close(4005, 'replaced'); } catch {} }
    }
    if (!replaced && this.members().length >= 10) return rej('full', 4003);
    const id = crypto.randomUUID().slice(0, 8);
    const rec = { id, name, cid };
    this.ctx.acceptWebSocket(s);
    s.serializeAttachment(rec);
    s.send(JSON.stringify({ t: 'init', you: { id, name }, members: this.members(), media: S.media, play: this.playObj(), now: Date.now(), polls: Object.values(S.polls), room: this.infoFor(rec), rk: S.rk }));
    const kv = await this.ctx.storage.list({ prefix: 'kv:' });
    for (const [k, v] of kv) s.send(JSON.stringify({ t: 'set', key: k.slice(3), value: v, init: 1 }));
    if (S.owner === low) {
      this.prune();
      for (const r of Object.values(this.reqs)) s.send(JSON.stringify({ t: 'perm-req', rid: r.rid, by: r.by, name: r.media.name, type: r.media.type, mode: r.media.mode }));
    }
    if (!replaced) this.bc({ t: 'log', k: 'join', name, members: this.members() }, s);
    if (this.priv(rec)) this.bcRoom();
    return new Response(null, { status: 101, webSocket: c });
  }
  setMedia(m, byName, byId) {
    const S = this.S;
    const o = { ...m, id: crypto.randomUUID().slice(0, 8), by: byName };
    if (o.mode === 'live') o.owner = byId;
    S.media = o; S.playing = false; S.pos = 0; S.at = Date.now();
    this.save();
    this.bc({ t: 'media', media: o, play: this.playObj(), by: byName });
  }
  resolve(id, force, exId) {
    const S = this.S;
    const p = S.polls[id]; if (!p) return;
    /* رأی‌گیری ستاره‌ای: فقط با دستور ادمین تمام می‌شود */
    if (isRate(p)) {
      if (!force) return;
      const st = rateStats(p);
      const has = st.some((x) => x.c > 0);
      this.dropTz(p);
      delete S.polls[id];
      this.save();
      if (!has) { this.bc({ t: 'poll-end', id, k: null }); return; }
      this.rankAdd(p, st).catch(() => {});
      this.bc({ t: 'poll-end', id, k: 'rank', kind: p.kind, title: p.title, n: st.length });
      return;
    }
    /* رأی‌گیری بله/خیر (مثل «ادامه از جایی که بودیم؟») */
    const names = new Set(this.members(exId).map((x) => x.name.toLowerCase()));
    const voted = Object.keys(p.votes).filter((n) => names.has(n));
    if (!force && (names.size === 0 || voted.length < names.size)) return;
    const cnt = {};
    for (const n of voted) cnt[p.votes[n]] = (cnt[p.votes[n]] || 0) + 1;
    const ent = Object.entries(cnt).sort((x, y) => y[1] - x[1]);
    if (!ent.length) { this.dropTz(p); delete S.polls[id]; this.save(); this.bc({ t: 'poll-end', id, k: null }); return; }
    if (ent.length > 1 && ent[0][1] === ent[1][1]) { p.votes = {}; this.save(); this.bc({ t: 'poll-tie', poll: p }); return; }
    const opt = p.options.find((o) => o.k === ent[0][0]);
    this.dropTz(p);
    delete S.polls[id];
    this.bc({ t: 'poll-end', id, k: opt.k, label: opt.label, kind: p.kind, title: p.title });
    if (opt.act && opt.act.type === 'seek') {
      S.pos = opt.act.pos; S.at = Date.now(); this.save();
      this.bc({ t: 'seek', pos: S.pos, playing: S.playing, at: S.at, by: null });
    } else if (opt.act && opt.act.type === 'media') {
      this.setMedia(opt.act.media, p.by, '');
    } else this.save();
  }
  async webSocketMessage(ws, raw) {
    if (typeof raw !== 'string' || raw.length > 900000) return;
    let m; try { m = JSON.parse(raw); } catch { return; }
    const a = ws.deserializeAttachment(); if (!this.live(a)) return;
    const S = this.S;
    switch (m.t) {
      case 'time': ws.send(JSON.stringify({ t: 'time', c: m.c, s: Date.now() })); break;
      case 'get-state': ws.send(JSON.stringify({ t: 'state', media: S.media, play: this.playObj() })); break;
      case 'chat': {
        const text = String(m.text || '').trim().slice(0, 500);
        if (text) this.bc({ t: 'chat', id: a.id, name: a.name, text, ts: Date.now() });
        break;
      }
      case 'media': {
        const o = cm(m.media); if (!o) break;
        if (this.canPick(a)) this.setMedia(o, a.name, a.id);
        else this.request(ws, a, o);
        break;
      }
      case 'perm-res': {
        if (!this.isOwner(a)) return;
        const r = this.reqs[m.rid]; if (!r) return;
        delete this.reqs[m.rid];
        const to = this.findById(r.mid);
        if (m.ok) {
          if (m.always) { S.allow[r.by.toLowerCase()] = 1; this.save(); this.bcRoom(); }
          if (Date.now() - r.ts < 300000) this.setMedia(r.media, r.by, r.mid);
          if (to) { try { to.send(JSON.stringify({ t: 'perm', st: 'ok' })); } catch {} }
        } else if (to) { try { to.send(JSON.stringify({ t: 'perm', st: 'no' })); } catch {} }
        break;
      }
      case 'room-set': {
        if (!this.isOwner(a)) return;
        if (typeof m.open === 'boolean') S.open = m.open;
        if (m.clearAllow) S.allow = {};
        if (typeof m.revoke === 'string') delete S.allow[m.revoke.toLowerCase()];
        if (typeof m.owner === 'string') {
          const t = this.members().find((x) => x.name.toLowerCase() === m.owner.toLowerCase());
          if (t) {
            S.owner = t.name.toLowerCase(); S.ownerName = t.name;
            if (S.dep === S.owner) { S.dep = ''; S.depName = ''; }
          }
        }
        if (typeof m.pass === 'string') {
          const p = m.pass.trim().slice(0, 40);
          if (p === '' || p.length >= 4) {
            S.pw = p ? await hashPw(p) : '';
            S.rk = randTok();
            this.bc({ t: 'rk', rk: S.rk });
          }
        }
        if (m.newInv) S.inv = randTok();
        this.save(); this.bcRoom();
        break;
      }
      /* معاون: فقط ادمین تعیین و برکنار می‌کند */
      case 'dep': {
        if (!this.isOwner(a)) return;
        const n = String(m.name || '').trim().toLowerCase();
        if (!n) {
          if (S.dep) {
            const old = S.depName;
            S.dep = ''; S.depName = '';
            this.save(); this.bcRoom();
            this.bc({ t: 'log', k: 'undep', name: old, by: a.name, members: this.members() });
          }
          break;
        }
        if (n === S.owner) return;
        const t = this.members().find((x) => x.name.toLowerCase() === n);
        if (!t) return;
        S.dep = n; S.depName = t.name;
        this.save(); this.bcRoom();
        this.bc({ t: 'log', k: 'dep', name: t.name, by: a.name, members: this.members() });
        break;
      }
      /* اخراج و مسدودکردن: ادمین (همه) و معاون (فقط اعضای عادی) */
      case 'kick': {
        if (!this.priv(a)) return;
        const n = String(m.name || '').trim().toLowerCase();
        if (!n || n === a.name.toLowerCase() || n === S.owner) return;
        if (!this.isOwner(a) && n === S.dep) return;
        const hit = [];
        for (const w of this.ctx.getWebSockets()) {
          const b = w.deserializeAttachment();
          if (this.live(b) && b.name.toLowerCase() === n) hit.push([w, b]);
        }
        if (!hit.length) return;
        const nm = hit[0][1].name;
        const keys = Object.keys(S.ban);
        if (!S.ban[n] && keys.length >= 100) delete S.ban[keys[0]];
        S.ban[n] = { name: nm, ts: Date.now(), by: a.name };
        delete S.areq[n]; delete S.allow[n];
        if (S.dep === n) { S.dep = ''; S.depName = ''; }
        for (const [w, b] of hit) {
          try { w.serializeAttachment({ ...b, kicked: 1 }); } catch {}
          try { w.send(JSON.stringify({ t: 'err', code: 'banned' })); } catch {}
          try { w.close(4009, 'banned'); } catch {}
        }
        this.save();
        this.bc({ t: 'log', k: 'kick', name: nm, by: a.name, members: this.members() });
        this.bcRoom();
        for (const id of Object.keys(S.polls)) this.resolve(id, false);
        break;
      }
      /* اجازهٔ ورود دوباره / پاسخ به درخواست دسترسی */
      case 'unban': case 'areq-res': {
        if (!this.priv(a)) return;
        const n = String(m.name || '').trim().toLowerCase();
        if (!n) return;
        const ok = m.t === 'unban' ? true : !!m.ok;
        const had = S.ban[n];
        const nm = (S.areq[n] && S.areq[n].name) || (had && had.name) || n;
        delete S.areq[n];
        if (ok && had) {
          delete S.ban[n];
          this.bc({ t: 'log', k: 'unban', name: nm, by: a.name, members: this.members() });
        }
        this.save(); this.bcRoom();
        this.answer(n, ok);
        break;
      }
      case 'room-delete': {
        if (!this.isOwner(a)) return;
        this.bc({ t: 'room-deleted', by: a.name });
        for (const w of this.ctx.getWebSockets()) { try { w.close(4006, 'deleted'); } catch {} }
        this.S = freshS();
        this.reqs = {};
        await this.ctx.storage.deleteAll();
        break;
      }
      case 'play': case 'pause': case 'seek': {
        const pos = Math.max(0, Number(m.pos) || 0);
        if (m.t === 'play') { S.playing = true; S.pos = pos; }
        else if (m.t === 'pause') { S.playing = false; S.pos = pos; }
        else S.pos = pos;
        S.at = Date.now(); this.save();
        this.bc({ t: m.t, pos: S.pos, playing: S.playing, at: S.at, by: a.name, id: a.id });
        break;
      }
      case 'ended': {
        if (S.media && S.media.id === m.mid) {
          const nx = cm(m.next);
          if (nx) this.setMedia(nx, a.name, a.id);
          else { S.playing = false; S.at = Date.now(); this.save(); this.bc({ t: 'pause', pos: S.pos, playing: false, at: S.at, by: null }); }
        }
        break;
      }
      case 'sig': {
        for (const w of this.ctx.getWebSockets()) {
          const b = w.deserializeAttachment();
          if (this.live(b) && b.id === m.to) { try { w.send(JSON.stringify({ t: 'sig', from: a.id, data: m.data })); } catch {} }
        }
        break;
      }
      case 'relay': this.bc({ t: 'relay', from: a.id, data: m.data }, ws); break;
      case 'set': {
        const key = String(m.key || '').slice(0, 64);
        if (!/^[\w:.-]+$/.test(key)) return;
        /* فهرست رتبه‌ها فقط به دست ادمین پاک یا ویرایش می‌شود */
        if (key.startsWith('rank_') && !this.isOwner(a)) return;
        if (m.value === null || m.value === undefined) await this.ctx.storage.delete('kv:' + key);
        else {
          if (JSON.stringify(m.value).length > 600000) return;
          await this.ctx.storage.put('kv:' + key, m.value);
        }
        this.bc({ t: 'set', key, value: m.value === undefined ? null : m.value, by: a.name, id: a.id });
        break;
      }
      case 'poll-start': {
        const p = m.poll || {};
        const kind = String(p.kind || '').slice(0, 20);
        const rk = kind === 'pv' || kind === 'pa';
        const options = cleanOpts(p.options, [], a.name, 20);
        if (options.length < (rk ? 1 : 2) || Object.keys(S.polls).length >= 5) return;
        /* از هر نوع رأی‌گیری ستاره‌ای هم‌زمان فقط یکی */
        if (rk && Object.values(S.polls).some((x) => x.kind === kind)) return;
        const title = kind === 'pv' ? '🎬 امشب چی ببینیم؟' : kind === 'pa' ? '🎵 امشب چی گوش بدیم؟' : String(p.title || '').slice(0, 120);
        const id = crypto.randomUUID().slice(0, 8);
        S.polls[id] = { id, kind, title, options, votes: {}, rates: {}, phase: rk ? 'add' : 'vote', by: a.name, ts: Date.now() };
        this.save();
        this.bc({ t: 'poll', poll: S.polls[id], isNew: true });
        break;
      }
      /* معرفی فیلم/آهنگ تازه: هر عضو، تا وقتی ادمین معرفی را نبسته */
      case 'poll-add': {
        const p = S.polls[String(m.id)];
        if (!p || !isRate(p) || p.phase !== 'add') return;
        const add = cleanOpts(m.options, p.options, a.name, 20);
        if (!add.length) return;
        p.options.push(...add);
        this.save();
        this.bc({ t: 'poll', poll: p });
        break;
      }
      /* بستن مرحلهٔ معرفی: فقط ادمین */
      case 'poll-lock': {
        if (!this.isOwner(a)) return;
        const p = S.polls[String(m.id)];
        if (!p || !isRate(p) || p.phase !== 'add') return;
        p.phase = 'vote';
        this.save();
        this.bc({ t: 'poll', poll: p });
        break;
      }
      /* حذف یک مورد: معرفی‌کننده (تا پیش از بستن معرفی) یا ادمین */
      case 'poll-rm': {
        const p = S.polls[String(m.id)];
        if (!p || !isRate(p)) return;
        const o = p.options.find((x) => x.k === String(m.k));
        if (!o) return;
        if (!(this.isOwner(a) || (p.phase === 'add' && o.by === a.name))) return;
        this.dropTz({ options: [o] });
        p.options = p.options.filter((x) => x.k !== o.k);
        if (p.rates) delete p.rates[o.k];
        if (!p.options.length) {
          delete S.polls[p.id];
          this.save();
          this.bc({ t: 'poll-end', id: p.id, k: null });
          break;
        }
        this.save();
        this.bc({ t: 'poll', poll: p });
        break;
      }
      case 'vote': {
        const p = S.polls[m.id];
        if (!p || isRate(p) || !p.options.some((o) => o.k === m.k)) return;
        p.votes[a.name.toLowerCase()] = m.k;
        this.save();
        this.bc({ t: 'poll', poll: p });
        this.resolve(p.id, false);
        break;
      }
      case 'rate': {
        const p = S.polls[m.id];
        if (!p || !isRate(p) || !p.options.some((o) => o.k === m.k)) return;
        const v = Math.round(Number(m.v));
        if (!p.rates) p.rates = {};
        const r = p.rates[m.k] || (p.rates[m.k] = {});
        const n = a.name.toLowerCase();
        if (v >= 1 && v <= 5) r[n] = v; else delete r[n];
        this.save();
        this.bc({ t: 'poll', poll: p });
        break;
      }
      /* پایان‌دادن: رأی‌گیری ستاره‌ای فقط ادمین؛ بله/خیر ادمین یا سازنده */
      case 'poll-end': {
        const p = S.polls[String(m.id)];
        if (!p) break;
        if (!(this.isOwner(a) || (!isRate(p) && p.by === a.name))) return;
        this.resolve(p.id, true);
        break;
      }
      /* حذف رأی‌گیری بدون ثبت نتیجه: فقط ادمین */
      case 'poll-del': {
        if (!this.isOwner(a)) return;
        const p = S.polls[String(m.id)];
        if (!p) break;
        this.dropTz(p);
        delete S.polls[p.id];
        this.save();
        this.bc({ t: 'poll-end', id: p.id, k: null });
        break;
      }
    }
  }
  gone(ws, code) {
    const a = ws.deserializeAttachment();
    if (!this.live(a) || code === 4005 || code === 4006) return;
    const members = this.members(a.id);
    this.bc({ t: 'log', k: 'leave', name: a.name, members }, ws);
    for (const id of Object.keys(this.S.polls)) this.resolve(id, false, a.id);
    if (!members.length) {
      const S = this.S;
      if (S.playing) { S.pos = this.cur(); S.playing = false; S.at = Date.now(); }
      /* رأی‌گیری ستاره‌ای می‌ماند تا ادمین ببندد؛ فقط بله/خیرها پاک می‌شوند */
      for (const id of Object.keys(S.polls)) {
        if (!isRate(S.polls[id])) { this.dropTz(S.polls[id]); delete S.polls[id]; }
      }
      this.save();
    }
  }
  async webSocketClose(ws, code) {
    this.gone(ws, code);
    try { ws.close(code >= 1000 && code < 5000 && code !== 1005 && code !== 1006 ? code : 1000); } catch {}
  }
  async webSocketError(ws) { this.gone(ws, 1006); }
}
