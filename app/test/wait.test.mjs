import assert from 'node:assert/strict';
import test from 'node:test';
import { waitFor } from '../e2e/wait.js';

const standStill = (ms) => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);

test("the run's page goes on waiting after a standstill longer than the wait, and ends a wait nothing answers", async () => {
    let isUp = false;
    const waiting = waitFor(() => isUp, 200, 'the sheet');
    standStill(400);
    setTimeout(() => {
        isUp = true;
    }, 80);
    assert.equal(await waiting, true);
    await assert.rejects(waitFor(() => false, 100, 'the sheet'), /^Error: the sheet did not come in 0\.1 s$/);
});
