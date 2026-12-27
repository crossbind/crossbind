import assert from 'node:assert/strict';
import test from 'node:test';
import { parseHTML } from 'linkedom';
import { act, createElement as h, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { XR as runtime } from '@crossbind/extension-xr';
import { XR, Box, Sky, Text } from '@crossbind/extension-xr/react';

// Only the device is simulated. React mounts real components into a DOM and updates a real Scene.
function mount(t, start) {
    const { window } = parseHTML('<html><body></body></html>');
    globalThis.IS_REACT_ACT_ENVIRONMENT = true;
    globalThis.window = window;
    globalThis.document = window.document;
    const body = document.body;
    const root = createRoot(body);
    t.mock.method(runtime, 'start', start);
    t.after(async () => {
        await act(async () => root.unmount());
        delete globalThis.IS_REACT_ACT_ENVIRONMENT;
        delete globalThis.document;
        delete globalThis.window;
    });
    return {
        body,
        render: node => act(async () => root.render(h(StrictMode, null, node))),
        click: () => act(async () => body.querySelector('button').click()),
    };
}

function device() {
    const listeners = new Map();
    const listen = name => fn => {
        listeners.set(name, fn);
        return () => listeners.delete(name);
    };
    return {
        listeners, backend: 'web', stops: 0,
        onFrame: listen('frame'), onEnd: listen('end'), onSelect: listen('select'), onError: listen('error'),
        render(scene) { this.scene = scene; },
        async end() {
            this.stops++;
            listeners.get('end')?.();
        },
    };
}

test('XR requests a session on the click stack and updates scene nodes without replacing them', async t => {
    const session = device();
    const { render, body } = mount(t, async () => session);
    const events = [];
    function view(count) {
        return h(XR, {
            onStart: (_, scene) => events.push(scene.get('title').text),
            onSelect: e => events.push(e.target.id),
            onEnd: () => events.push('ended'),
            onFrame: (time, scene) => { scene.get('cube').rotation = [time, 0, 0]; },
        },
        h(Sky, { color: '#224488' }),
        h(Box, { id: 'cube', rotation: [0, 0, 0], color: count ? undefined : '#ffffff', onSelect: () => events.push(count) }),
        h(Text, { id: 'title' }, 'Score ', count),
        count === 0 && h(Box, { id: 'extra' }));
    }
    await render(view(0));
    const button = body.querySelector('button');
    assert.equal(button.textContent, 'Enter VR');
    assert.equal(runtime.start.mock.callCount(), 0);
    await act(async () => {
        button.click();
        assert.equal(runtime.start.mock.callCount(), 1);
    });
    const { scene, listeners } = session;
    assert.equal(button.textContent, 'Leave VR');
    assert.equal(scene.snapshot().background, '#224488');
    assert.equal(scene.snapshot().objects.length, 3);
    const cube = scene.get('cube');
    listeners.get('frame')(0.5);
    await render(view(1));
    assert.equal(runtime.start.mock.callCount(), 1);
    assert.equal(scene.get('cube'), cube);
    assert.equal(cube.color, '#ff6600');
    assert.deepEqual(cube.rotation, [0.5, 0, 0]);
    assert.equal(scene.get('title').text, 'Score 1');
    assert.equal(scene.get('extra'), undefined);
    cube.onSelect({ target: cube });
    listeners.get('select')({ target: cube });
    await act(async () => button.click());
    assert.deepEqual(events, ['Score 0', 1, 'cube', 'ended']);
    assert.equal(button.dataset.state, 'idle');
    assert.equal(listeners.size, 0);
    assert.equal(session.stops, 1);
});

test('preview starts once in StrictMode and releases its session and nodes on unmount', async t => {
    const session = device();
    const { render, body } = mount(t, async () => session);
    await render(h(XR, { autoStart: true, options: { mode: 'preview' } }, h(Box)));
    assert.equal(runtime.start.mock.callCount(), 1);
    assert.equal(runtime.start.mock.calls[0].arguments[0].mode, 'preview');
    assert.equal(body.querySelector('button'), null);
    assert.equal(session.scene.snapshot().objects.length, 1);
    await render(null);
    assert.equal(session.stops, 1);
    assert.equal(session.scene.snapshot().objects.length, 0);
    assert.equal(session.listeners.size, 0);
});

test('an Android headset app can enter native VR before a window is visible', async t => {
    const session = { ...device(), backend: 'native' };
    let starts = 0;
    const { render, body } = mount(t, async options => {
        assert.equal(options.backend, 'native');
        starts++;
        return session;
    });
    await render(h(XR, { autoStart: true, options: { backend: 'native' } }, h(Box)));
    assert.equal(starts, 1);
    assert.equal(body.querySelector('button'), null);
    assert.equal(session.scene.snapshot().objects.length, 1);
    await render(null);
    assert.equal(session.stops, 1);
});

test('immersive web sessions require user activation even with autoStart', async t => {
    const { render } = mount(t, () => assert.fail('unexpected session request'));
    await assert.rejects(async () => { await render(h(XR, { autoStart: true })); }, /requires preview/);
    assert.equal(runtime.start.mock.callCount(), 0);
});

test('unmount while waiting for permission ends a late session without rendering it', async t => {
    const session = device();
    const pending = Promise.withResolvers();
    const { render, click, body } = mount(t, () => pending.promise);
    await render(h(XR));
    await click();
    assert.ok(body.querySelector('button').disabled);
    await render(null);
    await act(async () => pending.resolve(session));
    assert.equal(session.stops, 1);
    assert.equal(session.scene, undefined);
});

test('failed permission is retryable and the headset may end the session independently', async t => {
    const session = device();
    let denied = true;
    const { render, click, body } = mount(t, async () => {
        if (denied) throw new Error('Access denied');
        return session;
    });
    await render(h(XR, { enterLabel: 'Start' }));
    await click();
    assert.equal(body.querySelector('[role=alert]').textContent, 'Access denied');
    denied = false;
    await click();
    assert.equal(body.querySelector('[role=alert]'), null);
    await act(async () => session.listeners.get('end')());
    assert.equal(body.textContent, 'Start');
    assert.equal(session.listeners.size, 0);
    assert.equal(session.stops, 0);
});

test('native sessions need no frame subscription and a failed exit can be retried', async t => {
    const errors = [];
    const session = { ...device(), backend: 'native', onFrame: () => assert.fail('native frame subscription') };
    const { render, click, body } = mount(t, async options => {
        assert.equal(options.backend, 'native');
        return session;
    });
    await render(h(XR, { options: { backend: 'native' }, onError: error => errors.push(error.message) }, h(Box)));
    await click();
    const end = session.end;
    session.end = async () => { throw new Error('Headset busy'); };
    await click();
    assert.equal(body.querySelector('button').dataset.state, 'active');
    assert.deepEqual(errors, ['Headset busy']);
    session.end = end;
    await click();
    assert.equal(session.stops, 1);
    assert.equal(session.listeners.size, 0);
});
