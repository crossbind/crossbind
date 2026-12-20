import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { build } from 'vite';
import * as sdk from '@crossbind/extension-superwall/page';
import { launch } from './test.mjs';

test('Superwall registers placements, identifies and resets the test user', async (t) => {
    let fail = true;
    const { calls, click, el, coverage } = await launch(t, build, parseHTML, sdk, 'services/superwall', (name) => {
        if (name === 'superwall.register' && fail) throw new Error('private-error');
    });
    el('key').value = ' ';
    await click('connect');
    assert.equal(calls.length, 0);
    el('key').value = 'private-key';
    await click('connect');
    assert.deepEqual(calls[0].options, { apiKey: 'private-key' });
    el('placement').value = '';
    await click('register');
    await click('identify');
    assert.equal(calls.length, 1);
    el('user').value = 'private-user';
    await click('identify');
    assert.deepEqual(calls.at(-1).options, { userId: 'private-user' });
    el('placement').value = 'welcome';
    await click('register');
    assert.equal(el('state').textContent, '0');
    fail = false;
    await click('register');
    assert.deepEqual(calls.at(-1).options, { placement: 'welcome' });
    assert.equal(el('state').textContent, '1');
    await click('reset');
    assert.equal(el('identity').textContent, 'Identity reset');
    assert.doesNotMatch(el('log').textContent, /private-/);
    coverage();
});
