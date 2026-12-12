// ESMAIRO_SAMPLE_ONLY — replace this file with the actual project implementation.
// The host mounts this component once, inside a separate frame. No login or tab-bar code here.
import { useEffect, useState } from 'preact/hooks';
import { Eye, EyeOff, LogOut, RefreshCw, ShoppingBag } from 'lucide-preact';
import { Busy, Empty, ErrorText, fa, Field, IconButton, useTask } from '../../ui/common.jsx';

export default function Panel({ app, client }) {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState('');
  const { busy, error, run } = useTask();
  const load = () => run(async () => setProducts(await client.call('products')));
  useEffect(() => { load(); }, []);
  const update = item => run(async () => {
    await client.call('publish', { id: item.id, published: !item.published });
    setProducts(products.map(p => p.id === item.id ? { ...p, published: !p.published } : p));
    client.toast('وضعیت محصول تغییر کرد');
  });
  const rows = products.filter(p => p.name.includes(query.trim()));
  return <div class="stack" style={{ maxWidth: 900, margin: 'auto', padding: '24px var(--gutter)' }}>
    <header class="actions">
      <ShoppingBag color="var(--accent-text)"/><h1 style={{ flex: 1 }}>{app.name}</h1>
      <IconButton label="تازه‌سازی" icon={RefreshCw} disabled={busy} onClick={load}/>
      <IconButton label="خروج" icon={LogOut} onClick={client.logout}/>
    </header>
    <section class="glass stack">
      <h2>محصولات · {fa(rows.length)}</h2>
      <Field placeholder="جست‌وجوی محصول…" label="جست‌وجو" value={query} onInput={e => setQuery(e.currentTarget.value)}/>
      <ErrorText>{error}</ErrorText>
      {busy && !products.length && <Busy/>}
      {!busy && !error && !rows.length && <Empty>محصولی پیدا نشد.</Empty>}
      {rows.map(item => <div key={item.id} class="actions" style={{ paddingBlock: 10, borderTop: '1px solid var(--line)' }}>
        <div style={{ flex: 1 }}><b>{item.name}</b><small>{item.published ? 'نمایش در فروشگاه' : 'پیش‌نویس'}</small></div>
        <button onClick={() => update(item)} class={item.published ? '' : 'primary'} disabled={busy}>
          {item.published ? <><EyeOff/> پنهان کردن</> : <><Eye/> انتشار</>}
        </button>
      </div>)}
    </section>
  </div>;
}
