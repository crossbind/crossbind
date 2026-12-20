import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { build } from 'vite';
import * as sdk from '@crossbind/extension-admob/page';
import { launch } from './test.mjs';

for (const [platform, suffix] of [['ios', '4411468910'], ['android', '1033173712']]) {
    test('AdMob uses only the ' + platform + ' demo unit and counts dismissals', async (t) => {
        let fail = true;
        const { el, calls, click, coverage } = await launch(t, build, parseHTML, sdk, 'services/admob', (name) => {
            if (name === 'admob.showInterstitial' && fail) throw new Error('private-error');
        }, { platform });
        assert.equal(calls.length, 0);
        assert.ok(el('show').hidden);
        await click('initialize');
        assert.deepEqual(calls[0], { name: 'admob.initialize', options: {} });
        await click('show');
        assert.equal(el('state').textContent, '0');
        assert.match(el('status').textContent, /Could not load/);
        fail = false;
        await click('show');
        const adUnitId = 'ca-app-pub-3940256099942544/' + suffix;
        assert.equal(el('unit').textContent, adUnitId);
        assert.deepEqual(calls.at(-1).options, { adUnitId });
        assert.equal(el('state').textContent, '1');
        assert.doesNotMatch(el('log').textContent, /private-error/);
        coverage();
    });
}
