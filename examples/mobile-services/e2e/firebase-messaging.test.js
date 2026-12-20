import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { build } from 'vite';
import * as sdk from '@crossbind/extension-firebase-messaging/page';
import { connectProject, launch } from './test.mjs';

test('Push inbox connects a test project and exercises the page API', async (t) => {
    const streams = {};
    let permission = false;
    const demo = await launch(t, build, parseHTML, sdk, 'services/firebase-messaging', (name, options, channel) => {
        const method = name.split('.').at(-1);
        if (channel.onMessage) streams[method] = channel;
        if (method === 'getToken') return 'private-device-token';
        if (method === 'requestPermission') return permission;
        return false;
    });
    await connectProject(demo);
    const { el, click, calls, window } = demo;
    await click('permission');
    assert.equal(el('state').textContent, 'Denied');
    permission = true;
    await click('permission');
    assert.equal(el('state').textContent, 'Granted');
    for (const id of ['join', 'leave']) {
        await click(id);
        assert.deepEqual(calls.at(-1).options, { topic: 'crossbind_demo' });
    }
    await click('watch');
    await click('token');
    assert.equal(el('deviceToken').value, 'private-device-token');
    streams.onTokenRefresh.onMessage('next-token');
    assert.equal(el('deviceToken').value, '');
    assert.doesNotMatch(el('log').textContent, /private-device-token|next-token/);
    streams.onMessage.onMessage({ title: 'Hello' });
    assert.match(el('payload').textContent, /Hello/);
    streams.onNotificationOpened.onMessage({ data: { note: 'Opened' } });
    assert.equal(el('last').textContent, 'Notification opened');
    await click('clearMessage');
    await click('watch');
    assert.ok(Object.values(streams).every(({ signal }) => signal.aborted));
    streams.onMessage.onMessage({ title: 'Late' });
    assert.ok(el('payload').hidden);
    await click('watch');
    window.dispatchEvent(new window.Event('pagehide'));
    assert.ok(Object.values(streams).every(({ signal }) => signal.aborted));
    demo.coverage();
});
