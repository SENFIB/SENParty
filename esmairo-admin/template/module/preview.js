// Local data only. Each preview tab gets its own disposable key and in-memory records.
export function createPreview(key, { auth }) {
  const products = ['هدفون بی‌سیم', 'کیبورد مکانیکی', 'پایهٔ لپ‌تاپ', 'اسپیکر رومیزی', 'ماوس بی‌سیم']
    .map((name, id) => ({ id, name, published: id % 3 !== 1 }));
  return async (url, options) => {
    const ok = auth === 'bearer' ? options.headers.authorization === `Bearer ${key}` : options.headers['x-admin-key'] === key;
    if (!ok) return Response.json({}, { status: 401 });
    switch (new URL(url).pathname) {
      case '/api/admin/me': return Response.json({ admin: true });
      case '/api/admin/products': return Response.json({ products });
      case '/api/admin/publish': {
        const { id, published } = JSON.parse(options.body);
        products[id].published = published;
        return Response.json({ ok: true });
      }
      default: return Response.json({}, { status: 404 });
    }
  };
}
