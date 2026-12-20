import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { build } from 'vite';
import * as sdk from '@crossbind/extension-meta/page';
import { launch } from './test.mjs';

test('Meta logs optional string and numeric parameters and flushes on demand', async (t) => {
    const { click, calls, coverage, el } = await launch(t, build, parseHTML, sdk, 'services/meta', () => {});
    await click('initialize');
    assert.equal(calls.length, 0);
    el('appId').value = '123';
    el('clientToken').value = 'private-client-token';
    await click('initialize');
    await click('logEvent');
    assert.equal(el('state').textContent, '1 event');
    el('params').value = '{"nested":{}}';
    await click('logEvent');
    assert.match(el('status').textContent, /JSON/);
    el('params').value = '';
    await click('logEvent');
    await click('flush');
    assert.equal(el('state').textContent, '2 events');
    assert.deepEqual(calls.map(call => call.options), [
        { appId: '123', clientToken: 'private-client-token' },
        { name: 'tutorial_completed', params: { step: 3, screen: 'intro' } },
        { name: 'tutorial_completed' }, {},
    ]);
    assert.doesNotMatch(el('log').textContent, /private-client-token/);
    coverage();
});
