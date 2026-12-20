import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { build } from 'vite';
import * as sdk from '@crossbind/extension-in-app-review/page';
import { launch } from './test.mjs';

test('finishing the checklist can request a review only once per page session', async (t) => {
    const { calls, click, el, coverage } = await launch(t, build, parseHTML, sdk, 'services/in-app-review', () => {});
    for (const id of ['keys', 'water', 'keys', 'map']) await click(id);
    assert.equal(calls.length, 0);
    await click('keys');
    assert.deepEqual(calls, [{ name: 'in-app-review.requestReview', options: {} }]);
    assert.equal(el('outcome').textContent, 'Request completed');
    assert.match(el('detail').textContent, /cannot tell/);
    await click('reset');
    assert.equal(el('state').textContent, '0 of 3 done');
    for (const id of ['water', 'keys', 'map']) await click(id);
    assert.equal(calls.length, 1);
    coverage();
});

test('an unavailable store leaves the checklist usable', async (t) => {
    const { click, el } = await launch(t, build, parseHTML, sdk, 'services/in-app-review', () => {
        throw new Error('Unavailable');
    });
    for (const id of ['water', 'keys', 'map']) await click(id);
    assert.equal(el('outcome').textContent, 'Review unavailable');
    await click('reset');
    assert.equal(el('water').getAttribute('aria-pressed'), 'false');
});
