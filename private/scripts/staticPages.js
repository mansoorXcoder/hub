import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { legacyRoutes, pageTitles, routes } from '../src/config/routes.js';
import { profileConfig } from '../src/data/profile.js';

export async function writeStaticPages(buildDirectory, base) {
  const index = await readFile(resolve(buildDirectory, 'index.html'), 'utf8');
  const escapeText = text => String(text).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  const writePage = async (file, html) => {
    const destination = resolve(buildDirectory, file);
    await mkdir(dirname(destination), { recursive: true });
    await writeFile(destination, html);
  };
  const page = title => index.replace(/<title>[^<]*<\/title>/, () => `<title>${escapeText(title)} · ${escapeText(profileConfig.name)}</title>`);
  const entry = path => path.replace(/^\/|\/$/g, '') + '/index.html';
  // Old bookmarks need a real file on GitHub Pages, but only canonical pages boot React.
  const redirect = (path, target) => `<!doctype html>
<html lang="en"><meta charset="utf-8">
<title>Redirecting from ${path}</title>
<a href="${base}${target.slice(1)}">Continue to Personal Hub</a>
<script type="module" src="${base}private/bundles/legacy.js"></script></html>
`;
  await Promise.all([
    ...Object.entries(routes).filter(([key]) => key !== 'home')
      .map(([key, path]) => writePage(entry(path), page(pageTitles[key]))),
    ...Object.entries(legacyRoutes).map(([path, target]) => writePage(entry(path), redirect(path, target))),
    writePage('404.html', page('Page not found')),
  ]);
}
