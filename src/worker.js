const enc = new TextEncoder();
const dec = new TextDecoder();
const DAY = 86400000;

function b64u(buf) {
  const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  let s = '';
  for (const b of bytes) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}
function unb64u(s) {
  s = s.replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  const bin = atob(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
  });

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function genCode() {
  const r = crypto.getRandomValues(new Uint8Array(12));
  let s = '';
  r.forEach((b, i) => {
    s += ALPHABET[b % 32];
    if (i % 4 === 3 && i < 11) s += '-';
  });
  return 'SEN-' + s;
}

/* ===================== حساب‌ها و اشتراک ===================== */
export class AuthDO {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.env = env;
  }

  async key() {
    let s = await this.ctx.storage.get('secret');
    if (!s) {
      s = b64u(crypto.getRandomValues(new Uint8Array(32)));
      await this.ctx.storage.put('secret', s);
    }
    return crypto.subtle.importKey('raw', enc.encode(s), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
  }

  async makeToken(username) {
    const payload = b64u(enc.encode(JSON.stringify({ u: username, e: Date.now() + 60 * DAY })));
    const sig = await crypto.subtle.sign('HMAC', await this.key(), enc.encode(payload));
    return payload + '.' + b64u(sig);
  }

  async readToken(token) {
    try {
      const [payload, sig] = String(token || '').split('.');
      if (!payload || !sig) return null;
      const ok = await crypto.subtle.verify('HMAC', await this.key(), unb64u(sig), enc.encode(payload));
      if (!ok) return null;
      const d = JSON.parse(dec.decode(unb64u(payload)));
      if (d.e < Date.now()) return null;
      return d.u;
    } catch (e) {
      return null;
    }
  }

  async hashPw(pw, salt) {
    const k = await crypto.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 100000 }, k, 256);
    return b64u(bits);
  }

  profile(rec) {
    return { username: rec.username, name: rec.name, expires: rec.expires, active: rec.expires > Date.now() };
  }

  async userFromToken(token) {
    const u = await this.readToken(token);
    if (!u) return null;
    return (await this.ctx.storage.get('u:' + u)) || null;
  }

  async fetch(request) {
    const path = new URL(request.url).pathname;
    const b = await request.json().catch(() => ({}));
    const st = this.ctx.storage;

    if (path === '/register') {
      const username = String(b.username || '').trim().toLowerCase();
      const password = String(b.password || '');
      if (!/^[a-z0-9_]{3,20}$/.test(username))
        return json({ error: 'نام کاربری باید ۳ تا ۲۰ حرف انگلیسی، عدد یا _ باشد' }, 400);
      if (password.length < 6) return json({ error: 'رمز عبور حداقل ۶ کاراکتر باشد' }, 400);
      const name = String(b.name || '').trim().slice(0, 20) || username;
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const hash = await this.hashPw(password, salt);
      if (await st.get('u:' + username)) return json({ error: 'این نام کاربری قبلاً گرفته شده' }, 400);
      const rec = { username, name, salt: b64u(salt), hash, expires: 0, created: Date.now() };
      await st.put('u:' + username, rec);
      return json({ token: await this.makeToken(username), profile: this.profile(rec) });
    }

    if (path === '/login') {
      const username = String(b.username || '').trim().toLowerCase();
      const rec = await st.get('u:' + username);
      if (!rec) return json({ error: 'نام کاربری یا رمز اشتباه است' }, 400);
      const hash = await this.hashPw(String(b.password || ''), unb64u(rec.salt));
      if (hash !== rec.hash) return json({ error: 'نام کاربری یا رمز اشتباه است' }, 400);
      return json({ token: await this.makeToken(username), profile: this.profile(rec) });
    }

    if (path === '/me') {
      const rec = await this.userFromToken(b.token);
      if (!rec) return json({ error: 'unauthorized' }, 401);
      return json({ profile: this.profile(rec) });
    }

    if (path === '/verify') {
      const rec = await this.userFromToken(b.token);
      if (!rec) return json({ ok: false });
      return json({ ok: true, active: rec.expires > Date.now(), name: rec.name, username: rec.username });
    }

    if (path === '/redeem') {
      const rec = await this.userFromToken(b.token);
      if (!rec) return json({ error: 'دوباره وارد شو' }, 401);
      const code = String(b.code || '').trim().toUpperCase();
      const c = await st.get('c:' + code);
      if (!c) return json({ error: 'کد اشتباه است' }, 400);
      if (c.usedBy) return json({ error: 'این کد قبلاً استفاده شده' }, 400);
      c.usedBy = rec.username;
      c.usedAt = Date.now();
      rec.expires = Math.max(Date.now(), rec.expires) + c.days * DAY;
      await st.put('c:' + code, c);
      await st.put('u:' + rec.username, rec);
      return json({ profile: this.profile(rec) });
    }

    if (path === '/admin/gen') {
      const count = Math.min(Math.max(parseInt(b.count) || 1, 1), 100);
      const days = Math.min(Math.max(parseInt(b.days) || 30, 1), 365);
      const codes = [];
      for (let i = 0; i < count; i++) {
        const code = genCode();
        await st.put('c:' + code, { code, days, created: Date.now(), usedBy: null });
        codes.push(code);
      }
      return json({ codes, days });
    }

    if (path === '/admin/list') {
      const us = await st.list({ prefix: 'u:' });
      const cs = await st.list({ prefix: 'c:' });
      const users = [...us.values()].map((u) => ({
        username: u.username, name: u.name, expires: u.expires, created: u.created
      }));
      const codes = [...cs.values()];
      return json({ users, codes });
    }

    if (path === '/admin/extend') {
      const username = String(b.username || '').toLowerCase();
      const rec = await st.get('u:' + username);
      if (!rec) return json({ error: 'کاربر پیدا نشد' }, 404);
      const days = parseInt(b.days) || 0;
      rec.expires = Math.max(Date.now(), rec.expires) + days * DAY;
      await st.put('u:' + username, rec);
      return json({ ok: true, expires: rec.expires });
    }

    return json({ error: 'not found' }, 404);
  }
}

/* ===================== اتاق‌ها ===================== */
function fmt(s) {
  s = Math.floor(Number(s) || 0);
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  const mm = String(m).padStart(2, '0'), ss = String(sec).padStart(2, '0');
  return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

export class RoomDO {
  constructor(ctx, env) {
    this.ctx = ctx;
    this.media = null;
    this.state = { time: 0, paused: true, at: Date.now() };
    ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong'));
    ctx.blockConcurrencyWhile(async () => {
      this.media = (await ctx.storage.get('media')) || null;
      this.state = (await ctx.storage.get('state')) || this.state;
    });
  }

  who(ws) { return ws.deserializeAttachment() || {}; }

  users(exceptId) {
    const o = {};
    for (const ws of this.ctx.getWebSockets()) {
      const a = this.who(ws);
      if (a.id && a.id !== exceptId) o[a.id] = a.name;
    }
    return o;
  }

  send(ws, obj) { try { ws.send(JSON.stringify(obj)); } catch (e) {} }

  broadcast(obj, exceptId) {
    const s = JSON.stringify(obj);
    for (const ws of this.ctx.getWebSockets()) {
      const a = this.who(ws);
      if (!a.id || a.id === exceptId) continue;
      try { ws.send(s); } catch (e) {}
    }
  }

  sendTo(id, obj) {
    for (const ws of this.ctx.getWebSockets()) {
      if (this.who(ws).id === id) { this.send(ws, obj); return; }
    }
  }

  async fetch(request) {
    const url = new URL(request.url);
    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);
    const id = crypto.randomUUID().slice(0, 8);
    const name = (url.searchParams.get('name') || 'ناشناس').slice(0, 20);
    this.ctx.acceptWebSocket(server);
    server.serializeAttachment({ id, name });
    this.send(server, { t: 'joined', id, users: this.users(), media: this.media });
    this.broadcast({ t: 'users', users: this.users() }, id);
    this.broadcast({ t: 'log', text: `👋 ${name} وارد شد` }, id);
    return new Response(null, { status: 101, webSocket: client });
  }

  currentState() {
    const st = this.state;
    return { time: st.paused ? st.time : st.time + (Date.now() - st.at) / 1000, paused: st.paused };
  }

  async webSocketMessage(ws, raw) {
    if (typeof raw !== 'string') return;
    let m;
    try { m = JSON.parse(raw); } catch (e) { return; }
    const me = this.who(ws);
    if (!me.id) return;

    if (m.t === 'set-media') {
      const stream = m.mode === 'stream';
      this.media = {
        mode: stream ? 'stream' : 'sync',
        kind: m.kind === 'url' ? 'url' : 'file',
        name: String(m.name || '').slice(0, 200),
        url: m.kind === 'url' ? String(m.url || '').slice(0, 1000) : null,
        duration: Number(m.duration) || 0,
        byName: me.name,
        streamerId: stream ? me.id : null
      };
      this.state = { time: 0, paused: true, at: Date.now() };
      await this.ctx.storage.put('media', this.media);
      await this.ctx.storage.put('state', this.state);
      this.broadcast({ t: 'media', media: this.media }, me.id);
      const text = stream
        ? `📡 ${me.name} پخش زنده «${this.media.name}» را شروع کرد`
        : `📁 ${me.name} «${this.media.name}» را انتخاب کرد`;
      this.broadcast({ t: 'log', text });
    }

    else if (m.t === 'get-state') {
      this.send(ws, { t: 'state', ...this.currentState() });
    }

    else if (m.t === 'control') {
      if (!this.media) return;
      const time = Number(m.time) || 0;
      let text;
      if (m.action === 'play') {
        this.state = { time, paused: false, at: Date.now() };
        text = `▶️ ${me.name} پخش را شروع کرد`;
      } else if (m.action === 'pause') {
        this.state = { time, paused: true, at: Date.now() };
        text = `⏸ ${me.name} پخش را استپ کرد`;
      } else if (m.action === 'seek') {
        this.state = { time, paused: this.state.paused, at: Date.now() };
        text = `⏩ ${me.name} رفت به ${fmt(time)}`;
      } else return;
      await this.ctx.storage.put('state', this.state);
      const msg = { t: 'control', action: m.action, time };
      if (this.media.mode === 'sync') this.broadcast(msg, me.id);
      else if (this.media.streamerId !== me.id) this.sendTo(this.media.streamerId, msg);
      this.broadcast({ t: 'log', text, toast: true });
    }

    else if (m.t === 'tick') {
      if (!this.media || this.media.streamerId !== me.id) return;
      this.broadcast({
        t: 'tick',
        time: Number(m.time) || 0,
        duration: Number(m.duration) || 0,
        paused: !!m.paused
      }, me.id);
    }

    else if (m.t === 'signal') {
      this.sendTo(String(m.to), { t: 'signal', from: me.id, data: m.data });
    }

    else if (m.t === 'chat') {
      this.broadcast({ t: 'chat', name: me.name, text: String(m.text || '').slice(0, 500) });
    }
  }

  async leave(ws) {
    const me = this.who(ws);
    if (!me.id) return;
    ws.serializeAttachment({});
    if (this.media && this.media.streamerId === me.id) {
      this.media = null;
      await this.ctx.storage.delete('media');
      this.broadcast({ t: 'media', media: null });
    }
    const users = this.users();
    this.broadcast({ t: 'users', users });
    this.broadcast({ t: 'log', text: `🚪 ${me.name} خارج شد` });
    if (!Object.keys(users).length) {
      this.media = null;
      this.state = { time: 0, paused: true, at: Date.now() };
      await this.ctx.storage.deleteAll();
    }
  }

  async webSocketClose(ws) {
    try { ws.close(1000, 'bye'); } catch (e) {}
    await this.leave(ws);
  }
  async webSocketError(ws) {
    await this.leave(ws);
  }
}

/* ===================== سرورهای TURN ===================== */
async function iceServers(env) {
  const base = [{ urls: ['stun:stun.cloudflare.com:3478', 'stun:stun.l.google.com:19302'] }];

  if (env.TURN_HOST && env.TURN_USER && env.TURN_PASS) {
    const h = String(env.TURN_HOST).trim();
    return [
      ...base,
      {
        urls: [
          `turn:${h}:80`,
          `turn:${h}:80?transport=tcp`,
          `turn:${h}:443`,
          `turns:${h}:443?transport=tcp`
        ],
        username: String(env.TURN_USER).trim(),
        credential: String(env.TURN_PASS).trim()
      }
    ];
  }

  if (env.METERED_APP && env.METERED_KEY) {
    try {
      const r = await fetch(
        `https://${env.METERED_APP}.metered.live/api/v1/turn/credentials?apiKey=${env.METERED_KEY}`
      );
      const j = await r.json();
      if (Array.isArray(j) && j.length) return [...base, ...j];
    } catch (e) {}
  }

  return base;
}

/* ===================== مسیریابی اصلی ===================== */
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const p = url.pathname;
    const auth = env.AUTH.get(env.AUTH.idFromName('main'));
    const call = (path, data) =>
      auth.fetch('https://auth' + path, { method: 'POST', body: JSON.stringify(data || {}) });

    if (p === '/api/debug') {
      return json({
        adminKeySet: !!env.ADMIN_KEY,
        adminKeyLength: env.ADMIN_KEY ? String(env.ADMIN_KEY).trim().length : 0,
        turnSet: !!(env.TURN_HOST && env.TURN_USER && env.TURN_PASS)
      });
    }

    if (p === '/ws') {
      if (request.headers.get('Upgrade') !== 'websocket') return new Response('expected websocket', { status: 426 });
      const room = (url.searchParams.get('room') || '').toLowerCase().slice(0, 30);
      if (!room) return new Response('no room', { status: 400 });
      const info = await (await call('/verify', { token: url.searchParams.get('token') })).json();
      if (!info.ok) return new Response('unauthorized', { status: 401 });
      if (!info.active) return new Response('subscription required', { status: 402 });
      const stub = env.ROOM.get(env.ROOM.idFromName(room));
      const u2 = new URL(request.url);
      u2.searchParams.set('name', info.name);
      u2.searchParams.set('user', info.username);
      return stub.fetch(new Request(u2, request));
    }

    if (p === '/api/config') return json({ contact: env.CONTACT_TEXT || '' });

    if (p.startsWith('/api/admin/')) {
      const key = (request.headers.get('x-admin-key') || '').trim();
      const real = String(env.ADMIN_KEY || '').trim();
      if (!real) return json({ error: 'ADMIN_KEY در کلودفلر ساخته نشده یا به Worker نرسیده' }, 403);
      if (key !== real) return json({ error: 'کلید ادمین اشتباه است' }, 403);
      const body = await request.json().catch(() => ({}));
      return call('/admin/' + p.slice('/api/admin/'.length), body);
    }

    if (p.startsWith('/api/') && request.method === 'POST') {
      const body = await request.json().catch(() => ({}));
      const name = p.slice(5);
      if (['register', 'login', 'me', 'redeem'].includes(name)) return call('/' + name, body);
      if (name === 'ice') {
        const info = await (await call('/verify', { token: body.token })).json();
        if (!info.ok) return json({ error: 'unauthorized' }, 401);
        return json({ iceServers: await iceServers(env) });
      }
    }

    return env.ASSETS.fetch(request);
  }
};
