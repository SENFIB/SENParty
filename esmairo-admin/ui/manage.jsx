import { useState } from 'preact/hooks';
import { ArrowDown, ArrowUp, Check, CodeXml, Copy, Download, Globe, Info, Palette, PanelsTopLeft,
  Pencil, Plus, RotateCcw, ShieldCheck, Trash2 } from 'lucide-preact';
import { Dialog, ErrorText, Field, FormActions, IconButton, Segments, Tile } from './common.jsx';
import { COLORS, ICONS, unique, validate } from '../registry.js';
import { defaults } from './theme.js';

const labels = ['پخش', 'صدا', 'ابر', 'فروشگاه', 'کتاب', 'بازی', 'آموزش', 'برنامه'];
export function PalettePicker({ color, change }) {
  return <div class="palette">{COLORS.map(c => <button type="button" key={c} style={{ background: c }}
    title={c} aria-label={c} aria-pressed={c === color} onClick={() => change(c)}>{color === c && <Check/>}</button>)}
    <input aria-label="رنگ دلخواه" type="color" value={color} onInput={e => change(e.currentTarget.value)}/>
  </div>;
}

export function Editor({ current, apps, save, close, guide }) {
  const [draft, setDraft] = useState(() => current || {
    version: 1, type: 'web', id: `local-${crypto.getRandomValues(new Uint32Array(3)).join('-')}`,
    name: '', url: '', order: 9999, color: COLORS[apps.length % COLORS.length], icon: 'app',
  });
  const [message, setMessage] = useState('');
  const edit = patch => { setMessage(''); setDraft({ ...draft, ...patch }); };
  function submit(e) {
    e.preventDefault();
    try {
      const tab = validate({ ...draft, name: draft.name.trim(), url: draft.url.trim() });
      if (new URL(tab.url).origin === location.origin) throw new Error('دامنهٔ این برنامه را وارد نکنید.');
      unique(apps.filter(t => t.id !== draft.id), tab);
      save(tab);
    } catch (error) { setMessage(error.message); }
  }
  return <Dialog title={current ? 'ویرایش تب' : 'افزودن برنامه'} close={close} wide>
    <form onSubmit={submit} class="stack">
      <div class="note"><Globe/><span>پنل وبِ خودتان را به‌عنوان یک تب روی همین دستگاه اضافه کنید. ورود داخل پنل خود برنامه انجام می‌شود.</span></div>
      <div class="title-field"><Tile app={draft}/>
        <Field label="نام برنامه" dir="auto" required maxLength={40} placeholder="نام تب" value={draft.name}
          onInput={e => edit({ name: e.currentTarget.value })}/>
      </div>
      <Field label="نشانی کامل پنل مدیریت" type="url" dir="ltr" required maxLength={300}
        placeholder="https://your-app.example.com/admin" value={draft.url} onInput={e => edit({ url: e.currentTarget.value })}
        help="فقط دامنه‌ای که به آن اعتماد دارید. رمز یا کلید را در نشانی قرار ندهید."/>
      <div class="field"><span>آیکن</span><div class="choices">{ICONS.map((icon, i) =>
        <button type="button" key={icon} title={labels[i]} aria-label={labels[i]} aria-pressed={draft.icon === icon}
          onClick={() => edit({ icon })}><Tile app={{ icon, color: draft.color }} small/></button>)}</div></div>
      <div class="field"><span>رنگ تب</span><PalettePicker color={draft.color} change={color => edit({ color })}/></div>
      <ErrorText>{message}</ErrorText>
      <FormActions close={close} label={current ? 'ذخیره' : 'افزودن تب'}/>
      {!current && <button type="button" class="text-btn" onClick={guide}><CodeXml/> راهنمای افزودن کد برنامه برای همهٔ دستگاه‌ها</button>}
    </form>
  </Dialog>;
}

export function Manager({ apps, local, open, move, close, choose }) {
  return <Dialog title="مدیریت تب‌ها" close={close} wide>
    <div class="stack">
      <div class="app-list">{apps.map((tab, i) => {
        const editable = local.some(a => a.id === tab.id);
        return <div key={tab.id} class="manage-row">
          <button class="choose-project" onClick={() => { choose(tab.id); close(); }} aria-label={'نمایش ' + tab.name}>
            <Tile app={tab}/><span><bdi>{tab.name}</bdi><small>{editable ? 'وب · این دستگاه' : tab.type === 'module' ? 'ماژول داخلی' : 'وب · مخزن'}</small></span>
          </button>
          <div class="actions">
            {editable && <><IconButton icon={Pencil} label={'ویرایش ' + tab.name} onClick={() => open('edit', tab)}/>
              <IconButton icon={Trash2} label={'حذف ' + tab.name} class="danger" onClick={() => open('remove', tab)}/></>}
            <IconButton icon={ArrowUp} label={'بالا بردن ' + tab.name} onClick={() => move(i, -1)} disabled={i === 0}/>
            <IconButton icon={ArrowDown} label={'پایین بردن ' + tab.name} onClick={() => move(i, 1)} disabled={i === apps.length - 1}/>
          </div>
        </div>;
      })}</div>
      <small>ترتیب تب‌ها روی این دستگاه ذخیره می‌شود. تب‌های مخزن فقط در پوشهٔ خود برنامه قابل ویرایش‌اند.</small>
      <div class="actions">
        <button class="primary" onClick={() => open('edit')}><Plus/> افزودن برنامه</button>
        <button onClick={() => open('look')}><Palette/> ظاهر و نصب</button>
        <button onClick={() => open('guide')}><CodeXml/> راهنمای توسعه</button>
      </div>
    </div>
  </Dialog>;
}

export function Removal({ tab, close, remove }) {
  return <Dialog title="حذف تب" close={close}>
    <form class="stack" onSubmit={e => { e.preventDefault(); remove(tab); }}>
      <p>تب «{tab.name}» از این دستگاه حذف شود؟ هیچ تغییری روی سرور یا اطلاعات برنامه ایجاد نمی‌شود.</p>
      <FormActions label="حذف تب" close={close} destructive/>
    </form>
  </Dialog>;
}

export function Look({ close, value, change, install }) {
  const patch = data => change({ ...value, ...data });
  return <Dialog title="ظاهر و نصب" close={close}>
    <div class="stack">
      <Segments items={[[ 'dark', 'تیره' ], [ 'light', 'روشن' ]]} value={value.mode} change={mode => patch({ mode })}/>
      <div class="field"><span>رنگ اصلی</span><PalettePicker color={value.accent || COLORS[0]} change={accent => patch({ accent })}/></div>
      <label class="field"><span>فونت</span><select value={value.font} onChange={e => patch({ font: e.currentTarget.value })}>
        <option value="vazir">وزیرمتن</option><option value="tahoma">تاهوما</option><option value="system">سیستم</option>
      </select></label>
      <div class="field"><span>اندازهٔ متن</span><Segments items={[[14,'کوچک'],[15,'متوسط'],[17,'بزرگ']]}
        value={value.size} change={size => patch({ size })}/></div>
      <small>فقط ظاهر تب‌های داخلی روی همین دستگاه تغییر می‌کند.</small>
      <div class="actions"><button class="primary" onClick={close}><Check/> انجام شد</button>
        <button onClick={() => change(defaults)}><RotateCcw/> پیش‌فرض</button></div>
      <hr/>
      {install ? <button onClick={install}><Download/> نصب ESMAIRO Admin</button> :
        <div class="note"><Info/> برای نصب نسخهٔ وب، از منوی Chrome یا Edge گزینهٔ «نصب برنامه» یا «افزودن به صفحهٔ اصلی» را انتخاب کنید.</div>}
    </div>
  </Dialog>;
}

const prompt = `برای برنامهٔ من در مخزن ESMAIRO Admin یک تب مستقل بساز. اول CONTRIBUTING.md و قرارداد برنامهٔ خودم را بخوان. فقط در tabs/<id>/ کار کن؛ هسته، workflow، تب party و پروژه‌های دیگر را تغییر نده. id یکتا و انگلیسی با خط تیره باشد. اگر پنل HTTPS مستقل آماده است از npm run add:tab -- web <id> "<name>" <admin-url> استفاده کن و ورود را به همان پنل بسپار. اگر باید کد پنل اینجا باشد npm run add:tab -- module <id> "<name>" <api-origin> را اجرا کن. نمونهٔ فروشگاه در panel.jsx، api.js، preview.js و contract.test.js را با رابط فارسی، API واقعی و دادهٔ آزمایشی محلی خودت جایگزین کن. نشان ESMAIRO_SAMPLE_ONLY را فقط پس از جایگزینی کامل نمونه حذف کن. اگر پوشه از قبل هست آن را ویرایش کن. آدرس و عملیات را حدس نزن. در tab.json فقط مشخصات عمومی تب را بنویس. در api.js متدهای verify(api) و handle(action,input,api) را با اعتبارسنجی ورودی، مسیرهای ثابت و حداقل خروجی بنویس. فقط از client.call در UI استفاده کن. کلید، رمز، توکن و اطلاعات کاربر را در کد، URL، لاگ یا حافظهٔ مرورگر ذخیره نکن. تست مستقل اضافه کن، npm run check و npm run test:browser را اجرا و نتیجه را گزارش کن.`;
export function Guide({ close }) {
  const [state, setState] = useState('');
  const copy = async () => {
    try { await navigator.clipboard.writeText(prompt); setState('متن کپی شد'); }
    catch { setState('متن را انتخاب و دستی کپی کنید.'); }
  };
  return <Dialog title="راهنمای ساخت تب" close={close} wide>
    <div class="stack">
      <div class="note"><PanelsTopLeft/><span>برای تب مشترکِ همهٔ دستگاه‌ها فقط پوشهٔ <bdi dir="ltr">tabs/&lt;id&gt;/</bdi> را به مخزن اضافه کنید. بعد از انتشار وب، به ساخت مجدد برنامه نیازی نیست.</span></div>
      <div class="stack compact"><h3>۱. اگر پنل وب آماده دارید</h3>
        <code class="command">npm run add:tab -- web my-app "برنامهٔ من" https://app.example.com/admin</code>
        <small>سایت برنامه باید نمایش در قاب این مرکز را مجاز کند.</small></div>
      <div class="stack compact"><h3>۲. اگر کد پنل را اینجا می‌نویسید</h3>
        <code class="command">npm run add:tab -- module my-app "برنامهٔ من" https://api.example.com</code>
        <small>فایل‌های نمونه را با رابط و API خودتان جایگزین کنید و <bdi>npm run check</bdi> را اجرا کنید.</small></div>
      <details><summary>متن آماده برای برنامه‌ساز</summary><p class="muted prompt">{prompt}</p></details>
      <div class="actions"><button class="primary" onClick={copy}><Copy/> کپی دستور برنامه‌ساز</button><span role="status">{state}</span></div>
      <small class="note"><ShieldCheck/> هیچ‌کدام از فایل‌ها نباید حاوی کلید مدیریت باشند.</small>
    </div>
  </Dialog>;
}
