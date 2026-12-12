// Safe error codes only. Never include a request, credential or upstream error text.
export class HubError extends Error {
  constructor(code, status = 400) {
    super(code);
    this.status = status;
  }
}
export function requireThat(value, code = 'invalid', status = 400) {
  if (!value) throw new HubError(code, status);
}

const bytes = text => new TextEncoder().encode(text);
const to64 = data => btoa(String.fromCharCode(...data));
const from64 = text => Uint8Array.from(atob(text), c => c.charCodeAt(0));
const lifetime = 8 * 3600;
const cookieName = tab => `__Host-ea-${tab.id}`;
export const cookie = (tab, value = '') =>
  `${cookieName(tab)}=${value}; Secure; HttpOnly; SameSite=Strict; Path=/; Max-Age=${value ? lifetime : 0}`;

async function cipher(secret) {
  const hash = await crypto.subtle.digest('SHA-256', bytes(secret));
  return crypto.subtle.importKey('raw', hash, 'AES-GCM', false, ['encrypt', 'decrypt']);
}
// Binding to the exact origin, id AND credential scheme prevents replay across tabs,
// including after a project changes its server in a later release.
const params = (iv, tab) => ({ name: 'AES-GCM', iv,
  additionalData: bytes(JSON.stringify([tab.id, tab.url, tab.auth])) });

export async function issue(tab, secret, credential) {
  const expires = Date.now() + lifetime * 1000;
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = bytes(JSON.stringify({ credential, expires }));
  const encrypted = await crypto.subtle.encrypt(params(iv, tab), await cipher(secret), data);
  return { expires, value: to64(iv) + '.' + to64(new Uint8Array(encrypted)) };
}

export async function session(request, tab, secret) {
  const prefix = cookieName(tab) + '=';
  const entry = (request.headers.get('cookie') || '').split(';').map(item => item.trim())
    .find(item => item.startsWith(prefix));
  if (!entry) return null;
  try {
    const parts = entry.slice(prefix.length).split('.');
    if (parts.length !== 2) return null;
    const decrypted = await crypto.subtle.decrypt(params(from64(parts[0]), tab),
      await cipher(secret), from64(parts[1]));
    const data = JSON.parse(new TextDecoder().decode(decrypted));
    return data.expires > Date.now() ? data : null;
  } catch { return null; }
}
