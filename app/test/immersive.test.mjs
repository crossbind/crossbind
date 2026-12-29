import { test } from 'node:test';
import assert from 'node:assert/strict';
import { setImmediate as tick } from 'node:timers/promises';
import { setLanguage } from '../src/i18n/index.js';
import { supportsImmersive } from '../src/immersive.js';
import { play } from '../src/lightGridScene.js';

// Run the SDK to the same boundary as the app. Record the system-font labels
// separately from the scene because they go to the compositor as pixel data.
function headset(t, app) {
    const labels = [];
    globalThis.__APP_XR__ = true;
    globalThis.__crossbind_device = { platform: 'android' };
    globalThis.__crossbind_page_api = { app, takesMessages: true };
    globalThis.document = {
        createElement(tag) {
            assert.equal(tag, 'canvas');
            return { getContext: () => ({
                fillText(text) { labels.push(text); },
                getImageData(x, y, width, height) { return { data: new Uint8ClampedArray(width * height * 4) }; },
            }) };
        },
    };
    t.after(() => {
        delete globalThis.__APP_XR__;
        delete globalThis.__crossbind_device;
        delete globalThis.__crossbind_page_api;
        delete globalThis.document;
    });
    return labels;
}

test('only the Android app probes the host, without starting VR or relying on the browser user agent', async t => {
    const calls = [];
    let available = false;
    headset(t, name => {
        calls.push(name);
        if (available === null) throw new Error('runtime busy');
        return available;
    });
    globalThis.__APP_XR__ = false;
    assert.equal(await supportsImmersive(), false);
    globalThis.__APP_XR__ = true;
    globalThis.__crossbind_device.platform = 'darwin';
    assert.equal(await supportsImmersive(), false);
    assert.deepEqual(calls, []);
    globalThis.__crossbind_device.platform = 'android';
    assert.equal(await supportsImmersive(), false);
    available = null;
    assert.equal(await supportsImmersive(), false);
    available = true;
    assert.deepEqual(await Promise.all([supportsImmersive(), supportsImmersive()]), [true, true]);
    assert.deepEqual(calls, Array(3).fill('openxr.supported'));
});

test('the localized grid responds to selection and reset, then exits by either button or on navigation', async t => {
    await setLanguage('tr');
    t.after(() => setLanguage('en'));
    let send, finished, exits = 0;
    const scenes = [], starts = [];
    const labels = headset(t, (name, options, { onMessage }) => {
        if (name === 'openxr.supported') return options.handTracking && starts.length === 0;
        if (name === 'openxr.start') {
            starts.push(options);
            send = onMessage;
            send({ session: 'test' });
            finished = Promise.withResolvers();
            return finished.promise;
        }
        if (name === 'openxr.render') scenes.push(options.scene);
        if (name === 'openxr.end') {
            exits++;
            finished.resolve();
        }
    });
    for (const exit of ['vr', 'window', 'navigation']) {
        const ready = Promise.withResolvers();
        const controller = new AbortController();
        const playing = play(controller.signal, ready.resolve);
        const leave = await Promise.race([ready.promise, playing]);
        assert.equal(starts.at(-1).handTracking, starts.length === 1);
        assert.deepEqual(starts.at(-1).panels.map(panel => panel.id), ['hint', 'reset-label', 'exit-label']);
        assert.equal(labels.at(-1), 'Pencereye dön');
        const count = () => scenes.at(-1).objects.find(node => node.id === 'count').text;
        assert.equal(count(), '0 / 9');
        for (const [select, lit] of [['light-0', 5], ['light-4', 8], ['light-8', 9], ['reset', 0]]) {
            send({ select });
            await tick();
            assert.equal(count(), lit + ' / 9');
        }
        if (exit === 'vr') send({ select: 'exit' });
        if (exit === 'window') {
            leave();
            leave();
        }
        if (exit === 'navigation') controller.abort();
        await playing;
    }
    assert.equal(exits, 3);
});

test('navigating away during startup releases the late session without rendering', async t => {
    const pending = Promise.withResolvers(), done = Promise.withResolvers();
    const calls = [];
    const controller = new AbortController();
    headset(t, (name, options, { onMessage }) => {
        calls.push(name);
        if (name === 'openxr.start') {
            pending.resolve(onMessage);
            return done.promise;
        }
        if (name === 'openxr.end') done.resolve();
    });
    const playing = play(controller.signal, assert.fail);
    const send = await Promise.race([pending.promise, playing]);
    controller.abort();
    send({ session: 'late' });
    await playing;
    await play(controller.signal, assert.fail);
    assert.deepEqual(calls, ['openxr.supported', 'openxr.start', 'openxr.end']);
});

test('a declined start and a lost renderer return to the retryable window', async t => {
    let refuse = true, ended = false;
    const done = Promise.withResolvers();
    headset(t, (name, options, { onMessage }) => {
        if (name === 'openxr.start') {
            if (refuse) throw new Error('declined');
            onMessage({ session: 'active' });
            return done.promise;
        }
        if (name === 'openxr.render') throw new Error('lost surface');
        if (name === 'openxr.end') {
            ended = true;
            done.resolve();
        }
    });
    await assert.rejects(play(new AbortController().signal, assert.fail), /declined/);
    refuse = false;
    await assert.rejects(play(new AbortController().signal, () => {}), /lost surface/);
    assert.ok(ended);
});
