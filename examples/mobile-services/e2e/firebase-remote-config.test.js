import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { build } from 'vite';
import * as sdk from '@crossbind/extension-firebase-remote-config/page';
import { connectProject, launch } from './test.mjs';

test('Release controls connects a test project and exercises the page API', async (t) => {
    let changed = true;
    const values = { getString: 'Hello', getBoolean: false, getNumber: 0 };
    const demo = await launch(t, build, parseHTML, sdk, 'services/firebase-remote-config', (name) => {
        if (name.endsWith('.fetchAndActivate')) return changed;
        return values[name.split('.').at(-1)] ?? false;
    });
    await connectProject(demo);
    await demo.click('fetch');
    assert.equal(demo.el('state').textContent, 'Activated');
    for (const [id, expected] of [['text', 'Hello'], ['flag', false], ['limit', 0]]) {
        await demo.click(id);
        assert.equal(demo.el(id + 'Result').textContent, JSON.stringify(expected));
        assert.equal(demo.calls.at(-1).options.key, demo.el(id + 'Key').value);
    }
    changed = false;
    await demo.click('fetch');
    assert.equal(demo.el('state').textContent, 'No new values');
    assert.equal(demo.el('textResult').textContent, 'Unread');
    demo.coverage();
});
