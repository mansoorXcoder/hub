import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { legacyRoutes, pageTitles, routes } from '../src/config/routes.js';
import { profileConfig } from '../src/data/profile.js';

export async function writeStaticPages(buildDirectory) {
  const index = await readFile(resolve(buildDirectory, 'index.html'), 'utf8');
  const escapeText = text => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  const writePage = async (file, title) => {
    const destination = resolve(buildDirectory, file);
    const html = index.replace(/<title>[^<]*<\/title>/, () => `<title>${escapeText(title)} · ${escapeText(profileConfig.name)}</title>`);
    await mkdir(dirname(destination), { recursive: true });
    await writeFile(destination, html);
  };
  const pageFiles = [...Object.entries(routes).filter(([key]) => key !== 'home').map(([key, route]) => [route, pageTitles[key]]),
    ...Object.entries(legacyRoutes).map(([path, target]) => [path, pageTitles[Object.keys(routes).find(key => routes[key] === target.split('#')[0])]])];
  await Promise.all([
    ...pageFiles.map(([path, title]) => writePage(path.replace(/^\/|\/$/g, '') + '/index.html', title)),
    writePage('404.html', 'Page not found'),
  ]);
}
