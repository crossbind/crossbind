import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { build } from 'vite';
import * as sdk from '@crossbind/extension-stripe/page';
import { launch } from './test.mjs';

test('only test checkout is allowed and canceled or failed payments can retry', async (t) => {
    const results = ['canceled', 'failed', 'completed'];
    const secret = 'pi_123_secret_456';
    const { calls, click, el, coverage } = await launch(t, build, parseHTML, sdk, 'services/stripe', (name) => {
        if (name !== 'stripe.presentPaymentSheet') return;
        const result = results.shift();
        if (result === 'failed') throw new Error(secret);
        return result;
    });
    el('key').value = 'pk_live_example';
    await click('initialize');
    assert.equal(calls.length, 0);
    el('key').value = 'pk_test_demo';
    await click('initialize');
    assert.deepEqual(calls[0], { name: 'stripe.initialize', options: { publishableKey: 'pk_test_demo' } });
    await click('pay');
    assert.equal(calls.length, 1);
    for (const status of ['Checkout canceled', 'Checkout failed', 'Sheet completed']) {
        el('secret').value = secret;
        await click('pay');
        assert.deepEqual(calls.at(-1).options, { merchantName: 'Paper Studio', clientSecret: secret });
        assert.equal(el('state').textContent, status);
        assert.equal(el('secret').value, '');
        assert.ok(!el('log').textContent.includes(secret));
    }
    assert.ok(el('pay').hidden);
    await click('reset');
    assert.equal(el('pay').hidden, false);
    coverage();
});
