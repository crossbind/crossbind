import { invoke, runNative } from '@crossbind/core-app-page';

const record = text => invoke('jobprobe.record', { text });
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const frame = () => new Promise(resolve => requestAnimationFrame(resolve));
const MiB = 1024 * 1024;
const job = 'jobprobe.bytes';
// Preserve the old 60 Hz fixture's two loads even when WebKit changes cadence.
const rate = import.meta.env.VITE_PROFILE_JOB_INTERVAL === '2' ? 30 : 10;
const orders = [
    ['idle', 'copy', 'ready'], ['ready', 'copy', 'idle'], ['copy', 'idle', 'ready'],
    ['ready', 'idle', 'copy'], ['idle', 'ready', 'copy'], ['copy', 'ready', 'idle'],
];

function mount() {
    const panel = document.createElement('div');
    panel.style.cssText = 'position:fixed;inset:0;z-index:9999;background:#f2f2f7;padding:12vh 20px 8vh;display:flex;flex-direction:column;gap:16px';
    const button = document.createElement('button');
    button.style.cssText = 'height:52px;background:#154a8a;color:white;border-radius:12px';
    const bar = document.createElement('div');
    bar.style.cssText = 'width:30%;height:6px;background:#087d64;border-radius:3px';
    const list = document.createElement('div');
    list.style.cssText = 'overflow:auto;flex:1;min-height:0;overscroll-behavior:contain';
    for (let i = 1; i <= 120; i++) {
        const row = document.createElement('div');
        row.style.cssText = 'background:white;margin:4px 0;padding:14px;border-radius:8px';
        row.textContent = 'Record ' + i;
        list.append(row);
    }
    panel.append(button, bar, list);
    document.body.append(panel);
    return { button, bar, list };
}

function submit(mode, input) {
    if (mode === 'idle') return Promise.resolve(null);
    // The previous runNative implementation took the snapshot before invoke awaited the channel.
    if (mode === 'copy') return invoke(job + '.run', { input: new Uint8Array(input) });
    return runNative(job, input);
}

// Sample the page's own clock. A high-rate native display link need not imply high-rate rAF.
async function pagePeriod() {
    const deltas = [];
    let previous = await frame();
    for (let i = 0; i < 15; i++) {
        const current = await frame();
        deltas.push(current - previous);
        previous = current;
    }
    return deltas.sort((a, b) => a - b)[7];
}

async function clicks(button, origin, period) {
    for (let i = 0; i < rate; i++) {
        const due = origin + 100 + i * 1000 / rate + (i % 2 ? period / 2 : 0);
        await sleep(Math.max(0, due - performance.now()));
        button.click();
    }
}

async function measure(mode, input, ui, ios) {
    const { button, bar, list } = ui;
    const samples = [];
    const callbacks = [];
    const stamps = [];
    const results = [];
    const expected = mode === 'idle' ? null : input.length * 17;
    list.scrollTop = 0;
    button.textContent = 'Start';
    await sleep(180);
    const before = await invoke('jobprobe.sample');
    if (!before.active || before.used) throw new Error('Motion baseline ' + JSON.stringify(before));
    let origin;
    button.onclick = event => {
        if (event.isTrusted) return;
        const start = performance.now();
        const result = submit(mode, input);
        button.textContent = 'Update ' + (samples.length + 1);
        const sample = { at: start - origin, update: performance.now() - start };
        samples.push(sample);
        results.push(result.then(value => {
            sample.total = performance.now() - start;
            return value;
        }, () => NaN));
        requestAnimationFrame(() => {
            sample.first = performance.now() - start;
            requestAnimationFrame(() => { sample.second = performance.now() - start; });
        });
    };
    const screen = ios ? await invoke('jobprobe.startFrames') : undefined;
    let native;
    let period;
    try {
        period = await pagePeriod();
        origin = performance.now();
        const sending = clicks(button, origin, period);
        let elapsed = 0;
        while (elapsed < 1200) {
            const stamp = await frame();
            const now = performance.now();
            elapsed = now - origin;
            callbacks.push(now);
            stamps.push(stamp);
            list.scrollTop = elapsed * 0.72;
            bar.style.transform = 'translateX(' + (100 - 100 * Math.cos(elapsed * Math.PI / 600)) + '%)';
        }
        await sending;
    } finally {
        button.onclick = null;
        if (ios) native = await invoke('jobprobe.endFrames');
    }
    const values = await Promise.all(results);
    const after = await invoke('jobprobe.sample');
    if (values.length !== rate || values.some(value => value !== expected) || after.used || !after.active
        || list.scrollTop < 800 || samples.some(sample => !Number.isFinite(sample.second))
        || (ios && (!native.length || native.length >= 600))) throw new Error('Incomplete motion sample');
    const gaps = times => times.slice(1).map((time, i) => Math.round((time - times[i]) * 10) / 10);
    return { mode, rate, period, screen, samples, callbacks: gaps(callbacks), stamps: gaps(stamps), native: native?.map(ms => Math.round(ms * 10) / 10) };
}

// After the automatic runs, allow XCTest to exercise real WebView input routing.
function gestures({ button, list }, input) {
    list.scrollTop = 0;
    button.textContent = 'Test touch';
    async function check(label) {
        const pending = runNative(job, input);
        button.textContent = label + ' pending';
        await frame();
        await frame();
        button.textContent = await pending === input.length * 17 ? label + ' verified' : 'Failed';
    }
    button.onclick = event => {
        if (event.isTrusted) check('Tap');
    };
    list.addEventListener('pointerdown', event => {
        if (event.isTrusted) list.addEventListener('scroll', () => check('Scroll'), { once: true });
    });
}

export async function profileMotion(platform) {
    const key = 'job-motion-v2';
    const index = Number(localStorage.getItem(key) || 0);
    const size = (index % 2 ? 8 : 4) * MiB;
    const order = orders[Math.floor(index / 2) % orders.length];
    try {
        await record('begin ' + index);
        const ui = mount();
        const input = new Uint8Array(size).fill(17);
        await runNative(job, new Uint8Array(4096));
        // A cold launch can reach the page before iOS reports the first active scene.
        for (let attempt = 0; !(await invoke('jobprobe.sample')).active; attempt++) {
            if (attempt >= 100) throw new Error('Page did not become active');
            await sleep(50);
        }
        for (const mode of order) {
            const block = await measure(mode, input, ui, platform === 'ios');
            await record('motion ' + JSON.stringify({ index, size, ...block }));
        }
        gestures(ui, input);
        localStorage.setItem(key, String(index + 1));
        await record('result ' + JSON.stringify({ index, mode: 'motion', size, order, rate }));
    } catch (error) {
        await record('error ' + String(error));
        throw error;
    }
}
