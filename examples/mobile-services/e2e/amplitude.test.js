import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { build } from 'vite';
import * as sdk from '@crossbind/extension-amplitude/page';
import { launch } from './test.mjs';

test('Amplitude changes identity and counts only accepted events', async (t) => {
    let fail = true;
    const { el, calls, click, coverage } = await launch(t, build, parseHTML, sdk, 'services/amplitude', (name) => {
        if (fail && name === 'amplitude.track') throw new Error('private-error');
    });
    assert.equal(calls.length, 0);
    assert.ok(el('workspace').hidden);
    el('key').value = ' ';
    await click('connect');
    assert.equal(calls.length, 0);
    el('key').value = 'private-key';
    await click('connect');
    assert.deepEqual(calls[0], { name: 'amplitude.initialize', options: { apiKey: 'private-key' } });
    assert.equal(el('key').value, '');
    await click('identify');
    assert.equal(calls.length, 1);
    el('user').value = 'private-tester';
    await click('identify');
    assert.deepEqual(calls.at(-1).options, { userId: 'private-tester' });
    await click('send');
    assert.equal(el('state').textContent, '0');
    assert.match(el('status').textContent, /Could not submit/);
    fail = false;
    await click('send');
    assert.deepEqual(calls.at(-1), {
        name: 'amplitude.track', options: { name: 'report_exported', params: { format: 'pdf', pages: 12 } },
    });
    assert.equal(el('state').textContent, '1');
    await click('flush');
    assert.match(el('status').textContent, /Flush requested/);
    await click('reset');
    assert.equal(el('identity').textContent, 'Identity reset');
    assert.doesNotMatch(el('log').textContent, /private-/);
    coverage();
});
