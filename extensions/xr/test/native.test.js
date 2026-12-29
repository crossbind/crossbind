import test from 'node:test';
import assert from 'node:assert/strict';
import { setImmediate as tick } from 'node:timers/promises';
import { XR, Box, Text, Scene } from '../index.js';

// Exercise the real page API with a test app at the message boundary.
function host(t, handler) {
    globalThis.__crossbind_device = { platform: 'android' };
    globalThis.__crossbind_page_api = { app: handler, takesMessages: true };
    t.after(() => {
        delete globalThis.__crossbind_device;
        delete globalThis.__crossbind_page_api;
    });
}

test('support, declined startup, and an interrupted startup', async t => {
    assert.equal(await XR.isSupported({ backend: 'native' }), false);
    host(t, (name, options) => {
        if (name === 'openxr.supported') return !options.passthrough;
        assert.equal(name, 'openxr.start');
        if (options.passthrough) throw new Error('passthrough not enabled');
    });
    assert.equal(await XR.isSupported(), true);
    assert.equal(await XR.isSupported({ passthrough: true }), false);
    await assert.rejects(XR.start({ passthrough: true }), /passthrough not enabled/);
    await assert.rejects(XR.start(), /ended before startup/);
});

test('coalesces pending snapshots, dispatches a selection, waits for shutdown', async t => {
    const { promise, resolve: finish } = Promise.withResolvers();
    const { promise: firstEdit, resolve: accept } = Promise.withResolvers();
    const edits = [], events = [];
    let send;
    host(t, (name, options, { onMessage }) => {
        if (name === 'openxr.start') {
            assert.deepEqual(options, { handTracking: true, passthrough: false });
            send = onMessage;
            send({ session: '23' });
            return promise;
        }
        assert.equal(options.session, '23');
        if (name === 'openxr.end') return events.push('stopping');
        assert.equal(name, 'openxr.render');
        edits.push(options.scene);
        if (edits.length === 1) return firstEdit;
    });
    const session = await XR.start({ handTracking: true });
    const box = new Box({ id: 'target' });
    const scene = new Scene().add(box);
    session.onSelect(({ target }) => events.push(target?.id ?? 'miss'));
    session.onEnd(() => events.push('stopped'));
    session.render(scene);
    for (const color of ['red', 'blue', 'white']) {
        box.color = color;
        await tick();
    }
    assert.equal(edits.length, 1);
    accept();
    await tick();
    assert.deepEqual(edits.map(({ objects }) => objects[0].color), ['#ff6600', '#ffffff']);
    send({ select: 'target' });
    send({ select: '' });
    const stopped = session.end();
    await tick();
    assert.equal(session.ended, false);
    send({ select: 'target' });
    finish();
    await stopped;
    assert.equal(session.ended, true);
    assert.deepEqual(events, ['target', 'miss', 'stopping', 'stopped']);
});

test('a failed edit leaves the session active, a failed runtime ends it', async t => {
    const { promise, reject } = Promise.withResolvers();
    host(t, (name, options, { onMessage }) => {
        if (name === 'openxr.start') {
            onMessage({ session: '4' });
            return promise;
        }
        throw new Error('bad edit');
    });
    const session = await XR.start();
    const events = [];
    session.onError(error => events.push(error.message));
    session.onEnd(() => events.push('stopped'));
    assert.throws(() => session.render(new Scene().add(new Text({ text: 'İstanbul' }))), /ASCII/);
    const labels = Array.from({ length: 17 }, () => new Text({ text: 'x'.repeat(256) }));
    assert.throws(() => session.render(new Scene().add(...labels)), /4096/);
    session.render(new Scene());
    await tick();
    assert.equal(session.ended, false);
    reject(new Error('runtime lost'));
    await tick();
    assert.deepEqual(events, ['bad edit', 'runtime lost', 'stopped']);
    assert.equal(session.ended, true);
});

test('a simulation steps by the headset\'s frames in the page\'s own time, and a session that ends meanwhile is no error', async t => {
    const { promise, resolve: finish } = Promise.withResolvers();
    const frames = [], times = [], errors = [];
    host(t, (name, options, { onMessage }) => {
        if (name === 'openxr.start') {
            onMessage({ session: '7' });
            return promise;
        }
        assert.equal(name, 'openxr.frame');
        assert.equal(options.session, '7');
        frames.push(Promise.withResolvers());
        return frames.at(-1).promise;
    });
    const session = await XR.start();
    session.onError(error => errors.push(error.message));
    const before = performance.now();
    session.startSimulation({ step(time) { times.push(time); } });
    for (const time of [5e8, 5e8 + 14]) {
        frames.at(-1).resolve(time);
        await tick();
    }
    assert.ok(times[0] >= before && times[0] <= performance.now());
    assert.ok(Math.abs(times[1] - times[0] - 14) < 0.001);
    frames.at(-1).resolve();
    await tick();
    finish();
    await tick();
    assert.equal(session.ended, true);
    assert.equal(frames.length, 3);
    assert.deepEqual(errors, []);
});
