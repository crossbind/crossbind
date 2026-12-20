import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { build } from 'vite';
import * as sdk from '@crossbind/extension-mixpanel/page';
import { launch } from './test.mjs';

test('Mixpanel rejects invalid properties and can track an event without properties', async (t) => {
    const { el, calls, click, coverage } = await launch(t, build, parseHTML, sdk, 'services/mixpanel', () => {});
    el('key').value = 'sample-token';
    await click('connect');
    assert.deepEqual(calls[0], { name: 'mixpanel.initialize', options: { token: 'sample-token' } });
    for (const input of ['{', '[]', 'null', '{"count":1e500}', '{"enabled":true}', '{"item":{"id":2}}']) {
        el('properties').value = input;
        await click('send');
        assert.match(el('status').textContent, /JSON/);
    }
    assert.equal(calls.length, 1);
    el('properties').value = '';
    await click('send');
    assert.deepEqual(calls.at(-1).options, { name: 'item_added' });
    el('user').value = 'sample-customer';
    await click('identify');
    assert.deepEqual(calls.at(-1).options, { userId: 'sample-customer' });
    el('event').value = 'cart_opened';
    el('properties').value = '{"items":2,"currency":"TRY"}';
    await click('send');
    assert.deepEqual(calls.at(-1).options, { name: 'cart_opened', params: { items: 2, currency: 'TRY' } });
    await click('flush');
    await click('reset');
    assert.equal(el('state').textContent, '2');
    assert.doesNotMatch(el('log').textContent, /sample-token|sample-customer/);
    coverage();
});
