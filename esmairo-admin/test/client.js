import { api } from '../worker/index.js';

// Browser-like requests without opening any sockets or using cookies from a real browser.
export function client(modules, send) {
  const env = { SESSION_SECRET: crypto.randomUUID() };
  const cookies = new Map();
  async function request(path, body = {}, headers = {}) {
    const origin = 'https://esmairo.example.test';
    const req = new Request(origin + '/api/' + path, {
      method: 'POST', headers: { 'content-type': 'application/json', 'x-esmairo': 'hub',
        origin, cookie: [...cookies].map(([k, v]) => `${k}=${v}`).join('; '), ...headers },
      body: JSON.stringify(body),
    });
    const response = await api(req, env, modules, send);
    if (response.headers.has('set-cookie')) {
      const value = response.headers.get('set-cookie').split(';')[0];
      const i = value.indexOf('=');
      cookies.set(value.slice(0,i), value.slice(i+1));
    }
    return response;
  }
  async function call(tab, action, input = {}) {
    const response = await request(tab + '/call', { action, input });
    const data = await response.json();
    if (data.err) throw new Error(data.err);
    return data.result;
  }
  return { request, call, cookies, env };
}
