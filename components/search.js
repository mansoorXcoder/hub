import { button, el, preference } from '../scripts/utils.js';
import { card } from './cards.js';
import { empty } from './empty-state.js';
import { icon } from './icons.js';
import { statuses } from './status.js';

export function collection(items, page, preview) {
  if (!items.length) return empty('Nothing has been published here yet.');
  const list = el('div', { class:'collection' });
  const input = el('input', { type:'search', placeholder:'Search', 'aria-label':'Search ' + page });
  const field = page === 'projects' ? 'status' : 'category';
  const categories = page === 'projects' ? statuses : [...new Set(items.map(item => item.category).filter(Boolean))];
  const select = el('select', { 'aria-label':'Filter by ' + field },
    el('option', { value:'' }, 'All ' + (field === 'status' ? 'statuses' : 'categories')),
    categories.map(name => el('option', { value:name }, name)));
  const modes = ['grid','list'];
  let mode = preference('view:' + page) === 'list' ? 'list' : 'grid';
  const controls = modes.map(value => button(icon(value), () => {
    mode = value;
    preference('view:' + page, mode);
    render();
  }, { class:'icon-button', 'aria-label':value + ' view' }));
  function render() {
    const query = input.value.trim().toLowerCase();
    const matched = items.filter(item => (!select.value || item[field] === select.value) &&
      [item.title,item.description,item.category,item.status,...(item.tags || [])].join(' ').toLowerCase().includes(query));
    list.dataset.view = mode;
    controls.forEach((control, index) => control.setAttribute('aria-pressed', modes[index] === mode));
    list.replaceChildren(...(matched.length ? matched.map(item => card(item, preview)) : [empty('No matches. Try another search or filter.')]));
  }
  input.addEventListener('input', render);
  select.addEventListener('change', render);
  render();
  return el('section', { 'aria-label':page + ' collection' },
    el('div', { class:'filterbar' }, el('div', { class:'searchbox' }, icon('search'), input), select,
      el('div', { class:'actions view-controls', role:'group', 'aria-label':'Layout' }, controls)), list);
}
