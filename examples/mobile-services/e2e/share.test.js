import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { build } from 'vite';
import * as sdk from '@crossbind/extension-share/page';
import { launch } from './test.mjs';

test('the sheet gets the preview text with an optional title', async (t) => {
    let fail = false;
    const { calls, click, el, window, coverage } = await launch(t, build, parseHTML, sdk, 'services/share', () => {
        if (fail) throw new Error('Private content');
    });
    await click('clearDraft');
    await click('share');
    assert.equal(calls.length, 0);
    const text = 'Merhaba!\n<i>Sample</i>';
    el('message').value = text;
    el('message').dispatchEvent(new window.Event('input'));
    assert.equal(el('state').textContent, text);
    assert.equal(el('state').childElementCount, 0);
    await click('share');
    assert.deepEqual(calls.at(-1).options, { text });
    el('title').value = 'Share this';
    await click('share');
    assert.deepEqual(calls.at(-1).options, { text, title: 'Share this' });
    assert.equal(el('status').textContent, 'Share sheet requested');
    fail = true;
    await click('share');
    assert.match(el('status').textContent, /Could not open/);
    assert.doesNotMatch(el('log').textContent, /Merhaba|Private content/);
    coverage();
});
