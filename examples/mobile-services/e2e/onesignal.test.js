import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { build } from 'vite';
import * as sdk from '@crossbind/extension-onesignal/page';
import { launch } from './test.mjs';

test('OneSignal requests permission separately and can switch identity', async (t) => {
    let allowed = false;
    const { click, calls, coverage, el } = await launch(t, build, parseHTML, sdk, 'services/onesignal', (name) => {
        if (name === 'onesignal.requestPermission') return allowed;
    }, { platform: 'android' });
    el('appId').value = 'invalid';
    await click('initialize');
    assert.equal(calls.length, 0);
    const appId = '12345678-1234-4321-9876-123456789abc';
    el('appId').value = appId;
    await click('initialize');
    assert.deepEqual(calls, [{ name: 'onesignal.initialize', options: { appId } }]);
    await click('permission');
    assert.equal(el('state').textContent, 'Not allowed');
    allowed = true;
    await click('permission');
    assert.equal(el('state').textContent, 'Allowed');
    await click('login');
    assert.deepEqual(calls.at(-1).options, { externalId: 'reader-01' });
    await click('logout');
    await click('login');
    assert.equal(calls.at(-1).name, 'onesignal.logout');
    assert.doesNotMatch(el('log').textContent, /reader-01/);
    coverage();
});
