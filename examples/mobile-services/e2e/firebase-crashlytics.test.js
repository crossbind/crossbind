import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { build } from 'vite';
import * as sdk from '@crossbind/extension-firebase-crashlytics/page';
import { connectProject, launch } from './test.mjs';

test('Error reports connects a test project and exercises the page API', async (t) => {
    const demo = await launch(t, build, parseHTML, sdk, 'services/firebase-crashlytics', () => false);
    await connectProject(demo);
    await demo.click('disable');
    assert.deepEqual(demo.calls.at(-1).options, { enabled: false });
    await demo.click('enable');
    assert.deepEqual(demo.calls.at(-1).options, { enabled: true });
    demo.el('user').value = 'tester-01';
    await demo.click('identify');
    assert.deepEqual(demo.calls.at(-1).options, { userId: 'tester-01' });
    await demo.click('log');
    assert.deepEqual(demo.calls.at(-1).options, { message: 'Started demo sync' });
    demo.el('message').value = 'synthetic error';
    await demo.click('record');
    assert.deepEqual(demo.calls.at(-1).options, { message: 'synthetic error' });
    assert.doesNotMatch(demo.el('log').textContent, /synthetic error/);
    demo.coverage();
});
