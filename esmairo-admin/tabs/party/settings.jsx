import { useLayoutEffect, useState } from 'preact/hooks';
import { Globe, Palette, Play, Save } from 'lucide-preact';
import { ErrorText, Field, useTask } from '../../ui/common.jsx';

export function Settings({ config, change, client }) {
  const [draft, setDraft] = useState(config);
  useLayoutEffect(() => { setDraft(config); }, [config]);
  const { busy, error, run } = useTask();
  const field = (name, label, maxLength, dir = 'auto') => <Field key={name} {...{ name, label, maxLength, dir }}
    value={draft[name]} onInput={event => setDraft({ ...draft, [name]: event.currentTarget.value })}/>;
  const localized = (base, max) => <div class="grid3">{field(base, 'فارسی', max)}
    {field(base + 'En', 'English', max, 'ltr')}{field(base + 'Ar', 'عربی', max)}</div>;
  return <form class="settings glass stack" onSubmit={event => {
    event.preventDefault();
    run(() => change('setCfg', draft, 'تنظیمات برنامه ذخیره شد'));
  }}>
    <div class="settings-head"><h2><Globe class="icon"/> تنظیمات برنامه</h2>
      <button type="button" onClick={client.appearance}><Palette/> ظاهر و نصب پنل</button></div>
    <p class="muted">این متن‌ها برای کاربران پارتی هستند. خالی گذاشتن زبان دوم یعنی استفاده از متن فارسی؛ متن فارسی خالی یعنی مقدار پیش‌فرض.</p>
    <div class="brand-preview"><Play size={23} fill="currentColor"/>
      <div><b>{draft.brand.trim() || 'SENParty'}</b><small>{draft.power.trim() || 'قدرت گرفته از اسماعیل'}</small></div>
    </div>
    <h3>نام برنامه</h3>{localized('brand', 30)}
    <h3>متن «قدرت گرفته از…»</h3>{localized('power', 80)}
    {field('contact', 'متن تماس در صفحهٔ فعال‌سازی اشتراک', 300)}
    {field('site', 'نشانی وب‌سایت (https://)', 200, 'ltr')}
    <ErrorText>{error}</ErrorText>
    <div class="actions"><button disabled={busy} class="primary"><Save/> ذخیرهٔ تغییرات</button><small>اعمال تغییرات در بارگذاری بعدی برنامه ممکن است تا یک دقیقه طول بکشد.</small></div>
  </form>;
}
