import assert from 'node:assert/strict';
import { test } from 'node:test';
import { webkit } from '@playwright/test';
import { virtualList } from './virtual-list.js';

test('virtual list only binds entering rows on reversal, jumps and window shrink', async t => {
    const browser = await webkit.launch({ executablePath: process.env.WEBKIT_EXECUTABLE });
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent('<section style="height:200px;overflow:auto"></section>');
    await page.addScriptTag({ content: 'window.mountList = ' + virtualList.toString() });
    const runs = await page.evaluate(async () => {
        // Slow steps keep this test focused on reuse at a fixed pool size.
        const frame = window.requestAnimationFrame.bind(window);
        let time = performance.now();
        window.requestAnimationFrame = callback => frame(() => callback(time += 100));
        const view = document.querySelector('section');
        const calls = [];
        const release = window.mountList(view, 100, 50, (node, index) => {
            calls.push(index);
            node.textContent = String(index);
        });
        const runs = [];
        for (const row of [0, 5, 8, 6, 96, 95, 96, 0]) {
            view.scrollTop = row * 50;
            view.dispatchEvent(new Event('scroll'));
            await new Promise(resolve => requestAnimationFrame(resolve));
            runs.push({ bound: calls.splice(0), rows: Array.from(view.firstChild.children, node => Number(node.textContent)) });
        }
        release();
        return runs;
    });
    let previous = [];
    for (const [i, first] of [0, 1, 4, 2, 92, 91, 92, 0].entries()) {
        const rows = Array.from({ length: Math.min(13, 100 - first) }, (_, j) => first + j);
        assert.deepEqual(runs[i].rows, rows);
        assert.deepEqual(runs[i].bound, rows.filter(index => !previous.includes(index)));
        previous = rows;
    }
});

test('fast scrolling covers a delayed frame and an abrupt reversal, then releases extra rows', async t => {
    const browser = await webkit.launch({ executablePath: process.env.WEBKIT_EXECUTABLE });
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent('<section style="height:874px;overflow:auto"></section>');
    await page.addScriptTag({ content: 'window.mountList = ' + virtualList.toString() });
    const result = await page.evaluate(async () => {
        const view = document.querySelector('section');
        let paint;
        window.requestAnimationFrame = callback => { paint = callback; return 1; };
        const release = window.mountList(view, 10000, 58, () => {});
        const pool = view.firstChild;
        const start = performance.now() + 100;
        function move(time, y) {
            view.scrollTop = y;
            view.dispatchEvent(new Event('scroll'));
            paint(start + time);
        }
        function covered(y) {
            return Number(pool.firstChild.dataset.index) * 58 <= y
                && (Number(pool.lastChild.dataset.index) + 1) * 58 >= y + view.clientHeight;
        }
        // Replay observed offsets. Check the pool before painting the delayed frame.
        const initial = pool.childElementCount;
        move(0, 17647);
        move(16, 17306);
        move(33, 16965);
        move(49, 16624);
        const delayed = covered(15261);
        move(90, 15261);
        move(300, 22562);
        move(317, 22968);
        move(334, 23374);
        move(353, 23780);
        const reversal = covered(22758);
        const fast = pool.childElementCount;
        move(373, 22758);
        await new Promise(resolve => setTimeout(resolve, 180));
        paint(start + 553);
        const settled = pool.childElementCount;
        const visible = covered(22758);
        release();
        return { initial, delayed, reversal, fast, settled, visible };
    });
    assert.deepEqual(result, { initial: 49, delayed: true, reversal: true, fast: 81, settled: 49, visible: true });
});
