import { render } from 'preact';
import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import { CodeXml, FlaskConical, Moon, PanelsTopLeft, Plus, Sun, X } from 'lucide-preact';
import { Dialog, IconButton, Tile } from './common.jsx';
import { Module, WebFrame } from './frames.jsx';
import { Editor, Guide, Look, Manager, Removal } from './manage.jsx';
import { applyTheme, defaults } from './theme.js';
import { preview } from './api.js';
import { unique, validate } from '../registry.js';
import './base.css';
import './shell.css';

const key = preview ? 'esmairo-preview-v1' : 'esmairo-admin-v1';
function preferences(builtIn) {
  const local = [];
  let saved;
  try { saved = JSON.parse(localStorage.getItem(key)); } catch { /* private browsing */ }
  if (Array.isArray(saved?.local)) for (const record of saved.local) {
    try {
      const tab = validate(record);
      // Local settings may add web frames only, never a new Worker destination.
      if (tab.type !== 'web' || !tab.id.startsWith('local-') || new URL(tab.url).origin === location.origin) continue;
      unique([...builtIn, ...local], tab);
      local.push(tab);
    } catch { /* A newly deployed tab supersedes a duplicate on this device. */ }
  }
  const theme = { ...defaults, ...saved?.theme };
  return { local, theme, order: Array.isArray(saved?.order) ? saved.order : [] };
}

function Header({ apps, current, choose, open, theme, toggle }) {
  const group = useRef(null);
  useEffect(() => {
    const el = group.current.querySelector('[aria-selected="true"]');
    el?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }, [current, apps.length]);
  useEffect(() => {
    const strip = group.current;
    function scroll(event) {
      if (strip.scrollWidth <= strip.clientWidth || !event.deltaY || event.deltaX || event.ctrlKey) return;
      event.preventDefault();
      strip.scrollLeft -= event.deltaY;
    }
    strip.addEventListener('wheel', scroll, { passive: false });
    return () => strip.removeEventListener('wheel', scroll);
  }, []);
  function keys(e) {
    const index = apps.findIndex(t => t.id === current);
    const next = { ArrowRight: index - 1, ArrowLeft: index + 1, Home: 0, End: apps.length - 1 }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    const target = apps[(next + apps.length) % apps.length];
    choose(target.id);
    document.getElementById('tab-' + target.id).focus();
  }
  return <header class="topbar"><div class="shell-inner">
    <div class="wordmark" dir="ltr"><img src="/icon.svg" width="40" height="40" alt=""/>
      <b>ESMAIRO<span> Admin</span></b></div>
    <div class="apps-bar">
      <nav role="tablist" aria-label="برنامه‌ها" ref={group} onKeyDown={keys}>
        {apps.map(tab => <button key={tab.id} type="button" class="project" role="tab" id={'tab-' + tab.id}
          aria-selected={current === tab.id} tabIndex={current === tab.id ? 0 : -1}
          aria-controls={'space-' + tab.id} onClick={() => choose(tab.id)} style={{ '--tint': tab.color }}>
          <Tile app={tab} small/><bdi>{tab.name}</bdi></button>)}
      </nav>
      <IconButton icon={Plus} label="افزودن برنامه" class="add-tab" onClick={() => open('edit')}/>
    </div>
    <div class="top-actions">
      {preview && <button class="preview-badge" onClick={() => open('sample')}><FlaskConical/> پیش‌نمایش</button>}
      <IconButton icon={CodeXml} label="راهنمای ساخت تب" class="guide-btn" onClick={() => open('guide')}/>
      <IconButton icon={theme.mode === 'light' ? Moon : Sun} label="تغییر تم" onClick={toggle}/>
      <IconButton icon={PanelsTopLeft} label="مدیریت تب‌ها" onClick={() => open('manage')}/>
    </div>
  </div></header>;
}

function Shell({ builtIn }) {
  const [prefs, setPrefs] = useState(() => preferences(builtIn));
  const { theme, local, order } = prefs;
  const rank = tab => order.includes(tab.id) ? order.indexOf(tab.id) : Infinity;
  const apps = [...builtIn, ...local].sort((a, b) => rank(a) - rank(b));
  const [current, setCurrent] = useState(apps[0].id);
  const [visited, setVisited] = useState([current]);
  const [notice, setNotice] = useState('');
  const [dialog, setDialog] = useState(null);
  const [install, setInstall] = useState(null);
  const timer = useRef();
  const toast = text => { clearTimeout(timer.current); setNotice(text); timer.current = setTimeout(() => setNotice(''), 2600); };
  const open = (name, tab) => setDialog({ name, tab });
  const close = () => setDialog(null);
  const look = () => open('look');
  function update(patch) {
    const next = { ...prefs, ...patch };
    setPrefs(next);
    try { localStorage.setItem(key, JSON.stringify(next)); }
    catch { toast('ذخیره روی این دستگاه ممکن نشد؛ تغییرات فقط تا بستن صفحه می‌ماند.'); }
  }
  useLayoutEffect(() => applyTheme(theme), [theme]);
  useEffect(() => {
    const prompt = e => { e.preventDefault(); setInstall(e); };
    window.addEventListener('beforeinstallprompt', prompt);
    if (!preview && 'serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {});
    return () => window.removeEventListener('beforeinstallprompt', prompt);
  }, []);
  function choose(id) {
    setCurrent(id);
    setVisited(previous => previous.includes(id) ? previous : [...previous, id]);
  }
  function save(tab) {
    const found = local.some(a => a.id === tab.id);
    update({ local: found ? local.map(a => a.id === tab.id ? tab : a) : [...local, tab] });
    choose(tab.id); close();
  }
  function remove(tab) {
    setVisited(previous => previous.filter(id => id !== tab.id));
    if (current === tab.id) choose(builtIn[0].id);
    update({ local: local.filter(t => t.id !== tab.id), order: order.filter(id => id !== tab.id) });
    close();
  }
  function move(i, by) {
    const ids = apps.map(a => a.id);
    ids.splice(i + by, 0, ...ids.splice(i, 1));
    update({ order: ids });
  }
  return <div class="shell">
    <Header {...{ apps, current, choose, open, theme }} toggle={() => update({ theme: { ...theme, mode: theme.mode === 'light' ? 'dark' : 'light' } })}/>
    <div class="spaces">
      {/* The tab strip can be reordered independently. Never move a live iframe in the DOM. */}
      {visited.map(id => {
        const app = apps.find(tab => tab.id === id);
        if (!app) return null;
        return <section class="space" key={id} hidden={id !== current} id={'space-' + id} role="tabpanel" aria-labelledby={'tab-' + id}>
          {app.type === 'web' ? <WebFrame app={app} key={app.url}/> :
            <Module app={app} active={current === id} toast={toast} appearance={look}
              theme={{ ...theme, accent: theme.accent || app.color }}/>}
        </section>;
      })}
    </div>
    {dialog?.name === 'edit' && <Editor current={dialog.tab} {...{ apps, save, close }} guide={() => open('guide')}/>}
    {dialog?.name === 'manage' && <Manager {...{ apps, local, open, move, close, choose }}/>}
    {dialog?.name === 'remove' && <Removal tab={dialog.tab} {...{ remove, close }}/>}
    {dialog?.name === 'guide' && <Guide close={close}/>}
    {dialog?.name === 'look' && <Look value={theme} change={theme => update({ theme })} close={close}
      install={install && (async () => { await install.prompt(); setInstall(null); })}/>}
    {dialog?.name === 'sample' && <Dialog title="پیش‌نمایش محلی" close={close}>
      <div class="stack"><p>کاربران و سفارش‌ها ساختگی‌اند. «فروشگاه نمونه» الگوی نوشتن تب بعدی است، نه اتصال به برنامهٔ دوم شما.</p>
        <p class="muted">هیچ درخواستی به سرورهای واقعی برنامه‌ها ارسال نمی‌شود. اطلاعات آزمایشی موقتی است.</p>
        <button class="primary" onClick={close}>متوجه شدم</button></div>
    </Dialog>}
    {notice && <div class="toast" role="status">{notice}<IconButton label="بستن پیام" icon={X} onClick={() => setNotice('')}/></div>}
  </div>;
}
export function mount(tabs) { render(<Shell builtIn={tabs}/>, document.getElementById('root')); }
