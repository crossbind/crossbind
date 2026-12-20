import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { build } from 'vite';
import * as sdk from '@crossbind/extension-haptics/page';
import { launch } from './test.mjs';

test('the three impact pads send the selected style and count successful requests', async (t) => {
    const { calls, click, el, coverage } = await launch(t, build, parseHTML, sdk, 'services/haptics', () => {
        if (calls.length === 4) throw new Error('Device rejected impact');
    });
    for (const style of ['light', 'medium', 'heavy']) {
        await click(style);
        assert.deepEqual(calls.at(-1), { name: 'haptics.impact', options: { style } });
        assert.ok(el(style).classList.contains('last'));
    }
    await click('heavy');
    assert.equal(el('count').textContent, '3');
    assert.match(el('status').textContent, /failed/);
    await click('clear');
    assert.equal(el('log').childElementCount, 0);
    coverage();
});
