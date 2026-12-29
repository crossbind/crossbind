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

test('native simulations ask for one headset frame at a time, skip those of a pending step and stop with the session', async () => {
    const requests = [], renders = [], times = [], errors = [];
    const settle = () => new Promise(resolve => setImmediate(resolve));
    const session = await sessionFor({ backend: 'native' }, (_, handlers) => ({
        render: snapshot => renders.push(snapshot),
        frame() {
            requests.push(Promise.withResolvers());
            return requests.at(-1).promise;
        },
        end: handlers.onEnd,
    }));
    async function run(time) {
        requests.at(-1).resolve(time);
        await settle();
    }
    const box = new Box(), waiting = Promise.withResolvers();
    session.render(new Scene().add(box));
    session.onError(error => errors.push(error.message));
    assert.equal(requests.length, 0);
    const stop = session.startSimulation({
        step(time) {
            times.push(time);
            box.rotation = [0, time, 0];
            if (time === 1) return waiting.promise;
        },
    });
    const others = [];
    const stopOther = session.startSimulation({ step(time) { others.push(time); } });
    assert.equal(requests.length, 1);
    await run(1);
    await run(2);
    assert.equal(requests.length, 3);
    waiting.reject(new Error('step failed'));
    await settle();
    await run(3);
    assert.deepEqual(times, [1, 3]);
    assert.deepEqual(others, [1, 2, 3]);
    assert.deepEqual(errors, ['step failed']);
    assert.deepEqual(renders.map(({ objects }) => objects[0].rotation[1]), [0, 1, 3]);
    stop();
    stopOther();
    await run(4);
    assert.equal(requests.length, 4);
    session.startSimulation({ step(time) { times.push(time); } });
    await run(5);
    assert.deepEqual(times, [1, 3, 5]);
    await session.end();
    await run(null);
    assert.equal(requests.length, 6);
    assert.deepEqual(errors, ['step failed']);
});

test('a native session that cannot tell its frames reports it once', async () => {
    const errors = [];
    const session = await sessionFor({ backend: 'native' }, () => ({ async frame() { throw new Error('no frames'); } }));
    session.onError(error => errors.push(error.message));
    session.startSimulation({ step() {} });
    await new Promise(resolve => setImmediate(resolve));
    assert.deepEqual(errors, ['no frames']);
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
