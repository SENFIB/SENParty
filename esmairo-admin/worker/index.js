import { HubError, cookie, issue, requireThat, session } from './security.js';

const answer = (data, status = 200, setCookie) => Response.json(data, {
  status, headers: {
    'cache-control': 'private, no-store', 'x-content-type-options': 'nosniff',
    ...(setCookie && { 'set-cookie': setCookie }),
  },
});

// Only a reviewed, compiled tab adapter chooses upstream paths. It receives a capability
// for its own server, not the key, browser headers, Worker env or another tab's session.
function boundAPI(tab, credential, send) {
  const auth = tab.auth === 'bearer' ? { authorization: `Bearer ${credential}` } : { 'x-admin-key': credential };
  async function sendJSON(path, data, authorized = true) {
    requireThat(typeof path === 'string' && /^\/[a-zA-Z0-9_/-]+$/.test(path) && !path.includes('//'));
    const url = new URL(path, tab.url);
    requireThat(url.origin === tab.url);
    let response;
    try {
      response = await send(url.href, {
        method: data === undefined ? 'GET' : 'POST', redirect: 'manual',
        headers: { 'content-type': 'application/json', ...(authorized && auth) },
        body: data === undefined ? undefined : JSON.stringify(data),
        signal: AbortSignal.timeout(12000),
      });
    } catch { throw new HubError('offline', 502); }
    if ([401, 403].includes(response.status)) throw new HubError('project_key', 401);
    if (response.status === 429) throw new HubError('rate', 429);
    if (response.status >= 500) throw new HubError('offline', 502);
    requireThat(response.ok && response.headers.get('content-type')?.includes('application/json'), 'incompatible', 502);
    try { return await response.json(); } catch { throw new HubError('incompatible', 502); }
  }
  return Object.freeze({
    get: path => sendJSON(path), publicGet: path => sendJSON(path, undefined, false),
    post: (path, data = {}) => sendJSON(path, data),
  });
}

async function input(request) {
  requireThat(request.method === 'POST', 'method', 405);
  requireThat(request.headers.get('x-esmairo') === 'hub' &&
    request.headers.get('content-type')?.split(';')[0] === 'application/json' &&
    request.headers.get('origin') === new URL(request.url).origin, 'origin', 403);
  const reader = request.body?.getReader();
  requireThat(reader);
  const buffer = new Uint8Array(16384);
  let length = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    length += value.byteLength;
    requireThat(length <= buffer.length, 'invalid', 413);
    buffer.set(value, length - value.byteLength);
  }
  let data;
  try { data = JSON.parse(new TextDecoder().decode(buffer.subarray(0, length))); }
  catch { throw new HubError('invalid'); }
  requireThat(data && typeof data === 'object' && !Array.isArray(data));
  return data;
}

export async function api(request, env, modules, send = fetch) {
  let tab;
  try {
    const url = new URL(request.url);
    const match = /^\/api\/([a-z0-9-]+)\/(session|login|logout|call)$/.exec(url.pathname);
    const module = match && modules.get(match[1]);
    requireThat(module && !url.search, 'unknown', 404);
    tab = module.tab;
    const action = match[2];
    const data = await input(request);
    if (action === 'logout') return answer({ expires: 0 }, 200, cookie(tab));
    const secret = env.SESSION_SECRET;
    requireThat(typeof secret === 'string' && secret.length >= 32, 'setup', 503);
    requireThat(tab.url !== url.origin, 'invalid');
    if (action === 'login') {
      const ip = request.headers.get('cf-connecting-ip') || 'local';
      if (env.LOGIN_LIMIT) {
        const { success } = await env.LOGIN_LIMIT.limit({ key: `${tab.id}:${ip}` });
        requireThat(success, 'rate', 429);
      }
      requireThat(typeof data.key === 'string' && /^[\x21-\x7e][\x20-\x7e]{0,511}$/.test(data.key), 'project_key', 401);
      const valid = await module.verify(boundAPI(tab, data.key, send));
      requireThat(valid === true, 'project_key', 401);
      const { value, expires } = await issue(tab, secret, data.key);
      return answer({ expires }, 200, cookie(tab, value));
    }
    const current = await session(request, tab, secret);
    if (action === 'session') return answer({ expires: current?.expires || 0 });
    requireThat(current, 'session', 401);
    requireThat(typeof data.action === 'string' && /^[A-Za-z][A-Za-z0-9_-]{0,48}$/.test(data.action));
    requireThat(data.input && typeof data.input === 'object' && !Array.isArray(data.input));
    const result = await module.handle(data.action, data.input, boundAPI(tab, current.credential, send));
    return answer({ result });
  } catch (error) {
    if (error instanceof HubError) return answer({ err: error.message }, error.status,
      error.status === 401 && tab ? cookie(tab) : undefined);
    return answer({ err: 'server' }, 500);
  }
}

export function assets(response, pathname, preview = false) {
  const res = new Response(response.body, response);
  const panel = pathname.startsWith('/panels/');
  const policy = panel
    ? "sandbox allow-scripts allow-forms; default-src 'none'; script-src 'self'; font-src 'self'; img-src 'self' data:; form-action 'none'"
    : "default-src 'self'; frame-src 'self' https:; form-action 'self'";
  const ancestors = preview ? '' : `; frame-ancestors ${panel ? "'self'" : "'none'"}`;
  res.headers.set('content-security-policy', `${policy}; style-src 'self' 'unsafe-inline'; object-src 'none'; base-uri 'none'${ancestors}`);
  res.headers.set('referrer-policy', 'no-referrer');
  res.headers.set('x-content-type-options', 'nosniff');
  res.headers.set('cache-control', 'no-cache');
  if (pathname.endsWith('.woff2')) res.headers.set('access-control-allow-origin', '*');
  return res;
}

export function createWorker(modules) {
  return {
    async fetch(request, env) {
      const url = new URL(request.url);
      if (url.pathname.startsWith('/api/')) return api(request, env, modules);
      if (['/admin', '/admin/'].includes(url.pathname)) url.pathname = '/';
      return assets(await env.ASSETS.fetch(new Request(url, request)), url.pathname);
    },
  };
}
