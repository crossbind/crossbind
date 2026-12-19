import { events, invoke, openNativeBuffer, runNative, runNativeBatch } from '@crossbind/core-app-page';

const MiB = 1024 * 1024;
const record = text => invoke('jobprobe.record', { text });
const sample = () => invoke('jobprobe.sample');
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const check = (condition, reason) => { if (!condition) throw new Error(reason); };

async function transfer(count, size) {
    const input = new Uint8Array(size).fill(17);
    const live = [];
    const before = await sample();
    check(before.used === 0, 'baseline');
    const start = performance.now();
    try {
        for (let i = 0; i < count; i++) live.push(await openNativeBuffer('jobprobe.bytes', input));
        const openMs = performance.now() - start;
        const held = await sample();
        check(held.used === count * size, 'reserved size');
        const move = performance.now();
        for (const buffer of live) {
            const sum = await buffer.move();
            check(sum === 17 * size && buffer.state === 'moved', 'bad sum or ownership');
        }
        const moveMs = performance.now() - move;
        const after = await sample();
        await sleep(300);
        const idle = await sample();
        check(!after.used && !idle.used, 'still allocated');
        return { count, size, before, held, after, idle, openMs, moveMs };
    } finally {
        for (const buffer of live) await buffer.dispose();
    }
}

async function direct(size) {
    const input = new Uint8Array(size).fill(17);
    const before = await sample();
    const start = performance.now();
    const sum = await runNative('jobprobe.bytes', input);
    const totalMs = performance.now() - start;
    const after = await sample();
    await sleep(300);
    const idle = await sample();
    check(sum === 17 * size && !before.used && !after.used && !idle.used, 'direct result or budget');
    return { size, totalMs, before, after, idle };
}

async function batches(round) {
    // Identical 1,024 jobs and results for every grouping. Rotate order across launches.
    const inputs = Array.from({ length: 1024 }, (_, i) => new Uint8Array(1024).fill(i % 251));
    const cases = [1, 16, 64, 1024];
    const times = {};
    for (let i = 0; i < cases.length; ++i) {
        const calls = cases[(i + round) % cases.length];
        const perCall = inputs.length / calls;
        const groups = Array.from({ length: calls }, (_, j) => inputs.slice(j * perCall, (j + 1) * perCall));
        const results = [];
        const start = performance.now();
        for (const group of groups) results.push(...await runNativeBatch('jobprobe.bytes', group));
        times[calls] = performance.now() - start;
        check(results.length === inputs.length && results.every((n, j) => n === 1024 * (j % 251)), 'batch order');
        check(!(await sample()).used, 'batch budget');
    }
    return { times };
}

// Pair a constant-time job with a byte scan, alternating which goes first for each size.
export async function profileBridge() {
    const key = 'job-bridge-v1';
    const index = Number(localStorage.getItem(key) || 0);
    const sizes = [16384, MiB, 4 * MiB, 8 * MiB];
    const size = sizes[index % sizes.length];
    const jobs = ['length', 'bytes'];
    if (Math.floor(index / sizes.length) % 2) jobs.reverse();
    try {
        await record('begin ' + index);
        await transfer(1, 4096);
        const input = new Uint8Array(size).fill(17);
        const results = [];
        for (const job of jobs) {
            const before = await sample();
            check(before.active && !before.used, 'bridge baseline');
            const start = performance.now();
            const pending = runNative('jobprobe.' + job, input);
            const submitMs = performance.now() - start;
            const value = await pending;
            const totalMs = performance.now() - start;
            check(value === (job === 'length' ? size : size * 17), 'bridge result');
            await sleep(300);
            const after = await sample();
            check(after.active && !after.used, 'bridge budget');
            results.push({ job, value, submitMs, totalMs });
        }
        localStorage.setItem(key, String(index + 1));
        await record('result ' + JSON.stringify({ index, mode: 'bridge', size, results }));
    } catch (error) {
        await record('error ' + String(error));
        throw error;
    }
}

export async function profileDirect() {
    const key = 'job-direct-v1';
    const index = Number(localStorage.getItem(key) || 0);
    const scenario = index % 7;
    const size = [1, 4, 8][Math.floor(scenario / 2)] * MiB;
    try {
        await record('begin ' + index);
        await transfer(1, 4096);
        const mode = scenario === 6 ? 'batch' : scenario % 2 ? 'run' : 'open';
        const result = mode === 'batch' ? await batches(Math.floor(index / 7))
            : mode === 'run' ? await direct(size) : await transfer(1, size);
        localStorage.setItem(key, String(index + 1));
        await record('result ' + JSON.stringify({ index, mode, ...result }));
    } catch (error) {
        await record('error ' + String(error));
        throw error;
    }
}

async function background() {
    const changes = [];
    let resume;
    const resumed = new Promise(resolve => { resume = resolve; });
    const off = [
        events.on('inactive', () => changes.push('inactive')),
        events.on('active', () => { if (changes.includes('inactive')) { changes.push('active'); resume(); } }),
    ];
    const controllers = [];
    const pending = [];
    async function park(id, stage) {
        const controller = new AbortController();
        controllers.push(controller);
        let notify;
        const ready = new Promise(resolve => { notify = resolve; });
        const result = invoke('jobprobe.park', { id }, {
            signal: controller.signal, onMessage(message) { if (message === stage) notify(); },
        });
        pending.push(result);
        await Promise.race([ready, result.then(() => { throw new Error('early finish'); })]);
    }
    try {
        await record('watch');
        await park(1, 'started');
        await park(2, 'started');
        await park(3, 'queued');
        const held = await sample();
        check(held.active && held.used === 3 * MiB, 'admission');
        await record('parked');
        const results = await Promise.all(pending);
        await record('delivered');
        await Promise.race([resumed, sleep(30000).then(() => { throw new Error('no resume'); })]);
        const after = await sample();
        check(after.active && !after.used && results.join() === '1,2,3', 'resume');
        check(await invoke('jobprobe.sum', { numbers: [15, 27] }) === 42, 'queue after resume');
        return { changes, results, held, after };
    } finally {
        controllers.forEach(controller => controller.abort());
        off.forEach(stop => stop());
    }
}

export async function profileJobs() {
    // One fresh process per sample. A completed launch selects the next case.
    const cases = [[1, MiB], [1024, 1024], [1, 4 * MiB], [1, 8 * MiB], null];
    const key = 'job-profile-v1';
    const index = Number(localStorage.getItem(key) || 0);
    const spec = cases[index % cases.length];
    try {
        await record('begin ' + index);
        await transfer(1, 4096);
        const result = spec ? await transfer(...spec) : await background();
        localStorage.setItem(key, String(index + 1));
        await record('result ' + JSON.stringify({ index, ...result }));
    } catch (error) {
        await record('error ' + String(error));
        throw error;
    }
}
