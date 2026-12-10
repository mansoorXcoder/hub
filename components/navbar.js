import { button, el, url } from '../scripts/utils.js';
import { icon } from './icons.js';

export function navbar(site, routes, page, theme) {
  const brand = el('a', { class:'brand', href:url('./') },
    el('img', { src:url('assets/icons/mark.svg'), width:34, height:34, alt:'' }),
    el('span', {}, site.brand, el('small', {}, site.title)));
  const menu = el('nav', { class:'nav-links', 'aria-label':'Main navigation', id:'main-navigation' },
    routes.map(route => el('a', { href:url(route.path || './'), 'aria-current': route.id === page ? 'page' : null },
      icon(route.id), route.label)));
  const toggle = button(icon('menu'), () => {
    const next = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', next);
    menu.classList.toggle('expanded', next);
  }, { class:'icon-button mobile-menu', 'aria-label':'Toggle navigation', 'aria-controls':menu.id, 'aria-expanded':'false' });
  return el('div', { class:'shell topbar' }, brand, menu, el('div', { class:'actions' }, theme, toggle));
}
