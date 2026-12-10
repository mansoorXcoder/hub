import { el, link } from '../scripts/utils.js';
export function footer(site) {
  return el('div', { class:'shell footer' }, el('span', {}, site.owner),
    el('div', { class:'actions' }, link('GitHub', site.github, ''), link('LinkedIn', site.linkedin, '')));
}
