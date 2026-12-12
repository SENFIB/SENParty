import { useState } from 'preact/hooks';
import { Check, CircleDollarSign, Clock3, Copy, KeyRound, ReceiptText, Trash2 } from 'lucide-preact';
import { date, dateTime, Empty, fa, IconButton, Money, Segments } from '../../ui/common.jsx';
import { orderStatus } from './model.js';
import { Avatar } from './users.jsx';

const orderLabels = { pending: 'در انتظار', paid: 'پرداخت‌شده', expired: 'منقضی' };
export function Orders({ orders, sales, now, edit, client }) {
  const [filter, select] = useState('all');
  const list = orders.filter(o => filter === 'all' || orderStatus(o, now) === filter);
  return <>
    <div class="grid3 orders-overview">
      <section class="glass"><ReceiptText/><span>پرداخت‌شده</span><b>{fa(sales.paid)}</b></section>
      <section class="glass"><CircleDollarSign/><span>دریافتی خودکار</span><b><Money amount={sales.income}/></b></section>
      <section class="glass"><Clock3/><span>در انتظار</span><b>{fa(sales.pending)}</b></section>
    </div>
    <header class="list-heading"><div><h1>سفارش‌ها</h1><small>بر اساس حداکثر ۳۰۰ سفارش آخر</small></div>
      <Segments value={filter} change={select} items={[[ 'all', 'همه' ], ...Object.entries(orderLabels)]}/>
    </header>
    <div class="entries">
      {!list.length && <Empty>سفارشی برای نمایش نیست.</Empty>}
      {list.map(o => {
        const status = orderStatus(o, now);
        return <article class="line order-row" key={o.id}>
          <div class="identity"><Avatar name={o.u}/><div><b dir="auto">{o.u}</b><small>{dateTime(o.created)}</small></div></div>
          <div><b><Money amount={o.amount}/></b><small>{fa(o.months)} ماه</small></div>
          <div class="statuses"><span class={'badge ' + status}><i/>{orderLabels[status]}</span></div>
          <div class="reference">
            {o.tx && o.tx !== 'manual' ? <button class="inline-code" onClick={() => client.copy(o.tx)} title="کپی شناسهٔ تراکنش"><code>{o.tx.slice(0,10)}…</code><Copy/></button>
              : <small>{o.tx === 'manual' ? 'تأیید دستی' : `سفارش: ${o.id}`}</small>}
          </div>
          <div class="actions">
            {status !== 'paid' && <button onClick={() => edit('orderOk', o)}><Check/> تأیید دستی</button>}
            <IconButton class="danger" label="حذف سفارش" icon={Trash2} onClick={() => edit('delOrder', o)}/>
          </div>
        </article>;
      })}
    </div>
  </>;
}
export function Codes({ codes, edit, client }) {
  const [filter, select] = useState('free');
  const free = codes.filter(c => !c.used);
  const list = filter === 'all' ? codes : filter === 'used' ? codes.filter(c => c.used) : free;
  return <>
    <header class="list-heading">
      <div class="caption"><h1>کدهای لایسنس</h1><span>{fa(list.length)}</span></div>
      <Segments value={filter} change={select} items={[[ 'free','آزاد' ],[ 'used', 'استفاده‌شده' ],[ 'all','همه' ]]}/>
      <button class="primary" disabled={!free.length} onClick={() => client.copy(free.map(c => c.code).join('\n'))}><Copy/> کپی کدهای آزاد</button>
    </header>
    <div class="entries">
      {!list.length && <Empty>کدی برای نمایش نیست.</Empty>}
      {list.map(code => <article class="line code-line" key={code.code}>
        <div class="code-info"><KeyRound size={18}/><code>{code.code}</code></div>
        <span>{fa(code.days)} روز</span>
        <div><span class={'badge ' + (code.used ? 'used' : 'active')}><i/>{code.used ? 'استفاده‌شده' : 'آزاد'}</span></div>
        <small>{code.used && <><bdi>{code.used.by}</bdi> · {date(code.used.at)}</>}</small>
        <div class="actions"><IconButton icon={Copy} label="کپی کد" onClick={() => client.copy(code.code)}/>
          <IconButton class="danger" label="حذف کد" icon={Trash2} onClick={() => edit('delCode', code)}/></div>
      </article>)}
    </div>
  </>;
}
