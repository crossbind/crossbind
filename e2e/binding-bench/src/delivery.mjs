import { mono, stereo } from './media.mjs';
import { summary } from './measure.mjs';

// WebKit only. Suppress the page's optional reply capability for the
// separate path and reject a silent fallback on the direct path.
function observeDelivery() {
    const fetch = globalThis.fetch;
    const own = Object.getOwnPropertyDescriptor(globalThis, 'fetch');
    let direct, frames, redemptions;
    globalThis.fetch = function observe(url, ...rest) {
        if (typeof url === 'string' && url.includes('/b/frame?')) {
            frames++;
            if (!direct) url = url.replace('&reply=bytes&', '&');
        } else if (typeof url === 'string' && url.includes('/b/result?')) redemptions++;
        return fetch.call(globalThis, url, ...rest);
    };
    return {
        reset(useDirect) {
            direct = useDirect;
            frames = redemptions = 0;
        },
        check(expected, label) {
            if (frames !== expected || redemptions !== (direct ? 0 : expected)) {
                throw Error(`Unexpected ${label} route (${frames} frames, ${redemptions} redemptions)`);
            }
            return { frames, redemptions };
        },
        restore() {
            if (own) Object.defineProperty(globalThis, 'fetch', own);
            else delete globalThis.fetch;
        },
    };
}

export async function measureDelivery(core, profile) {
    const match = /^(group|single)-([1-9]\d*)(?:-(direct|separate)(-burst)?)?$/.exec(profile);
    if (!match) throw Error('Invalid delivery profile');
    const size = Number(match[2]);
    if (![65536, 1048576, 1572864, 2097152, 3145728, 4194304, 6291456, 8388608].includes(size)) {
        throw Error('Invalid delivery size');
    }
    const count = match[1] === 'group' ? 8 : 1;
    const mode = match[3];
    if (!mode) return measureEcho(core, size, count, size === 65536 ? 16 : size === 1048576 ? 4 : 1);
    // Amortize WebKit timer rounding over at least two large transfers.
    // The fixture admits at most eight concurrent jobs.
    const burst = !!match[4];
    const repetitions = Math.min(burst ? 8 : 16, Math.max(2, Math.ceil(8388608 / size)));
    const observer = observeDelivery();
    try {
        observer.reset(mode === 'direct');
        const result = await measureEcho(core, size, count, repetitions, burst);
        return { ...result, mode, ...observer.check(rounds * repetitions, 'echo') };
    } finally {
        observer.restore();
    }
}

const rounds = 35;

async function measureEcho(core, size, count, repetitions, burst = false) {
    const part = size / count;
    const inputs = Array.from({ length: burst ? repetitions : 1 }, () =>
        Array.from({ length: count }, (_, i) => new Uint8Array(part + 2).subarray(1, part + 1).fill(i + 11)));
    const call = count === 1 ? parts => core.runNative('benchprobe.echo', parts[0])
        : parts => core.runNativeBatch('benchprobe.echo', parts);
    const verify = (value, marker) => {
        const results = count === 1 ? [value] : value;
        if (results.length !== count) throw Error('Missing result');
        for (let i = 0; i < count; ++i) {
            const bytes = results[i];
            if (!(bytes instanceof Uint8Array) || bytes.buffer.byteLength !== part || bytes.length !== part ||
                bytes[0] !== (i ? i + 11 : marker) || bytes[part - 1] !== i + 11) throw Error('Incorrect echo');
        }
    };
    const samples = [];
    for (let round = 0; round < rounds; round++) {
        const marker = i => (round * inputs.length + i) & 255;
        inputs.forEach((parts, i) => { parts[0][0] = marker(i); });
        const start = performance.now();
        let result;
        if (burst) result = await Promise.all(inputs.map(call));
        else {
            for (let i = 0; i < repetitions; ++i) result = await call(inputs[0]);
        }
        const elapsed = (performance.now() - start) * 1000 / repetitions;
        if (round >= 4) samples.push(elapsed);
        if (burst) result.forEach((reply, i) => verify(reply, marker(i)));
        else verify(result, round);
    }
    return { size, count, repetitions, concurrency: inputs.length, us: summary(samples) };
}

// Count only frame posts and result redemptions. Leave other app traffic
// alone and restore the transport before running the timed PCM workload.
export async function checkDelivery(core) {
    const port = await globalThis.__crossbind_port;
    const target = port || globalThis;
    const key = port ? 'postMessage' : 'fetch';
    const original = target[key];
    const own = Object.getOwnPropertyDescriptor(target, key);
    const seen = [];
    target[key] = function observe(request, ...rest) {
        if (port && request instanceof ArrayBuffer) seen.push('frame');
        if (typeof request === 'string') {
            if (port ? /^\d+\|r\|/.test(request) : request.includes('/b/result?')) seen.push('result');
            if (!port && request.includes('/b/frame?')) seen.push('frame');
        }
        return original.call(target, request, ...rest);
    };
    const routes = [];
    try {
        const limit = core.device.platform === 'macos' ? 1572864 : 1048576;
        for (const size of [16383, 16384, 65535, 65536, 65537, limit - 1, limit, limit + 1]) {
            const input = new Uint8Array(size).fill(41);
            const result = await core.runNative('benchprobe.echo', input);
            input.fill(17);
            if (result.length !== size || !result.every(x => x === 41)) throw Error('Incorrect single result');
            routes.push(seen.splice(0).join(','));
            const parts = await core.runNativeBatch('benchprobe.echo', [input.subarray(0, 1), input.subarray(1)]);
            if (parts.length !== 2 || parts[0].length !== 1 || parts[1].length !== size - 1 ||
                parts.some(x => x.buffer.byteLength !== x.length || !x.every(y => y === 17))) throw Error('Incorrect group result');
            routes.push(seen.splice(0).join(','));
        }
    } finally {
        if (own) Object.defineProperty(target, key, own);
        else delete target[key];
    }
    // A small single input is sent inline and redeemed separately. The small
    // group is inline in both directions. Above the platform limit both redeem separately.
    if (routes[0] !== 'result' || routes[1] !== '' || routes.slice(2, -2).some(route => route !== 'frame') ||
        routes.slice(-2).some(route => route !== 'frame,result')) {
        throw Error('Unexpected delivery requests ' + JSON.stringify(routes));
    }
    return routes;
}

// Keep the same host, code and inputs. Suppress only the page's optional
// reply capability on alternate WebKit requests to exercise the old route.
export async function pairedDelivery(core, rounds = 48) {
    const frames = 4096;
    const inputs = Array.from({ length: 8 }, (_, i) => {
        const bytes = stereo(frames);
        bytes[1] = 15 * i;
        return bytes;
    });
    const expected = inputs.map(input => mono(input, new Uint8Array(frames * 2)));
    const times = { separate: [], direct: [] };
    const repetitions = 16;
    const observer = observeDelivery();
    try {
        for (let round = 0; round < rounds + 4; round++) {
            for (let slot = 0; slot < 2; slot++) {
                const direct = round % 2 === slot;
                observer.reset(direct);
                let results;
                const start = performance.now();
                for (let n = 0; n < repetitions; n++) results = await core.runNativeBatch('benchprobe.pcm4096', inputs);
                const us = (performance.now() - start) * 1000 / repetitions;
                observer.check(repetitions, 'PCM');
                if (results.length !== inputs.length || results.some((part, i) =>
                    part.length !== expected[i].length || part.some((b, j) => b !== expected[i][j]))) throw Error('Incorrect PCM reply');
                if (round >= 4) times[direct ? 'direct' : 'separate'].push(us);
            }
        }
    } finally {
        observer.restore();
    }
    return { repetitions, separate: summary(times.separate), direct: summary(times.direct) };
}
