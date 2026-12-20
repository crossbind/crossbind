import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { build } from 'vite';
import * as sdk from '@crossbind/extension-branch/page';
import { launch } from './test.mjs';

test('Branch opens HTTPS referrals and clears the result on logout', async (t) => {
    const { click, calls, coverage, el } = await launch(t, build, parseHTML, sdk, 'services/branch', (name) => {
        if (name === 'branch.initialize') return { '+clicked_branch_link': false };
        if (name === 'branch.handleUrl') return { '+clicked_branch_link': true, campaign: '<b>private</b>' };
    });
    await click('initialize');
    assert.equal(calls.length, 0);
    el('key').value = 'key_test_sample';
    await click('initialize');
    assert.equal(el('state').textContent, 'Session started');
    await click('identify');
    el('url').value = 'http://example.com';
    await click('handle');
    assert.equal(calls.length, 2);
    el('url').value = 'https://example.app.link/demo';
    await click('handle');
    assert.equal(el('state').textContent, 'Referral detected');
    assert.match(el('params').textContent, /private/);
    assert.equal(el('params').querySelector('b'), null);
    await click('logout');
    assert.equal(el('params').textContent, '');
    assert.equal(el('url').value, '');
    assert.deepEqual(calls.map(call => call.options), [
        { key: 'key_test_sample' }, { userId: 'reader-01' }, { url: 'https://example.app.link/demo' }, {},
    ]);
    assert.doesNotMatch(el('log').textContent, /private|key_test|reader-01/);
    coverage();
});
