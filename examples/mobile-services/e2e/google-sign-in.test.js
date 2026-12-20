import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { build } from 'vite';
import * as sdk from '@crossbind/extension-google-sign-in/page';
import { launch } from './test.mjs';

for (const platform of ['ios', 'android']) {
    test('Google uses the right OAuth clients for ' + platform, async (t) => {
        let success = false;
        const { calls, click, el, coverage } = await launch(t, build, parseHTML, sdk, 'services/google-sign-in', (name) => {
            if (name.endsWith('signIn')) {
                if (!success) throw new Error('private-error');
                return { idToken: 'private-token' };
            }
        }, { platform });
        assert.equal(el('ios').hidden, platform !== 'ios');
        el('client').value = '';
        el('server').value = '';
        await click('signIn');
        assert.equal(calls.length, 0);
        const ios = 'ios.apps.googleusercontent.com';
        const web = 'web.apps.googleusercontent.com';
        if (platform === 'ios') el('client').value = ios;
        else el('server').value = web;
        await click('signIn');
        assert.match(el('status').textContent, /canceled/);
        if (platform === 'ios') assert.deepEqual(calls.at(-1).options, { clientId: ios });
        el('server').value = web;
        success = true;
        await click('signIn');
        assert.deepEqual(calls.at(-1).options, { clientId: platform === 'ios' ? ios : web, serverClientId: web });
        assert.equal(el('state').textContent, 'ID token received');
        assert.doesNotMatch(document.body.textContent, /private-/);
        await click('signOut');
        assert.equal(el('state').textContent, 'Signed out');
        coverage();
    });
}
