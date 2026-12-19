import { createNativeJobQueue, openNativeBuffer, runNative, runNativeBatch, snapshotNativeInput } from '@crossbind/core-app-page';

// Exercise the same public invoke path from the WebView and the direct Hermes fixture.
export async function checkJobs(invoke, workers = 2, budget = 32 * 1024 * 1024) {
    const expectError = async (result, text) => {
        try {
            await result;
        } catch (error) {
            if (String(error).includes(text)) return;
            throw error;
        }
        throw new Error('Missing job error ' + text);
    };
    const sum = numbers => invoke('jobprobe.sum', { numbers });
    const job = 'jobprobe.bytes';
    const source = new Uint8Array([9, 2, 3, 4, 9]);
    const direct = runNative(job, source.subarray(1, 4));
    const ordered = runNativeBatch(job, [source.subarray(1, 2), source.subarray(2, 4), source.buffer]);
    source.fill(0);
    if (await direct !== 9 || (await ordered).join() !== '2,7,27') throw new Error('Direct input snapshot');
    const large = new Uint8Array(16386).fill(7);
    if (await runNative('jobprobe.length', large.subarray(1, -1)) !== 16384) throw new Error('Frame length');
    const range = large.subarray(1, -1);
    const running = runNative(job, range);
    range.fill(5);
    if (await running !== 16384 * 7) throw new Error('Frame snapshot');
    const megabyte = new Uint8Array(1024 * 1024 + 2).fill(11);
    const largeCall = runNative(job, megabyte.subarray(1, -1));
    megabyte.fill(0);
    if (await largeCall !== 11 * 1024 * 1024) throw new Error('Large frame snapshot');
    if (globalThis.__crossbind_port) {
        const repeated = new Uint8Array(4 * 1024 * 1024);
        for (const value of [7, 251, 0, 13]) {
            repeated.fill(value);
            const result = runNative(job, repeated);
            repeated.fill(99);
            if (await result !== repeated.length * value) throw new Error('Reused Android frame');
        }
        if (await invoke('jobprobe.used') !== 0) throw new Error('Android frame kept its reservation');
    }
    const opening = openNativeBuffer(job, range);
    range.fill(7);
    const opened = await opening;
    if (opened.byteLength !== 16384 || await opened.move() !== 16384 * 5) throw new Error('Opened frame snapshot');
    // A packed batch is one whole attachment. A second view in a regular call must use its own offset.
    const secondView = new Uint8Array(16384).fill(3);
    const packed = await runNativeBatch(job, [large, secondView]);
    if (packed[0] !== large.length * 7 || packed[1] !== secondView.length * 3) throw new Error('Packed frame range');
    if (await invoke(job + '.run', { first: large, input: secondView }) !== secondView.length * 3) {
        throw new Error('Second frame attachment');
    }
    // Exercise both kinds of direct frame replies. A binary batch starts
    // with its part count, not a JSON status, even for a single item.
    const echoed = await runNative('jobprobe.echo', secondView);
    const group = await runNativeBatch('jobprobe.echo', [secondView]);
    for (const output of [echoed, group[0]]) {
        if (!(output instanceof Uint8Array) || output.length !== secondView.length || !output.every(x => x === 3))
            throw new Error('Binary frame response');
    }
    if (group.length !== 1) throw new Error('Binary group size');
    const part = new Uint8Array([1]);
    // Submit more than the host's slots in one turn, with two calls in flight.
    const queue = createNativeJobQueue({ concurrency: 2, maxPending: 6, maxPendingBytes: 6 * range.length });
    const snapshot = snapshotNativeInput(range);
    const burst = Array.from({ length: 7 }, () => queue.run(job, range));
    const controller = new AbortController();
    const cancelled = queue.run('jobprobe.fail', part, { signal: controller.signal });
    const full = expectError(queue.run(job, part), 'QUEUE_FULL');
    controller.abort();
    const batch = queue.runBatch(job, [range.subarray(0, 1), range.subarray(1)]);
    range.fill(0);
    await Promise.all([full, expectError(cancelled, 'AbortError')]);
    if ((await Promise.all(burst)).some(value => value !== 16384 * 7)) throw new Error('Queued input snapshot');
    if ((await batch).join() !== '7,' + 16383 * 7) throw new Error('Queued batch snapshot');
    const reused = await Promise.all(Array.from({ length: 8 }, () => queue.run(job, snapshot)));
    if (snapshot.byteLength !== 16384 || reused.some(value => value !== 16384 * 7)) throw new Error('Reused snapshot');
    const mixed = await runNativeBatch(job, [snapshot, part, range]);
    if (mixed.join() !== [16384 * 7, 1, 0].join() || await runNative('jobprobe.length', snapshot) !== 16384)
        throw new Error('Snapshot after reuse');
    if (await invoke('jobprobe.used') !== 0) throw new Error('Queued job retained bytes');
    await expectError(runNative('jobprobe.fail', part), 'worker failed');
    await expectError(runNativeBatch('jobprobe.fail', [part, part]), 'worker failed');
    for (const lengths of [[], [0, 2], [1], [1, 2], [0.5, 1.5], [-1, 3], ['2']]) {
        await expectError(invoke(job + '.batch', { input: new Uint8Array(2), lengths }), 'INVALID_BATCH');
    }
    if (await invoke('jobprobe.used') !== 0) throw new Error('Failed job retained bytes');
    // Calls with an AbortSignal go through an extra await in the WebView transport. Observe
    // admission explicitly so a later unsignalled call cannot overtake the one we intend to cancel.
    async function queued(numbers, signal) {
        let accepted;
        const ready = new Promise(resolve => { accepted = resolve; });
        const result = invoke('jobprobe.sum', { numbers, observe: true }, {
            signal, onMessage: message => { if (message === 'queued') accepted(); },
        });
        await Promise.race([ready, result.then(() => { throw new Error('Job ran before cancellation'); })]);
        return { result };
    }
    await expectError(invoke('jobprobe.restricted', {}), 'does not reach');
    await expectError(invoke('jobprobe.bytes.copy', { key: 'unknown' }), 'BUFFER_UNAVAILABLE');
    if (await invoke('jobprobe.budget') !== budget) throw new Error('Missing app job settings');
    // Leave a single byte free. Rejections must leave that byte available,
    // even when admission fails before a worker can take the job.
    const stoppedHolds = await invoke('jobprobe.stopped');
    const blocker = new AbortController();
    let notify;
    const reserved = new Promise(resolve => { notify = resolve; });
    const blocked = invoke('jobprobe.hold', { reserve: true }, {
        signal: blocker.signal, onMessage: message => { if (message === 'started') notify(); },
    });
    try {
        await Promise.race([reserved, blocked]);
        if (await invoke('jobprobe.used') !== budget - 1) throw new Error('Missing native reservation');
        await expectError(runNative(job, new Uint8Array(2)), 'MEMORY_LIMIT');
        await expectError(runNativeBatch(job, [part, part]), 'MEMORY_LIMIT');
        await expectError(openNativeBuffer(job, new Uint8Array(2)), 'MEMORY_LIMIT');
        const last = await openNativeBuffer(job, part);
        try {
            if (await invoke('jobprobe.used') !== budget) throw new Error('Missing last byte');
            await expectError(openNativeBuffer(job, part), 'MEMORY_LIMIT');
        } finally { await last.dispose(); }
    } finally {
        blocker.abort();
        await expectError(blocked, 'AbortError');
    }
    const deadline = Date.now() + 3000;
    while (await invoke('jobprobe.used') !== 0) {
        if (Date.now() >= deadline) throw new Error('Cancelled reservation not released');
        await new Promise(resolve => setTimeout(resolve, 5));
    }
    const key = await invoke('jobprobe.bytes.open', { input: new Uint8Array([7]) });
    await expectError(invoke('jobprobe.fail.copy', { key }), 'BUFFER_UNAVAILABLE');
    await invoke('jobprobe.bytes.dispose', { key });
    const failing = await openNativeBuffer('jobprobe.fail', new Uint8Array([7]));
    await expectError(failing.move(), 'worker failed');
    if (failing.state !== 'moved') throw new Error('Worker error restored a moved source');
    const bytes = new Uint8Array([99, 3, 4, 5, 98]);
    const buffer = await openNativeBuffer('jobprobe.bytes', bytes.subarray(1, 4));
    bytes[1] = 0;
    const copy = await buffer.copy();
    if (buffer.byteLength !== 3 || copy.length !== 3 || copy[0] !== 3) throw new Error('Invalid byte range');
    copy[0] = 255;
    if ((await buffer.copy())[0] !== 3 || await invoke('jobprobe.used') !== 3) throw new Error('Aliased buffer');
    // The WebView can reject an aborted promise before the cancellation
    // reaches the host. Observe native cleanup before reusing every slot.
    const waitForCount = async (name, expected) => {
        const end = Date.now() + 3000;
        while (await invoke(name) !== expected) {
            if (Date.now() >= end) throw new Error(name + ' did not reach ' + expected);
            await new Promise(resolve => setTimeout(resolve, 5));
        }
    };
    const removed = await invoke('jobprobe.removed');
    const active = new AbortController();
    const waiting = new AbortController();
    let started = 0;
    let ready;
    const occupied = new Promise(resolve => { ready = resolve; });
    const hold = () => invoke('jobprobe.hold', {}, {
        signal: active.signal,
        onMessage(message) {
            if (message === 'started' && ++started === workers) ready();
        },
    });
    const held = Promise.all(Array.from({ length: workers }, hold));
    try {
        await Promise.race([occupied, held]);
        const cancelled = await queued([0], waiting.signal);
        const dropped = expectError(cancelled.result, 'AbortError');
        const first = await queued([1, 2]);
        await expectError(sum([4]), 'QUEUE_FULL');
        await expectError(runNative(job, part), 'QUEUE_FULL');
        await expectError(runNativeBatch(job, [part, part]), 'QUEUE_FULL');
        if (await invoke('jobprobe.used') !== 3) throw new Error('Refused job retained bytes');
        await expectError(buffer.move(), 'QUEUE_FULL');
        if (buffer.state !== 'ready' || (await buffer.copy())[1] !== 4) throw new Error('Lost rejected buffer');
        waiting.abort();
        await dropped;
        await waitForCount('jobprobe.removed', removed + 1);
        const second = await queued([5, 6]);
        active.abort();
        await expectError(held, 'AbortError');
        await waitForCount('jobprobe.stopped', stoppedHolds + 1 + workers);
        if (await first.result !== 3 || await second.result !== 11) throw new Error('Unexpected job result');
        const result = buffer.move();
        if (buffer.state !== 'pending') throw new Error('Missing pending state');
        await expectError(buffer.move(), 'BUFFER_UNAVAILABLE');
        if (await result !== 12 || buffer.state !== 'moved') throw new Error('Incorrect move');
        await expectError(buffer.copy(), 'BUFFER_UNAVAILABLE');
    } finally {
        active.abort();
        waiting.abort();
        await buffer.dispose();
    }
    // Each burst is synchronous until all admissions have been attempted.
    // Distinguish slot exhaustion, byte exhaustion and queued cancellation.
    for (const concurrency of [1, 2, 4]) {
        if (concurrency > workers + 2) continue;
        const queue = createNativeJobQueue({ concurrency, maxPending: 2, maxPendingBytes: 4 });
        const jobs = Array.from({ length: concurrency }, () => queue.run(job, snapshot));
        const stop = new AbortController();
        const waiting = expectError(queue.runBatch(job, [part, part], { signal: stop.signal }), 'AbortError');
        const overBudget = expectError(queue.run(job, new Uint8Array(3)), 'MEMORY_LIMIT');
        const small = queue.run(job, part);
        const full = expectError(queue.run(job, part), 'QUEUE_FULL');
        stop.abort();
        const refill = queue.runBatch(job, [part, part, part]);
        await Promise.all([waiting, overBudget, full]);
        if ((await Promise.all(jobs)).some(value => value !== 16384 * 7) ||
            await small !== 1 || (await refill).join() !== '1,1,1') throw new Error('Queue refill failed');
        const noWait = createNativeJobQueue({ concurrency, maxPending: 0, maxPendingBytes: 0 });
        const running = Array.from({ length: concurrency }, () => noWait.run(job, part));
        await expectError(noWait.run(job, part), 'QUEUE_FULL');
        if ((await Promise.all(running)).some(value => value !== 1) || await noWait.run(job, part) !== 1)
            throw new Error('Zero backlog did not drain');
    }
    const unused = await openNativeBuffer('jobprobe.bytes', bytes);
    const stopped = new AbortController();
    stopped.abort();
    await expectError(unused.move({ signal: stopped.signal }), 'AbortError');
    if (unused.state !== 'ready') throw new Error('Pre-cancelled input was consumed');
    await unused.dispose();
    await unused.dispose();
    await expectError(unused.move(), 'BUFFER_UNAVAILABLE');
    if (unused.state !== 'disposed' || await invoke('jobprobe.used') !== 0) throw new Error('Leaked buffer');
    await expectError(sum(['invalid']), 'expected a number');
    if (await sum([21, 21]) !== 42) throw new Error('Worker unavailable after an exception');
}
