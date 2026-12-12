import { DAY, SETTINGS } from './model.js';
import { HubError, requireThat } from '../../worker/security.js';

const isText = value => typeof value === 'string';
const isAmount = value => Number.isSafeInteger(value) && value >= 0;
function shape(condition) { requireThat(condition, 'incompatible', 502); }
const ERRORS = ['bad_username', 'short_pass', 'taken', 'done', 'nf', 'rate'];

function checked(result) {
  shape(result && typeof result === 'object' && !Array.isArray(result));
  if (result.err) throw new HubError(ERRORS.includes(result.err) ? result.err : 'rejected', 422);
  return result;
}

function configFields(cfg) {
  shape(cfg && SETTINGS.some(name => isText(cfg[name])));
  return Object.fromEntries(SETTINGS.map(name => [name, isText(cfg[name]) ? cfg[name] : '']));
}
function userList({ users }) {
  shape(Array.isArray(users));
  return users.map(({ name, exp, created, tr, paid }) => {
    shape(isText(name) && Number.isFinite(exp) && Number.isFinite(created));
    return { name, exp, created, tr: !!tr, paid: !!paid };
  });
}
function orderList({ orders }) {
  shape(Array.isArray(orders));
  return orders.map(({ id, u, created, months, st, tx, amount }) => {
    shape(isText(id) && isText(u) && Number.isFinite(created) && isAmount(amount) &&
      Number.isFinite(months) && ['pending', 'paid', 'expired'].includes(st));
    return { id, u, created, months, st, tx: isText(tx) ? tx : '', amount };
  });
}
function codeList({ codes }) {
  shape(Array.isArray(codes));
  return codes.map(({ code, days, used }) => {
    shape(isText(code) && Number.isFinite(days) && (!used || (isText(used.by) && Number.isFinite(used.at))));
    return { code, days, used: used ? { by: used.by, at: used.at } : null };
  });
}

function fields(op, input) {
  const { u, p, days, count, code, id } = input;
  if (['revoke', 'delUser', 'resetPass', 'createUser', 'addDays', 'setDays'].includes(op)) {
    requireThat(isText(u) && /^[\p{L}\p{N}_.-]{3,20}$/u.test(u), 'bad_username');
  }
  switch (op) {
    case 'revoke': case 'delUser': return { u };
    case 'resetPass': case 'createUser':
      requireThat(isText(p) && p.length >= 6 && p.length <= 256, 'short_pass');
      if (op === 'resetPass') return { u, p };
      requireThat(isAmount(days) && days <= 36500);
      return { u, p, days };
    case 'setDays': case 'addDays':
      requireThat(Number.isInteger(days) && Math.abs(days) <= 36500 && (op === 'setDays' ? days >= 0 : days !== 0));
      return { u, days };
    case 'gen':
      requireThat(isAmount(days) && days >= 1 && days <= 3650 && isAmount(count) && count >= 1 && count <= 100);
      return { days, count };
    case 'delCode':
      requireThat(isText(code) && /^[\w-]{1,100}$/.test(code));
      return { code };
    case 'orderOk': case 'delOrder':
      requireThat(isText(id) && /^[\w-]{1,100}$/.test(id));
      return { id };
    case 'setCfg': {
      const cfg = {};
      for (const field of SETTINGS) {
        const max = field.startsWith('brand') ? 30 : field.startsWith('power') ? 80 : field === 'site' ? 200 : 300;
        requireThat(isText(input[field]) && input[field].length <= max);
        cfg[field] = input[field].trim();
      }
      requireThat(!cfg.site || /^https:\/\/[^\s<>"']{3,}$/i.test(cfg.site), 'bad_site');
      return cfg;
    }
    default: throw new HubError('unknown', 404);
  }
}

// The admin routes and field names correspond to ESMAIRO Party's AuthDO.
export async function verify(api) {
  userList(checked(await api.post('/api/admin/users')));
  return true;
}

export async function handle(action, input, api) {
  const call = (op, data) => api.post('/api/admin/' + op, data).then(checked);
  if (action === 'read') {
    const [users, orders, codes, config] = await Promise.all([
      call('users').then(userList), call('orders').then(orderList), call('codes').then(codeList),
      api.publicGet('/api/config').then(configFields),
    ]);
    return { users, orders, codes, config };
  }
  const data = fields(action, input);
  // Derive the delta from the fresh expiry, not the rounded value shown in the UI.
  if (action === 'setDays') {
    if (!data.days) action = 'revoke';
    else {
      const user = userList(await call('users')).find(item => item.name === data.u);
      requireThat(user, 'nf', 404);
      data.days -= Math.max(0, (user.exp - Date.now()) / DAY);
      if (Math.abs(data.days) < 0.00001) return { ok: 1 };
      action = 'addDays';
    }
  }
  const result = await call(action, data);
  shape(result.ok === 1 || result.ok === true);
  if (action === 'gen') {
    shape(Array.isArray(result.codes) && result.codes.every(isText));
    return { ok: 1, codes: result.codes };
  }
  return action === 'setCfg' ? { ok: 1, config: configFields(result.cfg) } : { ok: 1 };
}
