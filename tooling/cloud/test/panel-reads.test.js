import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createReads } from '../panel/src/reads.js';

// A server stand-in: each read waits until the test answers it, and an aborted one fails as fetch does.
function server() {
    const waiting = [];
    const read = (key, signal) => new Promise((resolve, reject) => {
        waiting.push({ key, resolve, reject, signal });
        signal.addEventListener('abort', () => reject(new DOMException('aborted', 'AbortError')));
    });
    return { read, waiting };
}

test('a read of a page no longer shown answers null and leaves the shown page\'s read alone', async () => {
    const { read, waiting } = server();
    const stored = [];
    const reads = createReads(read, (key, data) => stored.push([key, data]));
    reads.show('settings');
    const usage = (reads.show('usage'), reads.read('usage'));

    const late = await reads.read('settings');
    waiting[0].resolve('usage data');

    assert.equal(late, null);
    assert.equal(await usage, 'usage data');
    assert.deepEqual(stored, [['usage', 'usage data']]);
    assert.equal(waiting.length, 1);
});

test('a newer read of the same page answers for the one it cut short, and stores once', async () => {
    const { read, waiting } = server();
    const stored = [];
    const reads = createReads(read, (key, data) => stored.push([key, data]));
    reads.show('builds');
    const first = reads.read('builds');
    const second = reads.read('builds');
    waiting[1].resolve('newer');

    assert.deepEqual([await first, await second], ['newer', 'newer']);
    assert.equal(waiting[0].signal.aborted, true);
    assert.deepEqual(stored, [['builds', 'newer']]);
});

test('stopping answers the open read with null and stores nothing; a failure of the shown read is thrown', async () => {
    const { read, waiting } = server();
    const stored = [];
    const reads = createReads(read, (key, data) => stored.push([key, data]));
    reads.show('members');
    const stopped = reads.read('members');
    reads.stop();
    const failing = reads.read('members');
    const failed = assert.rejects(failing, /Not found/);
    waiting[1].reject(new Error('Not found.'));

    assert.equal(await stopped, null);
    await failed;
    assert.deepEqual(stored, []);
});
