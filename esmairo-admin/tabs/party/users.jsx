import { useMemo, useState } from 'preact/hooks';
import { ArrowDownUp, Ban, CalendarClock, CalendarDays, CalendarPlus, ChevronDown, ChevronUp, Clock3,
  Copy, Gift, Infinity as Infinite, KeyRound, Plus, Search, Trash2,
  UserRoundCheck, UserRoundMinus, UsersRound, X } from 'lucide-preact';
import { date, Empty, fa, IconButton } from '../../ui/common.jsx';
import { matchUsers } from './model.js';

const stats = [
  ['total', 'کل کاربران', UsersRound], ['active', 'فعال', UserRoundCheck], ['soon', 'رو به پایان', Clock3],
  ['expired', 'منقضی', UserRoundMinus], ['unlimited', 'نامحدود', Infinite],
];
const labels = Object.fromEntries(stats.map(([id, title]) => [id, title]));
function Sparkline({ points, name }) {
  const peak = Math.max(...points, 1);
  const coords = points.map((v, i) => [i * 120 / (points.length - 1), 29 - v * 23 / peak]);
  const path = coords.reduce((d, [x, y], i) => {
    if (!i) return `M0 ${y}`;
    const [px, py] = coords[i - 1];
    const mid = (px + x) / 2;
    return `${d} C${mid} ${py} ${mid} ${y} ${x} ${y}`;
  }, '');
  return <svg class="spark" viewBox="0 0 120 38" preserveAspectRatio="none" aria-hidden="true">
    <defs><linearGradient id={name} x1="0" x2="0" y1="0" y2="1">
      <stop stop-color="currentColor" stop-opacity=".33"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/>
    </linearGradient></defs>
    <path d={`${path} L120 38H0Z`} fill={`url(#${name})`}/>
    <path d={path} stroke="currentColor" stroke-width="1.8" fill="none" vector-effect="non-scaling-stroke"/>
  </svg>;
}
function Metrics({ metrics, filter, select }) {
  return <div class="metrics">{stats.map(([id, title, Icon]) =>
    <button key={id} class={'metric ' + id} aria-pressed={filter === id} onClick={() => select(id)}
      title="نمودار ثبت‌نام در ۱۴ روز اخیر برای این گروه">
      <span class="metric-icon"><Icon/></span>
      <span class="metric-name">{title}</span>
      <b>{fa(metrics[id].count)}</b>
      <Sparkline name={'recent-' + id} points={metrics[id].recent}/>
    </button>)}</div>;
}
const tones = ['blue', 'amber', 'lilac', 'green', 'rose', 'aqua'];
export function Avatar({ name }) {
  const hash = [...name].reduce((value, ch) => value * 31 + ch.charCodeAt(0) | 0, 0);
  return <span class={'avatar ' + tones[Math.abs(hash) % tones.length]} aria-hidden="true">{name[0]?.toUpperCase()}</span>;
}
function UserEntry({ user, edit, copy }) {
  const [expanded, setExpanded] = useState(false);
  const { name, status, exp, used, days } = user;
  const unlimited = status === 'unlimited';
  const trial = user.tr && !user.paid;
  const act = op => () => edit(op, user);
  return <article class={'person' + (expanded ? ' expanded' : '')}>
    <div class="person-line">
      <div class="identity"><Avatar name={name}/><div><b dir="auto">{name}</b><small>عضویت: {date(user.created)}</small></div></div>
      <div class="statuses">
        <span class={'badge ' + status}>{unlimited ? <Infinite/> : <i/>}{labels[status]}</span>
        {trial && <small class="trial"><Gift/> آزمایشی</small>}
      </div>
      <div class="remaining">
        <b>{unlimited ? 'بدون محدودیت' : days ? `${fa(days)} روز مانده` : 'پایان اشتراک'}</b>
        <small>{unlimited || !exp ? 'بدون تاریخ انقضا' : `انقضا: ${date(exp)}`}</small>
      </div>
      <div class="license-number">
        {used.length ? <><small>کد لایسنس {used.length > 1 && `(${fa(used.length)} کد)`}</small>
          <button class="inline-code" onClick={() => copy(used[0].code)} title="کپی کد"><code>{used[0].code}</code><Copy/></button></> :
          <><small>کد لایسنس</small><span class="muted">{trial ? 'دورهٔ آزمایشی' : 'بدون کد'}</span></>}
      </div>
      <div class="row-tools">
        <button class="extend" onClick={act('plus30')} disabled={unlimited} title="تمدید ۳۰ روزه"><CalendarPlus/> تمدید</button>
        <IconButton icon={expanded ? ChevronUp : ChevronDown} label={'عملیات ' + name} aria-expanded={expanded} onClick={() => setExpanded(!expanded)}/>
      </div>
    </div>
    {expanded && <div class="more">
      {used.map(item => <div class="actions code-info" key={item.code}>
        <KeyRound size={15}/><code>{item.code}</code><small>{fa(item.days)} روز · {date(item.used.at)}</small>
        <IconButton icon={Copy} label="کپی" onClick={() => copy(item.code)}/>
      </div>)}
      <div class="actions">
        <button onClick={act('addDays')}><CalendarDays/>افزایش / کاهش روز</button>
        <button onClick={act('setDays')}><CalendarClock/>{unlimited ? 'برگشت به محدود' : 'تنظیم دقیق روز'}</button>
        {!unlimited && <button onClick={act('unlimited')}><Infinite/> نامحدود</button>}
        <button onClick={act('resetPass')}><KeyRound/>رمز جدید</button>
        <button class="danger" onClick={act('revoke')}><Ban/>لغو اشتراک</button>
        <button class="danger" onClick={act('delUser')}><Trash2/>حذف کاربر</button>
      </div>
    </div>}
  </article>;
}

export function Users({ users, codes, metrics, edit, client, now }) {
  const [filter, select] = useState('total');
  const [query, search] = useState('');
  const [sort, order] = useState('recent');
  const [limit, setLimit] = useState(30);
  const list = useMemo(() => matchUsers(users, codes, filter, query, sort, now), [users, codes, filter, query, sort, now]);
  return <>
    <Metrics metrics={metrics} filter={filter} select={key => { select(key); setLimit(30); }}/>
    <div class="users-head">
      <div class="caption"><h1>مدیریت کاربران</h1><span>{fa(list.length)}</span></div>
      <div class="search"><Search/>
        <input aria-label="جست‌وجو" placeholder="جست‌وجوی نام کاربر یا کد لایسنس…" value={query}
          onInput={e => { search(e.currentTarget.value); setLimit(30); }}/>
        {query && <IconButton label="پاک کردن جست‌وجو" icon={X} onClick={() => search('')}/>}
      </div>
      <label class="sort"><ArrowDownUp/><select aria-label="ترتیب کاربران" value={sort} onChange={e => order(e.currentTarget.value)}>
        <option value="recent">جدیدترین</option><option value="days">کمترین مانده</option><option value="name">نام کاربری</option>
      </select><ChevronDown/></label>
      <button class="primary new-user" onClick={() => edit('createUser')}><Plus/> کاربر جدید</button>
    </div>
    <div class="entries">
      {!list.length && <Empty>کاربری پیدا نشد.</Empty>}
      {list.slice(0,limit).map(user => <UserEntry key={user.name} user={user} edit={edit} copy={client.copy}/>)}
      {list.length > limit && <button class="load-more" onClick={() => setLimit(limit + 30)}>نمایش بیشتر <ChevronDown/></button>}
    </div>
  </>;
}
