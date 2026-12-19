// Desktop diagnostics only. Observe boundaries visible to the WebView without
// retaining any request URL, token, response or byte buffer in the report.
export async function frameTrace(module, invoke, rounds = 100) {
    const size = 8388608;
    const input = new Uint8Array(size + 2).subarray(1, size + 1);
    const buffer = await module.allocBuffer(size);
    const original = globalThis.fetch;
    const rows = [];
    let active;
    const now = () => performance.now();
    globalThis.fetch = function observe(url, init) {
        if (!active || !/\/(frame|result)\?/.test(String(url))) return original.call(this, url, init);
        const record = active;
        record.fetch = now();
        const pending = original.call(this, url, init);
        record.returned = now();
        return pending.then(response => {
            record.headers = now();
            return response;
        });
    };
    async function time(id, kind, task) {
        const row = { id, kind, start: now() };
        active = row;
        const pending = task();
        row.submitted = now();
        const result = await pending;
        row.end = now();
        active = undefined;
        if (row.headers === undefined) throw Error('Missing ' + kind + ' fetch');
        if (id >= 0) rows.push(row);
        return result;
    }
    try {
        for (let i = -1; i < rounds; ++i) {
            const byte = (i + 2) % 256;
            input.fill(byte);
            await time(i, 'write', () => module.writeBuffer(buffer, input));
            const read = await time(i, 'read', () => module.readBuffer(buffer, size));
            const result = await time(i, 'result', () => invoke('benchprobe.bytes', { size }));
            if (read.length !== size || read[0] !== byte || read[size - 1] !== byte ||
                result.length !== size || result[0] !== 37 || result[size - 1] !== 37) throw Error('Bad frame');
        }
        return rows;
    } finally {
        globalThis.fetch = original;
        await buffer.delete();
    }
}

// A balanced 2 x 2 experiment. Keep each direction's payload and operation
// count explicit, and keep all sizes on the binary side of both thresholds.
export async function preloadFrames(module, invoke, profile) {
    // No transfer during the wait. Record elapsed time because an inactive
    // WebView can defer timers beyond the requested delay.
    if (profile === 'idle') {
        const start = performance.now();
        await new Promise(resolve => setTimeout(resolve, 2200));
        return { profile, rounds: 0, bytes: 0, size: 0, elapsedMs: performance.now() - start };
    }
    if (!['few-small', 'many-small', 'few-large', 'many-large'].includes(profile)) {
        throw RangeError('Unknown frame profile');
    }
    const rounds = profile.startsWith('many-') ? 1024 : 128;
    const bytes = profile.endsWith('-large') ? 1073741824 : 16777216;
    const size = bytes / rounds;
    const input = new Uint8Array(size + 2).subarray(1, size + 1);
    const buffer = await module.allocBuffer(size);
    const start = performance.now();
    try {
        for (let i = 0; i < rounds; ++i) {
            const byte = i % 251 + 1;
            input.fill(byte);
            await module.writeBuffer(buffer, input);
            const read = await module.readBuffer(buffer, size);
            const result = await invoke('benchprobe.bytes', { size });
            if (read.length !== size || read[0] !== byte || read[size - 1] !== byte ||
                result.length !== size || result[0] !== 37 || result[size - 1] !== 37) throw Error('Bad preload');
        }
        return { profile, rounds, bytes, size, elapsedMs: performance.now() - start };
    } finally {
        await buffer.delete();
    }
}
