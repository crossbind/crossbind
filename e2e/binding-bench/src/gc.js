// Separate from the timing run. Heap checkpoints and serialization themselves
// allocate, so retain a no-work control and label all forced collections.
(function (module, sample) {
    const checkpoints = [];
    const record = (stage, force = false) => {
        const { stats, ...heap } = sample(force);
        const gc = JSON.parse(stats.replace(/^GC stats:\s*/, ''));
        const count = heap.hermes_numCollections;
        const previous = checkpoints.length ? checkpoints[checkpoints.length - 1].heap.hermes_numCollections : 0;
        if (gc.type !== 'hermes' || !Number.isInteger(count) || count < previous)
            throw Error('Invalid GC counters');
        checkpoints.push({ stage, force, heap, gc });
    };
    if (module.benchAdd(17, 25) !== 42) throw Error('Invalid direct binding');
    record('baseline', true);
    record('control');
    let checksum = 0;
    for (let i = 0; i < 32768; ++i) checksum += module.benchAdd(i, 2);
    if (checksum !== (32767 / 2 + 2) * 32768) throw Error('Invalid add loop');
    record('add');
    const n = 65536;
    const bytes = new Uint8Array(n).fill(17);
    const ptr = module.allocBuffer(n);
    try {
        module.writeBuffer(ptr, bytes);
        for (let i = 0; i < 128; ++i) {
            const output = module.readBuffer(ptr, n);
            if (output.byteLength !== n || output[i] !== 17) throw Error('Invalid copy');
        }
        record('read');
    } finally { ptr.delete(); }
    record('released', true);
    globalThis.__benchReport = JSON.stringify({ checkpoints, checksum, readBytes: n * 128 });
})(globalThis.Module, globalThis.__benchGC);
