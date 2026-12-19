import assert from 'node:assert/strict';
import { test } from 'node:test';
import { webkit } from '@playwright/test';
import { build } from 'vite';
import vue from '@vitejs/plugin-vue';
import { svelte } from '@sveltejs/vite-plugin-svelte';

test('each workspace builds with only its own framework and compiler', async () => {
    for (const [entry, plugins, framework] of [
        ['react.jsx', [], 'react'],
        ['vue.js', [vue()], 'vue'],
        ['svelte.js', [svelte()], 'svelte'],
    ]) {
        const result = await build({
            configFile: false,
            root: new URL('.', import.meta.url).pathname,
            logLevel: 'error',
            plugins,
            define: { 'process.env.NODE_ENV': '"production"' },
            build: { write: false, lib: { entry, formats: ['es'] } },
        });
        const runtimes = new Set();
        for (const chunk of result[0].output) {
            if (chunk.type !== 'chunk') continue;
            for (const id of Object.keys(chunk.modules)) {
                const match = id.replaceAll('\\', '/').match(/\/node_modules\/@?(react|vue|svelte)\//);
                if (match) runtimes.add(match[1]);
            }
        }
        assert.deepEqual([...runtimes], [framework]);
    }
});

test('template adapters share the incremental native renderer', async t => {
    const result = await build({
        configFile: false,
        root: new URL('.', import.meta.url).pathname,
        logLevel: 'error',
        define: { 'process.env.NODE_ENV': '"production"' },
        plugins: [vue(), svelte()],
        build: { write: false, lib: { entry: 'probes/adapters.js', name: 'demo', formats: ['iife'] } },
    });
    const browser = await webkit.launch({ executablePath: process.env.WEBKIT_EXECUTABLE });
    t.after(() => browser.close());
    for (const name of ['Vue', 'Svelte']) await t.test(name, async t => {
        const page = await browser.newPage();
        t.after(() => page.close());
        page.setDefaultTimeout(4000);
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        await page.setContent('<main></main>');
        await page.addScriptTag({ content: result[0].output[0].code });
        assert.deepEqual(errors, []);
        await page.evaluate(name => {
            const records = [], reports = [];
            globalThis.fixture = { records, reports, open };
            globalThis.__crossbind_device = { platform: 'macos' };
            globalThis.__crossbind_page_api = {
                takesMessages: true,
                app(method, options, transport) {
                    if (method.endsWith('.resize')) return;
                    records.push({ method, options, transport });
                    if (method.endsWith('.mount'))
                        return new Promise(resolve => transport.signal.addEventListener('abort', resolve));
                },
            };
            function open() {
                globalThis.fixture.view = globalThis.demo.probe(name, document.querySelector('main'), m => reports.push(m));
            }
            open();
        }, name);
        const wait = n => page.waitForFunction(n => globalThis.fixture.records.length >= n, n);
        const frames = () => page.evaluate(() => globalThis.fixture.records.map(r => r.options));
        await wait(1);
        const [initial] = await frames();
        assert.equal(initial.height, 240);
        assert.equal(await page.locator('main').innerText(), '');
        const children = frame => frame.tree.children[0].children;
        assert.equal(children(initial)[0].text, 'Initial');
        await page.evaluate(() => {
            const { view, records } = globalThis.fixture;
            view.change('Superseded', 'first');
            view.change('Current', 'second');
            records[0].transport.onMessage('ready');
        });
        await wait(2);
        const update = (await frames())[1];
        assert.equal(update.tree, undefined);
        assert.equal(update.base, initial.revision);
        assert.deepEqual(update.changes, [{ index: 3, type: 'text', text: 'Current' }]);

        // Wait for the template commit before delivering an event at the same revision.
        await page.evaluate(async () => {
            globalThis.fixture.view.change('Current', 'latest');
            await new Promise(resolve => requestAnimationFrame(() => resolve()));
        });
        assert.equal((await frames()).length, 2);
        await page.evaluate(event => {
            const { records } = globalThis.fixture;
            records[0].transport.onMessage({ kind: 'press', event, revision: records[1].options.revision });
        }, children(initial).at(-1).event);
        await wait(3);
        const moved = children((await frames())[2]).slice(1, 3);
        assert.deepEqual(moved.map(n => n.text), ['Last', 'First']);
        assert.deepEqual(moved.map(n => n.key), children(initial).slice(1, 3).map(n => n.key).reverse());
        assert.deepEqual(await page.evaluate(() => globalThis.fixture.reports), ['latest']);
        await page.evaluate(() => globalThis.fixture.view.change('invalid', 'invalid'));
        await page.waitForFunction(() => globalThis.fixture.reports.some(m => m.includes('native component')));
        assert.ok(await page.evaluate(() => globalThis.fixture.records[0].transport.signal.aborted));
        await page.evaluate(async () => {
            await globalThis.fixture.view.close();
            globalThis.fixture.open();
        });
        await wait(4);
        assert.ok(await page.evaluate(async () => {
            const { view, records } = globalThis.fixture;
            await view.close();
            records[3].transport.onMessage('ready');
            return records[3].transport.signal.aborted;
        }));
        assert.deepEqual(errors, []);
    });

    for (const name of ['React', 'Vue', 'Svelte']) await t.test(name + ' form controls', async t => {
        const page = await browser.newPage();
        t.after(() => page.close());
        page.setDefaultTimeout(4000);
        await page.setContent('<main></main>');
        await page.addScriptTag({ content: result[0].output[0].code });
        await page.evaluate(name => {
            const form = globalThis.form = { events: [] };
            globalThis.__crossbind_device = { platform: 'macos' };
            globalThis.__crossbind_page_api = {
                takesMessages: true,
                app(method, options, transport) {
                    if (method.endsWith('.mount')) {
                        form.send = transport.onMessage;
                        transport.onMessage('ready');
                        return new Promise(resolve => transport.signal.addEventListener('abort', resolve));
                    }
                    if (method.endsWith('.update')) form.options = options;
                },
            };
            form.view = globalThis.demo.probe(name, document.querySelector('main'), value => form.events.push(value));
        }, name);
        await page.waitForFunction(() => globalThis.form.send);
        await page.evaluate(() => globalThis.form.view.change('form'));
        await page.waitForFunction(() => globalThis.form.options);
        const { tree, revision, animationDuration, animationCurve } = await page.evaluate(() => globalThis.form.options);
        assert.equal(animationDuration, 160);
        assert.equal(animationCurve, 'spring');
        const [scroll] = tree.children;
        assert.equal(scroll.type, 'scroll');
        assert.equal(scroll.height, 180);
        assert.deepEqual(tree.appearance, { opacity: 0.9 });
        assert.deepEqual(scroll.appearance, { backgroundColor: '#ffffff', backgroundColorDark: '#102f2a', borderRadius: 12 });
        assert.deepEqual(scroll.children[0].appearance, { color: '#123456', fontSize: 18, fontWeight: 600 });
        assert.deepEqual(scroll.layout, { alignItems: 'center', justifyContent: 'end' });
        assert.deepEqual(scroll.children[0].layout, { width: 144, height: 48 });
        assert.deepEqual(scroll.children[3].layout, { flex: 2 });
        assert.deepEqual(scroll.children.map(c => c.type), [
            'input', 'picker', 'date', 'slider', 'progress', 'button', 'button',
            'segments', 'stepper', 'search', 'menu', 'contextMenu', 'activity',
        ]);
        assert.equal(scroll.children[8].step, 2);
        assert.equal(scroll.children[12].value, true);
        assert.equal(scroll.children[5].dragId, 'map');
        assert.deepEqual(scroll.children[6].accessibility, {
            label: 'Save map', hint: 'Stores locally', selected: true, actions: ['Archive'],
        });
        const { longPress, swipe, drop } = scroll.children[6];
        assert.deepEqual([longPress, swipe, drop], [true, true, true]);
        const values = ['Notes', 'High', '2028-03-01', 0.75];
        const events = await page.evaluate(async ({ revision, values }) => {
            const { send, events, view } = globalThis.form;
            events.length = 0;
            values.forEach((value, i) => send({ revision, kind: 'change', event: 3 + i, value }));
            send({ revision, kind: 'longPress', event: 9 });
            send({ revision, kind: 'swipe', event: 9, value: 'left' });
            send({ revision, kind: 'drop', event: 9, source: 8 });
            send({ revision, kind: 'accessibilityAction', event: 9, value: 'Archive' });
            send({ revision, kind: 'change', event: 10, value: 'Saved' });
            send({ revision, kind: 'change', event: 11, value: 4 });
            send({ revision, kind: 'change', event: 12, value: 'P' });
            send({ revision, kind: 'submit', event: 12, value: 'Pine' });
            send({ revision, kind: 'select', event: 13, value: 'Nearest' });
            send({ revision, kind: 'press', event: 14 });
            send({ revision, kind: 'select', event: 14, value: 'Share' });
            const received = events.slice();
            await view.close();
            return received;
        }, { revision, values });
        assert.deepEqual(events, [...values, 'held', 'left', 'map', 'archived',
            'Saved', 4, 'P', 'Pine', 'Nearest', 'tap', 'Share']);
    });

    await t.test('independent Vue and Svelte roots can share a page', async t => {
        const page = await browser.newPage();
        t.after(() => page.close());
        page.setDefaultTimeout(4000);
        await page.setContent('<main></main><aside></aside>');
        await page.addScriptTag({ content: result[0].output[0].code });
        await page.evaluate(() => {
            const records = [];
            globalThis.__crossbind_device = { platform: 'macos' };
            globalThis.__crossbind_page_api = {
                takesMessages: true,
                app(method, options, transport) {
                    if (method.endsWith('.resize')) return;
                    records.push({ options, signal: transport.signal });
                    if (method.endsWith('.mount')) {
                        transport.onMessage('ready');
                        return new Promise(resolve => transport.signal.addEventListener('abort', resolve));
                    }
                },
            };
            const vue = globalThis.demo.probe('Vue', document.querySelector('main'), globalThis.reportError);
            const svelte = globalThis.demo.probe('Svelte', document.querySelector('aside'), globalThis.reportError);
            globalThis.fixture = { records, vue, svelte };
        });
        await page.waitForFunction(() => globalThis.fixture.records.length === 2);
        await page.evaluate(() => globalThis.fixture.vue.change('Vue only', 'vue'));
        await page.waitForFunction(() => globalThis.fixture.records.length === 3);
        await page.evaluate(async () => {
            await globalThis.fixture.vue.close();
            globalThis.fixture.svelte.change('Svelte only', 'svelte');
        });
        await page.waitForFunction(() => globalThis.fixture.records.length === 4);
        const state = await page.evaluate(async () => {
            const { records, svelte } = globalThis.fixture;
            const mounts = records.slice(0, 2);
            const changes = records.slice(2).map(({ options }) => ({
                text: options.changes[0].text,
                aborted: mounts.find(m => m.options.id === options.id).signal.aborted,
            }));
            await svelte.close();
            return { changes, closed: mounts.every(m => m.signal.aborted) };
        });
        assert.deepEqual(state, {
            changes: [{ text: 'Vue only', aborted: true }, { text: 'Svelte only', aborted: false }],
            closed: true,
        });
    });
});
