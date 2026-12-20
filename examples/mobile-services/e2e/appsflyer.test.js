import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { build } from 'vite';
import * as sdk from '@crossbind/extension-appsflyer/page';
import { launch } from './test.mjs';

for (const platform of ['ios', 'android']) {
    test('AppsFlyer configures ' + platform + ' before logging a tutorial event', async (t) => {
        const { el, calls, click, coverage } = await launch(t, build, parseHTML, sdk, 'services/appsflyer', () => {}, { platform });
        const ios = platform === 'ios';
        assert.equal(el('apple').hidden, !ios);
        assert.equal(calls.length, 0);
        el('key').value = 'private-key';
        if (ios) {
            el('appleAppId').value = 'id123';
            await click('connect');
            assert.equal(calls.length, 0);
        }
        el('appleAppId').value = '1234567890';
        await click('connect');
        const options = { devKey: 'private-key' };
        if (ios) options.appleAppId = '1234567890';
        assert.deepEqual(calls[0], { name: 'appsflyer.start', options });
        el('user').value = 'private-tester';
        await click('identify');
        assert.deepEqual(calls.at(-1).options, { userId: 'private-tester' });
        await click('send');
        assert.deepEqual(calls.at(-1).options, { name: 'tutorial_complete', params: { chapter: 'welcome', steps: 3 } });
        assert.doesNotMatch(el('log').textContent, /private-/);
        coverage();
    });
}
