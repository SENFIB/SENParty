(() => {
'use strict';
const SEN = window.SEN; if (!SEN) return;
const $ = SEN.$;
const MAIL = (typeof window.SEN_MAIL === 'string' && window.SEN_MAIL.trim()) || 'efmfib.1373@gmail.com';
const ORD = 3 * 3600e3;
SEN.addI18n({
  fa: {
    'bu.title': 'خرید اشتراک', 'bu.btn': '💳 خرید / تمدید اشتراک',
    'bu.or': 'کد فعال‌سازی داری؟ اینجا وارد کن',
    'bu.locked': 'هفتهٔ رایگان فقط در برنامهٔ ویندوز و اندروید است. در مرورگر باید اشتراک داشته باشی.',
    'bu.fIntro': 'برای تهیهٔ اشتراک، مدت دلخواه و ایمیل خودت را وارد کن و دکمهٔ ارسال را بزن. متن آمادهٔ زیر برای ما ایمیل می‌شود و بعد از بررسی، کد فعال‌سازی را به ایمیلت می‌فرستیم.',
    'bu.dur': 'مدت اشتراک', 'bu.email': 'ایمیل تو', 'bu.badEmail': 'ایمیل درست نیست',
    'bu.textLbl': 'متنی که ارسال می‌شود', 'bu.send': '📧 ارسال ایمیل', 'bu.copyText': '📋 کپی متن',
    'bu.fNote': 'اگر برنامهٔ ایمیل باز نشد، متن را کپی کن و از هر ایمیلی به این نشانی بفرست:',
    'bu.copied': 'کپی شد ✅',
    'bu.mailSub': 'درخواست اشتراک SENParty — {u}',
    'bu.mailBody': 'سلام\nمی‌خواهم اشتراک SENParty را تهیه کنم.\n\nنام کاربری: {u}\nایمیل من: {e}\nمدت اشتراک: {m}\n\nلطفاً روش پرداخت و فعال‌سازی را برایم ارسال کنید.\nسپاس',
    'bu.copy': 'کپی', 'bu.retry': 'تلاش دوباره', 'bu.load': 'در حال بارگذاری…',
    e_pay_off: 'خرید آنلاین هنوز فعال نشده', e_bad_plan: 'این پلن معتبر نیست', e_busy: 'سفارش‌های باز زیاد است، کمی بعد دوباره تلاش کن',
    e_chain: 'اتصال به شبکهٔ پرداخت برقرار نشد، دوباره تلاش کن', e_nf: 'سفارش پیدا نشد',
  },
  en: {
    'bu.title': 'Buy a subscription', 'bu.btn': '💳 Buy / renew',
    'bu.or': 'Have an activation code? Enter it here',
    'bu.locked': 'The free week is only in the Windows and Android apps. In a browser you need a subscription.',
    'bu.pick': 'Choose a plan', 'bu.save': 'Save {p}%', 'bu.perMonth': '{x} USDT / month',
    'bu.pay': 'Pay with USDT (TRC20)', 'bu.load': 'Loading…', 'bu.off': 'Online purchase is not enabled yet.',
    'bu.amtLbl': 'Send exactly this amount', 'bu.addrLbl': 'To this address (TRON network, TRC20)',
    'bu.warn': 'Send only USDT on the TRC20 (TRON) network and the exact amount including the decimals. Other networks or amounts cannot be matched and the money will be lost.',
    'bu.until': 'Order valid for {t}', 'bu.waiting': 'Waiting for your payment… it is checked automatically.',
    'bu.checkNow': 'I have paid — check now', 'bu.notYet': 'Payment not found yet. It can take 1–3 minutes after sending.',
    'bu.chain': 'The payment network is busy, trying again…',
    'bu.expired': 'This order has expired. If you already paid, contact us with your transaction ID.',
    'bu.newOrder': 'Create a new order', 'bu.paid': 'Payment received ✅ Subscription activated',
    'bu.back': '← Change plan', 'bu.copy': 'Copy', 'bu.copied': 'Copied ✅', 'bu.retry': 'Try again',
    e_pay_off: 'Online purchase is not enabled yet', e_bad_plan: 'This plan is not valid', e_busy: 'Too many open orders, try again in a moment',
    e_chain: 'Could not reach the payment network, try again', e_nf: 'Order not found',
  },
  ar: {
    'bu.title': 'شراء اشتراك', 'bu.btn': '💳 شراء / تجديد',
    'bu.or': 'لديك رمز تفعيل؟ أدخله هنا',
    'bu.locked': 'الأسبوع المجاني متاح فقط في تطبيقي ويندوز وأندرويد. في المتصفح تحتاج إلى اشتراك.',
    'bu.pick': 'اختر الباقة', 'bu.save': 'وفّر {p}٪', 'bu.perMonth': '{x} USDT / شهر',
    'bu.pay': 'الدفع بعملة USDT (TRC20)', 'bu.load': 'جارٍ التحميل…', 'bu.off': 'الشراء عبر الإنترنت غير مفعّل بعد.',
    'bu.amtLbl': 'أرسل هذا المبلغ بالضبط', 'bu.addrLbl': 'إلى هذا العنوان (شبكة TRON ‏TRC20)',
    'bu.warn': 'أرسل USDT فقط على شبكة TRC20 (TRON) وبالمبلغ الدقيق مع الكسور. لا يمكن مطابقة الشبكات أو المبالغ الأخرى وسيضيع المبلغ.',
    'bu.until': 'الطلب صالح لمدة {t}', 'bu.waiting': 'بانتظار دفعتك… يتم الفحص تلقائياً.',
    'bu.checkNow': 'لقد دفعت — افحص الآن', 'bu.notYet': 'لم يتم العثور على الدفعة بعد. قد يستغرق ذلك من ١ إلى ٣ دقائق بعد الإرسال.',
    'bu.chain': 'شبكة الدفع مشغولة، تتم إعادة المحاولة…',
    'bu.expired': 'انتهى هذا الطلب. إذا كنت قد دفعت بالفعل فتواصل معنا مع رقم المعاملة.',
    'bu.newOrder': 'إنشاء طلب جديد', 'bu.paid': 'تم استلام الدفع ✅ تم تفعيل الاشتراك',
    'bu.back': '← تغيير الباقة', 'bu.copy': 'نسخ', 'bu.copied': 'تم النسخ ✅', 'bu.retry': 'حاول مرة أخرى',
    e_pay_off: 'الشراء عبر الإنترنت غير مفعّل بعد', e_bad_plan: 'هذه الباقة غير صالحة', e_busy: 'طلبات مفتوحة كثيرة، حاول بعد قليل',
    e_chain: 'تعذّر الاتصال بشبكة الدفع، حاول مرة أخرى', e_nf: 'الطلب غير موجود',
  },
});
const t = (k, p) => SEN.t(k, p);
const lang = () => SEN.st.lang;
const h = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt !== undefined) e.textContent = txt; return e; };
const mLabel = (m) => {
  const l = lang();
  if (l === 'en') return m === 1 ? '1 month' : m + ' months';
  if (l === 'ar') return m === 1 ? 'شهر واحد' : m === 2 ? 'شهران' : m <= 10 ? m + ' أشهر' : m + ' شهراً';
  return m + ' ماهه';
};
const live = (b, g) => b._gen === g && b.isConnected && !b.closest('[hidden]');
function cp(text) {
  const ok = () => SEN.toast(t('bu.copied'));
  const fb = () => {
    try {
      const a = document.createElement('textarea'); a.value = text; a.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(a); a.select(); document.execCommand('copy'); a.remove(); ok();
    } catch { try { if (window.senApp && window.senApp.copy) { window.senApp.copy(text); ok(); } } catch {} }
  };
  try { if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(ok, fb); return; } } catch {}
  fb();
}
const css = document.createElement('style');
css.textContent =
  '#vSub{overflow-y:auto;align-items:flex-start}#vSub .card{margin:auto}' +
  '#mBuy .sheet{max-height:92vh;overflow-y:auto}' +
  '.bx{display:flex;flex-direction:column;gap:10px;text-align:start;margin:8px 0}' +
  '.bx select,.bx input{width:100%;box-sizing:border-box;padding:11px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--text);font:inherit}' +
  '.bx .pl{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:11px 12px;border-radius:12px;border:1px solid var(--line);background:var(--card);cursor:pointer}' +
  '.bx .pl.on{border-color:var(--gold);box-shadow:0 0 0 1px var(--gold) inset}' +
  '.bx .pl small{opacity:.7}' +
  '.bx .tag{font-size:11px;padding:2px 8px;border-radius:99px;background:linear-gradient(135deg,var(--gold),var(--gold2));color:#1a1200;font-weight:700;white-space:nowrap}' +
  '.bx .mono{font-family:monospace;direction:ltr;text-align:left;word-break:break-all;padding:9px 10px;border-radius:10px;border:1px dashed var(--line);background:rgba(127,127,127,.1);user-select:all;font-size:13px}' +
  '.bx .amt{font-size:28px;font-weight:800;direction:ltr;text-align:center;color:var(--gold);cursor:pointer}' +
  '.bx .pv{white-space:pre-wrap;font-size:13px;line-height:1.9;padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:rgba(127,127,127,.08)}' +
  '.bx .warn{font-size:12.5px;line-height:1.9;padding:9px 11px;border-radius:10px;background:rgba(255,170,0,.12);border:1px solid rgba(255,170,0,.35)}' +
  '.bx .row{display:flex;gap:8px;align-items:stretch}.bx .row .mono{flex:1}';
document.head.appendChild(css);
/* ───── فارسی: متن آماده + ایمیل ───── */
function fa(body, g) {
  const u = (SEN.st.user && SEN.st.user.name) || '';
  const w = h('div', 'bx');
  w.append(h('p', 'muted small', t('bu.fIntro')));
  w.append(h('label', 'lbl', t('bu.dur')));
  const sel = h('select');
  [1, 3, 6, 9, 12].forEach((m) => { const o = h('option', null, mLabel(m)); o.value = m; sel.append(o); });
  w.append(sel);
  w.append(h('label', 'lbl', t('bu.email')));
  const em = h('input', 'ltr'); em.type = 'email'; em.placeholder = 'you@example.com'; em.autocomplete = 'email'; em.dir = 'ltr';
  w.append(em);
  w.append(h('label', 'lbl', t('bu.textLbl')));
  const pv = h('div', 'pv');
  const text = () => t('bu.mailBody', { u, e: em.value.trim() || '…', m: mLabel(+sel.value) });
  const upd = () => { pv.textContent = text(); };
  em.oninput = upd; sel.onchange = upd; upd();
  w.append(pv);
  const err = h('div', 'err');
  const bs = h('button', 'btn wide', t('bu.send')); bs.type = 'button';
  const bc = h('button', 'btn ghost wide', t('bu.copyText')); bc.type = 'button';
  bs.onclick = () => {
    const e = em.value.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) { err.textContent = t('bu.badEmail'); return; }
    err.textContent = '';
    const sub = t('bu.mailSub', { u });
    location.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(sub) + '&body=' + encodeURIComponent(text());
  };
  bc.onclick = () => cp(text());
  w.append(err, bs, bc);
  w.append(h('p', 'muted small', t('bu.fNote')));
  const row = h('div', 'row');
  const mm = h('div', 'mono', MAIL);
  const bm = h('button', 'btn ghost sm', t('bu.copy')); bm.type = 'button'; bm.onclick = () => cp(MAIL);
  row.append(mm, bm);
  w.append(row);
  body.append(w);
}
/* ───── انگلیسی و عربی: پرداخت تتر ───── */
function fail(body, code, again) {
  body.textContent = '';
  const w = h('div', 'bx');
  w.append(h('p', 'err', SEN.errText(code || 'net')));
  const b = h('button', 'btn ghost wide', t('bu.retry')); b.type = 'button'; b.onclick = again;
  w.append(b); body.append(w);
}
function usdt(body, g) {
  body.append(h('p', 'muted small', t('bu.load')));
  SEN.api('plans').then((r) => {
    if (!live(body, g)) return;
    body.textContent = '';
    if (r && r.err === 'relogin') { SEN.logout(); return; }
    if (!r || r.err) { fail(body, r && r.err, body._again); return; }
    if (!r.on) { body.append(h('p', 'err', t('bu.off'))); return; }
    plansView(body, g, r);
  });
}
function plansView(body, g, r) {
  body.textContent = '';
  const plans = r.plans || [];
  const p1 = plans.find((x) => x.m === 1);
  let sel = (plans.find((x) => x.m === 3) || plans[0] || {}).m;
  const w = h('div', 'bx');
  w.append(h('div', 'lbl', t('bu.pick')));
  const list = h('div', 'bx'); list.style.margin = '0';
  const draw = () => {
    list.textContent = '';
    plans.forEach((p) => {
      const row = h('div', 'pl' + (p.m === sel ? ' on' : ''));
      const left = h('div'); left.append(h('b', null, mLabel(p.m)), document.createElement('br'), h('small', null, t('bu.perMonth', { x: (p.usdt / p.m).toFixed(2) })));
      const right = h('div'); right.style.cssText = 'display:flex;align-items:center;gap:8px';
      if (p1 && p.m > 1) { const sv = Math.round((1 - p.usdt / (p.m * p1.usdt)) * 100); if (sv > 0) right.append(h('span', 'tag', t('bu.save', { p: sv }))); }
      right.append(h('b', null, p.usdt + ' USDT'));
      row.append(left, right);
      row.onclick = () => { sel = p.m; draw(); };
      list.append(row);
    });
  };
  draw();
  const err = h('div', 'err');
  const btn = h('button', 'btn wide', t('bu.pay')); btn.type = 'button';
  btn.onclick = async () => {
    btn.disabled = true; err.textContent = '';
    const o = await SEN.api('order', { months: sel });
    btn.disabled = false;
    if (!live(body, g)) return;
    if (o.err === 'relogin') { SEN.logout(); return; }
    if (o.err) { err.textContent = SEN.errText(o.err); return; }
    orderView(body, g, r, o.order, o.addr || r.addr);
  };
  w.append(list, err, btn);
  body.append(w);
}
function orderView(body, g, r, o, addr) {
  body.textContent = '';
  const amt = (o.amount / 1e6).toFixed(3);
  const w = h('div', 'bx');
  w.append(h('div', 'lbl', t('bu.amtLbl')));
  const a = h('div', 'amt', amt + ' USDT'); a.onclick = () => cp(amt);
  const r1 = h('div', 'row');
  const bAmt = h('button', 'btn ghost sm', t('bu.copy')); bAmt.type = 'button'; bAmt.onclick = () => cp(amt);
  w.append(a);
  w.append(bAmt);
  w.append(h('div', 'lbl', t('bu.addrLbl')));
  const mono = h('div', 'mono', addr);
  const bAd = h('button', 'btn ghost sm', t('bu.copy')); bAd.type = 'button'; bAd.onclick = () => cp(addr);
  r1.append(mono, bAd); w.append(r1);
  w.append(h('div', 'warn', t('bu.warn')));
  const left = h('p', 'muted small');
  const stt = h('p', 'muted small', t('bu.waiting'));
  const bCheck = h('button', 'btn wide', t('bu.checkNow')); bCheck.type = 'button';
  const bBack = h('button', 'btn ghost wide', t('bu.back')); bBack.type = 'button';
  w.append(left, stt, bCheck, bBack);
  body.append(w);
  const start = Math.abs(Date.now() - o.created) < 36e5 ? o.created : Date.now();
  const end = start + ORD;
  let n = 0, busy = false, iv = 0;
  const fmt = (ms) => { const s = Math.max(0, Math.floor(ms / 1000)); return Math.floor(s / 3600) + ':' + String(Math.floor(s / 60) % 60).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0'); };
  const done = (u) => {
    clearInterval(iv);
    SEN.setUser(u);
    SEN.toast(t('bu.paid'), 5000);
    SEN.closeModal('mBuy');
    const v = SEN.st.view;
    if (v === 'vSub' || v === 'vJoin') SEN.route();
  };
  const check = async (manual) => {
    if (busy) return;
    busy = true; if (manual) bCheck.disabled = true;
    const c = await SEN.api('order-check', { id: o.id });
    busy = false; bCheck.disabled = false;
    if (!live(body, g)) { clearInterval(iv); return; }
    if (c && c.paid && c.user) { done(c.user); return; }
    if (c && c.err) {
      if (c.err === 'relogin') { clearInterval(iv); SEN.logout(); return; }
      stt.textContent = c.err === 'chain' ? t('bu.chain') : SEN.errText(c.err);
      if (c.err === 'nf') clearInterval(iv);
      return;
    }
    stt.textContent = manual ? t('bu.notYet') : t('bu.waiting');
  };
  const expired = () => {
    clearInterval(iv);
    body.textContent = '';
    const e = h('div', 'bx');
    e.append(h('p', 'err', t('bu.expired')));
    const nb = h('button', 'btn wide', t('bu.newOrder')); nb.type = 'button';
    nb.onclick = () => plansView(body, g, r);
    e.append(nb); body.append(e);
  };
  iv = setInterval(() => {
    if (!live(body, g)) { clearInterval(iv); return; }
    n++;
    const rem = end - Date.now();
    if (rem <= 0) { expired(); return; }
    left.textContent = t('bu.until', { t: fmt(rem) });
    if (n % 10 === 0) check(false);
  }, 1000);
  left.textContent = t('bu.until', { t: fmt(end - Date.now()) });
  bCheck.onclick = () => check(true);
  bBack.onclick = () => { clearInterval(iv); plansView(body, g, r); };
}
/* ───── نصب در صفحه‌ها ───── */
function mount(box, note) {
  box.textContent = '';
  if (note && SEN.st.user && SEN.st.user.locked) box.append(h('p', 'muted small', t('bu.locked')));
  const body = h('div');
  body._gen = 1; body._again = () => mount(box, note);
  box.append(body);
  if (lang() === 'fa') fa(body, 1); else usdt(body, 1);
}
function subBox() {
  let b = $('#buyBox');
  if (!b) {
    b = h('div'); b.id = 'buyBox';
    $('#contactTxt').after(b);
    const o = h('p', 'muted small'); o.id = 'buyOr';
    $('#codeIn').before(o);
  }
  $('#buyOr').textContent = t('bu.or');
  return b;
}
(() => {
  const m = h('div', 'modal'); m.id = 'mBuy'; m.hidden = true;
  m.innerHTML = '<div class="sheet glass"><div class="shead"><h3 id="buyT"></h3><button class="ib" data-close aria-label="close"><svg class="s"><use href="#i-x"/></svg></button></div><div id="buyBody"></div></div>';
  document.body.appendChild(m);
  const jb = h('button', 'btn ghost sm'); jb.type = 'button'; jb.id = 'buyJoin';
  jb.onclick = () => SEN.buy.open();
  const si = $('#subInfo'); if (si) si.after(jb);
  const pw = $('#mSet .power');
  if (pw) {
    const row = h('div', 'srow'); row.id = 'buyRow';
    const sp = h('span'); const rb = h('button', 'btn ghost sm'); rb.type = 'button'; rb.onclick = () => { SEN.closeModal('mSet'); SEN.buy.open(); };
    row.append(sp, rb); pw.before(row);
  }
})();
function labels() {
  const bt = $('#buyT'); if (bt) bt.textContent = t('bu.title');
  const jb = $('#buyJoin'); if (jb) jb.textContent = t('bu.btn');
  const r = $('#buyRow'); if (r) { r.firstChild.textContent = t('bu.title'); r.lastChild.textContent = t('bu.btn'); }
  const o = $('#buyOr'); if (o) o.textContent = t('bu.or');
}
SEN.buy = { open() { labels(); mount($('#buyBody')); SEN.openModal('mBuy'); } };
SEN.on('view', (v) => { labels(); if (v === 'vSub') mount(subBox(), true); });
SEN.on('lang', () => {
  labels();
  if (SEN.st.view === 'vSub') mount(subBox(), true);
  const m = $('#mBuy'); if (m && !m.hidden) mount($('#buyBody'));
});
labels();
})();
