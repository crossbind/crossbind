import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { build } from 'vite';
import * as sdk from '@crossbind/extension-google-ump/page';
import { launch } from './test.mjs';

test('UMP reads both flags and offers privacy options only when required', async (t) => {
    let fail = false;
    const { calls, el, click, coverage } = await launch(t, build, parseHTML, sdk, 'services/google-ump', (name) => {
        if (fail) throw new Error('private-error');
        return {
            canRequestAds: name !== 'google-ump.getStatus',
            privacyOptionsRequired: name === 'google-ump.requestConsent',
        };
    });
    assert.equal(calls.length, 0);
    assert.ok(el('options').hidden);
    await click('statusCheck');
    assert.equal(el('state').textContent, 'No');
    assert.ok(el('options').hidden);
    await click('request');
    assert.deepEqual(calls.at(-1).options, { underAgeOfConsent: false });
    assert.equal(el('state').textContent, 'Yes');
    assert.equal(el('options').hidden, false);
    await click('options');
    assert.ok(el('options').hidden);
    assert.equal(el('state').textContent, 'Yes');
    el('underAge').checked = true;
    await click('request');
    assert.deepEqual(calls.at(-1).options, { underAgeOfConsent: true });
    fail = true;
    await click('options');
    assert.equal(el('options').hidden, false);
    assert.match(el('status').textContent, /Could not open/);
    assert.doesNotMatch(el('log').textContent, /private-error/);
    coverage();
});
