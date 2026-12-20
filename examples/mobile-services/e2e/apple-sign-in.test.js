import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { build } from 'vite';
import * as sdk from '@crossbind/extension-apple-sign-in/page';
import { launch } from './test.mjs';

test('each Apple request is fresh and only matching complete responses pass', async (t) => {
    let result = 'cancel';
    const { calls, click, el, coverage } = await launch(t, build, parseHTML, sdk, 'services/apple-sign-in', (_, { state }) => {
        if (result === 'cancel') throw new Error('private-error');
        return {
            state: result === 'mismatch' ? 'other' : state, user: 'private-user',
            idToken: 'private-token', authorizationCode: result === 'incomplete' ? '' : 'private-code',
        };
    });
    for (result of ['cancel', 'mismatch', 'incomplete']) {
        await click('signIn');
        assert.ok(el('result').hidden);
    }
    result = 'complete';
    await click('signIn');
    assert.equal(el('result').hidden, false);
    const values = calls.flatMap(({ options }) => [options.state, options.nonce]);
    assert.equal(new Set(values).size, 8);
    for (const item of values) {
        assert.match(item, /^[0-9a-f]{64}$/);
        assert.ok(!document.body.textContent.includes(item));
    }
    assert.doesNotMatch(document.body.textContent, /private-/);
    await click('clearResult');
    assert.ok(el('result').hidden);
    coverage();
});
