import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { build } from 'vite';
import * as sdk from '@crossbind/extension-intercom/page';
import { launch } from './test.mjs';

test('Intercom switches from a guest to a verified visitor after a failed login', async (t) => {
    const { click, calls, coverage, el } = await launch(t, build, parseHTML, sdk, 'services/intercom', (name, options) => {
        if (options.jwt === 'expired') throw new Error('expired private JWT');
    });
    await click('initialize');
    assert.equal(calls.length, 0);
    el('appId').value = 'demo';
    el('apiKey').value = 'private-key';
    await click('initialize');
    await click('guest');
    assert.equal(el('state').textContent, 'Guest');
    await click('present');
    await click('logout');
    await click('login');
    assert.equal(calls.length, 4);
    el('userId').value = 'reader';
    el('jwt').value = 'expired';
    await click('login');
    assert.equal(el('inbox').hidden, true);
    el('jwt').value = 'private-token';
    await click('login');
    assert.equal(el('jwt').value, '');
    assert.equal(el('state').textContent, 'Signed in');
    await click('present');
    assert.deepEqual(calls[0].options, { appId: 'demo', apiKey: 'private-key' });
    assert.deepEqual(calls[5].options, { userId: 'reader', jwt: 'private-token' });
    assert.doesNotMatch(el('log').textContent, /expired|private|reader/);
    coverage();
});
