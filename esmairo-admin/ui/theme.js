export const defaults = { mode: 'dark', font: 'vazir', size: 15, accent: '' };
const fonts = { vazir: 'Vazirmatn, Tahoma, sans-serif', tahoma: 'Tahoma, sans-serif', system: 'system-ui, sans-serif' };

export function applyTheme(theme) {
  const root = document.documentElement;
  root.dataset.theme = theme.mode === 'light' ? 'light' : 'dark';
  root.style.setProperty('--font', fonts[theme.font] || fonts.vazir);
  root.style.fontSize = ([14,15,17].includes(theme.size) ? theme.size : 15) + 'px';
  const color = /^#[a-f0-9]{6}$/i.test(theme.accent) ? theme.accent : '#eebb52';
  root.style.setProperty('--accent', color);
  const [r,g,b] = color.slice(1).match(/../g).map(hex => parseInt(hex, 16));
  root.style.setProperty('--on-accent', 0.3 * r + 0.59 * g + 0.11 * b < 136 ? '#fff' : '#191405');
}
