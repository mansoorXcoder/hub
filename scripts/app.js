import { load, read } from './loader.js';
import { button, el, link, url } from './utils.js';
import { card } from '../components/cards.js';
import { empty } from '../components/empty-state.js';
import { footer } from '../components/footer.js';
import { icon } from '../components/icons.js';
import { navbar } from '../components/navbar.js';
import { error, loading } from '../components/notifications.js';
import { collection } from '../components/search.js';
import { themeControl } from '../components/theme.js';

const page = document.body.dataset.page;
const main = document.getElementById('main');

function heading(title, description) {
  return el('div', { class:'page-heading rise' }, el('h1', {}, title), description && el('p', { class:'muted' }, description));
}

function home(profile, routes) {
  const portrait = el('div', { class:'portrait' }, el('span', { 'aria-hidden':'true' }, profile.initials));
  if (profile.portrait) {
    const photo = el('img', { src:url(profile.portrait), alt:profile.name, width:218, height:218 });
    photo.addEventListener('error', () => photo.remove(), { once:true });
    portrait.append(photo);
  }
  const destination = id => routes.find(route => route.id === id)?.path;
  const hero = el('section', { class:'hero rise' },
    el('div', { class:'hero-text' }, el('p', { class:'handle' }, profile.handle),
      el('h1', {}, profile.name), el('p', { class:'role' }, profile.role), el('p', { class:'bio' }, profile.bio),
      el('div', { class:'actions' }, link('View projects', destination('projects'), 'button primary'), link('View portfolio', destination('portfolio'), 'button hero-secondary'))),
    el('div', { class:'hero-aside' }, portrait, el('div', { class:'location' }, icon('location'), profile.location)));
  const summary = el('div', { class:'home-grid rise' });
  if (profile.education) summary.append(card({ title:'Education', icon:'book',
    description:profile.education.title, tags:[profile.education.period],
    category:profile.education.institution }));
  if (profile.achievements?.length) summary.append(card({ title:'Achievements', icon:'spark',
    description:profile.achievements.map(entry => entry.title).join('. '),
    links:profile.achievements.filter(entry => entry.url).map(entry => ({title:'View milestone',url:entry.url})) }));
  if (profile.contact?.length) summary.append(card({ title:'Contact', icon:'social', links:profile.contact }));
  const shortcuts = routes.filter(route => ['social','tech','resumes','resources'].includes(route.id));
  return [hero, summary, el('section', { class:'explore rise' }, el('h2', {}, 'Explore the hub'),
    el('div', { class:'shortcut-grid' }, shortcuts.map(route => el('a', { class:'shortcut', href:url(route.path) },
      el('span', { class:'symbol' }, icon(route.id)), route.label))))];
}

function portfolio(data) {
  return [['skills','Technical skills'],['experience','Experience'],['certifications','Certifications']].map(([key,title]) =>
    el('section', { class:'portfolio-section' }, el('h2', {}, title),
      data[key]?.length ? el('div', { class:'collection' }, data[key].map(item => card(item))) :
      empty('No ' + title.toLowerCase() + ' published yet.')));
}

function resumePreview() {
  const title = el('h2', { id:'preview-heading' });
  const content = el('div', { class:'resume-content' });
  const modal = el('dialog', { class:'modal', 'aria-labelledby':title.id }, el('div', { class:'modal-header' }, title), content);
  modal.firstChild.append(button('Close', () => modal.close()));
  document.body.append(modal);
  let request = 0;
  return async item => {
    const id = ++request;
    title.textContent = item.title;
    content.replaceChildren(loading('Loading resume…'));
    modal.showModal();
    try {
      const extension = item.file.split('.').pop().toLowerCase();
      const preview = extension === 'pdf' ? el('iframe', { title:item.title, src:url(item.file) }) :
        el('pre', {}, await read(item.file, 'text'));
      if (request === id && modal.open) content.replaceChildren(preview);
    } catch {
      if (request === id && modal.open) content.replaceChildren(error('The resume preview could not be loaded.'));
    }
  };
}

async function start() {
  const [site,routes,appearance,data] = await load(page);
  document.querySelector('#header').replaceChildren(navbar(site,routes,page,themeControl(appearance)));
  document.querySelector('#footer').replaceChildren(footer(site));
  if (page === 'home') main.replaceChildren(...home(data, routes));
  else main.replaceChildren(heading(...site.pages[page]),
    ...(page === 'portfolio' ? portfolio(data) : [collection(data,page,page === 'resumes' ? resumePreview() : null)]));
}

start().catch(() => main.replaceChildren(error('This page could not load. Please refresh to try again.')));
