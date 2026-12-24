import { externalUrl } from './webUrl.js';

export function matches(query, ...fields) {
  return fields.join(' ').toLowerCase().includes(query.trim().toLowerCase());
}

export function uniqueConnections(items) {
  const ids = new Set();
  const links = new Set();
  return items.filter(item => {
    const url = externalUrl(item.profileUrl || item.url, true);
    if (!url || ids.has(item.id) || links.has(url)) return false;
    ids.add(item.id);
    links.add(url);
    return true;
  });
}
