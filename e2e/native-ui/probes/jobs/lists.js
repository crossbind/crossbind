import { createNativeJobQueue, device, invoke, runNative, snapshotNativeInput } from '@crossbind/core-app-page';
import { list } from '@crossbind/extension-native-ui/page';
import { virtualList } from '../../virtual-list.js';
import { checkPagedMotion } from './paged-motion.js';
import { checkPressure, pressureCase, pressureWorkload, queueCase, snapshotCase } from './pressure.js';
import { timingCase, timingMode, traceJobs } from './timing.js';

const paged = import.meta.env.VITE_PROFILE_LIST_PAGED === '1';
const rich = paged || import.meta.env.VITE_PROFILE_LIST_RICH === '1';
const seconds = paged ? 4 : rich ? 2 : 1;
const row = index => ({
    id: 'record-' + index, title: 'Record ' + (index + 1),
    ...(rich && { preview: 'Message ' + (index + 1), unread: index % 9 + 1 }),
    ...(paged && { image: '/tiles/' + index % 448 + '.png' }),
});
const items = { length: 10000, at: row };
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const frame = () => new Promise(resolve => requestAnimationFrame(resolve));
const record = text => invoke('jobprobe.record', { text });
const job = 'jobprobe.bytes';
const height = 58;
const resources = options => invoke('jobprobe.resources', options);
let avatar, renderItem;

function bind(node, index) {
    const item = row(index);
    if (!rich) {
        node.textContent = item.title;
        return;
    }
    if (!node.firstChild) {
        node.style.cssText += ';display:flex;align-items:center;gap:10px;padding:0 16px';
        const image = new Image(48, 48);
        if (!paged) image.src = avatar;
        image.style.borderRadius = '50%';
        const column = document.createElement('div');
        column.style.flex = '1';
        const preview = document.createElement('div');
        preview.style.cssText = 'font-size:15px;color:#686868';
        column.append(document.createElement('strong'), preview);
        const badge = document.createElement('span');
        badge.style.cssText = 'background:#007aff;color:white;border-radius:11px;font:12px/22px system-ui;text-align:center;width:22px';
        node.append(image, column, badge);
    }
    if (paged) node.firstChild.src = item.image;
    node.children[1].firstChild.textContent = item.title;
    node.children[1].lastChild.textContent = item.preview;
    node.lastChild.textContent = item.unread;
}

async function mount(kind, onSelect) {
    window.scrollTo(0, 0);
    if (kind === 'web') {
        const release = virtualList(document.scrollingElement, items.length, height, bind);
        const content = document.body.lastElementChild;
        if (!rich) content.style.lineHeight = height + 'px';
        content.style.background = 'white';
        return { content, release };
    }
    const slot = document.createElement('div');
    slot.style.height = '100dvh';
    document.body.append(slot);
    const table = await list.mount(slot, { label: 'Profile records', items, renderItem, onSelect });
    return { release() { table.dispose(); slot.remove(); } };
}

async function workload(input, rate, start) {
    const pending = [];
    for (let i = 0; i < rate * seconds; i++) {
        await sleep(Math.max(0, start + 150 + i * 1000 / rate - performance.now()));
        const at = performance.now();
        pending.push(runNative(job, input).then(value => {
            if (value !== input.length * 17) return 'incorrect byte sum';
            return [at - start, performance.now() - at];
        }, error => 'rejected ' + String(error).slice(0, 160)));
    }
    return Promise.all(pending);
}

async function recordTiming(label, rows) {
    for (let i = 0; i < rows.length; i += 5) {
        const part = rows.slice(i, i + 5).map(([id, mode, ...ms]) =>
            [id, mode, ...ms.map(value => Math.round(value * 1000))]);
        await record(label + ' ' + JSON.stringify(part));
    }
}

async function measure(index, kind, rate, input, trial, timing) {
    const opening = paged && device.platform === 'android' ? {} : null;
    const metrics = rich ? { baseline: await resources(opening ? { observeList: true } : undefined) } : undefined;
    const mounted = performance.now();
    const pending = mount(kind);
    if (opening) opening.setupMs = performance.now() - mounted;
    const view = await pending;
    if (opening) opening.mountMs = performance.now() - mounted;
    let recording = false;
    try {
        if (paged) {
            const until = mounted + 5000;
            do {
                await frame();
                if (opening) opening.firstFrameMs ??= performance.now() - mounted;
                if (performance.now() > until) throw new Error('List images did not load');
            } while (view.content
                ? [...view.content.children].some(node => !node.firstChild.complete || !node.firstChild.naturalWidth)
                : !(await invoke('jobprobe.imagesReady')));
            metrics.readyMs = performance.now() - mounted;
        }
        await sleep(250);
        const before = await invoke('jobprobe.sample');
        if (before.used || !before.active) throw new Error('Invalid list baseline');
        if (rich) {
            if (view.content) {
                const images = [...view.content.querySelectorAll('img')];
                for (let attempt = 0; attempt < 40 && images.some(image => !image.complete); attempt++) await sleep(50);
                if (!images.length || images.some(image => !image.naturalWidth)) throw new Error('Missing web row image');
            }
            metrics.before = await resources();
            if (opening) {
                const { layoutMs, picturesMs } = metrics.before;
                await record('opening ' + JSON.stringify({ index, ...opening, layoutMs, picturesMs, readyMs: metrics.readyMs }));
            }
            metrics.start = Date.now();
        }
        const screen = await invoke('jobprobe.startFrames', { scroll: kind, reverse: rich, paged });
        recording = true;
        const run = trial?.concurrency ? createNativeJobQueue({
            concurrency: trial.concurrency, maxPending: trial.burst, maxPendingBytes: trial.burst * input.length,
        }).run : runNative;
        let current = input;
        function submit(index) {
            if (timing) {
                const mode = timingMode(trial, index);
                return timing.measure(index, mode, () => {
                    if (index % trial.burst === 0) current = mode === 'snapshot' ? snapshotNativeInput(input) : input;
                    return run(mode === 'control' ? job : 'jobprobe.timed', current);
                });
            }
            // Include one fresh snapshot per burst in the measured work.
            if (trial.snapshot && index % trial.burst === 0) current = snapshotNativeInput(input);
            return run(job, current);
        }
        const start = performance.now();
        const jobs = trial ? pressureWorkload(trial, rate * seconds, rate, submit,
            input.length * 17, () => performance.now() - start, sleep) : workload(input, rate, start);
        const page = [];
        let uncovered = 0;
        while (performance.now() - start < seconds * 1000 + 450) {
            await frame();
            const y = window.scrollY;
            const sample = [performance.now() - start, y];
            page.push(sample);
            if (view.content) {
                const first = Number(view.content.firstElementChild.dataset.index);
                const last = Number(view.content.lastElementChild.dataset.index);
                if (first * height > y + 1 || (last + 1) * height < y + innerHeight - 1) uncovered++;
                if (paged) {
                    let missing = 0;
                    const end = Math.ceil((y + innerHeight) / height);
                    for (let i = Math.floor(y / height); i < end; ++i) {
                        const node = view.content.children[i - first];
                        if (!node || Number(node.dataset.index) !== i || !node.firstChild.complete || !node.firstChild.naturalWidth) missing++;
                    }
                    sample.push(missing);
                }
            }
        }
        const { scrollCpuMs, ...trace } = await invoke('jobprobe.endFrames');
        recording = false;
        const tasks = await jobs;
        if (rich) {
            metrics.end = Date.now();
            metrics.after = await resources();
            if (device.platform === 'android') {
                metrics.scrollCpuMs = scrollCpuMs;
                metrics.before.rss = before.rss;
                Object.assign(metrics.after, await invoke('jobprobe.sample'));
            }
            await record('metrics ' + JSON.stringify(metrics));
        }
        const after = await invoke('jobprobe.sample');
        const failed = tasks.findIndex(value => !Array.isArray(value));
        if (failed >= 0) throw new Error('Invalid list workload at job ' + failed + ' (' + tasks[failed] + ')');
        if (!after.active || after.used) throw new Error('Invalid list workload state ' + JSON.stringify(after));
        // Keep Android records below the logger's 1 KiB line limit.
        const android = device.platform === 'android';
        for (const [key, values] of Object.entries(trace)) {
            const step = android ? 80 : paged ? 180 : values.length;
            for (let i = 0; i < values.length; i += step) {
                const part = values.slice(i, i + step).map(v => v == null ? null : Math.round(v * 100) / 100);
                await record('axis ' + JSON.stringify({ index, kind, rate, key, values: part }));
            }
        }
        if (rich) {
            const step = android ? 60 : 160;
            for (let i = 0; i < page.length; i += step)
                await record('page ' + JSON.stringify(page.slice(i, i + step).map(pair => pair.map(Math.round))));
        }
        if (trial) {
            // Retain rejected attempts and the original deadlines as well as service time.
            for (let i = 0; i < tasks.length; i += 6) {
                const attempts = tasks.slice(i, i + 6).map(([due, sent, done, depth, status]) =>
                    [Math.round(due * 100), Math.round(sent * 100), Math.round(done * 100), depth, status]);
                await record('attempts ' + JSON.stringify(attempts));
            }
            // Keep successful spans even when another submission was refused.
            if (timing) await recordTiming('stages', timing.rows.filter(Boolean));
            await record('pressure ' + JSON.stringify(checkPressure(trial, tasks)));
        } else if (android) {
            for (let i = 0; i < tasks.length; i += 40)
                await record('tasks ' + JSON.stringify(tasks.slice(i, i + 40).map(pair => pair.map(v => Math.round(v * 100) / 100))));
        }
        await record('list ' + JSON.stringify({ index, kind, rate, screen, page: rich ? undefined : page, tasks: android ? undefined : tasks, uncovered }));
        if (paged) checkPagedMotion(trace, kind);
        const target = paged ? 175 * height : 1740;
        if (Math.abs(trace.offsets.at(-1) - target) > 1 || (view.content && Math.abs(window.scrollY - target) > 1))
            throw new Error('Wrong list distance');
    } finally {
        view.release();
        if (recording) await invoke('jobprobe.endFrames');
        await frame();
    }
}

async function interactive() {
    const web = await mount('web');
    const button = document.createElement('button');
    button.style.cssText = 'position:fixed;bottom:12%;background:#fff';
    button.textContent = device.platform === 'android' ? 'Show Android list' : 'Show UIKit list';
    document.body.append(button);
    button.onclick = async () => {
        button.remove();
        web.release();
        await frame();
        const table = await mount('table', (id, index) => {
            table.release();
            const result = document.createElement('p');
            result.style.marginTop = '25vh';
            result.textContent = 'Selected ' + row(index).title;
            document.body.append(result);
        });
    };
}

// Each case occurs once in every position and follows every other case once.
export async function profileLists(image, renderChat) {
    avatar = image;
    renderItem = rich ? renderChat : undefined;
    const android = device.platform === 'android';
    if (android && !paged) throw new Error('Android list profiling requires VITE_PROFILE_LIST_PAGED=1');
    const experiment = import.meta.env.VITE_PROFILE_LIST_PRESSURE;
    const trials = {
        '1': ['android-pressure-v1', pressureCase],
        burst: ['android-burst-v1', index => pressureCase(index, true)],
        queue: ['android-queue-v1', queueCase],
        snapshot: ['android-snapshot-v1', snapshotCase],
        timing: ['android-timing-v3', timingCase],
    };
    const pressure = Object.hasOwn(trials, experiment);
    if (pressure && !android) throw new Error('List pressure profiling requires Android');
    const key = pressure ? trials[experiment][0] : android ? 'android-paged-v1'
        : paged ? 'job-paged-lists-v1' : rich ? 'job-rich-lists-v1' : 'job-lists-v1';
    const index = Number(localStorage.getItem(key) || 0);
    const cases = [['web', 0], ['table', 0], ['web', 30], ['table', 30]];
    // Isolate rich-list memory by taking only one case per fresh launch.
    const offsets = [0, 1, 3, 2];
    const order = pressure ? [3] : android ? [[1, 3, 3, 1][index % 4]]
        : rich ? [(offsets[index % 4] + Math.floor(index / 4)) % 4] : offsets.map(i => (i + index) % 4);
    try {
        await record('begin ' + index);
        for (const element of document.body.children) element.hidden = true;
        const input = new Uint8Array(8 * 1024 * 1024).fill(17);
        await runNative(job, new Uint8Array(4096));
        for (let attempt = 0; !(await invoke('jobprobe.sample')).active; attempt++) {
            if (attempt >= 100) throw new Error('Page did not become active');
            await sleep(50);
        }
        const trial = pressure ? trials[experiment][1](index) : undefined;
        if (experiment === 'timing') {
            const timing = traceJobs(globalThis.__crossbind_page_api ?? globalThis.Crossbind, () => performance.now(),
                await globalThis.__crossbind_port);
            try {
                // Exercise inline, attached and immediate frames before the fixed-size trials.
                const sizes = [4096, 16384, 1048576, 1048576];
                await Promise.all(sizes.map(async (size, i) => {
                    const bytes = new Uint8Array(size).fill(i + 1);
                    const sum = await timing.measure(i, 'copy', () => runNative('jobprobe.timed', bytes));
                    if (sum !== size * (i + 1)) throw new Error('Incorrect mixed-size result');
                }));
                await record('sizes ' + JSON.stringify(sizes));
                await recordTiming('mixed', timing.rows);
                timing.rows.length = 0;
                // Warm both paths. Single calls never overlap and include input preparation.
                for (const name of [job, 'jobprobe.timed']) await runNative(name, input);
                for (let i = 0; i < 12; ++i) {
                    const mode = timingMode({ ...trial, burst: 1 }, i);
                    const result = await timing.measure(i, mode, () => runNative(mode === 'control' ? job : 'jobprobe.timed',
                        mode === 'snapshot' ? snapshotNativeInput(input) : input));
                    if (result !== input.length * 17) throw new Error('Incorrect timed result');
                }
                await recordTiming('single', timing.rows);
                timing.rows.length = 0;
                for (const i of order) await measure(index, ...cases[i], input, trial, timing);
            } finally {
                timing.restore();
            }
        } else {
            for (const i of order) await measure(index, ...cases[i], input, trial);
        }
        await interactive();
        localStorage.setItem(key, String(index + 1));
        const mode = pressure ? 'pressure' : paged ? 'paged' : rich ? 'rich' : 'lists';
        await record('result ' + JSON.stringify({ index, mode, order }));
    } catch (error) {
        // The normal status element is hidden while the benchmark owns the page.
        const message = document.createElement('p');
        message.textContent = 'List profile failed: ' + String(error);
        document.body.append(message);
        await record('error ' + String(error));
        throw error;
    }
}
