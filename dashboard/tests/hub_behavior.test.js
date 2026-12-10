import test from 'node:test';
import assert from 'node:assert/strict';
import { contactDraft } from '../src/features/dashboard/contactDraft.js';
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
  assert.equal(routes.resumes, '/pages/resumes/');
  assert.equal(canonicalLocation({ pathname: '/pages/projects', search: '?from=share' }), '/pages/projects/?from=share');
  assert.equal(canonicalLocation({ pathname: '/pages/social/' }), '/pages/connections/#social');
  assert.equal(canonicalLocation({ pathname: '/', hash: '#/techhub?from=share' }), '/pages/connections/?from=share#tech-hub');
  assert.equal(canonicalLocation({ pathname: '/demo/animations', hash: '#controls' }), '/pages/animations/#controls');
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

test('contact draft preserves punctuation and message lines', () => {
  const fields = new URLSearchParams({ name: 'A & B', email: 'a@example.com', subject: 'Hello +', message: 'One\nTwo' });
  const draft = new URL(contactDraft('owner@example.com', fields));
  assert.equal(draft.protocol, 'mailto:');
  assert.equal(draft.pathname, 'owner@example.com');
  assert.equal(draft.searchParams.get('subject'), 'Hello +');
  assert.equal(draft.searchParams.get('body'), 'One\nTwo\r\n\r\nFrom: A & B <a@example.com>');
});

test('welcome preferences preserve valid values and sanitize stored selections', async () => {
  const { appearanceDefaults, normalizePreferences, readWelcomePreferences } = await import('../src/features/welcome/preferences.js');
  const options = { wallpaper: [{ id: 'moonlit-garden' }, { id: 'sunset' }], portrait: [{ id: 'welcome-portrait' }] };
  const value = normalizePreferences({ wallpaper: 'sunset', portrait: 'custom', opacity: 500, interval: -1, glow: NaN, accent: 'invalid', animations: false, autoPlay: false }, options);
  assert.deepEqual(value, { ...appearanceDefaults, wallpaper: 'sunset', portrait: 'custom', opacity: 82, interval: 2, animations: false, autoPlay: false });
  const fallback = readWelcomePreferences({ getItem: () => '{invalid' }, options);
  assert.equal(fallback.wallpaper, 'moonlit-garden');
  assert.equal(fallback.opacity, appearanceDefaults.opacity);
});

test('system theme follows the device while explicit themes override it', async () => {
  const { resolveThemeMode } = await import('../src/context/themeMode.js');
  assert.equal(resolveThemeMode('system', true), 'dark');
  assert.equal(resolveThemeMode('system', false), 'light');
  assert.equal(resolveThemeMode('dark', false), 'dark');
  assert.equal(resolveThemeMode('light', true), 'light');
});
