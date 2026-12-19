import { invoke } from '@crossbind/core-app-page';
import { list, screen, Stack, Text } from '@crossbind/extension-native-ui/page';
import { virtualList } from '../../virtual-list.js';

const inspect = action => invoke('a11yprobe.desktop', { action });

const now = () => performance.now();
const modes = ['web', 'inline', 'screen'];

async function compare(mode, short) {
    // The correctness-only path can run while macOS suspends WebKit frames.
    // Never include these timer-driven samples in a performance result.
    const frame = () => new Promise(resolve => {
        if (short && document.hidden) setTimeout(resolve, 40);
        else requestAnimationFrame(resolve);
    });
    const items = Array.from({ length: 10000 }, (_, i) => ({ id: String(i), title: 'Record ' + i }));
    const host = document.createElement('div');
    host.style.cssText = 'position:fixed;inset:80px 0 0;overflow:auto;background:white;color:black;line-height:28px';
    const config = { label: 'Bench rows', items };
    let rows, release;
    const samples = [];
    const deadline = now() + 5000;
    while ((!short && document.hidden) || (await inspect('')).tables) {
        if (now() > deadline) throw Error('List setup blocked ' + mode + ' ' + document.visibilityState);
        await new Promise(resolve => setTimeout(resolve, 25));
    }
    await inspect('listStart');
    let stopped = false;
    try {
        const start = now();
        if (mode !== 'screen') document.body.append(host);
        if (mode === 'web') {
            release = virtualList(host, items.length, 28, (node, i) => { node.textContent = items[i].title; },
                { backgroundCheck: short });
        } else if (mode === 'inline') {
            rows = await list.mount(host, config);
            release = rows.dispose;
        } else {
            const view = await screen.mount({
                title: 'Records', content: Stack({ children: [Text({ children: 'Directory', height: 32 })] }),
                list: config,
            });
            rows = view.list;
            release = view.dispose;
        }
        await frame();
        await frame();
        const mounted = now() - start;
        if (rows && (await inspect('')).tables !== 1) throw Error('Missing native list');
        for (let i = 0; i < (short ? 3 : 24); ++i) {
            const target = (i * 3593 + 101) % 9700 + 100;
            const before = now();
            if (rows) await rows.scrollTo(target);
            else host.scrollTop = target * 28;
            const jump = now() - before;
            await frame();
            await frame();
            const began = now();
            const pending = [];
            for (let j = target; j < target + 8; ++j) {
                items[j].title = 'Edit ' + i + ' row ' + j;
                if (rows) pending.push(rows.applyChange(items, { type: 'update', index: j }));
                else host.querySelector('[data-index="' + j + '"]').textContent = items[j].title;
            }
            await Promise.all(pending);
            const reply = now() - began;
            let labels, draw;
            if (rows) {
                ({ labels, draw } = await inspect('listDraw'));
            } else {
                const begin = now();
                const first = host.querySelector('[data-index="' + target + '"]');
                if (Math.abs(first.getBoundingClientRect().top - host.getBoundingClientRect().top) > 1)
                    throw Error('Wrong DOM offset');
                draw = now() - begin;
                labels = items.slice(target, target + 8).map(item =>
                    host.querySelector('[data-index="' + item.id + '"]').textContent);
            }
            const observed = now() - began;
            if (labels.length !== 8 || labels.some((label, j) => label !== items[target + j].title))
                throw Error('Wrong ' + mode + ' rows ' + target + ' ' + JSON.stringify(labels));
            await frame();
            if (!short && document.hidden) throw Error('Background page');
            samples.push({ target, jump, reply, draw, observed, frame: now() - before });
        }
        const timer = await inspect('listStop');
        stopped = true;
        if (!timer.ticks || !(timer.maxGap > 0)) throw Error('Missing UI timer');
        return { mode, mounted, samples, timer };
    } finally {
        release?.();
        host.remove();
        if (!stopped) await inspect('listStop');
        await frame();
        await frame();
    }
}

export async function checkLists(short, orders = []) {
    // A full permutation can also run in a fresh process. Keep all three
    // modes and all jumps together so a retry never selects one winner.
    if (orders.length && (short || orders.length !== 1 || !/^--list-order=[0-5]$/.test(orders[0])))
        throw Error('Use one --list-order=0..5 without --short');
    const first = orders.length ? Number(orders[0].at(-1)) : 0;
    const end = short || orders.length ? first + 1 : 6;
    for (let i = first; i < end; i++) {
        const order = modes.slice(i % 3).concat(modes.slice(0, i % 3));
        if (i >= 3) order.reverse();
        for (const mode of order) {
            const result = await compare(mode, short);
            console.log('DESKTOP_LIST ' + JSON.stringify({ i, short, ...result }));
        }
    }
}
