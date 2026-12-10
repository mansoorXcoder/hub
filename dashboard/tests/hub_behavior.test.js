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


import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';

test('Pages fallback preserves the route and query and redirects within the site', () => {
  const html = readFileSync(new URL('../public/404.html', import.meta.url), 'utf8');
  const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const location = new URL('https://owner.github.io/hub/projects/?from=link');
  location.replace = target => { assert.equal(target, '/hub/#/projects?from=link'); };
  runInNewContext(script, { window: { location } });
});

test('contact draft preserves punctuation and message lines', () => {
  const fields = new URLSearchParams({ name: 'A & B', email: 'a@example.com', subject: 'Hello +', message: 'One\nTwo' });
  const draft = new URL(contactDraft('owner@example.com', fields));
  assert.equal(draft.protocol, 'mailto:');
  assert.equal(draft.pathname, 'owner@example.com');
  assert.equal(draft.searchParams.get('subject'), 'Hello +');
  assert.equal(draft.searchParams.get('body'), 'One\nTwo\r\n\r\nFrom: A & B <a@example.com>');
});
