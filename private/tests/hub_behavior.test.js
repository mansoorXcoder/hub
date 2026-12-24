import test from 'node:test';
import assert from 'node:assert/strict';
import { webUrl } from '../src/lib/webUrl.js';
import { createProjectStore } from '../src/features/projects/projectStore.js';

test('web links accept only HTTP(S) without embedded credentials', () => {
  assert.equal(webUrl(' https://example.com/demo '), 'https://example.com/demo');
  for (const value of ['javascript:void(0)', '//example.com', 'data:text/plain,hi', 'https://user:pass@example.com']) {
    assert.equal(webUrl(value), null);
  }
});

test('local projects survive a new store and failed writes remain available in memory', () => {
  const values = new Map();
  const storage = { getItem: key => values.get(key), setItem: (key, value) => values.set(key, value) };
  const project = { id: '1', name: 'Local project', description: '', demoUrl: '' };
  assert.equal(createProjectStore(() => storage).add(project).saved, true);
  const store = createProjectStore(() => storage);
  assert.deepEqual(store.read(), [project]);
  storage.setItem = () => { throw new Error('quota'); };
  const second = { ...project, id: '2' };
  assert.equal(store.add(second).saved, false);
  assert.deepEqual(store.read(), [second, project]);
});

test('invalid saved data and unsafe links are ignored', () => {
  const store = value => createProjectStore(() => ({ getItem: () => value }));
  assert.deepEqual(store('{').read(), []);
  assert.deepEqual(store(JSON.stringify([{ id: '1', name: 'Test', description: '', demoUrl: 'file:///tmp' }])).read(), []);
});


import { canonicalLocation, routes } from '../src/config/routes.js';
import { assetUrl } from '../src/lib/webUrl.js';

test('permanent paths are distinct and existing links preserve queries and anchors', () => {
  assert.equal(new Set(Object.values(routes)).size, Object.keys(routes).length);
  assert.equal(routes.projects, '/pages/projects/');
  assert.equal(routes.connections, '/pages/connections/');
  assert.equal(canonicalLocation({ pathname: '/pages/projects', search: '?from=share' }), '/pages/projects/?from=share');
  assert.equal(canonicalLocation({ pathname: '/pages/social/' }), '/pages/connections/#social');
  assert.equal(canonicalLocation({ pathname: '/', hash: '#/techhub?from=share' }), '/pages/connections/?from=share#tech-hub');
  assert.equal(canonicalLocation({ pathname: '/unknown' }), null);
  assert.equal(canonicalLocation({ pathname: '/', hash: '#//example.com' }), '/#//example.com');
});

test('asset URLs accept bundled assets and reject unsafe paths', () => {
  assert.equal(assetUrl('/hub/assets/photo.webp'), '/hub/assets/photo.webp');
  assert.equal(assetUrl('data:image/png;base64,aaa', true), 'data:image/png;base64,aaa');
  for (const value of ['data:image/png;base64,aaa', '/\\example.com', '//other.test', '/%5Cother.test', 'javascript:alert(1)']) {
    assert.equal(assetUrl(value), null);
  }
});

test('retired pages have no active routes or legacy aliases', () => {
  for (const pathname of ['/pages/animations/', '/animations/', '/demo/animations', '/pages/contact/', '/contact/', '/pages/resources/', '/classic.html']) {
    assert.equal(canonicalLocation({ pathname }), null, pathname);
  }
});

test('credentials aliases select the correct tab and preserve queries', () => {
  assert.equal(routes.credentials, '/pages/credentials/');
  for (const pathname of ['/certificates/', '/pages/certificates/', '/credentials/']) {
    assert.equal(canonicalLocation({ pathname, search: '?from=share' }), '/pages/credentials/?from=share#certificates');
  }
  for (const pathname of ['/resumes/', '/pages/resumes/']) {
    assert.equal(canonicalLocation({ pathname, search: '?from=share', hash: '#old-section' }), '/pages/credentials/?from=share#resumes');
  }
  assert.equal(canonicalLocation({ pathname: '/', hash: '#/resumes?from=share' }), '/pages/credentials/?from=share#resumes');
  assert.equal(canonicalLocation({ pathname: '/pages/credentials/', hash: '#resumes' }), '/pages/credentials/#resumes');
});

test('welcome preferences preserve valid values and sanitize stored selections', async () => {
  const { appearanceDefaults, normalizePreferences, readWelcomePreferences } = await import('../src/features/welcome/preferences.js');
  const options = { wallpaper: [{ id: 'torii-sunset' }, { id: 'sunset' }], portrait: [{ id: 'station-portrait' }] };
  const value = normalizePreferences({ wallpaper: 'sunset', portrait: 'custom', opacity: 500, interval: -1, glow: NaN, accent: 'invalid', animations: false, autoPlay: false }, options);
  assert.deepEqual(value, { ...appearanceDefaults, wallpaper: 'sunset', portrait: 'custom', opacity: 82, interval: 2, animations: false, autoPlay: false });
  const configured = normalizePreferences({ direction: 'vertical', wallpaperType: 'video', video: 'sample' },
    { ...options, video: [{ id: 'sample' }] });
  assert.equal(configured.direction, 'vertical');
  assert.equal(configured.wallpaperType, 'video');
  assert.equal(configured.video, 'sample');
  const invalid = normalizePreferences({ direction: 'up', wallpaperType: 'other', video: 'unknown' }, options);
  assert.equal(invalid.direction, 'horizontal');
  assert.equal(invalid.wallpaperType, 'image');
  assert.equal(invalid.video, 'custom');
  const fallback = readWelcomePreferences({ getItem: () => '{invalid' }, options);
  assert.equal(fallback.wallpaper, 'torii-sunset');
  assert.equal(fallback.opacity, appearanceDefaults.opacity);
});

test('system theme follows the device while explicit themes override it', async () => {
  const { resolveThemeMode } = await import('../src/context/themeMode.js');
  assert.equal(resolveThemeMode('system', true), 'dark');
  assert.equal(resolveThemeMode('system', false), 'light');
  assert.equal(resolveThemeMode('dark', false), 'dark');
  assert.equal(resolveThemeMode('light', true), 'light');
});

test('explicit Pages index URLs resolve like their directory URLs', () => {
  assert.equal(canonicalLocation({ pathname: '/pages/about/index.html', search: '?source=bookmark' }), '/pages/about/?source=bookmark');
  assert.equal(canonicalLocation({ pathname: '/pages/resumes/index.html' }), '/pages/credentials/#resumes');
  assert.equal(canonicalLocation({ pathname: '/index.html', hash: '#/social' }), '/pages/connections/#social');
  assert.equal(canonicalLocation({ pathname: '/pages/unknown/index.html' }), null);
});

import { matches, uniqueConnections } from '../src/lib/catalog.js';
import { getActiveSocials } from '../src/data/social.js';
import { curatedBookmarks } from '../src/data/techhub.js';

test('connections omit unsafe, missing, duplicate platform and duplicate destination records', () => {
  const accounts = [...getActiveSocials(), ...curatedBookmarks];
  assert.deepEqual(uniqueConnections(accounts), accounts);
  const first = { id: 'x', profileUrl: 'https://example.org/' };
  assert.deepEqual(uniqueConnections([first, { id: 'x', url: 'https://example.net' },
    { id: 'y', url: 'https://example.org' }, { id: 'z' }, { id: 'bad', url: 'javascript:1' }]), [first]);
});

test('search handles optional fields and surrounding whitespace', () => {
  assert.equal(matches(' JAVA ', undefined, 'Java • Android'), true);
  assert.equal(matches('python', undefined, 'Java • Android'), false);
});

test('project records retain optional metadata and reject unsafe repository URLs', () => {
  const entry = { id: 'new', name: 'Lab', description: '', demoUrl: '', status: 'Planned', type: 'Academic' };
  const store = createProjectStore(() => ({ getItem: () => JSON.stringify([
    entry, { ...entry, id: 'invalid', githubUrl: 'javascript:void(0)' },
  ]) }));
  assert.deepEqual(store.read(), [entry]);
});
