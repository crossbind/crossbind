import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { build } from 'vite';
import * as sdk from '@crossbind/extension-revenuecat-ui/page';
import { launch } from './test.mjs';

test('the Test Store listener controls access independently of both screens', async (t) => {
    let stream;
    const { calls, el, click, window, coverage } = await launch(t, build, parseHTML, sdk, 'services/revenuecat-ui', (name, _, channel) => {
        if (name === 'revenuecat.onCustomerInfoChanged') stream = channel;
    });
    el('key').value = 'sk_invalid';
    await click('connect');
    assert.equal(calls.length, 0);
    el('key').value = 'test_project';
    el('user').value = 'private-user';
    await click('connect');
    assert.deepEqual(calls[0].options, { apiKey: 'test_project', appUserId: 'private-user' });
    await click('watch');
    await click('paywall');
    assert.equal(calls.at(-1).name, 'revenuecat-ui.presentPaywall');
    assert.equal(el('state').textContent, 'No updates yet');
    stream.onMessage({ activeEntitlements: ['Studio', 'Pro'] });
    assert.equal(el('state').textContent, 'Studio, Pro');
    await click('center');
    assert.equal(calls.at(-1).name, 'revenuecat-ui.presentCustomerCenter');
    await click('watch');
    assert.ok(stream.signal.aborted);
    stream.onMessage({ activeEntitlements: [] });
    assert.equal(el('state').textContent, 'Studio, Pro');
    await click('watch');
    stream.onMessage({ activeEntitlements: [] });
    assert.equal(el('state').textContent, 'No active access');
    window.dispatchEvent(new window.Event('pagehide'));
    assert.ok(stream.signal.aborted);
    assert.doesNotMatch(el('log').textContent, /private-user|test_project/);
    coverage();
});
