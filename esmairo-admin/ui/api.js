export const preview = document.documentElement.hasAttribute('data-preview');
let demoId;
if (preview) {
  try { demoId = sessionStorage.getItem('ea-demo'); } catch { /* partitioned storage */ }
  if (!demoId) {
    demoId = crypto.getRandomValues(new Uint32Array(4)).join('-');
    try { sessionStorage.setItem('ea-demo', demoId); } catch { /* memory only */ }
  }
}

const messages = {
  setup: 'کلید رمزنگاری SESSION_SECRET را روی سرور ESMAIRO Admin تنظیم کنید.',
  project_key: 'کلید مدیریت این برنامه پذیرفته نشد.',
  session: 'نشست این برنامه پایان یافته است. دوباره وارد شوید.',
  offline: 'ارتباط با سرور برنامه برقرار نشد. دوباره تلاش کنید.',
  net: 'اتصال برقرار نشد. اینترنت را بررسی کنید.',
  rate: 'تعداد درخواست‌ها زیاد است. کمی بعد دوباره تلاش کنید.',
  incompatible: 'پاسخ سرور با قرارداد این تب سازگار نیست.',
  invalid: 'مقادیر واردشده را بررسی کنید.',
  rejected: 'درخواست توسط سرور برنامه رد شد.',
  preview: 'برای این تب دادهٔ آزمایشی وجود ندارد.',
  server: 'عملیات انجام نشد. دوباره تلاش کنید.',
};

// Only called by the outer shell. The id is fixed to the initiating frame, never
// supplied by the module or looked up from the currently selected tab.
export async function post(id, method, body = {}) {
  const headers = { 'content-type': 'application/json', 'x-esmairo': 'hub' };
  if (preview) headers['x-preview-space'] = demoId;
  let result;
  try {
    const response = await fetch(`/api/${id}/${method}`, {
      method: 'POST', headers, credentials: 'same-origin', cache: 'no-store',
      body: JSON.stringify(body), signal: AbortSignal.timeout(30000),
    });
    result = await response.json();
    if (!response.ok && !result.err) result = { err: 'server' };
  } catch { result = { err: 'net' }; }
  if (result.err) {
    const error = new Error(messages[result.err] || messages.server);
    error.code = result.err;
    throw error;
  }
  return result;
}
