import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { CirclePlus, KeyRound, LogOut, ReceiptText, RefreshCw, Settings2, UsersRound } from 'lucide-preact';
import { Busy, ErrorText, Failure, fa, IconButton } from '../../ui/common.jsx';
import { Users } from './users.jsx';
import { Codes, Orders } from './lists.jsx';
import { Create, Operation } from './forms.jsx';
import { Settings } from './settings.jsx';
import { overview } from './model.js';
import './style.css';

const sections = [
  ['users', 'لایسنس‌ها', UsersRound, Users], ['orders', 'سفارش‌ها', ReceiptText, Orders],
  ['codes', 'کدها', KeyRound, Codes], ['make', 'ساخت', CirclePlus, Create], ['settings', 'تنظیمات', Settings2, Settings],
];
const errors = {
  taken: 'نام کاربری قبلاً استفاده شده است.',
  bad_username: 'نام کاربری باید ۳ تا ۲۰ حرف یا عدد باشد. نقطه، خط تیره و زیرخط هم مجاز است.',
  short_pass: 'رمز باید حداقل ۶ و حداکثر ۲۵۶ نویسه باشد.',
  nf: 'این مورد دیگر وجود ندارد.', done: 'این سفارش قبلاً تأیید شده است.',
  bad_site: 'آدرس سایت باید با https:// شروع شود.',
};
const clock = new Intl.DateTimeFormat('fa-IR', { timeZone: 'Asia/Tehran', hour: '2-digit', minute: '2-digit' });

export default function Party({ client }) {
  const [data, setData] = useState(null);
  const [index, setIndex] = useState(0);
  const [dialog, show] = useState(null);
  const [error, setError] = useState('');
  const [sync, setSync] = useState(0);
  const [busy, setBusy] = useState(false);
  const [now, setNow] = useState(Date.now());
  const version = useRef(0);
  async function reload() {
    const seq = ++version.current;
    setBusy(true);
    try {
      const info = await client.call('read');
      if (seq !== version.current) return;
      setData(info);
      setSync(Date.now()); setNow(Date.now()); setError('');
    } catch (err) {
      if (seq === version.current) setError(err.message);
    } finally { if (seq === version.current) setBusy(false); }
  }
  useEffect(() => {
    reload();
    const timer = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(timer);
  }, []);
  const summary = useMemo(() => data && overview(data.users, data.orders, now), [data, now]);
  const writing = useRef(false);
  async function change(action, input, message) {
    if (writing.current || busy || error) throw new Error('ابتدا فهرست را تازه کنید.');
    writing.current = true;
    try {
      const result = await client.call(action, input);
      // Public /config can be cached. Use the canonical value returned by the write.
      if (action === 'setCfg') setData(current => ({ ...current, config: result.config }));
      else await reload();
      client.toast(message);
      return result;
    } catch (err) { throw new Error(errors[err.code] || err.message); }
    finally { writing.current = false; }
  }
  if (!data) return error ? <Failure error={error} retry={reload}/> : <Busy/>;
  const Page = sections[index][3];
  const edit = (action, item) => show({ action, item });
  return <div class="party">
    <header class="toolbar">
      <nav aria-label="مدیریت پارتی">{sections.map(([id, name, Icon], i) =>
        <button key={id} class="tool" aria-pressed={index === i} onClick={() => setIndex(i)}><Icon/><span>{name}</span>
          {id === 'orders' && summary.sales.pending > 0 && <b>{fa(summary.sales.pending)}</b>}
        </button>)}</nav>
      <div class="sync">
        <small><i class={error ? 'bad' : ''}/>{error ? 'به‌روز نیست' : `به‌روزرسانی ${clock.format(sync)}`}</small>
        <IconButton label="تازه‌سازی" class={busy ? 'rotate' : ''} icon={RefreshCw} disabled={busy || !!dialog} onClick={reload}/>
        <IconButton label="خروج از پارتی" icon={LogOut} onClick={client.logout}/>
      </div>
    </header>
    {error && <div class="actions sync-error"><ErrorText>{error}</ErrorText><button onClick={reload}>تازه‌سازی فهرست</button></div>}
    <Page {...data} {...summary} {...{ change, edit, now, client }}/>
    {dialog && <Operation {...dialog} change={change} close={() => show(null)}/>}
  </div>;
}
