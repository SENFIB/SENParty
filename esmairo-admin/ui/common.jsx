import { useEffect, useRef, useState } from 'preact/hooks';
import { X, Check, TriangleAlert, RefreshCw, LoaderCircle, Inbox, Play, AudioLines, Cloud, ShoppingBag, BookOpen, Gamepad2, GraduationCap, Boxes } from 'lucide-preact';

const tiles = { party: Play, music: AudioLines, cloud: Cloud, shop: ShoppingBag, book: BookOpen, game: Gamepad2, learn: GraduationCap, app: Boxes };
export const fa = value => Number(value).toLocaleString('fa-IR');
export const digits = value => String(value).replace(/[۰-۹٠-٩]/g, c => String(c.charCodeAt(0) & 15));
export function numeric(value, min, max) {
  const text = digits(value).trim();
  if (!/^-?\d+$/.test(text) || +text < min || +text > max) throw new Error(`یک عدد بین ${fa(min)} و ${fa(max)} وارد کنید.`);
  return +text;
}
const persian = opts => new Intl.DateTimeFormat('fa-IR', { timeZone: 'Asia/Tehran', ...opts });
export const date = persian({ day: 'numeric', month: 'long', year: 'numeric' }).format;
export const dateTime = persian({ day: 'numeric', month: 'numeric', year: 'numeric', hour: '2-digit', minute: '2-digit' }).format;

export function Money({ amount, currency }) {
  return currency === 'IRT' ? <bdi>{fa(amount)} تومان</bdi> : <bdi dir="ltr">{(amount / 1e6).toFixed(3)} USDT</bdi>;
}
export function Tile({ app, small = false }) {
  const Icon = tiles[app.icon] || Boxes;
  return <span class={`tile${small ? ' small' : ''}`} style={{ '--tint': app.color }} aria-hidden="true">
    <Icon size={small ? 16 : 23} fill={Icon === Play ? 'currentColor' : 'none'} strokeWidth={2.2}/>
  </span>;
}
export function IconButton({ icon: Icon, label, class: style = '', ...props }) {
  return <button type="button" class={'icon-btn ' + style} title={label} aria-label={label} {...props}><Icon size={19}/></button>;
}
export function Empty({ children }) {
  return <div class="empty"><Inbox size={26}/>{children}</div>;
}
export function ErrorText({ children }) {
  return children && <div class="error" role="alert"><TriangleAlert size={17}/>{children}</div>;
}
export function Failure({ error, retry }) {
  return <div class="glass center-card"><ErrorText>{error}</ErrorText><button onClick={retry}><RefreshCw/> تلاش دوباره</button></div>;
}
export function Busy() {
  return <div class="loading" role="status"><LoaderCircle class="spin"/> در حال دریافت اطلاعات…</div>;
}
export function Field({ label, help, ...props }) {
  return <label class="field"><span>{label}</span><input autoComplete="off" {...props}/>{help && <small>{help}</small>}</label>;
}
export function Segments({ items, value, change }) {
  return <div class="segments">{items.map(([key, label]) =>
    <button type="button" key={key} aria-pressed={value === key} onClick={() => change(key)}>{label}</button>)}</div>;
}
export function Dialog({ title, close, children, wide = false, busy = false }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    document.body.classList.add('modal-open');
    return () => { dialog.close(); document.body.classList.remove('modal-open'); };
  }, []);
  return <dialog ref={ref} aria-label={title} class={wide ? 'wide' : ''} onCancel={e => { e.preventDefault(); if (!busy) close(); }}>
    <div class="dialog-title"><h2>{title}</h2><IconButton label="بستن" icon={X} onClick={close} disabled={busy}/></div>
    {children}
  </dialog>;
}
export function FormActions({ close, busy, label, destructive = false }) {
  return <div class="actions form-actions">
    <button type="submit" disabled={busy} class={destructive ? 'danger solid' : 'primary'}>
      {busy ? <LoaderCircle class="spin"/> : <Check/>}{label}
    </button>
    <button type="button" onClick={close} disabled={busy}>انصراف</button>
  </div>;
}
export function useTask() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const active = useRef(false);
  const run = async task => {
    if (active.current) return;
    active.current = true;
    setBusy(true); setError('');
    try { await task(); } catch (err) { setError(err.message); }
    finally { setBusy(false); active.current = false; }
  };
  return { busy, error, setError, run };
}
