import { test } from 'node:test';
import assert from 'node:assert/strict';
import { webkit } from '@playwright/test';
import { build } from 'vite';

test('React DOM commits drive one native tree and release it on unmount', async t => {
    const browser = await webkit.launch({ executablePath: process.env.WEBKIT_EXECUTABLE });
    t.after(() => browser.close());
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    const result = await build({
        configFile: false,
        root: new URL('.', import.meta.url).pathname,
        logLevel: 'error',
        define: { 'process.env.NODE_ENV': '"development"' },
        build: { write: false, lib: { entry: 'react-probe.jsx', name: 'demo', formats: ['iife'] } },
    });
    await page.setContent('<main></main>');
    await page.addScriptTag({ content: result[0].output[0].code });
    await page.evaluate(() => {
        const records = [];
        const effects = [];
        globalThis.fixture = { records, effects };
        globalThis.__crossbind_device = { platform: 'macos' };
        globalThis.__crossbind_page_api = {
            takesMessages: true,
            app(name, options, transport) {
                if (name === 'native-ui.resize') return;
                records.push({ name, options, transport });
                if (name === 'native-ui.mount') {
                    return new Promise(resolve => transport.signal.addEventListener('abort', resolve));
                }
            },
        };
        globalThis.fixture.probe = globalThis.demo.probe(document.querySelector('main'), message => effects.push(message));
    });
    const frames = () => page.evaluate(() => globalThis.fixture.records.map(call => call.options));
    const waitForFrames = count => page.waitForFunction(n => globalThis.fixture.records.length >= n, count, { timeout: 4000 });
    await waitForFrames(1);
    assert.equal((await frames())[0].height, 240);
    assert.equal(await page.locator('main').innerText(), '');
    await page.evaluate(() => {
        globalThis.fixture.probe.change('Superseded');
        globalThis.fixture.probe.change('Current');
        globalThis.fixture.records[0].transport.onMessage('ready');
    });
    await waitForFrames(2);
    const initial = await frames();
    assert.equal(initial[1].tree, undefined);
    assert.equal(initial[1].base, initial[0].revision);
    assert.deepEqual(initial[1].changes, [{ index: 3, type: 'text', text: 'Current' }]);
    assert.equal(initial[0].id, initial[1].id);
    await page.evaluate(() => {
        const { revision } = globalThis.fixture.records.at(-1).options;
        const { tree } = globalThis.fixture.records[0].options;
        const { event } = tree.children[0].children.at(-1);
        globalThis.fixture.records[0].transport.onMessage({ revision, kind: 'press', event });
    });
    await waitForFrames(3);
    const updated = await frames();
    const rows = frame => frame.tree.children[0].children.slice(1, 3);
    assert.deepEqual(rows(updated[2]).map(node => node.text), ['Last', 'First']);
    assert.deepEqual(rows(updated[2]).map(node => node.key), rows(initial[0]).map(node => node.key).reverse());
    const cleanup = await page.evaluate(() => {
        globalThis.fixture.probe.close();
        return {
            effects: globalThis.fixture.effects,
            closed: globalThis.fixture.records[0].transport.signal.aborted,
            mounts: globalThis.fixture.records.filter(call => call.name === 'native-ui.mount').length,
        };
    });
    assert.equal(cleanup.mounts, 1);
    assert.ok(cleanup.closed);
    assert.deepEqual(cleanup.effects, ['mounted', 'removed', 'mounted', 'removed']);

    // Removing a root before its native ready event cannot resurrect the old tree.
    await page.evaluate(() => {
        globalThis.fixture.probe = globalThis.demo.probe(document.querySelector('main'), () => {});
    });
    await waitForFrames(4);
    assert.equal(await page.evaluate(() => {
        globalThis.fixture.probe.close();
        const { transport } = globalThis.fixture.records[3];
        transport.onMessage('ready');
        return transport.signal.aborted;
    }), true);

    await page.evaluate(() => {
        globalThis.fixture.probe = globalThis.demo.probe(document.querySelector('main'), message => globalThis.fixture.effects.push(message));
    });
    await waitForFrames(5);
    await page.evaluate(() => {
        globalThis.fixture.records[4].transport.onMessage('ready');
        globalThis.fixture.probe.change('invalid');
    });
    await page.waitForFunction(() => globalThis.fixture.effects.some(event => event.includes('native component')), null, { timeout: 4000 });
    assert.equal(await page.evaluate(() => globalThis.fixture.records[4].transport.signal.aborted), true);
    await page.evaluate(() => globalThis.fixture.probe.close());
    assert.deepEqual(errors, []);
});
