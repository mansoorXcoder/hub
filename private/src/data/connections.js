import { getActiveSocials } from './social';
import { curatedBookmarks } from './techhub';
import { uniqueConnections } from '../lib/catalog';
import { assetUrl } from '../lib/webUrl';

const brands = import.meta.glob('../assets/icons/connections/*.svg', { eager: true, import: 'default' });
const names = { tailwind: 'tailwindcss', mdn: 'mdnwebdocs' };
const categories = { social: 'Social', developer: 'Developer', gaming: 'Gaming', learning: 'Learning' };

export const connections = uniqueConnections(
  [...getActiveSocials(), ...curatedBookmarks]
    .filter((item) => item.active !== false && item.visible !== false)
    .sort((a, b) => (a.displayOrder ?? Infinity) - (b.displayOrder ?? Infinity)),
).map((item) => ({
  ...item,
  group: item.group || categories[item.category] || item.category || 'Tools',
  label: item.platform || item.title,
  href: item.profileUrl || item.url,
  logo:
    assetUrl(item.logo, true) ||
    brands['../assets/icons/connections/' + (names[item.id] || item.id) + '.svg'],
}));
export const groups = [...new Set(connections.map((item) => item.group))];
