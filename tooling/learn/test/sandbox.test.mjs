import { test } from 'node:test';
import assert from 'node:assert/strict';
import { relayedCall, runClock } from '../src/sandbox.js';

const sleep = (ms) => new Promise((done) => { setTimeout(done, ms); });

test("a call of the frame's learn is relayed in its shape alone, and any other message is dropped", () => {
    assert.deepEqual(relayedCall({ channel: 'crossbind-learn', id: 1, name: 'dialog.message', options: { message: 'hi' } }), { id: 1, name: 'dialog.message', options: { message: 'hi' } });
    assert.deepEqual(relayedCall({ channel: 'crossbind-learn', id: 2, name: 'learn.camera' }), { id: 2, name: 'learn.camera', options: undefined });
    for (const dropped of [
        null,
        'crossbind-learn',
        { channel: 'crossbind-playground', id: 1, name: 'dialog.message' },
        { channel: 'crossbind-learn', id: '1', name: 'dialog.message' },
        { channel: 'crossbind-learn', id: 1.5, name: 'dialog.message' },
        { channel: 'crossbind-learn', name: 'dialog.message' },
        { channel: 'crossbind-learn', id: 1, name: 7 },
        { channel: 'crossbind-learn', id: 1, name: 'dialog.message', options: null },
        { channel: 'crossbind-learn', id: 1, name: 'dialog.message', options: 'hi' },
        { channel: 'crossbind-learn', id: 1, name: 'dialog.message', options: ['hi'] },
    ]) assert.equal(relayedCall(dropped), null, JSON.stringify(dropped));
});

test("the run's clock stops while a call waits and goes on from where it stood", async () => {
    let endedAt = null;
    const started = performance.now();
    const clock = runClock(() => { endedAt = performance.now() - started; }, 150);
    clock.start();
    await sleep(50);
    clock.wait();
    clock.wait();
    await sleep(200);
    clock.resume();
    assert.equal(endedAt, null, 'the clock ran on while a call waited');
    await sleep(60);
    assert.equal(endedAt, null, 'the clock ran on while a second call waited');
    clock.resume();
    await sleep(150);
    assert.ok(endedAt !== null && endedAt >= 340, `the run ended at ${endedAt} ms, before its 150 ms of its own`);
});

test("a run's clock once stopped starts no more, though a call's answer comes after", async () => {
    let isEnded = false;
    const clock = runClock(() => { isEnded = true; }, 40);
    clock.start();
    clock.wait();
    clock.stop();
    clock.resume();
    await sleep(100);
    assert.equal(isEnded, false);
});
