import { EventEmitter } from 'node:events';
import test from 'node:test';
import assert from 'node:assert/strict';
import { pageHeap } from '../src/web-heap.mjs';

test('page samples exclude call frames and preserve missing process counters', async () => {
    const calls = [];
    let hook, detached = false;
    const session = {
        async send(method, params) {
            calls.push(method);
            if (method === 'Runtime.getHeapUsage') return { usedSize: 123, totalSize: 456 };
            if (method === 'Performance.getMetrics') return { metrics: [{ name: 'ThreadTime', value: 9 }] };
            if (method === 'HeapProfiler.startSampling') assert.equal(params.includeObjectsCollectedByMinorGC, true);
            if (method === 'HeapProfiler.stopSampling')
                return { profile: { head: { name: 'omitted' }, samples: [{ size: 10 }, { size: 30 }] } };
        },
        async detach() { detached = true; },
    };
    const read = await pageHeap({
        context: () => ({ newCDPSession: () => session }),
        exposeFunction: (_, fn) => { hook = fn; },
    });
    await assert.rejects(hook('end'), /phase/);
    await hook('begin');
    await assert.rejects(hook('begin'), /phase/);
    await hook('end');
    const { pageHeap: result, workerHeap } = await read();
    assert.equal(workerHeap, undefined);
    assert.equal(detached, true);
    assert.equal(result.before.processSeconds, null);
    assert.equal(result.afterGC.threadSeconds, 9);
    assert.equal(result.samples, 2);
    assert.equal(result.sampledBytes, 40);
    assert.equal(calls.filter(x => x === 'HeapProfiler.collectGarbage').length, 2);
    assert.equal(JSON.stringify(result).includes('omitted'), false);
});

test('worker samples are isolated and replacement invalidates the report', async () => {
    let hook;
    const session = new EventEmitter();
    const reply = (method, size) => {
        if (method === 'Runtime.getHeapUsage') return { usedSize: size };
        if (method === 'Performance.getMetrics') return { metrics: [] };
        if (method === 'HeapProfiler.stopSampling') return { profile: { samples: [{ size }] } };
        return {};
    };
    session.send = async (method, params) => {
        if (method !== 'Target.sendMessageToTarget') return reply(method, 10);
        const message = JSON.parse(params.message);
        assert.equal(params.sessionId, 'first');
        assert.equal(message.method.startsWith('Performance.'), false);
        for (const sessionId of ['unrelated', 'first']) {
            session.emit('Target.receivedMessageFromTarget', { sessionId, message: JSON.stringify({
                id: message.id, result: reply(message.method, sessionId === 'first' ? 30 : 100),
            }) });
        }
    };
    session.detach = async () => {};
    const page = {
        context: () => ({ newCDPSession: () => session }),
        exposeFunction: (_, fn) => { hook = fn; },
    };
    const attach = sessionId => session.emit('Target.attachedToTarget', { sessionId, targetInfo: { type: 'worker' } });
    const read = await pageHeap(page, true);
    attach('first');
    await hook('begin');
    await hook('end');
    const { pageHeap: local, workerHeap } = await read();
    assert.equal(local.sampledBytes, 10);
    assert.equal(workerHeap.sampledBytes, 30);
    assert.equal(workerHeap.afterGC.threadSeconds, null);
    assert.equal(workerHeap.scope, 'worker');
    session.removeAllListeners();
    await pageHeap(page, true);
    attach('first');
    await hook('begin');
    attach('second');
    await assert.rejects(hook('end'), /dedicated worker/);
});
