const root = new URL('../', import.meta.url);
export function url(path) {
  if (!path || typeof path !== 'string') return null;
  try {
    const result = new URL(path, root);
    return ['https:', 'http:', 'mailto:'].includes(result.protocol) ? result.href : null;
  } catch { return null; }
}
export function el(tag, options = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(options)) {
    if (value === null || value === undefined || value === false) continue;
    if (key === 'class') node.className = value;
    else if (key === 'text') node.textContent = value;
    else node.setAttribute(key, value === true ? '' : value);
  }
  node.append(...children.flat(Infinity).filter(child => child !== null && child !== undefined && child !== false));
  return node;
}
export function link(label, path, style = 'button') {
  const href = url(path);
  if (!href) return null;
  return el('a', { href, class: style }, label);
}
export function button(label, action, options = {}) {
  const item = el('button', { type: 'button', class: 'button', ...options }, label);
  item.addEventListener('click', action);
  return item;
}
export function preference(key, value) {
  try {
    if (value === undefined) return localStorage.getItem('personal-hub:' + key);
    localStorage.setItem('personal-hub:' + key, value);
  } catch { return null; }
}
