import { summary } from './measure.mjs';

// Keep invoke options stable through delivery. Only the job API promises
// that the page can immediately reuse a mutable input after submission.
export const attachmentSizes = [
    0, 64, 1024, 4095, 4096, 4097, 16383, 16384, 16385, 65536,
    1048575, 1048576, 1048577, 1572863, 1572864, 1572865, 4194304, 8388608,
];

export async function checkAttachments({ invoke, runNativeBatch }, sizes = attachmentSizes) {
    const rows = [];
    for (const n of sizes) {
        const storage = new Uint8Array(n + 16387).fill(99);
        const a = storage.subarray(1, n + 1);
        const b = storage.subarray(n + 2, -1);
        for (const parts of [[a], [a, b]]) {
            a.fill(17);
            b.fill(41);
            const next = parts.map(part => part.slice());
            next[0].fill(23);
            next[1]?.fill(53);
            const replies = await Promise.all([invoke('benchprobe.join', { parts }), invoke('benchprobe.join', { parts: next })]);
            const batch = n && runNativeBatch('benchprobe.echo', parts);
            a.fill(23);
            b.fill(53);
            const again = n && runNativeBatch('benchprobe.echo', parts);
            a.fill(0);
            b.fill(0);
            const groups = n && await Promise.all([batch, again]);
            for (const [i, bytes] of replies.entries()) {
                if (!(bytes instanceof Uint8Array) || bytes.length !== n + (parts.length === 2 ? b.length : 0))
                    throw Error('Incorrect joined length at ' + n);
                const left = i ? 23 : 17;
                const right = i ? 53 : 41;
                for (let j = 0; j < bytes.length; j++) {
                    if (bytes[j] !== (j < n ? left : right)) throw Error('Wrong attachment at ' + [n, parts.length, i, j]);
                }
                if (n) {
                    const group = groups[i];
                    if (group.length !== parts.length || group.some((part, j) => part.length !== parts[j].length ||
                        !part.every(value => value === (j ? right : left)))) throw Error('Wrong batch snapshot at ' + n);
                }
                bytes.fill(0);
            }
            if ([storage[0], storage[n + 1], storage.at(-1)].some(x => x !== 99)) throw Error('Damaged input');
            rows.push([n, parts.length]);
        }
    }
    return rows;
}

// One outstanding operation. Keep allocation, validation and mutation outside
// each timing interval. A separate preflight checks the call-time snapshot.
export async function buffers(module, invoke, sizes = [16384, 1048576, 4194304, 8388608]) {
    const rows = [];
    for (const n of sizes) {
        if (!Number.isSafeInteger(n) || n < 1 || n > 8388608) throw RangeError('Invalid buffer size');
        const storage = new Uint8Array(n + 2).fill(9);
        const input = storage.subarray(1, n + 1);
        const buffer = await module.allocBuffer(n);
        const batch = Math.min(64, Math.ceil(33554432 / n));
        const times = { write: [], read: [], result: [] };
        try {
            input.fill(31);
            const pending = module.writeBuffer(buffer, input);
            input.fill(0);
            await pending;
            if (await module.benchSum(buffer, n) !== n * 31) throw Error('Lost write snapshot');
            for (let i = 0; i <= 15; ++i) {
                input.fill(i + 1);
                const start = performance.now();
                for (let j = 0; j < batch; ++j) await module.writeBuffer(buffer, input);
                const sent = performance.now();
                let read, result;
                for (let j = 0; j < batch; ++j) read = await module.readBuffer(buffer, n);
                const received = performance.now();
                for (let j = 0; j < batch; ++j) result = await invoke('benchprobe.bytes', { size: n });
                const end = performance.now();
                if (i) {
                    times.write.push((sent - start) * 1000 / batch);
                    times.read.push((received - sent) * 1000 / batch);
                    times.result.push((end - received) * 1000 / batch);
                }
                if (read.length !== n || result.length !== n) throw Error('Wrong buffer size');
                for (let k = 0; k < n; ++k) {
                    if (read[k] !== i + 1 || result[k] !== 37) throw Error('Invalid byte at ' + k);
                }
                read[0] = 0;
                result[0] = 0;
                if (await module.benchSum(buffer, n) !== n * (i + 1)) throw Error('Aliased read');
            }
            rows.push({ bytes: n, batch, us: Object.fromEntries(Object.entries(times).map(([k, v]) => [k, summary(v)])) });
        } finally { await buffer.delete(); }
    }
    return rows;
}
