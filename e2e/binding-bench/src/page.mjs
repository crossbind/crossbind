import { bindings, initNative } from './bindings.mjs';
import { run, sweep } from './measure.mjs';
import { profiles } from './pcm-profile.mjs';

const inApp = import.meta.env.BENCH_APP;
const worker = new URLSearchParams(location.search).has('worker');
const target = inApp ? 'app' : worker ? 'web-worker' : 'web';
const output = document.getElementById('report');
const core = inApp ? await import('@crossbind/core-app-page') : null;
const platform = core?.device.platform;
const mobile = platform === 'ios' || platform === 'android';

async function publish(text) {
    const split = platform === 'ios' && ['spans', 'contention', 'interleave', 'frame-input', 'flow-input', 'window-input', 'draw-input', 'draw-control', 'visible-input'].includes(import.meta.env.VITE_BENCH_CALLBACKS);
    if (platform !== 'android' && !split) return console.log('BINDING_RESULT ' + text);
    // The Android formatted log sink can truncate a record at 1023 bytes.
    const chunk = 800;
    const total = Math.ceil(text.length / chunk);
    for (let i = 0; i < total; ++i) {
        const line = 'BINDING_PART ' + i + '/' + total + ' ' + text.slice(i * chunk, (i + 1) * chunk);
        if (split) console.log(line);
        else await core.invoke('benchprobe.report', { line });
    }
    if (split) console.log('BINDING_END');
}

try {
    const visibility = [document.visibilityState];
    document.addEventListener('visibilitychange', () => visibility.push(document.visibilityState));
    const desktop = inApp && !mobile;
    // iOS has no desktop launch arguments. Only the diagnostic build
    // selects a trace profile, leaving the normal mobile sweep unchanged.
    const profile = platform === 'ios' && import.meta.env.VITE_BENCH_FRAMES;
    const preset = import.meta.env.VITE_BENCH_PCM;
    const audio = preset === '1' ? '--pcm' : '--pcm-' + preset;
    const mobileAudio = mobile && profiles.includes(audio);
    const notifications = mobile && import.meta.env.VITE_BENCH_CALLBACKS;
    const mobileCallbacks = (platform === 'android' && ['input-stages', 'queue-input', 'queue-stages'].includes(notifications)) ||
        ['1', 'spans', 'pressure', 'callback-windows', 'contention', 'interleave', 'frame-input', 'flow-input', 'window-input', 'draw-input', 'draw-control', 'visible-input'].includes(notifications);
    const initialize = desktop || profile || mobileAudio || mobileCallbacks;
    const lifetime = (desktop && import.meta.env.VITE_BENCH_LIFETIME === '1')
        || (worker && new URLSearchParams(location.search).has('lifetime'));
    const start = performance.now();
    if (!lifetime && initialize) await initNative({ useWorker: false });
    const initMs = performance.now() - start;
    // The lifetime build initializes inside its probe, before any app calls.
    const args = desktop && !lifetime ? (await core.app.launchArgs()).args : [];
    if (mobileCallbacks) args.push(notifications === '1' ? '--callbacks' : '--' + notifications);
    else if (mobileAudio) args.push(audio);
    else if (profile) {
        args.push('--frames');
        if (profile !== 'clean') args.push('--preload=' + profile);
    }
    const trace = platform === 'android' && import.meta.env.VITE_BENCH_PORT_TRACE === '1'
        ? (await import('./port-trace.mjs')).tracePort(await globalThis.__crossbind_port, globalThis.__crossbind_token.length)
        : null;
    let report;
    try {
        report = lifetime
            ? { target, lifetime: await (await import('./remote-lifetime.mjs')).measureLifetime(initNative, bindings, worker) }
            : await experiment(args, initialize ? initMs : undefined);
    } finally {
        const stages = trace?.();
        if (stages && report) report.stages = stages;
    }
    output.textContent = JSON.stringify({ ...report, platform, visibility });
    await publish(output.textContent);
} catch (error) {
    output.textContent = JSON.stringify({ error: String(error), stack: error.stack });
    console.error('BINDING_FAILURE ' + output.textContent);
    if (platform === 'android') {
        await core.invoke('benchprobe.report', { line: 'BINDING_FAILURE ' + output.textContent.slice(0, 2200) });
    }
} finally {
    output.dataset.done = 'true';
    if (inApp && !mobile) await core.app.quit();
}

async function experiment(args, initMs) {
    if (args.includes('--turn') || (!inApp && new URLSearchParams(location.search).has('turn'))) {
        const { checkTurn } = await import('./callbacks.mjs');
        if (initMs === undefined) await initNative({ useWorker: worker });
        return { target, turn: await checkTurn(bindings(), inApp || worker) };
    }
    if (args.includes('--spans') || (!inApp && new URLSearchParams(location.search).has('spans'))) {
        const { requestSpans } = await import('./spans.mjs');
        const { observerCost, hostUsage } = await import('./observer.mjs');
        const sampleHost = inApp && import.meta.env.VITE_BENCH_HOST_HEAP === '1'
            ? (await initNative({ useWorker: false })).benchHostHeap : null;
        if (inApp && import.meta.env.VITE_BENCH_HOST_HEAP === '1' && !sampleHost)
            throw Error('Missing Hermes instrumentation');
        const profile = phase => inApp && ['ios', 'macos', 'linux', 'android', 'windows'].includes(platform)
            ? hostUsage(core.invoke, phase, sampleHost) : phase();
        if (initMs === undefined) await initNative({ useWorker: worker });
        const device = import.meta.env.VITE_BENCH_DEVICE;
        const deviceKind = ['simulator', 'emulator', 'physical', 'container'].includes(device)
            ? device : mobile ? 'unknown' : 'host';
        const layout = args.includes('--layout') || (!inApp && new URLSearchParams(location.search).has('layout'))
            ? (await import('./layout.mjs')).layoutBlock : undefined;
        const heap = !inApp && globalThis.__benchPageHeap;
        if (heap) await heap('begin');
        const result = { target, spans: await profile(() => requestSpans(bindings(), inApp || worker,
            { runtime: target, platform: platform ?? 'browser', deviceKind, thread: 'page-main',
                execution: inApp ? 'hermes-host' : worker ? 'wasm-worker' : 'page-main' }, core?.invoke)),
            observer: await profile(() => observerCost(bindings(), inApp || worker, inApp ? core.invoke : undefined,
                { layout, longBlocks: args.includes('--long-blocks') || (mobile && import.meta.env.VITE_BENCH_LONG_BLOCKS === '1') })) };
        if (heap) await heap('end');
        return result;
    }
    if (args.includes('--contract')) {
        const { appContract } = await import('./callbacks.mjs');
        return { target, contract: await appContract(bindings(), core.invoke) };
    }
    if (args.includes('--attachments')) {
        const { checkAttachments } = await import('./buffers.mjs');
        return { target, attachments: await checkAttachments(core) };
    }
    if (args.includes('--sqlite')) {
        const { measureSqlite } = await import('./sqlite.mjs');
        const module = await initNative({ useWorker: false });
        return { target, sqlite: await measureSqlite(module.BenchQuery, true) };
    }
    if (!inApp && new URLSearchParams(location.search).has('callbacks')) {
        const { syncCallbacks, workerCallbacks } = await import('./callbacks.mjs');
        if (worker) return { target, callbacks: await workerCallbacks(initNative, bindings) };
        await initNative({ useWorker: false });
        return { target, callbacks: syncCallbacks(bindings(), () => performance.now(), 32) };
    }
    if ((args.includes('--queue-input') || args.includes('--queue-stages')) && platform === 'android') {
        const { measureQueueInput } = await import('./queue-input.mjs');
        if (args.includes('--queue-stages')) {
            const { traceInput } = await import('./input-stages.mjs');
            const input = await traceInput(core.invoke, await globalThis.__crossbind_port, invoke => measureQueueInput(invoke, bindings()));
            return { target, input };
        }
        return { target, input: await measureQueueInput(core.invoke, bindings()) };
    }
    if (args.includes('--input-stages') && platform === 'android') {
        const { measureInput } = await import('./input.mjs');
        const { traceInput } = await import('./input-stages.mjs');
        const input = await traceInput(core.invoke, await globalThis.__crossbind_port, invoke => measureInput(invoke, bindings()));
        return { target, input };
    }
    if (args.includes('--draw-input') || args.includes('--draw-control')) {
        const { measureDrawInput } = await import('./input.mjs');
        return { target, input: await measureDrawInput(core.invoke, bindings(), !args.includes('--draw-control')) };
    }
    if (args.includes('--flow-input') || args.includes('--window-input')) {
        const { measureFlowInput } = await import('./input.mjs');
        return { target, input: await measureFlowInput(core.invoke, bindings(), args.includes('--window-input')) };
    }
    if (args.includes('--visible-input') || args.includes('--frame-input')) {
        const { measureInput } = await import('./input.mjs');
        return { target, input: await measureInput(core.invoke, bindings(), args.includes('--frame-input')) };
    }
    if (args.includes('--interleave')) {
        const { interleave } = await import('./interleave.mjs');
        return { target, interleave: await interleave(bindings()) };
    }
    if (args.includes('--contention')) {
        const { contention } = await import('./contention.mjs');
        return { target, contention: await contention(bindings()) };
    }
    if (args.includes('--pressure') || args.includes('--callback-windows')) {
        const { pagePressure } = await import('./pressure.mjs');
        return { target, pressure: await pagePressure(bindings(), args.includes('--callback-windows')) };
    }
    if (args.includes('--callbacks')) {
        const { pageCallbacks } = await import('./callbacks.mjs');
        return { target, callbacks: await pageCallbacks(bindings()) };
    }
    if (args.includes('--fields') || new URLSearchParams(location.search).has('fields')) {
        const { syncFields, remoteFields } = await import('./fields.mjs');
        await initNative({ useWorker: worker });
        const { BenchRect } = bindings();
        const fields = inApp || worker ? await remoteFields(BenchRect) : syncFields(BenchRect, () => performance.now(), true);
        return { target, fields };
    }
    const delivery = args.find(arg => arg.startsWith('--delivery='));
    if (delivery) {
        const { measureDelivery, pairedDelivery } = await import('./delivery.mjs');
        if (delivery === '--delivery=paired' || delivery === '--delivery=sustained') {
            const rounds = delivery === '--delivery=paired' ? 48 : 256;
            return { target, initMs, paired: await pairedDelivery(core, rounds) };
        }
        return { target, initMs, delivery: await measureDelivery(core, delivery.slice('--delivery='.length)) };
    }
    const pcm = args.find(arg => profiles.includes(arg));
    if (pcm) {
        const { audioGroups, checkParts, orders, wasmOrders } = await import('./audio-groups.mjs');
        const { checkDelivery } = await import('./delivery.mjs');
        await checkParts(core.runNativeBatch);
        const routes = await checkDelivery(core);
        const measure = async options => {
            const start = performance.now();
            const audio = await audioGroups(core.runNative, core.runNativeBatch, options);
            return { target, initMs, routes, orders: options?.wasm ? wasmOrders : orders, audio, audioMs: performance.now() - start };
        };
        if (pcm === '--pcm') return measure();
        const start = performance.now();
        if (pcm === '--pcm-wasm') {
            const { withLocalWasm } = await import('./local.mjs');
            const { withPcmWasm } = await import('./pcm-wasm.mjs');
            return withLocalWasm((module, timings) => withPcmWasm(module, async wasm => {
                const wasmInitMs = performance.now() - start;
                return { ...await measure({ wasm }), mode: 'wasm', wasmInitMs, timings };
            }));
        }
        const { default: PcmWorker } = await import('./pcm-worker.mjs?worker&inline');
        const { withPcmWorker } = await import('./pcm-client.mjs');
        const mode = pcm.slice('--pcm-'.length);
        return withPcmWorker(new PcmWorker(), mode, async render => {
            const workerInitMs = performance.now() - start;
            return { ...await measure({ render }), mode, workerInitMs };
        });
    }
    if (args.includes('--output') || new URLSearchParams(location.search).has('output')) {
        const { checkOutput } = await import('./output.mjs');
        const module = await initNative({ useWorker: worker });
        return { target, output: await checkOutput(module, inApp || worker) };
    }
    if (args.includes('--frames')) {
        const { frameTrace, preloadFrames } = await import('./frame-trace.mjs');
        // Repeat the same trace after the smaller blocks to expose stalls
        // that only occur after sustained WebView traffic.
        let warmup;
        const preset = args.find(arg => arg.startsWith('--preload='));
        if (preset) {
            warmup = await preloadFrames(bindings(), core.invoke, preset.slice('--preload='.length));
        } else if (args.includes('--buffers')) {
            const { buffers } = await import('./buffers.mjs');
            warmup = await buffers(bindings(), core.invoke, [16384, 1048576, 4194304]);
        }
        return { target, initMs, warmup, frames: await frameTrace(bindings(), core.invoke) };
    }
    if (args.includes('--buffers')) {
        const { buffers } = await import('./buffers.mjs');
        return { target, initMs, buffers: await buffers(bindings(), core.invoke) };
    }
    if (args.includes('--latency')) {
        const { latency, clientLatency } = await import('./latency.mjs');
        return { target, initMs, latency: await latency(bindings(), core.invoke), client: await clientLatency() };
    }
    const report = await run(target, async () => {
        if (initMs === undefined) await initNative({ useWorker: worker });
        return bindings();
    }, { remote: inApp || worker, minBatchMs: 5 });
    if (initMs !== undefined) report.initMs = initMs;
    if (mobile || new URLSearchParams(location.search).has('sweep') ||
        args.includes('--sweep')) {
        report.sweep = await sweep(bindings());
    }
    if (inApp) {
        console.log('BINDING_STAGE proxy completed', document.visibilityState);
        const { routes } = await import('./routes.mjs');
        const { localWasm } = await import('./local.mjs');
        report.local = await localWasm();
        console.log('BINDING_STAGE local completed', JSON.stringify(report.local));
        report.routes = await routes(bindings());
        const { checkOutput } = await import('./output.mjs');
        report.output = await checkOutput(await initNative({ useWorker: false }), true);
    }
    return report;
}
