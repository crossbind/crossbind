import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { build } from 'vite';
import * as sdk from '@crossbind/extension-firebase-analytics/page';
import { connectProject, launch } from './test.mjs';

test('Event studio connects a test project and exercises the page API', async (t) => {
    const demo = await launch(t, build, parseHTML, sdk, 'services/firebase-analytics', () => false);
    await connectProject(demo);
    await demo.click('disable');
    assert.deepEqual(demo.calls.at(-1).options, { enabled: false });
    await demo.click('enable');
    assert.deepEqual(demo.calls.at(-1).options, { enabled: true });
    demo.el('user').value = 'tester-01';
    await demo.click('identify');
    assert.deepEqual(demo.calls.at(-1).options, { userId: 'tester-01' });
    demo.el('score').value = '';
    await demo.click('send');
    assert.equal(demo.el('state').textContent, '0');
    demo.el('score').value = '30';
    await demo.click('send');
    assert.deepEqual(demo.calls.at(-1).options, { name: 'level_complete', params: { level: 'harbor', score: 30 } });
    assert.equal(demo.el('state').textContent, '1');
    demo.coverage();
});
