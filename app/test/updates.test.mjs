import { test } from 'node:test';
import assert from 'node:assert/strict';
import { takeUpdate } from '../src/updates.js';

// The updater as the page has it, each call and its options written down.
function updaterThat(answers = {}) {
    const calls = [];
    const answering = (name) => async (...options) => {
        calls.push([name, ...options]);
        return answers[name]?.();
    };
    return { calls, ready: answering('ready'), check: answering('check'), install: answering('install') };
}
const failing = (message) => () => { throw new Error(message); };

test('the page says it works before it asks for anything, and leaves an app that is up to date alone', async () => {
    const updater = updaterThat({ check: () => null });
    await takeUpdate(updater);
    assert.deepEqual(updater.calls, [['ready'], ['check']]);
});

test("a newer page is taken for the app's next start, never in place of the one in use", async () => {
    const updater = updaterThat({ check: () => ({ version: '1.2.1' }) });
    await takeUpdate(updater);
    assert.deepEqual(updater.calls, [['ready'], ['check'], ['install', { restart: false }]]);
});

test('an app that is offline, or has no update out for it, goes on as it is', async (t) => {
    const told = t.mock.method(console, 'info', () => {});
    const offline = updaterThat({ check: failing('cannot download') });
    await takeUpdate(offline);
    assert.deepEqual(offline.calls, [['ready'], ['check']]);
    await takeUpdate(updaterThat({ check: () => ({ version: '1.2.1' }), install: failing('answered 404') }));
    assert.deepEqual(told.mock.calls.map((call) => call.arguments), [['cannot download'], ['answered 404']]);
});

test('a page that cannot say it works tells so', async () => {
    const updater = updaterThat({ ready: failing('no host') });
    await assert.rejects(takeUpdate(updater), /no host/);
    assert.deepEqual(updater.calls, [['ready']]);
});
