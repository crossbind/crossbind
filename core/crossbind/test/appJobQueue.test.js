import { afterEach, expect, test, vi } from 'vitest';
import { createNativeJobQueue, runNative, runNativeBatch, snapshotNativeInput } from '../../app-page/index.js';

const limits = { concurrency: 1, maxPending: 2, maxPendingBytes: 4 };
const one = new Uint8Array([1]);

function host() {
    const calls = [];
    const app = vi.fn((name, payload, { signal }) => new Promise((resolve, reject) => {
        calls.push({ name, ...payload, signal, resolve, reject });
    }));
    vi.stubGlobal('__crossbind_page_api', { app, takesMessages: true });
    return { app, calls };
}

afterEach(() => vi.unstubAllGlobals());

test('shares one private range across immediate and waiting calls after source mutation and transfer', async () => {
    const { calls } = host();
    const queue = createNativeJobQueue(limits);
    const bytes = new Uint8Array([9, 2, 3, 8]);
    const view = bytes.subarray(1, 3);
    const snapshot = snapshotNativeInput(view);
    view.fill(6);
    const other = snapshotNativeInput(view);
    structuredClone(bytes.buffer, { transfer: [bytes.buffer] });
    expect(snapshot.byteLength).toBe(2);
    expect(Object.isFrozen(snapshot)).toBe(true);
    expect(Object.keys(snapshot)).toEqual(['byteLength']);
    const first = queue.run('a', snapshot);
    const next = queue.run('b', snapshot);
    const direct = runNative('c', snapshot);
    const second = runNative('d', other);
    expect(calls[0].input).toEqual(new Uint8Array([2, 3]));
    expect(calls[1].input).toBe(calls[0].input);
    expect(calls[2].input).toEqual(new Uint8Array([6, 6]));
    calls[0].resolve(5);
    await first;
    expect(calls[3].input).toBe(calls[0].input);
    calls[1].resolve(5);
    calls[2].resolve(12);
    calls[3].resolve(5);
    await expect(Promise.all([next, direct, second])).resolves.toEqual([5, 5, 12]);
});

test('charges each use, releases only the cancelled reservation and packs mixed batches privately', async () => {
    const { calls } = host();
    const queue = createNativeJobQueue({ ...limits, maxPending: 3 });
    const snapshot = snapshotNativeInput(new Uint8Array([4, 2]).buffer);
    const first = queue.run('first', snapshot);
    const controller = new AbortController();
    const cancelled = queue.run('drop', snapshot, { signal: controller.signal });
    const next = queue.run('next', snapshot);
    await expect(queue.run('extra', snapshot)).rejects.toThrow('MEMORY_LIMIT');
    controller.abort('cancel');
    const batch = queue.runBatch('last', [snapshot]);
    await expect(cancelled).rejects.toBe('cancel');
    calls[0].reject(new Error('worker failed'));
    await expect(first).rejects.toThrow('worker failed');
    expect(calls[1].name).toBe('next.run');
    expect(calls[1].input).toBe(calls[0].input);
    calls[1].resolve(6);
    await next;
    expect(calls[2].input).not.toBe(calls[0].input);
    calls[2].resolve([6]);
    await batch;
    const mixed = runNativeBatch('mixed', [snapshot, one, snapshot]);
    expect(calls[3].input).toEqual(new Uint8Array([4, 2, 1, 4, 2]));
    expect(calls[3].lengths).toEqual([2, 1, 2]);
    calls[3].resolve([6, 1, 6]);
    await mixed;
});

test('rejects empty inputs, non-byte views and forged or cloned snapshot handles', async () => {
    const { app } = host();
    expect(() => snapshotNativeInput(new ArrayBuffer(0))).toThrow(TypeError);
    expect(() => snapshotNativeInput(new Uint16Array(2))).toThrow(TypeError);
    const snapshot = snapshotNativeInput(one);
    await expect(runNative('bad', { ...snapshot })).rejects.toThrow(TypeError);
    await expect(createNativeJobQueue(limits).run('bad', structuredClone(snapshot))).rejects.toThrow(TypeError);
    await expect(runNativeBatch('bad', [{ byteLength: 1 }])).rejects.toThrow(TypeError);
    expect(app).not.toHaveBeenCalled();
});

test('requires explicit safe integer limits and rejects misspellings', () => {
    for (const invalid of [{ concurrency: 0 }, { concurrency: NaN }, { maxPending: -1 }, { maxPending: 1.5 },
        { maxPendingBytes: Number.MAX_SAFE_INTEGER + 1 }, { maxPendingBytes: undefined }]) {
        expect(() => createNativeJobQueue({ ...limits, ...invalid })).toThrow(RangeError);
    }
    expect(() => createNativeJobQueue({ ...limits, workers: 1 })).toThrow(TypeError);
    expect(() => createNativeJobQueue({ concurrency: 1 })).toThrow(/maxPending/);
});

test('shares FIFO admission across jobs and batches, preserving submitted ranges even after detachment', async () => {
    const { calls } = host();
    const queue = createNativeJobQueue({ ...limits, concurrency: 2 });
    const a = queue.run('a', one);
    const b = queue.run('b', one);
    const bytes = new Uint8Array([9, 2, 3, 8]);
    const c = queue.runBatch('c', [bytes.subarray(1, 2), bytes.subarray(2, 3)]);
    const d = queue.run('d', bytes.subarray(1, 3));
    bytes.fill(0);
    structuredClone(bytes.buffer, { transfer: [bytes.buffer] });
    expect(calls.map(call => call.name)).toEqual(['a.run', 'b.run']);
    calls[1].resolve(2);
    expect(await b).toBe(2);
    expect(calls[2]).toMatchObject({ name: 'c.batch', input: new Uint8Array([2, 3]), lengths: [1, 1] });
    expect(calls).toHaveLength(3);
    calls[0].resolve(1);
    expect(await a).toBe(1);
    expect(calls[3]).toMatchObject({ name: 'd.run', input: new Uint8Array([2, 3]) });
    calls[2].resolve([2, 3]);
    calls[3].resolve(5);
    await expect(Promise.all([c, d])).resolves.toEqual([[2, 3], 5]);
});

test('bounds waiting input bytes and count independently and frees both on cancellation', async () => {
    const { calls } = host();
    const queue = createNativeJobQueue(limits);
    const first = queue.run('first', new ArrayBuffer(12));
    const controller = new AbortController();
    const drop = queue.runBatch('drop', [new ArrayBuffer(2), one], { signal: controller.signal });
    await expect(queue.run('big', new ArrayBuffer(2))).rejects.toThrow('MEMORY_LIMIT');
    await expect(queue.runBatch('big', [one, one])).rejects.toThrow('MEMORY_LIMIT');
    const second = queue.run('second', one);
    await expect(queue.run('full', one)).rejects.toThrow('QUEUE_FULL');
    const reason = new Error('cancel waiting');
    controller.abort(reason);
    const third = queue.run('third', new ArrayBuffer(3));
    await expect(drop).rejects.toBe(reason);
    expect(calls).toHaveLength(1);
    calls[0].resolve();
    await first;
    expect(calls[1].name).toBe('second.run');
    calls[1].resolve();
    await second;
    expect(calls[2].name).toBe('third.run');
    calls[2].resolve();
    await third;
    expect(calls).toHaveLength(3);
});

test('hands cancellation to the host once started and advances after rejection without retry', async () => {
    const { calls } = host();
    const queue = createNativeJobQueue(limits);
    const controller = new AbortController();
    const remove = vi.spyOn(controller.signal, 'removeEventListener');
    const first = queue.run('first', one);
    const second = queue.run('second', one, { signal: controller.signal });
    const third = queue.run('third', one);
    const error = new Error('QUEUE_FULL');
    calls[0].reject(error);
    await expect(first).rejects.toBe(error);
    expect(calls[1].signal).toBe(controller.signal);
    expect(remove).toHaveBeenCalledTimes(1);
    controller.abort();
    expect(calls).toHaveLength(2);
    calls[1].reject(controller.signal.reason);
    await expect(second).rejects.toBe(controller.signal.reason);
    expect(calls[2].name).toBe('third.run');
    calls[2].resolve();
    await third;
});

test('rejects invalid and pre-cancelled jobs before holding a slot', async () => {
    const { app } = host();
    const queue = createNativeJobQueue(limits);
    await expect(queue.run('', one)).rejects.toThrow(TypeError);
    await expect(queue.run('bad', new Uint16Array(2))).rejects.toThrow(TypeError);
    await expect(queue.runBatch('bad', [one, new ArrayBuffer(0)])).rejects.toThrow(TypeError);
    await expect(queue.runBatch('bad', [])).rejects.toThrow(TypeError);
    await expect(queue.run('bad', one, { signal: {} })).rejects.toThrow(TypeError);
    const signal = AbortSignal.abort('stopped');
    await expect(queue.run('bad', one, { signal })).rejects.toBe('stopped');
    await expect(queue.runBatch('bad', [one], { signal })).rejects.toBe('stopped');
    const controller = new AbortController();
    const inputs = [one];
    Object.defineProperty(inputs, 0, { get() {
        controller.abort('during snapshot');
        return one;
    } });
    await expect(queue.runBatch('bad', inputs, { signal: controller.signal })).rejects.toBe('during snapshot');
    expect(app).not.toHaveBeenCalled();
});

test('keeps direct and independent producers separate even with no waiting space', async () => {
    const { calls } = host();
    const queue = createNativeJobQueue({ concurrency: 1, maxPending: 0, maxPendingBytes: 0 });
    const a = queue.run('a', one);
    const b = createNativeJobQueue(limits).run('b', one);
    const c = runNative('c', one);
    await expect(queue.runBatch('excluded', [one])).rejects.toThrow('QUEUE_FULL');
    expect(calls.map(call => call.name)).toEqual(['a.run', 'b.run', 'c.run']);
    for (const call of calls) call.resolve();
    await Promise.all([a, b, c]);
});

test('uses the synchronous frame path when idle and recovers from a synchronous transport error', async () => {
    const { app } = host();
    const queue = createNativeJobQueue(limits);
    app.tryInputFrame = vi.fn().mockImplementationOnce(() => { throw new Error('transport'); }).mockResolvedValue(42);
    const first = queue.run('first', one);
    expect(app.tryInputFrame.mock.calls[0][1]).toBe(one);
    const second = queue.run('second', one);
    await expect(first).rejects.toThrow('transport');
    await expect(second).resolves.toBe(42);
    expect(app.tryInputFrame.mock.calls[1][1]).not.toBe(one);
    expect(app).not.toHaveBeenCalled();
});
