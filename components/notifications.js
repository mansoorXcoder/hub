import { el } from '../scripts/utils.js';
export function loading(message = 'Loading…') { return el('p', { role:'status', class:'feedback' }, message); }
export function error(message) { return el('p', { role:'alert', class:'feedback' }, message); }
let timer;
export function toast(message) {
  const region = document.getElementById('notifications');
  region.replaceChildren(el('p', { class:'toast' }, message));
  clearTimeout(timer);
  timer = setTimeout(() => region.replaceChildren(), 3500);
}
