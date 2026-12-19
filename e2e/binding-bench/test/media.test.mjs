import assert from 'node:assert/strict';
import test from 'node:test';
import { audioGroups, checkParts, orders } from '../src/audio-groups.mjs';
import { mono, pixels, stereo } from '../src/media.mjs';
import { measureDelivery, pairedDelivery } from '../src/delivery.mjs';

test('PCM reference applies gain and FIR history, clips, and respects view boundaries', () => {
    const input = new Uint8Array(34);
    const view = new DataView(input.buffer, 1, 32);
    for (const [i, sample] of [32767, 32767, 32767, 0, -32768, -32768, -32768, -1].entries()) {
        view.setInt16(i * 4, sample, true);
        view.setInt16(i * 4 + 2, sample, true);
    }
    const storage = new Uint8Array(18).fill(91);
    const output = storage.subarray(1, 17);
    assert.equal(mono(input.subarray(1, 33), output), output);
    const result = new DataView(storage.buffer, 1, 16);
    assert.deepEqual(Array.from({ length: 8 }, (_, i) => result.getInt16(2 * i, true)),
        [12287, 32767, 32767, 32767, 0, -32768, -32768, -32768]);
    assert.equal(storage[0], 91);
    assert.equal(storage[17], 91);
});

test('test images are opaque and clips contain two distinct channels at 48 kHz', () => {
    const rgba = pixels(7, 3);
    assert.equal(rgba.length, 84);
    assert.ok(rgba.every((v, i) => i % 4 !== 3 || v === 255));
    assert.deepEqual(pixels(7, 3), rgba);
    const clip = stereo(128);
    assert.equal(clip.length, 512);
    assert.notDeepEqual(clip.slice(4, 6), clip.slice(6, 8));
    assert.deepEqual(stereo(128), clip);
});

test('checks byte ownership, not only equality, at the batch threshold', async () => {
    const parts = rows => rows.map(([lo, hi, byte]) => byte === 255 ? 'text' : new Uint8Array(lo + hi * 256).fill(byte));
    await checkParts(async (_, rows) => parts(rows));
    await assert.rejects(checkParts(async (_, rows) => {
        const values = parts(rows);
        const combined = new Uint8Array(values[2].length + 3);
        combined.set(values[1]);
        combined.set(values[2], 3);
        return [values[0], combined.subarray(0, 3), combined.subarray(3)];
    }), /Invalid byte part/);
});

test('rejects a batch returning the right audio blocks in the wrong order', async () => {
    const run = async (_name, input) => mono(input, new Uint8Array(input.length / 2));
    const batch = async (name, inputs) => Promise.all(inputs.toReversed().map(input => run(name, input)));
    await assert.rejects(audioGroups(run, batch), /Incorrect PCM data from batch/);
});

test('measures grouped echo responses and rejects stale or incomplete data', async () => {
    const core = { runNativeBatch: async (_, inputs) => inputs.map(input => input.slice()) };
    const profile = await measureDelivery(core, 'group-65536');
    assert.equal(profile.count, 8);
    assert.equal(profile.us.samples.length, 31);
    await assert.rejects(measureDelivery(core, 'single-0'), /Invalid delivery/);
    await assert.rejects(measureDelivery({ runNativeBatch: async () => [] }, 'group-65536'), /Missing result/);
    await assert.rejects(measureDelivery({ runNative: async () => new Uint8Array(65536) }, 'single-65536'), /Incorrect echo/);
});

test('rejects a missing comparison route and restores the original fetch', async () => {
    const original = globalThis.fetch;
    await assert.rejects(pairedDelivery({ runNativeBatch: async () => [] }), /Unexpected PCM route/);
    assert.equal(globalThis.fetch, original);
});

test('checks both WebKit echo routes and rejects an unexpected redemption', async () => {
    const original = globalThis.fetch;
    let last;
    globalThis.fetch = async url => { last = url; };
    const mock = globalThis.fetch;
    const core = {
        async runNative(_, input) {
            await globalThis.fetch('/b/frame?m=echo&reply=bytes&t=test');
            if (!last.includes('&reply=bytes&')) await globalThis.fetch('/b/result?i=1');
            return input.slice();
        },
    };
    try {
        const direct = await measureDelivery(core, 'single-65536-direct');
        assert.equal(direct.frames, 35 * direct.repetitions);
        assert.equal(direct.redemptions, 0);
        assert.equal(last, '/b/frame?m=echo&reply=bytes&t=test');
        const separate = await measureDelivery(core, 'single-65536-separate');
        assert.equal(separate.redemptions, separate.frames);
        assert.equal(last, '/b/result?i=1');
        const burst = await measureDelivery(core, 'single-65536-direct-burst');
        assert.equal(burst.concurrency, 8);
        assert.equal(burst.concurrency, burst.repetitions);
        let stale;
        const swapped = {
            async runNative(name, input) {
                const current = await core.runNative(name, input);
                const previous = stale;
                stale = current;
                return previous ?? current;
            },
        };
        await assert.rejects(measureDelivery(swapped, 'single-65536-direct-burst'), /Incorrect echo/);
        const fallback = {
            async runNative(name, input) {
                const bytes = await core.runNative(name, input);
                await globalThis.fetch('/b/result?i=1');
                return bytes;
            },
        };
        await assert.rejects(measureDelivery(fallback, 'single-65536-direct'), /Unexpected echo route/);
        assert.equal(globalThis.fetch, mock);
        await assert.rejects(measureDelivery(core, 'single-8388609-direct'), /Invalid delivery/);
    } finally {
        globalThis.fetch = original;
    }
});

test('PCM schedule balances positions and predecessors even across round boundaries', () => {
    const keys = ['batch', 'js', 'packed', 'serial'];
    assert.equal(orders.length, 24);
    assert.equal(new Set(orders.map(row => row.join())).size, 24);
    for (const row of orders) assert.deepEqual(row.toSorted(), keys);
    const sequence = orders.flat();
    for (const key of keys) {
        for (const previous of keys) {
            const n = sequence.filter((method, i) => method === key && sequence.at(i - 1) === previous).length;
            assert.equal(n, previous === key ? 0 : 8);
        }
    }
});
