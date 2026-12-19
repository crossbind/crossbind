import { invoke } from '@crossbind/core-app-page';
import { list } from '@crossbind/extension-native-ui/page';
import { virtualList } from '../../virtual-list.js';

const inspect = action => invoke('a11yprobe.desktop', { action });
const count = 8;
const iterations = 24;
const modes = ['serialFull', 'parallelFull', 'serialPatch', 'batch', 'singleFull', 'singlePatch'];

export async function checkMobileUpdates(avatar) {
    const el = document.createElement('div');
    el.style.cssText = 'position:fixed;left:20px;right:20px;top:50px;height:340px';
    document.body.append(el);
    const frame = () => new Promise(resolve => requestAnimationFrame(resolve));
    const host = globalThis.__crossbind_page_api ?? globalThis.Crossbind;
    const original = host.app;
    let calls = 0, id;
    host.app = (name, opts, transport) => {
        if (name === 'native-ui.mount' && opts.label === 'Bench rows') id = opts.id;
        if (name === 'native-ui.update' && opts.id === id) calls++;
        return original(name, opts, transport);
    };
    try {
        for (const rich of [false, true]) {
            const items = Array.from({ length: 32 }, (_, i) => ({ id: String(i), title: 'Initial ' + i, subtitle: 'Detail ' + i }));
            const renderItem = rich ? item => ({ type: 'row', children: [
                ...item.hideImage ? [] : [{ type: 'image', src: avatar, radius: 12 }],
                { type: 'text', text: item.title },
            ] }) : undefined;
            const handle = await list.mount(el, { label: 'Bench rows', items, renderItem });
            try {
                await frame();
                await frame();
                async function verifyRows() {
                    const rows = items.slice(0, 3).map(({ title, subtitle, hideImage }) =>
                        rich ? { title, image: !hideImage } : { title, subtitle: subtitle ?? '' });
                    const deadline = performance.now() + 3000;
                    while (true) {
                        try {
                            return await invoke('a11yprobe.check', { rows });
                        } catch (error) {
                            if (performance.now() > deadline) throw error;
                            await frame();
                        }
                    }
                }
                await verifyRows();
                calls = 0;
                for (let i = 0; i < count; ++i) items[i].title = 'Updated ' + i;
                delete items[1].subtitle;
                const edit = (_, index) => handle.applyChange(items, { type: 'update', index });
                await Promise.all(items.slice(0, count).map(edit));
                await Promise.all(items.slice(0, count).map(edit));
                if (calls !== 1) throw Error('Unexpected update count ' + calls);
                await frame();
                await verifyRows();
                if (rich) {
                    for (const hide of [true, false]) {
                        items[0].hideImage = hide;
                        await edit(null, 0);
                        await verifyRows();
                    }
                } else {
                    const rows = [{ index: 0, id: '0', title: 'Invalid' }, { index: 1, id: 'wrong', title: 'Invalid' }];
                    const accepted = await invoke('native-ui.update', { type: 'list', id, action: 'rows', revision: 0, rows })
                        .then(() => true, () => false);
                    if (accepted) throw Error('Stale batch accepted');
                    await verifyRows();
                }
            } finally {
                handle.dispose();
            }
        }
    } finally {
        host.app = original;
        el.remove();
    }
}

// DOM-only comparison in the same WKWebView. A geometry read forces layout.
// Neither this read nor displayIfNeeded on AppKit waits for a physical frame.
function webRows(el, items) {
    el.style.overflow = 'auto';
    el.style.whiteSpace = 'pre';
    const cells = [];
    const release = virtualList(el, items.length, 28, (node, index) => {
        node.textContent = items[index].title + '   ' + items[index].subtitle;
        cells[index] = node;
    });
    try {
        const samples = [];
        const steps = iterations * 10;
        for (let round = 0; round <= 12; ++round) {
            const start = performance.now();
            for (let j = 0; j < steps; ++j) {
                for (let i = 0; i < count; ++i)
                    cells[i].textContent = 'Updated ' + (80000 + j * count + i) + '   ' + items[i].subtitle;
                if (cells[count - 1].getBoundingClientRect().height !== 28) throw Error('Missing DOM row');
            }
            const total = (performance.now() - start) / steps;
            for (let i = 0; i < count; ++i) {
                const expected = 'Updated ' + (80000 + (steps - 1) * count + i) + '   Detail ' + i;
                if (cells[i].textContent !== expected) throw Error('Wrong DOM cell');
            }
            if (round) samples.push(total);
        }
        return samples;
    } finally {
        release();
    }
}

export async function checkUpdates() {
    const el = document.createElement('div');
    el.style.cssText = 'position:fixed;left:32px;right:32px;top:48px;height:310px';
    document.body.append(el);
    const items = Array.from({ length: 32 }, (_, i) => ({ id: String(i), title: 'Initial ' + i, subtitle: 'Detail ' + i }));
    const host = globalThis.__crossbind_page_api ?? globalThis.Crossbind;
    const original = host.app;
    let id, handle, messages;
    host.app = (name, options, transport) => {
        if (name === 'native-ui.mount' && options.label === 'Bench rows') id = options.id;
        if (name === 'native-ui.update' && options.id === id) messages?.push(options);
        return original(name, options, transport);
    };
    function verify({ labels, selected }) {
        if (selected !== 1 || labels.length !== count || labels.some((label, i) =>
            label !== items[i].title + (items[i].subtitle ? '   ' + items[i].subtitle : '')))
            throw Error('AppKit mismatch ' + JSON.stringify({ labels, selected }));
    }
    let serial = 10000;
    async function run(mode) {
        let reply = 0, draw = 0, nativeDraw = 0;
        const width = mode.startsWith('single') ? 1 : count;
        messages = [];
        for (let j = 0; j < iterations; ++j) {
            const start = performance.now();
            const pending = [];
            for (let index = 0; index < width; ++index) {
                items[index] = { ...items[index], title: 'Updated ' + serial++ };
                const promise = mode.endsWith('Full')
                    ? invoke('native-ui.update', { type: 'list', id, action: 'row', index, revision: 0, rows: [items[index]] })
                    : handle.applyChange(items, { type: 'update', index });
                if (mode.startsWith('serial')) await promise;
                else pending.push(promise);
            }
            if (pending.length) await Promise.all(pending);
            const received = performance.now();
            const state = await inspect('drawRows');
            const end = performance.now();
            verify(state);
            reply += received - start;
            draw += end - received;
            nativeDraw += state.draw;
        }
        const calls = messages.length / iterations;
        if (calls !== (mode === 'batch' ? 1 : width)) throw Error('Unexpected calls in ' + mode);
        const bytes = messages.reduce((n, message) => n + JSON.stringify(message).length, 0) / iterations;
        messages = undefined;
        return { mode, calls, bytes, reply: reply / iterations, draw: draw / iterations,
            nativeDraw: nativeDraw / iterations, total: (reply + draw) / iterations };
    }
    try {
        handle = await list.mount(el, { label: 'Bench rows', items });
        await inspect('select');
        verify(await inspect('drawRows'));
        const patch = { index: 0, id: '0', title: 'Must not appear' };
        for (const [revision, rows] of [[0, [patch, { ...patch, index: 1, id: 'wrong' }]],
            [0, [patch, patch]], [1, [patch]], [0, [{ ...patch, index: 0.5 }]], [0, []], [0, Array(451).fill(patch)]]) {
            const ok = await invoke('native-ui.update', { type: 'list', id, action: 'rows', revision, rows })
                .then(() => true, () => false);
            if (ok) throw Error('Invalid patch accepted');
            verify(await inspect('drawRows'));
        }
        const samples = [];
        for (let round = 0; round <= 12; ++round) {
            for (let i = 0; i < modes.length; ++i) {
                const sample = await run(modes[(round + i) % modes.length]);
                if (round) samples.push(sample);
            }
        }
        // The page clock rounds individual replies. Time a sequential block
        // with one read at each end, and inspect the table outside the timer.
        const single = [];
        const paths = ['full', 'sparse', 'public'];
        const repeat = 128;
        for (let round = 0; round <= 18; ++round) {
            for (let i = 0; i < paths.length; ++i) {
                const path = paths[(round + i) % paths.length];
                const start = performance.now();
                for (let j = 0; j < repeat; ++j) {
                    const title = 'Updated ' + serial++;
                    items[0] = { ...items[0], title };
                    if (path === 'public') await handle.applyChange(items, { type: 'update', index: 0 });
                    else if (path === 'sparse') await invoke('native-ui.update', {
                        id, type: 'list', action: 'rows', revision: 0, rows: [{ index: 0, id: '0', title }],
                    });
                    else await invoke('native-ui.update', {
                        id, type: 'list', action: 'row', revision: 0, index: 0, rows: [items[0]],
                    });
                }
                const elapsed = performance.now() - start;
                verify(await inspect('drawRows'));
                if (round) single.push({ path, repeat, elapsed });
            }
        }
        const native = [];
        for (let i = 0; i <= 12; ++i) {
            const sample = await inspect('nativeRows');
            if (i) native.push(sample);
        }
        // Sync the local snapshot after the direct native control.
        for (let i = 0; i < count; ++i) items[i].title = 'Final ' + i;
        delete items[0].subtitle;
        await Promise.all(items.slice(0, count).map((_, index) => handle.applyChange(items, { type: 'update', index })));
        verify(await inspect('drawRows'));
        handle.dispose();
        handle = undefined;
        items[0].subtitle = 'Detail 0';
        const web = webRows(el, items);
        return { count, iterations, samples, native, web, single };
    } finally {
        host.app = original;
        handle?.dispose();
        el.remove();
    }
}
