import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ago, lasted } from '../panel/src/format.js';
import { keepAddress, takeAddress } from '../panel/src/return-address.js';
import { matchRoute, pathTo } from '../panel/src/routes.js';
import { statusOf } from '../panel/src/status.js';

const NOW = Date.parse('2026-12-15T12:00:00Z');
const MINUTE = 60000;
const storage = () => {
    const kept = new Map();
    return { getItem: (key) => kept.get(key) ?? null, setItem: (key, value) => kept.set(key, value), removeItem: (key) => kept.delete(key) };
};

test('an address names its project, version or build, and a made-up one names nothing', () => {
    assert.deepEqual(matchRoute('/p/abc_-1/versions/4'), { name: 'version', project: 'abc_-1', version: '4' });
    assert.equal(pathTo('build', { project: 'lib', build: 'b1' }), '/p/lib/builds/b1');
    ['/p/', '/p/a b', '/projects', '/p/a/versions/4/x', '/p/a/versions/abc', '/p/a/versions/0', '//evil.example'].forEach((path) => assert.equal(matchRoute(path), null, path));
});

test('the address asked for before signing in comes back once, and only where it is one of the panel', () => {
    const store = storage();

    keepAddress(store, '/p/abc/versions');
    assert.equal(takeAddress(store), '/p/abc/versions');
    assert.equal(takeAddress(store), null);

    ['//evil.example', 'https://evil.example/', '/login', '/'].forEach((path) => {
        store.setItem('crossbind.cloud.return', path);
        assert.equal(takeAddress(store), null, path);
    });
});

test('a browser that refuses storage still opens the panel', () => {
    const refused = { getItem: () => { throw new Error('denied'); }, setItem: () => { throw new Error('denied'); }, removeItem: () => {} };
    keepAddress(refused, '/usage');
    assert.equal(takeAddress(refused), null);
});

test('a time reads as how long ago it was', () => {
    assert.deepEqual([10_000, 12 * MINUTE, 60 * MINUTE, 26 * 60 * MINUTE, 72 * 60 * MINUTE, -5000].map((ms) => ago(NOW - ms, NOW)), [
        'just now', '12 minutes ago', '1 hour ago', 'yesterday', '3 days ago', 'just now',
    ]);
    assert.deepEqual([900, 41_000, 182_000].map(lasted), ['1 s', '41 s', '3 min 02 s']);
});

test('a project says in one line what matters about it now', () => {
    const app = { kind: 'app', version: 4, edited: NOW - 12 * MINUTE, shared: null };
    const build = (state) => ({ kind: 'library', build: { id: 'b', state, at: NOW - 60 * MINUTE, duration: 41_000 } });

    assert.deepEqual(statusOf(app, NOW), { tone: 'idle', text: 'Edited 12 minutes ago' });
    assert.deepEqual(statusOf({ ...app, shared: NOW + MINUTE }, NOW), { tone: 'live', text: 'Preview is live' });
    assert.deepEqual(statusOf({ ...app, shared: NOW - 1 }, NOW).tone, 'idle');
    assert.deepEqual(['succeeded', 'failed', 'running', 'interrupted'].map((state) => statusOf(build(state), NOW)), [
        { tone: 'idle', text: 'Built 1 hour ago' }, { tone: 'bad', text: 'Last build failed' },
        { tone: 'live', text: 'Building now' }, { tone: 'bad', text: 'Last build was interrupted' },
    ]);
    assert.deepEqual(statusOf({ kind: 'new' }, NOW), { tone: 'idle', text: 'Nothing in it yet' });
});
