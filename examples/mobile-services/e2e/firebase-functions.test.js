import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { build } from 'vite';
import * as sdk from '@crossbind/extension-firebase-functions/page';
import { connectProject, launch } from './test.mjs';

test('Call a function connects a test project and exercises the page API', async (t) => {
    const demo = await launch(t, build, parseHTML, sdk, 'services/firebase-functions', (name, options) => {
        if (name === 'firebase-functions.call') return { echo: options.data, ok: false };
        return false;
    });
    await connectProject(demo);
    demo.el('name').value = 'echo';
    demo.el('data').value = '{';
    await demo.click('call');
    assert.match(demo.el('status').textContent, /valid JSON/);
    demo.el('data').value = '[]';
    await demo.click('call');
    assert.equal(demo.calls.length, 2);
    const data = { note: '<b>test</b>', items: [1, null] };
    demo.el('data').value = JSON.stringify(data);
    await demo.click('call');
    assert.deepEqual(demo.calls.at(-1).options, { name: 'echo', region: 'us-central1', data });
    assert.deepEqual(JSON.parse(demo.el('result').textContent), { echo: data, ok: false });
    assert.equal(demo.el('result').childElementCount, 0);
    await demo.click('clearResult');
    assert.doesNotMatch(demo.el('result').textContent, /test/);
    demo.coverage();
});
