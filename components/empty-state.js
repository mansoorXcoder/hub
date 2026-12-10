import { el } from '../scripts/utils.js';
export function empty(message) { return el('p', { class:'empty', role:'status' }, message); }
