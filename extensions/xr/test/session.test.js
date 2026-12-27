import assert from 'node:assert/strict';
import test from 'node:test';
import { Box, Scene, Sky, Text, XR } from '@crossbind/extension-xr';
import { sessionFor } from '../session.js';

test('a scene serializes immutable transforms, labels and a single sky, never callbacks', () => {
    const position = [1, 0, -3];
    const box = new Box({ id: 'cube', color: 'orange', position, onSelect() {} });
    const text = new Text({ id: 'label', text: 'Ready', size: 0.2 });
    const sky = new Sky({ color: '#abcdef' });
    const scene = new Scene().add(box, text, sky);
    position[0] = 2;
    const before = scene.snapshot();
    assert.deepEqual(before, {
        background: '#abcdef',
        objects: [
            { id: 'cube', type: 'box', position: [1, 0, -3], rotation: [0, 0, 0], size: [0.4, 0.4, 0.4], color: '#ffa500' },
            { id: 'label', type: 'text', position: [0, 1.6, -2], rotation: [0, 0, 0], size: 0.2, color: '#ffffff', text: 'Ready' },
        ],
    });
    assert.equal(scene.snapshot(), before);
    assert.throws(() => { box.position[0] = 2; }, TypeError);
    assert.throws(() => { box.id = 'new'; }, TypeError);
    box.rotation = [0, Math.PI, 0];
    assert.notEqual(scene.snapshot(), before);
    assert.equal(scene.snapshot().objects[1], before.objects[1]);
    assert.deepEqual(before.objects[0].rotation, [0, 0, 0]);
    assert.equal(scene.remove(sky).snapshot().background, '#101828');
});

test('rejects malformed node properties and duplicate ids before changing the scene', () => {
    const box = new Box({ id: 'cube' });
    const scene = new Scene().add(box);
    const previous = scene.snapshot();
    assert.throws(() => { box.size = 0; }, /size/);
    assert.throws(() => { box.position = [0, NaN, 2]; }, /position/);
    assert.throws(() => { box.rotation = new Array(3); }, /rotation/);
    assert.throws(() => { box.color = 'invalid'; }, /color/);
    assert.throws(() => new Sky({ id: 'é'.repeat(65) }), /id/);
    assert.throws(() => new Text({ text: 'line\nbreak' }), /line/);
    assert.throws(() => scene.add(new Sky(), new Sky()), /Sky/);
    assert.throws(() => scene.add(new Sky(), new Text({ id: 'cube', text: 'Hello' })), /duplicate/);
    assert.equal(scene.snapshot(), previous);
});

test('native sends one snapshot per turn, ignores replaced scenes, and routes a selection back to its node', async () => {
    const renders = [], hits = [];
    let events;
    const session = await sessionFor({ backend: 'native' }, (_, handlers) => {
        events = handlers;
        return { render: snapshot => renders.push(snapshot), end: handlers.onEnd };
    });
    const box = new Box({ onSelect: event => hits.push(event.target) });
    const scene = new Scene().add(box);
    session.render(scene);
    const off = session.onSelect(({ target }) => hits.push(target?.color));
    box.color = '#c0ffee';
    box.position = [0, 1, -3];
    events.onSelect(box.id);
    assert.deepEqual(hits, [box, '#c0ffee']);
    await Promise.resolve();
    assert.equal(renders.length, 2);
    assert.equal(renders[1], scene.snapshot());
    session.render(new Scene());
    off();
    box.color = 'red';
    events.onSelect(box.id);
    await Promise.resolve();
    assert.equal(renders.length, 3);
    assert.equal(hits.length, 2);
    assert.throws(() => session.onFrame(() => {}), /web/);
    events.onEnd();
    assert.ok(session.ended);
    assert.throws(() => session.render(scene), /ended/);
    await session.end();
});

test('native simulations skip ticks during asynchronous steps and stop with the session', async t => {
    const ticks = new Map(), times = [], errors = [];
    let id = 0;
    const request = globalThis.requestAnimationFrame, cancel = globalThis.cancelAnimationFrame;
    globalThis.requestAnimationFrame = fn => { ticks.set(++id, fn); return id; };
    globalThis.cancelAnimationFrame = token => ticks.delete(token);
    t.after(() => {
        if (request) globalThis.requestAnimationFrame = request;
        else delete globalThis.requestAnimationFrame;
        if (cancel) globalThis.cancelAnimationFrame = cancel;
        else delete globalThis.cancelAnimationFrame;
    });
    function run(time) {
        const fn = ticks.get(id);
        ticks.delete(id);
        fn(time);
    }
    const session = await sessionFor({ backend: 'native' }, () => ({ end() {} }));
    const waiting = Promise.withResolvers();
    session.onError(error => errors.push(error.message));
    session.startSimulation({ step(time) { times.push(time); if (time === 1) return waiting.promise; } });
    run(1);
    run(2);
    waiting.reject(new Error('step failed'));
    await new Promise(resolve => setImmediate(resolve));
    run(3);
    assert.deepEqual(times, [1, 3]);
    assert.deepEqual(errors, ['step failed']);
    await session.end();
    assert.equal(ticks.size, 0);
});

test('simulation changes reach that web frame and stops are idempotent', async () => {
    const renders = [], errors = [];
    let events, ended = 0, calls = 0;
    const session = await sessionFor({ backend: 'web' }, (_, handlers) => {
        events = handlers;
        return { render: snapshot => renders.push(snapshot), async end() { calls++; events.onEnd(); } };
    });
    const box = new Box();
    session.render(new Scene().add(box));
    session.onError(error => errors.push(error.message));
    session.onFrame(() => { throw new Error('bad callback'); });
    const stop = session.startSimulation({ step(time) { box.rotation = [0, time / 1000, 0]; } });
    events.onFrame(1000);
    assert.deepEqual(renders[1].objects[0].rotation, [0, 1, 0]);
    stop();
    events.onFrame(2000);
    assert.equal(renders.length, 2);
    assert.deepEqual(errors, ['bad callback', 'bad callback']);
    session.onEnd(() => ended++);
    await Promise.all([session.end(), session.end()]);
    assert.equal(calls, 1);
    assert.equal(ended, 1);
});

test('invalid mode/backend combinations fail before requesting a session', async () => {
    await assert.rejects(XR.start(null), /options/);
    await assert.rejects(XR.start({ handtracker: true }), /unknown session option/);
    await assert.rejects(XR.start({ backend: 'native', mode: 'preview' }), /preview/);
    await assert.rejects(XR.start({ backend: 'web', passthrough: true }), /passthrough/);
    await assert.rejects(XR.start({ mode: 'immersive-ar' }), /mode/);
    await assert.rejects(XR.start({ handTracking: 'yes' }), /boolean/);
});
