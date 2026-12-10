import { button, preference, url } from '../scripts/utils.js';
import { icon } from './icons.js';

export function themeControl(appearance) {
  const root = document.documentElement;
  const saved = preference('theme');
  const systemTheme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  const initial = ['light','dark'].includes(saved) ? saved : ['light','dark'].includes(appearance.theme) ? appearance.theme : systemTheme;
  root.dataset.theme = initial;
  root.dataset.motion = appearance.motion === false ? 'off' : 'on';
  for (const [property, value] of [['--accent-dark',appearance.accentDark],['--accent-light',appearance.accentLight]]) {
    if (/^#[\da-f]{6}$/i.test(value)) root.style.setProperty(property, value);
  }
  const wallpaper = url(appearance.wallpaper);
  if (wallpaper) root.style.setProperty('--hero-image', 'url(' + JSON.stringify(wallpaper) + ')');
  const control = button(icon('theme'), () => {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    preference('theme', root.dataset.theme);
    update();
  }, { class:'icon-button' });
  function update() {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    control.setAttribute('aria-label', 'Switch to ' + next + ' theme');
    control.title = 'Switch to ' + next + ' theme';
  }
  update();
  return control;
}
