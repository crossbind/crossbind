import { bindBufferReader, bindBufferWriter, readBufferIntoAsync } from '@crossbind/extension-cpp/src/bufferOutput.js';

// Check the real browser, worker or WebView module, including the boundary
// where the host switches to an out-of-band result.
export async function checkOutput(module, remote) {
    function localOnly(bind) {
        let fn;
        try {
            fn = bind(module);
        } catch (error) {
            if (!remote || !String(error).includes('local buffer')) throw error;
        }
        if (remote && fn) throw Error('Unexpected local binding on a proxy');
        return fn;
    }
    const local = localOnly(bindBufferReader);
    const write = localOnly(bindBufferWriter);
    let transferChecked = false;
    const sizes = [0, 4095, 4096, 4097, 1048576];
    for (const n of sizes) {
        const source = await module.allocBuffer(n);
        try {
            if (remote && n === 4096 && typeof structuredClone === 'function') {
                const storage = new Uint8Array(n + 2).fill(91);
                const pending = readBufferIntoAsync(module, source, storage.subarray(1, n + 1));
                const transferred = structuredClone(storage, { transfer: [storage.buffer] });
                let refused = false;
                try { await pending; } catch (error) { refused = error instanceof TypeError; }
                if (!refused || !transferred.every(x => x === 91)) throw Error('Transferred output was modified');
                transferChecked = true;
            }
            const output = new Uint8Array(n + 2).fill(91);
            const view = new DataView(output.buffer, 1, n);
            for (const byte of [3, 27]) {
                const input = new Uint8Array(n + 2).fill(byte, 1, n + 1);
                const part = input.subarray(1, n + 1);
                if (remote) await module.writeBuffer(source, part);
                else if (write(source, part) !== n) throw Error('Invalid write range');
                input.fill(0);
                const count = remote ? await readBufferIntoAsync(module, source, view) : local(source, view);
                if (count !== n || output[0] !== 91 || output[n + 1] !== 91) throw Error('Invalid output range');
                for (let i = 1; i <= n; ++i) if (output[i] !== byte) throw Error('Incorrect output byte');
                output.fill(91);
                if (await module.benchSum(source, n) !== byte * n) throw Error('Aliased output');
            }
        } finally { await source.delete(); }
    }
    return { mode: remote ? 'promise' : 'sync', sizes, transferChecked };
}
