import { recorder } from './spans.mjs';

// Process snapshots bracket a complete phase. Polling inside the loop would
// introduce a separate trip to the host on every measured operation.
export async function hostUsage(invoke, phase, sampleHost) {
    const read = async collect => {
        const sample = JSON.parse(await sampleHost(collect));
        for (const key of ['hermes_numCollections', 'hermes_totalAllocatedBytes', 'hermes_allocatedBytes']) {
            if (!Number.isSafeInteger(sample?.[key]) || sample[key] < 0)
                throw Error('Invalid Hermes counter ' + key);
        }
        return sample;
    };
    const checkpoint = async previous => {
        const sample = await read(true);
        if (sample.hermes_numCollections <= previous.hermes_numCollections ||
            sample.hermes_totalAllocatedBytes < previous.hermes_totalAllocatedBytes)
            throw Error('Unconfirmed Hermes GC checkpoint');
        return sample;
    };
    // This opt-in profile brackets the workload with collections. Neither
    // forced collection contributes to its allocation or GC counters.
    const start = sampleHost && await checkpoint(await read(false));
    const options = sampleHost ? { defaultHeap: true } : {};
    const before = await invoke('benchprobe.usage', options);
    const result = await phase();
    const after = await invoke('benchprobe.usage', options);
    for (const snapshot of [before, after]) {
        for (const name of ['userUs', 'systemUs', 'peakBytes', 'reservedBytes', 'residentBytes', 'allocatorInUseBytes']) {
            const value = snapshot[name];
            if (value === null && (name === 'residentBytes' || name === 'allocatorInUseBytes')) continue;
            if (!Number.isFinite(value) || value < 0) throw Error('Invalid host counter ' + name);
        }
    }
    const userUs = after.userUs - before.userUs;
    const systemUs = after.systemUs - before.systemUs;
    if (userUs < 0 || systemUs < 0 || after.peakBytes < before.peakBytes) throw Error('Host counter reset');
    const host = { before, after, userUs, systemUs };
    if (sampleHost) {
        const end = await read(false);
        const gcCount = end.hermes_numCollections - start.hermes_numCollections;
        const allocated = end.hermes_totalAllocatedBytes - start.hermes_totalAllocatedBytes;
        if (gcCount < 0 || allocated < 0) throw Error('Hermes counter reset');
        const afterGC = await checkpoint(end);
        host.hermes = { start, end, gcCount, allocated, afterGC,
            retainedDelta: afterGC.hermes_allocatedBytes - start.hermes_allocatedBytes };
    }
    return { ...result, host };
}

// Only the outer clock is common to the two arms. In particular, a sync
// binding must run in an uninterrupted loop without an await per result.
export async function observerCost(module, remote, invoke, { now = () => performance.now(), longBlocks = false, layout } = {}) {
    const kinds = remote ? ['serial', 'parallel'] : ['direct'];
    if (invoke) kinds.push('batch');
    // A millisecond clock may round a whole short batch down to zero.
    // Increase the number of groups, keeping concurrency and singles fixed.
    const count = remote ? (longBlocks ? 512 : 32) : 4096;
    const rounds = [];
    const singles = { raw: [], recorded: [] };
    function verify(actual, expected) {
        if (actual !== expected) throw Error('Incorrect observer result');
    }
    for (let round = -2; round < 8; ++round) {
        const order = round % 2 ? ['recorded', 'raw'] : ['raw', 'recorded'];
        for (const arm of order) {
            const trace = arm === 'recorded' ? recorder(now) : null;
            const add = trace
                ? i => trace.call('add', () => module.benchAdd(i, 2))
                : i => module.benchAdd(i, 2);
            for (let i = 0; i < 16; ++i) {
                const start = now();
                const value = remote ? await add(i) : add(i);
                const elapsed = now() - start;
                verify(value, i + 2);
                if (round >= 0) singles[arm].push(elapsed);
            }
            let expected = 16;
            for (const kind of kinds) {
                const finish = layout && await layout(round, kind);
                const start = now();
                let end, frame;
                try {
                    if (kind === 'direct') {
                        for (let i = 0; i < count; ++i) verify(add(i), i + 2);
                    } else if (kind === 'serial') {
                        for (let i = 0; i < count; ++i) verify(await add(i), i + 2);
                    } else {
                        for (let i = 0; i < count; i += 8) {
                            let values;
                            if (kind === 'batch') {
                                const group = () => invoke('benchprobe.addFlat', {
                                    items: Array.from({ length: 16 }, (_, j) => j % 2 ? 2 : i + j / 2),
                                });
                                values = await (trace ? trace.call('batch', group) : group());
                            } else values = await Promise.all(Array.from({ length: 8 }, (_, j) => add(i + j)));
                            verify(values.length, 8);
                            for (let j = 0; j < 8; ++j) verify(values[j], i + j + 2);
                        }
                    }
                    end = now();
                } finally {
                    if (finish) frame = await finish();
                }
                const calls = kind === 'batch' ? count / 8 : count;
                expected += calls;
                if (round >= 0) rounds.push({ round, arm, kind, count, calls, start, end, ...(frame && { frame }) });
            }
            // Validate outside the timed loop. Do not pay to materialize the
            // timeline on either arm until the block's end timestamp is fixed.
            if (trace) {
                const rows = trace.report();
                verify(rows.length, expected);
                for (const row of rows) {
                    verify(row.outcome, 'ok');
                    verify(row.async, remote);
                }
            }
        }
    }
    return { unit: 'ms', singles, rounds };
}
