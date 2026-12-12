import { useEffect, useLayoutEffect, useRef, useState } from 'preact/hooks';
import { ExternalLink, KeyRound, Link2, LogIn, RefreshCw, ShieldCheck, FlaskConical } from 'lucide-preact';
import { Busy, Dialog, ErrorText, Failure, Field, FormActions, IconButton, Tile, useTask } from './common.jsx';
import { post, preview } from './api.js';

function Login({ app, unlock, message }) {
  const { busy, error, run } = useTask();
  const submit = event => {
    event.preventDefault();
    const field = event.currentTarget.elements.key;
    run(async () => {
      const credentials = preview ? {} : { key: field.value.trim() };
      if (field) field.value = '';
      unlock(await post(app.id, 'login', credentials));
    });
  };
  return <div class="login-wrap"><form class="glass login stack" onSubmit={submit}>
    <Tile app={app}/>
    <div><h1>{app.name}</h1><p class="muted">ورود به پنل مدیریت</p></div>
    {preview ? <p class="note"><FlaskConical/> داده‌های این تب آزمایشی است و کلید واقعی نمی‌خواهد.</p> : <>
      <div class="host" dir="ltr"><ShieldCheck/>{new URL(app.url).host}</div>
      <Field label={app.auth === 'bearer' ? 'توکن مدیریت' : 'کلید مدیریت'} name="key" type="password" required
        maxLength={512} dir="ltr" placeholder={app.auth === 'bearer' ? 'Bearer token' : 'ADMIN_KEY'}/>
    </>}
    <ErrorText>{error || message}</ErrorText>
    <button class="primary" disabled={busy}>{preview ? <FlaskConical/> : <LogIn/>}{preview ? 'ورود به نسخهٔ آزمایشی' : 'ورود'}</button>
    {!preview && <small><KeyRound size={15}/> ورود فقط برای همین تب انجام می‌شود.</small>}
  </form></div>;
}

// This is the only bridge between an opaque module frame and the authenticated shell.
// A web tab never receives a port, and a module cannot choose which project to call.
function ModuleFrame({ app, active, theme, expire, logout, appearance, toast }) {
  const ref = useRef(null);
  const latest = useRef();
  latest.current = { active, theme, expire, logout, appearance, toast };
  const port = useRef(null);
  const [status, setStatus] = useState('loading');
  const [attempt, setAttempt] = useState(0);
  useLayoutEffect(() => {
    const nonce = crypto.getRandomValues(new Uint32Array(4)).join('-');
    const frame = ref.current;
    const timer = setTimeout(() => setStatus('failed'), 12000);
    function init(event) {
      if (event.source !== frame.contentWindow || event.origin !== 'null' || event.data?.type !== 'esmairo:init' ||
        event.data.nonce !== nonce || !event.ports[0] || port.current) return;
      clearTimeout(timer);
      setStatus('ready');
      const pipe = port.current = event.ports[0];
      pipe.onmessage = async ({ data }) => {
        const state = latest.current;
        const { kind, id } = data;
        if (kind === 'toast') {
          if (state.active) state.toast(String(data.text).slice(0, 160));
          return;
        }
        if (kind === 'logout' || kind === 'appearance') {
          if (state.active) state[kind]();
          return;
        }
        try {
          if (kind === 'copy') {
            if (!state.active || typeof data.text !== 'string') { pipe.postMessage({ id, result: false }); return; }
            await navigator.clipboard.writeText(data.text);
            state.toast('کپی شد');
            pipe.postMessage({ id });
          } else if (kind === 'call') {
            const { result } = await post(app.id, 'call', { action: data.action, input: data.input });
            pipe.postMessage({ id, result });
          }
        } catch (err) {
          if (port.current !== pipe) return;
          if (err.code === 'session' || err.code === 'project_key') latest.current.expire(err.message);
          if (kind === 'copy') {
            latest.current.toast('کپی نشد؛ متن را دستی کپی کنید.');
            pipe.postMessage({ id, result: false });
          } else pipe.postMessage({ id, error: err.message, code: err.code });
        }
      };
      pipe.postMessage({ kind: 'theme', theme: latest.current.theme, app: { id: app.id, name: app.name } });
    }
    window.addEventListener('message', init);
    frame.src = `/panels/${app.id}/#${nonce}`;
    return () => {
      clearTimeout(timer);
      window.removeEventListener('message', init);
      port.current?.close();
      port.current = null;
    };
  }, [attempt]);
  useEffect(() => { port.current?.postMessage({ kind: 'theme', theme }); }, [theme]);
  return <>
    {status === 'loading' && <Busy/>}
    {status === 'failed' && <Failure error="پنل بارگذاری نشد." retry={() => { setStatus('loading'); setAttempt(attempt + 1); }}/>}
    <iframe title={'پنل ' + app.name} ref={ref} hidden={status !== 'ready'}
      referrerPolicy="no-referrer" sandbox="allow-scripts allow-forms"/>
  </>;
}

export function Module({ app, active, ...props }) {
  const [login, setLogin] = useState(null);
  const [failure, setFailure] = useState('');
  const [confirm, setConfirm] = useState(false);
  const { busy, error, run } = useTask();
  const expire = message => { setConfirm(false); setLogin({ expires: 0, message }); };
  const load = () => {
    setFailure('');
    post(app.id, 'session').then(setLogin).catch(err => setFailure(err.message));
  };
  useEffect(load, []);
  useEffect(() => {
    if (!login?.expires) return;
    const timer = setTimeout(() => expire('نشست این برنامه پایان یافت.'), Math.max(0, login.expires - Date.now()));
    return () => clearTimeout(timer);
  }, [login]);
  if (failure) return <Failure error={failure} retry={load}/>;
  if (!login) return <Busy/>;
  if (!login.expires) return <Login app={app} unlock={setLogin} message={login.message}/>;
  const close = () => setConfirm(false);
  return <>
    <ModuleFrame {...props} app={app} active={active} expire={expire} logout={() => setConfirm(true)}/>
    {confirm && <Dialog title="خروج از برنامه" close={close} busy={busy}>
      <form class="stack" onSubmit={e => { e.preventDefault(); run(async () => { await post(app.id, 'logout'); expire(); }); }}>
        <p>از پنل «{app.name}» خارج می‌شوید؟ تب‌های دیگر باز می‌مانند.</p>
        <ErrorText>{error}</ErrorText><FormActions close={close} busy={busy} label="خروج" destructive/>
      </form>
    </Dialog>}
  </>;
}

export function WebFrame({ app }) {
  const [iteration, setIteration] = useState(0);
  const blocked = preview || new URL(app.url).origin === location.origin;
  return <div class="web-frame">
    <div class="web-host">
      <Link2/><bdi dir="ltr">{new URL(app.url).host}</bdi>
      {!blocked && <><a href={app.url} target="_blank" rel="noopener noreferrer"><ExternalLink/> باز کردن جداگانه</a>
        <IconButton icon={RefreshCw} label="بارگیری دوباره" onClick={() => setIteration(i => i + 1)}/></>}
    </div>
    {blocked ? <div class="glass center-card"><Tile app={app}/><h2>{app.name}</h2>
      {preview ? 'تب روی این دستگاه ثبت شد. پیش‌نمایش آزمایشی، نشانی‌های خارجی را باز نمی‌کند.' : 'دامنهٔ پنل وب باید با دامنهٔ مرکز مدیریت متفاوت باشد.'}
    </div> : <iframe key={iteration} title={'پنل ' + app.name} src={app.url} referrerPolicy="no-referrer"
      sandbox="allow-scripts allow-forms allow-same-origin allow-modals" allow="clipboard-write"/>}
  </div>;
}
