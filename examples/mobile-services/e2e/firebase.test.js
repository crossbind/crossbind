import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { build } from 'vite';
import * as sdk from '@crossbind/extension-firebase/page';
import { connectProject, launch } from './test.mjs';

test('Project check connects a test project and exercises the page API', async (t) => {
    let initialized = false;
    const demo = await launch(t, build, parseHTML, sdk, 'services/firebase', (name) => {
        if (name === 'firebase.initialize') initialized = true;
        else return initialized;
    });
    await connectProject(demo);
    assert.match(demo.el('project').textContent, /sample/);
    await demo.click('check');
    assert.equal(demo.el('state').textContent, 'Initialized');
    initialized = false;
    await demo.click('check');
    assert.equal(demo.el('state').textContent, 'Not initialized');
    demo.coverage();
});

test('An existing default app skips configuration', async (t) => {
    const { calls, el } = await launch(t, build, parseHTML, sdk, 'services/firebase', () => true);
    assert.deepEqual(calls.map(({ name }) => name), ['firebase.isInitialized']);
    assert.ok(el('setup').hidden);
    assert.equal(el('workspace').hidden, false);
    assert.equal(el('project').textContent, 'Existing default app');
});

test('A rejected project can be corrected without exposing the native error', async (t) => {
    const { click, el } = await launch(t, build, parseHTML, sdk, 'services/firebase', (name, options) => {
        if (name === 'firebase.initialize' && options.appId === 'wrong') throw new Error('private details');
        return false;
    });
    for (const id of ['appId', 'projectId', 'senderId', 'apiKey']) el(id).value = 'wrong';
    await click('initialize');
    assert.ok(el('workspace').hidden);
    assert.match(el('status').textContent, /Connection failed/);
    assert.doesNotMatch(document.body.textContent, /private details/);
    el('appId').value = 'corrected';
    await click('initialize');
    assert.equal(el('workspace').hidden, false);
});
