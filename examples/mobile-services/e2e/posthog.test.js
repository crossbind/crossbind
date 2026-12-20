import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { build } from 'vite';
import * as sdk from '@crossbind/extension-posthog/page';
import { launch } from './test.mjs';

test('PostHog checks the host before setup and captures search properties', async (t) => {
    const { el, calls, click, coverage } = await launch(t, build, parseHTML, sdk, 'services/posthog', () => {});
    el('key').value = 'sample-token';
    el('host').value = 'http://example.test';
    await click('connect');
    assert.equal(calls.length, 0);
    assert.ok(el('workspace').hidden);
    el('host').value = 'https://eu.i.posthog.com';
    await click('connect');
    assert.deepEqual(calls[0].options, { token: 'sample-token', host: 'https://eu.i.posthog.com' });
    el('user').value = 'reader-01';
    await click('identify');
    await click('send');
    assert.deepEqual(calls.at(-1), {
        name: 'posthog.capture', options: { name: 'search_completed', params: { category: 'books', results: 8 } },
    });
    await click('flush');
    await click('reset');
    assert.equal(el('identity').textContent, 'Identity reset');
    coverage();
});

test('a blank host leaves the endpoint to the native SDK adapter', async (t) => {
    const { el, calls, click } = await launch(t, build, parseHTML, sdk, 'services/posthog', () => {});
    el('key').value = 'sample-token';
    el('host').value = '';
    await click('connect');
    assert.deepEqual(calls[0].options, { token: 'sample-token' });
});
