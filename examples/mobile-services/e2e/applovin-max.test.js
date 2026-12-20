import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { build } from 'vite';
import * as sdk from '@crossbind/extension-applovin-max/page';
import { launch } from './test.mjs';

test('MAX requires test mode confirmation and waits for a successful dismissal', async (t) => {
    let fail = true;
    const { el, calls, click, coverage } = await launch(t, build, parseHTML, sdk, 'services/applovin-max', (name) => {
        if (name === 'applovin-max.showInterstitial' && fail) throw new Error('private-error');
    });
    el('key').value = 'private-key';
    await click('connect');
    assert.equal(calls.length, 0);
    assert.ok(el('workspace').hidden);
    el('ready').checked = true;
    await click('connect');
    assert.deepEqual(calls[0].options, { sdkKey: 'private-key' });
    assert.equal(el('key').value, '');
    el('unit').value = ' ';
    await click('show');
    assert.equal(calls.length, 1);
    el('unit').value = 'private-unit';
    await click('show');
    assert.equal(el('state').textContent, '0');
    fail = false;
    await click('show');
    assert.deepEqual(calls.at(-1).options, { adUnitId: 'private-unit' });
    assert.equal(el('state').textContent, '1');
    assert.doesNotMatch(el('log').textContent, /private-/);
    coverage();
});
