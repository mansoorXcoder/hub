import { button, el, link, url } from '../scripts/utils.js';
import { icon } from './icons.js';
import { status } from './status.js';
import { toast } from './notifications.js';

export function card(item, preview) {
  const actions = [...(item.links || []).map(entry => link(entry.title, entry.url))];
  if (item.url) actions.push(link('Visit', item.url));
  if (item.copy) actions.push(button('Copy player ID', async () => {
    try { await navigator.clipboard.writeText(item.copy); toast('Player ID copied.'); }
    catch { toast('Player ID: ' + item.copy); }
  }));
  if (item.file && preview) {
    actions.push(button('Preview', () => preview(item)));
    actions.push(el('a', { href:url(item.file), download:true, class:'button' }, 'Download'));
  }
  return el('article', { class:'card' },
    el('div', { class:'card-top' }, el('span', { class:'symbol' }, icon(item.icon)), status(item.status)),
    item.category && el('p', { class:'kicker' }, item.category),
    el('h2', {}, item.title),
    item.description && el('p', { class:'muted' }, item.description),
    Boolean(item.tags?.length) && el('ul', { class:'tags', 'aria-label':'Technologies' }, item.tags.map(tag => el('li', {}, tag))),
    actions.length > 0 && el('div', { class:'actions card-actions' }, actions));
}
