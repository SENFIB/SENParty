// The build, scaffolder and local tab editor share the same schema.
export const ICONS = ['party', 'music', 'cloud', 'shop', 'book', 'game', 'learn', 'app'];
export const COLORS = ['#eebb52', '#9980ff', '#39c8a3', '#63a1ff', '#eb719a', '#ff925a'];
export const SLUG = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;
export const validId = id => typeof id === 'string' && id.length <= 40 && SLUG.test(id) &&
  !['constructor', 'prototype', 'demo-store'].includes(id);

function check(condition, message) {
  if (!condition) throw new Error(message);
}

export function panelURL(input, type) {
  const hint = 'نشانی HTTPS عمومی و بدون نام کاربری، رمز، پورت، پارامتر یا # وارد کنید.';
  check(typeof input === 'string' && input.length <= 300 && /^https:\/\/[^/]/.test(input) &&
    !/[?#@\s\\]/.test(input), hint);
  let url;
  try { url = new URL(input); } catch { throw new Error(hint); }
  check(!url.username && !url.password && !url.port &&
    /^(?:[a-z\d](?:[a-z\d-]*[a-z\d])?\.)+[a-z]{2,63}$/.test(url.hostname) &&
    !/\.(?:local|localhost|internal|invalid)$/.test(url.hostname), hint);
  if (type === 'web') return url.href;
  check(url.pathname === '/', 'برای module فقط مبدأ API را بدون مسیر وارد کنید.');
  return url.origin;
}

export function validate(tab, directory = tab?.id) {
  check(tab && typeof tab === 'object' && !Array.isArray(tab), 'tab.json باید یک شیء باشد.');
  check(tab.version === 1, 'نسخهٔ قرارداد باید ۱ باشد.');
  check(validId(tab.id) && tab.id === directory, 'شناسه باید با اسم پوشه یکسان و فقط شامل حروف کوچک انگلیسی، عدد و خط تیره باشد.');
  check(['module', 'web'].includes(tab.type), 'نوع باید module یا web باشد.');
  check(typeof tab.name === 'string' && tab.name.trim() === tab.name && tab.name.length > 0 &&
    tab.name.length <= 40 && !/[\x00-\x1f\u202a-\u202e\u2066-\u2069<>]/.test(tab.name), 'نام برنامه باید ۱ تا ۴۰ نویسه باشد.');
  check(ICONS.includes(tab.icon), 'آیکن نامعتبر است: ' + ICONS.join(', '));
  check(typeof tab.color === 'string' && /^#[0-9a-f]{6}$/i.test(tab.color), 'رنگ را به شکل #eebb52 بنویسید.');
  check(Number.isInteger(tab.order) && tab.order >= 0 && tab.order <= 9999, 'ترتیب باید بین ۰ و ۹۹۹۹ باشد.');
  const keys = ['version', 'id', 'name', 'type', 'url', 'icon', 'color', 'order'];
  if (tab.type === 'module') {
    keys.push('auth');
    check(['x-admin-key', 'bearer'].includes(tab.auth), 'نوع احراز هویت باید x-admin-key یا bearer باشد.');
  }
  for (const k of Object.keys(tab)) check(keys.includes(k), 'فیلد نامعتبر در tab.json: ' + k);
  return { ...tab, url: panelURL(tab.url, tab.type) };
}

export function unique(tabs, tab) {
  for (const item of tabs) {
    check(item.id !== tab.id, 'شناسهٔ تب تکراری است.');
    check(item.name.toLowerCase() !== tab.name.toLowerCase(), 'نام این برنامه قبلاً ثبت شده است.');
    check(new URL(item.url).origin !== new URL(tab.url).origin, 'هر تب باید دامنهٔ جدا داشته باشد.');
  }
}
