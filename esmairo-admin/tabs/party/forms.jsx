import { useState } from 'preact/hooks';
import { Copy, KeyRound, Plus, ShieldCheck, UserRoundPlus, WalletCards } from 'lucide-preact';
import { Dialog, ErrorText, Field, FormActions, Money, numeric, useTask } from '../../ui/common.jsx';

function UserForm({ change, close }) {
  const { busy, error, run } = useTask();
  const submit = event => {
    event.preventDefault();
    const form = event.currentTarget;
    run(async () => {
      const { name, password, days } = form.elements;
      await change('createUser', { u: name.value.trim(), p: password.value, days: numeric(days.value, 0, 36500) }, 'کاربر ساخته شد');
      form.reset(); close?.();
    });
  };
  const form = <form onSubmit={submit} class="stack">
    <Field label="نام کاربری" name="name" required minLength={3} maxLength={20} dir="auto" placeholder="نام کاربری یکتا"/>
    <Field label="رمز عبور" name="password" type="password" dir="ltr" required minLength={6} maxLength={256}
      placeholder="حداقل ۶ نویسه" autoComplete="new-password"/>
    <Field label="مدت اشتراک (روز)" name="days" dir="ltr" inputMode="numeric" required defaultValue="30" help="۰ = بدون اشتراک، ۳۶۵۰۰ = نامحدود"/>
    <ErrorText>{error}</ErrorText>
    {close ? <FormActions label="ساخت کاربر" busy={busy} close={close}/> :
      <button class="primary" disabled={busy}><UserRoundPlus/> ساخت کاربر</button>}
  </form>;
  return close ? <Dialog title="کاربر جدید" close={close} busy={busy}>{form}</Dialog> : form;
}

export function Create({ change, client }) {
  const [codes, setCodes] = useState('');
  const { busy, error, run } = useTask();
  function generate(e) {
    e.preventDefault();
    const { days, count } = e.currentTarget.elements;
    run(async () => {
      const result = await change('gen', { days: numeric(days.value, 1, 3650), count: numeric(count.value, 1, 100) }, 'کدها ساخته شدند');
      setCodes(result.codes.join('\n'));
    });
  }
  return <div class="split">
    <section class="glass stack"><h2><KeyRound class="icon"/> ساخت کد فعال‌سازی</h2>
      <form onSubmit={generate} class="stack">
        <Field label="مدت اشتراک (روز)" name="days" required inputMode="numeric" dir="ltr" defaultValue="30"/>
        <Field label="تعداد کد" name="count" required inputMode="numeric" dir="ltr" defaultValue="1"/>
        <small>از ۱ تا ۱۰۰ کد، هرکدام برای ۱ تا ۳۶۵۰ روز</small>
        <ErrorText>{error}</ErrorText>
        <button class="primary" disabled={busy}><Plus/> ساخت کد</button>
      </form>
      {codes && <><textarea aria-label="کدهای ساخته‌شده" dir="ltr" class="code-output" readOnly value={codes}/>
        <button onClick={() => client.copy(codes)}><Copy/> کپی همه</button></>}
    </section>
    <section class="glass stack"><h2><UserRoundPlus class="icon"/> ساخت کاربر</h2><UserForm change={change}/></section>
  </div>;
}
const operations = {
  addDays: ['تغییر مدت اشتراک', 'اعمال تغییر'], setDays: ['تنظیم دقیق روز', 'تنظیم مدت'],
  plus30: ['تمدید اشتراک', 'تمدید ۳۰ روزه', '۳۰ روز به اشتراک فعلی اضافه می‌شود.'],
  unlimited: ['اشتراک نامحدود', 'نامحدود کردن', 'مدت اشتراک از امروز روی ۳۶۵۰۰ روز تنظیم می‌شود.'],
  resetPass: ['رمز عبور جدید', 'تغییر رمز'],
  revoke: ['لغو اشتراک', 'لغو اشتراک', 'اشتراک کاربر لغو می‌شود و امکان شروع مجدد دورهٔ آزمایشی نخواهد داشت.'],
  delUser: ['حذف کاربر', 'حذف کاربر', 'حساب این کاربر برای همیشه پاک می‌شود. این کار برگشت‌پذیر نیست.'],
  delCode: ['حذف کد', 'حذف کد', 'این کد از فهرست لایسنس‌ها حذف می‌شود.'],
  orderOk: ['تأیید دستی سفارش', 'تأیید و فعال‌سازی', 'فقط در صورت دریافت مبلغ تأیید کنید. روزهای اشتراک به حساب کاربر اضافه می‌شود.'],
  delOrder: ['حذف سفارش', 'حذف سفارش', 'این سفارش از فهرست حذف می‌شود و اشتراک قبلی کاربر تغییر نمی‌کند.'],
};
export function Operation({ action, item, close, change }) {
  const { busy, error, run } = useTask();
  if (action === 'createUser') return <UserForm change={change} close={close}/>;
  const [title, confirm, description] = operations[action];
  const destructive = action.startsWith('del') || action === 'revoke';
  function submit(e) {
    e.preventDefault();
    const fields = e.currentTarget.elements;
    run(async () => {
      let op = action;
      const body = item.id ? { id: item.id } : item.code ? { code: item.code } : { u: item.name };
      if (action === 'plus30') { op = 'addDays'; body.days = 30; }
      if (action === 'unlimited') { op = 'setDays'; body.days = 36500; }
      if (action === 'addDays' || action === 'setDays') {
        body.days = numeric(fields.days.value, action === 'addDays' ? -36500 : 0, 36500);
        if (op === 'addDays' && !body.days) throw new Error('تعداد روز نباید صفر باشد.');
      }
      if (action === 'resetPass') body.p = fields.password.value;
      await change(op, body, 'تغییرات اعمال شد');
      close();
    });
  }
  const exact = action === 'setDays';
  return <Dialog title={title} close={close} busy={busy}>
    <form onSubmit={submit} class="stack">
      <div class="subject">
        {item.id ? <WalletCards/> : item.code ? <KeyRound/> : <ShieldCheck/>}
        <bdi>{item.name || item.code || item.u}</bdi>
        {item.id && <Money amount={item.amount}/>}
      </div>
      {description && <p>{description}</p>}
      {(action === 'addDays' || exact) && <Field label={exact ? 'تعداد روز از امروز' : 'تعداد روز تغییر'}
        required name="days" dir="ltr" defaultValue={exact && Number.isFinite(item.days) && item.days > 0 ? item.days : 30}
        help={exact ? '۰ = لغو اشتراک، ۳۶۵۰۰ = نامحدود' : 'برای کم کردن روز، عدد منفی وارد کنید.'}/>}
      {action === 'resetPass' && <Field label="رمز جدید (حداقل ۶ نویسه)" name="password" type="password" dir="ltr" required minLength={6} maxLength={256} autoComplete="new-password"/>}
      <ErrorText>{error}</ErrorText>
      <FormActions label={confirm} close={close} busy={busy} destructive={destructive}/>
    </form>
  </Dialog>;
}
