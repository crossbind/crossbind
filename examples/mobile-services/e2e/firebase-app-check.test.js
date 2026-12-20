import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { build } from 'vite';
import * as sdk from '@crossbind/extension-firebase-app-check/page';
import { connectProject, launch } from './test.mjs';

test('App verification connects a test project and exercises the page API', async (t) => {
    let reject = true;
    const demo = await launch(t, build, parseHTML, sdk, 'services/firebase-app-check', (name) => {
        if (name.endsWith('.getToken') && reject) throw new Error('secret-value');
        return 'secret-value';
    });
    await connectProject(demo, 'firebase-app-check.initialize');
    assert.equal(demo.calls.length, 1);
    await demo.click('get');
    assert.match(demo.el('status').textContent, /failed/);
    reject = false;
    await demo.click('get');
    assert.deepEqual(demo.calls.at(-1).options, { forceRefresh: false });
    await demo.click('refresh');
    assert.deepEqual(demo.calls.at(-1).options, { forceRefresh: true });
    assert.doesNotMatch(document.body.textContent, /secret-value/);
    demo.coverage();
});
