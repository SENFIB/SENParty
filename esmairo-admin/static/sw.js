// No caches: private responses must never survive logout.
self.addEventListener('fetch', event => {
  if (event.request.mode !== 'navigate' || new URL(event.request.url).origin !== self.location.origin) return;
  event.respondWith(fetch(event.request).catch(() => new Response(
    '<!doctype html><html lang="fa" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ESMAIRO Admin</title><body style="text-align:center;background:#0d0f14;color:white;font:16px Tahoma;padding:18vh 0"><h2>اتصال برقرار نشد</h2><p>اینترنت را بررسی کنید.</p><a href="/" style="color:#f0c56b">تلاش دوباره</a></body></html>',
    { headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store' } }
  )));
});
