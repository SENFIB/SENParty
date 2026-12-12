export const DAY = 86_400_000;
export const SETTINGS = ['brand', 'brandEn', 'brandAr', 'power', 'powerEn', 'powerAr', 'contact', 'site'];

export function license(user, now = Date.now()) {
  const days = Math.max(0, Math.ceil((user.exp - now) / DAY));
  if (!days) return { status: 'expired', days };
  if (days > 20_000) return { status: 'unlimited', days: Infinity };
  return { status: days <= 7 ? 'soon' : 'active', days };
}

export function orderStatus(order, now = Date.now()) {
  if (order.st === 'paid') return 'paid';
  return order.st === 'expired' || now - order.created >= 3 * 3_600_000 ? 'expired' : 'pending';
}

// Each sparkline is a histogram of real creation dates for users currently in that
// group. It is not a historical subscription snapshot. Bins are days in Tehran.
const localDay = t => Math.floor((t + 3.5 * 3_600_000) / DAY);
export function overview(users, orders, now = Date.now()) {
  const metrics = {};
  for (const key of ['total', 'active', 'soon', 'expired', 'unlimited']) {
    metrics[key] = { count: 0, recent: Array(14).fill(0) };
  }
  for (const user of users) {
    const { status } = license(user, now);
    const groups = new Set(['total', status]);
    if (status !== 'expired') groups.add('active');
    for (const key of groups) {
      const group = metrics[key];
      group.count++;
      const index = localDay(user.created) - localDay(now) + group.recent.length - 1;
      if (index >= 0 && index < group.recent.length) group.recent[index]++;
    }
  }
  const sales = { paid: 0, pending: 0, income: 0 };
  for (const order of orders) {
    const status = orderStatus(order, now);
    if (status === 'pending') sales.pending++;
    if (status === 'paid') {
      sales.paid++;
      if (order.tx !== 'manual') sales.income += order.amount; // integer micro-USDT
    }
  }
  return { metrics, sales };
}

export function matchUsers(users, codes, filter, query, sort, now) {
  const byUser = new Map();
  for (const item of codes) if (item.used) {
    const key = item.used.by.toLowerCase();
    if (!byUser.has(key)) byUser.set(key, []);
    byUser.get(key).push(item);
  }
  const text = query.trim().toLowerCase();
  const rows = [];
  for (const user of users) {
    const { status, days } = license(user, now);
    if (!(filter === 'total' || filter === status || (filter === 'active' && status !== 'expired'))) continue;
    const key = user.name.toLowerCase();
    const used = byUser.get(key) || [];
    if (text && !key.includes(text) && !used.some(item => item.code.toLowerCase().includes(text))) continue;
    rows.push({ ...user, used, days, status });
  }
  const recent = (a,b) => b.created - a.created;
  return rows.sort(sort === 'days' ? (a,b) => a.days - b.days || recent(a,b) :
    sort === 'name' ? (a,b) => a.name.localeCompare(b.name, 'fa') : recent);
}
