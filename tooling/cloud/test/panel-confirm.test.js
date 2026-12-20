import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readPage, RequestFailed, send, whenConfirmNeeded } from '../panel/src/api.js';

const STALE = { status: 403, body: { confirm: true, error: 'Confirm it’s you: this needs a sign-in within the last 15 minutes.' } };

// The server's answers in turn, and the requests it got.
function server(...answers) {
    const seen = [];
    globalThis.fetch = async (url, init) => {
        seen.push({ url, init });
        const { status, body } = answers.shift();
        return Response.json(body, { status });
    };
    return seen;
}

test('an action that needs a recent sign-in goes once more, as it was, after the person confirms', async () => {
    const seen = server(STALE, { status: 201, body: { id: 'k1' } });
    let asked = 0;
    whenConfirmNeeded(async () => {
        asked += 1;
        return true;
    });
    assert.deepEqual(await send('w1', 'projects/p1/grants', { label: 'ci' }, 'POST', { 'idempotency-key': 'once' }), { id: 'k1' });
    assert.equal(asked, 1);
    assert.equal(seen.length, 2);
    assert.deepEqual(seen[1], seen[0], 'the same request, its idempotency key too');
});

test('a page that needs a recent sign-in, as Operations, is read once more after the person confirms', async () => {
    const seen = server(STALE, { status: 200, body: { operations: {} } });
    let asked = 0;
    whenConfirmNeeded(async () => {
        asked += 1;
        return true;
    });
    assert.deepEqual(await readPage('operations', {}), { operations: {} });
    assert.deepEqual([asked, seen.length], [1, 2]);
});

test('a confirmation the person closes, or a second refusal, leaves the refusal', async () => {
    whenConfirmNeeded(async () => false);
    server(STALE);
    await assert.rejects(send('w1', 'grants', {}), (error) => error instanceof RequestFailed && error.status === 403);
    whenConfirmNeeded(async () => true);
    const seen = server(STALE, STALE);
    await assert.rejects(send('w1', 'grants', {}), RequestFailed);
    assert.equal(seen.length, 2);
});

test('another refusal asks for no confirmation', async () => {
    let asked = false;
    whenConfirmNeeded(async () => {
        asked = true;
        return true;
    });
    server({ status: 403, body: { error: 'Only an owner can do this.' } });
    await assert.rejects(send('w1', 'grants', {}), /Only an owner/);
    assert.equal(asked, false);
});

test('two actions refused at once ask once', async () => {
    let asked = 0;
    whenConfirmNeeded(async () => {
        asked += 1;
        return true;
    });
    server(STALE, STALE, { status: 200, body: { done: 1 } }, { status: 200, body: { done: 2 } });
    assert.equal((await Promise.all([send('w1', 'a', {}), send('w1', 'b', {})])).length, 2);
    assert.equal(asked, 1);
});
