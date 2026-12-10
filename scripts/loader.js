import { url } from './utils.js';

export async function read(path, type = 'json') {
  const response = await fetch(url(path));
  if (!response.ok) throw new Error('Unable to load ' + path);
  return type === 'text' ? response.text() : response.json();
}
export function load(page) {
  const files = ['config/site.json', 'config/navigation.json', 'config/appearance.json', 'data/' + (page === 'home' ? 'profile' : page) + '.json'];
  return Promise.all(files.map(path => read(path)));
}
