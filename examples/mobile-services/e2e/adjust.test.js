import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { build } from 'vite';
import * as sdk from '@crossbind/extension-adjust/page';
import { launch } from './test.mjs';

test('Adjust starts in sandbox and can pause and resume event submission', async (t) => {
    let fail = true;
    const { calls, el, click, coverage } = await launch(t, build, parseHTML, sdk, 'services/adjust', (name) => {
        if (fail && name === 'adjust.setEnabled') throw new Error('private-error');
    });
    assert.equal(calls.length, 0);
    el('key').value = 'private-token';
    await click('connect');
    assert.deepEqual(calls[0].options, { sandbox: true, appToken: 'private-token' });
    el('event').value = '';
    await click('send');
    assert.equal(calls.length, 1);
    await click('disable');
    assert.ok(!el('send').disabled);
    fail = false;
    await click('disable');
    assert.deepEqual(calls.at(-1).options, { enabled: false });
    assert.ok(el('send').disabled);
    await click('enable');
    assert.deepEqual(calls.at(-1).options, { enabled: true });
    el('event').value = 'private-event';
    await click('send');
    assert.deepEqual(calls.at(-1).options, { eventToken: 'private-event' });
    assert.equal(el('count').textContent, '1');
    assert.doesNotMatch(el('log').textContent, /private-/);
    coverage();
});

test('production requires an explicit choice before starting', async (t) => {
    const { el, calls, click, window } = await launch(t, build, parseHTML, sdk, 'services/adjust', () => {});
    el('key').value = 'sample';
    el('production').checked = true;
    el('production').dispatchEvent(new window.Event('change'));
    assert.equal(el('state').textContent, 'Production');
    assert.match(el('connect').textContent, /production/);
    assert.equal(calls.length, 0);
    await click('connect');
    assert.equal(calls[0].options.sandbox, false);
});
